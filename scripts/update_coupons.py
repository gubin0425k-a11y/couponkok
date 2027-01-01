# -*- coding: utf-8 -*-
"""Shap Blue 자체 공식 쿠폰 카탈로그 빌드 및 정책 검증 스크립트.

제3자 정리 사이트 스크래핑 없이 자체 관리하는 data/catalog.json 과
data/curated.json 을 바탕으로 data/coupons.json 을 생성·검증한다.

자동 처리 및 앱인토스(Apps in Toss) 심사 기준 검증:
1. 만료된 쿠폰(KST 기준) 자동 제거
2. 외화 금액 표기 원화 환산 정규화 (scripts/currency.py)
3. 제3자 스크래핑 출처(benefitshub 등) 및 제휴 단축/트래킹 URL 차단
4. 앱 설치 유도 문구 및 앱스토어 링크 차단
5. 모든 외부 이동 링크가 공식 플랫폼 HTTPS 주소인지 검증

사용법:
    python scripts/update_coupons.py          # data/catalog.json -> data/coupons.json 빌드
    python scripts/update_coupons.py --check  # 현재 data/coupons.json 검증 (CI 게이트)
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from currency import has_foreign, normalize_money  # noqa: E402
from official_urls import OFFICIAL_URLS  # noqa: E402
from platforms import (  # noqa: E402
    CATEGORY_LABELS,
    DEFAULT_APPLY,
    PLATFORMS,
    TYPE_KEYWORDS,
    TYPE_LABELS,
    ZIP_LABELS,
    ZIP_ORDER,
    popularity_rank,
    zip_for,
)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
CATALOG_PATH = os.path.join(DATA_DIR, "catalog.json")
CURATED_PATH = os.path.join(DATA_DIR, "curated.json")
OUT_PATH = os.path.join(DATA_DIR, "coupons.json")
SITEMAP_PATH = os.path.join(ROOT, "sitemap.xml")

KST = dt.timezone(dt.timedelta(hours=9))
NO_EXPIRY = "무기한"
SOURCE_LABEL = "Shap Blue 자체 큐레이션 · 각 플랫폼 공식 프로모션"

# 제3자 스크래핑/제휴 단축 링크 및 앱 마켓 도메인 차단 목록
BLOCKED_HOSTS = (
    "benefitshub.co.kr",
    "rstyle.me",
    "3ha.in",
    "app.ac",
    "ozip.me",
    "bitl.bz",
    "on.ltk.com",
    "myrealt.rip",
    "prf.hn",
    "linksynergy.com",
    "click.linksynergy.com",
    "pf.kakao.com",
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "play.google.com",
    "apps.apple.com",
    "itunes.apple.com",
)

# 제3자 제휴·트래킹 쿼리 파라미터 차단 목록
AFFILIATE_PARAM_PREFIXES = ("utm_", "aff_", "trip_sub", "sub_id", "source_id")
AFFILIATE_PARAM_NAMES = {
    "allianceid",
    "sid",
    "cid",
    "aid",
    "irgwc",
    "afsrc",
    "pcs",
    "tag",
    "click_id",
    "clickid",
    "affiliateid",
    "url_from",
    "ransiteid",
    "ranmid",
    "raneaid",
    "sk",
    "tt",
    "terminal_id",
    "afsmartredirect",
    "pslc",
    "ref",
    "partner",
}

# 앱인토스 정책상 제한되는 앱 설치 유도 문구 및 제3자 출처 문구
DISALLOWED_TEXT_RE = re.compile(
    r"앱\s*(?:설치|다운로드|받기)|다운로드\s*(?:시|후)|"
    r"스토어에서\s*다운로드|플레이\s*스토어|앱\s*스토어|"
    r"benefitshub",
    re.I,
)


def today_kst() -> dt.date:
    return dt.datetime.now(KST).date()


def one_line(text: str | None) -> str:
    return re.sub(r"\s+", " ", (text or "")).strip()


def root_domain(host: str) -> str:
    host = host.lower().strip(".")
    parts = host.split(".")
    if len(parts) >= 3 and parts[-2] in ("co", "or", "go", "ne", "ac", "com"):
        return ".".join(parts[-3:])
    if len(parts) >= 2:
        return ".".join(parts[-2:])
    return host


def is_blocked_host(host: str) -> bool:
    h = host.lower()
    return any(h == b or h.endswith("." + b) for b in BLOCKED_HOSTS)


def has_affiliate_params(url: str) -> list[str]:
    parsed = urllib.parse.urlparse(url)
    bad = []
    for k in urllib.parse.parse_qs(parsed.query, keep_blank_values=True):
        kl = k.lower()
        if kl in AFFILIATE_PARAM_NAMES or any(kl.startswith(p) for p in AFFILIATE_PARAM_PREFIXES):
            bad.append(k)
    return bad


def sanitize_official_link(link: str | None, platform_id: str) -> str:
    """모든 링크를 제휴 파라미터·단축 URL 없는 공식 HTTPS 링크로 정규화한다."""
    official = OFFICIAL_URLS.get(platform_id, "")
    raw = one_line(link)
    if not raw or not raw.startswith("https://"):
        return official

    parsed = urllib.parse.urlparse(raw)
    host = (parsed.netloc or "").lower()
    if not host or is_blocked_host(host):
        return official

    if official:
        off_host = (urllib.parse.urlparse(official).netloc or "").lower()
        if root_domain(host) != root_domain(off_host):
            return official

    # 제휴/트래킹 쿼리 파라미터가 있는 경우 공식 플랫폼 URL로 정리
    if has_affiliate_params(raw):
        return official or f"https://{host}{parsed.path or '/'}"

    return raw


def parse_expires_at(text: str | None) -> str | None:
    if not text:
        return None
    m = re.search(r"(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})", text)
    if not m:
        return None
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    try:
        return dt.date(y, mo, d).isoformat()
    except ValueError:
        return None


def is_expired(item: dict, today: dt.date) -> bool:
    exp = item.get("expires_at") or parse_expires_at(item.get("expiry"))
    if not exp:
        return False
    try:
        return dt.date.fromisoformat(exp) < today
    except ValueError:
        return False


def classify_type(item: dict) -> str:
    t = item.get("type")
    if t in TYPE_LABELS:
        return t
    blob = " ".join(
        str(item.get(k) or "") for k in ("section", "benefit", "condition", "apply")
    )
    for kind in ("card", "member", "signup"):
        if any(kw.lower() in blob.lower() for kw in TYPE_KEYWORDS[kind]):
            return kind
    return "code" if item.get("code") else "link"


def normalize_coupon(raw: dict, today: dt.date) -> dict | None:
    pid = one_line(raw.get("platform_id"))
    if not pid:
        return None
    if is_expired(raw, today):
        return None

    plat_name, default_cat = PLATFORMS.get(pid, (one_line(raw.get("platform")) or pid, raw.get("category") or "shopping"))
    category = raw.get("category") or default_cat
    code = one_line(raw.get("code")) or None
    benefit = normalize_money(one_line(raw.get("benefit")))
    condition = normalize_money(one_line(raw.get("condition")))
    section = normalize_money(one_line(raw.get("section")))
    apply_text = one_line(raw.get("apply"))
    apply_text = apply_text.replace("전용 링크로 접속해", "공식 혜택 페이지에서")
    apply_text = apply_text.replace("전용 링크를 통해", "공식 혜택 페이지에서")
    apply_text = normalize_money(apply_text)
    expiry = one_line(raw.get("expiry")) or NO_EXPIRY
    expires_at = raw.get("expires_at") or parse_expires_at(expiry)

    ctype = classify_type(
        {"type": raw.get("type"), "section": section, "benefit": benefit, "condition": condition, "apply": apply_text, "code": code}
    )
    if not apply_text:
        apply_text = DEFAULT_APPLY.get(ctype, DEFAULT_APPLY["link"])

    link = sanitize_official_link(raw.get("link"), pid)
    source = OFFICIAL_URLS.get(pid) or link

    item = {
        "platform_id": pid,
        "platform": plat_name,
        "category": category,
        "zip": zip_for(pid, category),
        "type": ctype,
        "section": section,
        "benefit": benefit,
        "condition": condition,
        "expiry": expiry,
        "expires_at": expires_at,
        "code": code,
        "apply": apply_text,
        "link": link,
        "source": source,
    }

    # 앱인토스 금지 문구 포함 항목 제외
    text_blob = " ".join(str(item.get(k) or "") for k in ("section", "benefit", "condition", "apply", "link", "source"))
    if DISALLOWED_TEXT_RE.search(text_blob):
        return None
    if not item["benefit"] or not item["link"]:
        return None
    return item


def load_json(path: str, default):
    if not os.path.exists(path):
        return default
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def build_coupons_data() -> dict:
    now_kst = dt.datetime.now(KST)
    today = now_kst.date()
    now_str = now_kst.isoformat(timespec="seconds")

    catalog = load_json(CATALOG_PATH, {"platforms": [], "coupons": []})
    curated = load_json(CURATED_PATH, [])

    raw_coupons = list(catalog.get("coupons", [])) + list(curated)
    catalog_plats = {p["id"]: p for p in catalog.get("platforms", []) if isinstance(p, dict) and p.get("id")}

    seen: set[tuple] = set()
    coupons: list[dict] = []
    for raw in raw_coupons:
        item = normalize_coupon(raw, today)
        if not item:
            continue
        dedup_key = (item["platform_id"], (item["code"] or "").upper(), item["benefit"], item["condition"])
        if dedup_key in seen:
            continue
        seen.add(dedup_key)
        coupons.append(item)

    coupons.sort(
        key=lambda c: (
            popularity_rank(c["platform_id"]),
            0 if c["code"] else 1,
            c["expires_at"] or "9999-12-31",
            c["benefit"],
        )
    )

    counts: dict[str, int] = {}
    for c in coupons:
        counts[c["platform_id"]] = counts.get(c["platform_id"], 0) + 1

    platforms: list[dict] = []
    for pid, count in counts.items():
        name, cat = PLATFORMS.get(pid, (catalog_plats.get(pid, {}).get("name") or pid, catalog_plats.get(pid, {}).get("category") or "shopping"))
        official = OFFICIAL_URLS.get(pid, "")
        pinfo = {
            "id": pid,
            "name": name,
            "category": cat,
            "zip": zip_for(pid, cat),
            "source": official,
            "updated": today.isoformat(),
            "count": count,
        }
        usage = one_line(catalog_plats.get(pid, {}).get("usage"))
        if usage and not DISALLOWED_TEXT_RE.search(usage):
            pinfo["usage"] = usage
        platforms.append(pinfo)

    platforms.sort(key=lambda p: (popularity_rank(p["id"]), p["name"]))

    zips = [
        {
            "key": key,
            "label": ZIP_LABELS[key],
            "platforms": sum(1 for p in platforms if p["zip"] == key),
            "coupons": sum(1 for c in coupons if c["zip"] == key),
        }
        for key in ZIP_ORDER
    ]

    data = {
        "generated_at": now_str,
        "generated_date": today.isoformat(),
        "source": SOURCE_LABEL,
        "count": len(coupons),
        "zips": zips,
        "platforms": platforms,
        "coupons": coupons,
        "validation": {
            "policy": "apps-in-toss-compliant",
            "checked_at": now_str,
            "expired_filtered": True,
            "official_links_only": True,
        },
    }
    return data


def update_sitemap(today_iso: str) -> None:
    if not os.path.exists(SITEMAP_PATH):
        return
    with open(SITEMAP_PATH, encoding="utf-8") as f:
        xml = f.read()
    updated = re.sub(r"<lastmod>[^<]+</lastmod>", f"<lastmod>{today_iso}</lastmod>", xml)
    if updated != xml:
        with open(SITEMAP_PATH, "w", encoding="utf-8") as f:
            f.write(updated)


def validate_data(data: dict) -> list[str]:
    issues: list[str] = []
    today = today_kst()
    coupons = data.get("coupons") or []
    platforms = data.get("platforms") or []

    if not coupons:
        issues.append("쿠폰 데이터가 비어 있습니다.")
    if "benefitshub" in json.dumps(data, ensure_ascii=False).lower():
        issues.append("제3자 스크래핑 출처(benefitshub) 참조가 남아 있습니다.")

    for i, c in enumerate(coupons):
        prefix = f"coupons[{i}] ({c.get('platform_id')})"
        for req in ("platform_id", "platform", "category", "zip", "type", "benefit", "apply", "expiry", "link", "source"):
            if not c.get(req):
                issues.append(f"{prefix}: 필수 항목 '{req}' 누락")
        if c.get("type") not in TYPE_LABELS:
            issues.append(f"{prefix}: 알 수 없는 유형 '{c.get('type')}'")
        if is_expired(c, today):
            issues.append(f"{prefix}: 만료된 쿠폰 ({c.get('expires_at')})")

        for field in ("benefit", "condition", "apply", "section"):
            val = c.get(field) or ""
            if has_foreign(val):
                issues.append(f"{prefix}: 외화 표기 잔존 ({field}: {val})")
            if DISALLOWED_TEXT_RE.search(val):
                issues.append(f"{prefix}: 앱인토스 제한 문구 포함 ({field}: {val})")

        link = c.get("link") or ""
        if not link.startswith("https://"):
            issues.append(f"{prefix}: HTTPS 공식 링크가 아님 ({link})")
        else:
            host = (urllib.parse.urlparse(link).netloc or "").lower()
            if is_blocked_host(host):
                issues.append(f"{prefix}: 차단된 제휴/스토어 도메인 ({host})")
            aff = has_affiliate_params(link)
            if aff:
                issues.append(f"{prefix}: 제휴/트래킹 파라미터 잔존 ({', '.join(aff)})")

    for p in platforms:
        if p.get("source") and not str(p["source"]).startswith("https://"):
            issues.append(f"platform {p.get('id')}: 공식 HTTPS source 아님")

    return issues


def main() -> int:
    parser = argparse.ArgumentParser(description="Shap Blue 자체 쿠폰 카탈로그 빌드 및 검증")
    parser.add_argument("--check", action="store_true", help="현재 data/coupons.json 검증만 수행")
    args = parser.parse_args()

    if args.check:
        data = load_json(OUT_PATH, {})
        issues = validate_data(data)
        print(f"검증: 쿠폰 {len(data.get('coupons', []))}개, 문제 {len(issues)}건")
        for msg in issues[:30]:
            print("  -", msg)
        return 1 if issues else 0

    data = build_coupons_data()
    issues = validate_data(data)
    if issues:
        print(f"빌드 검증 실패: 문제 {len(issues)}건")
        for msg in issues[:30]:
            print("  -", msg)
        return 1

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")
    update_sitemap(data["generated_date"])
    print(f"빌드 완료: 플랫폼 {len(data['platforms'])}곳, 쿠폰 {data['count']}개 -> {OUT_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
