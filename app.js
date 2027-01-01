/* Shap Blue — 정적 프론트엔드 (의존성 없음) */
(() => {
  "use strict";

  const TYPE_LABEL = {
    signup: "신규·첫구매",
    card: "카드·간편결제",
    member: "멤버십·대상자 전용",
    code: "코드 입력형",
    link: "전용 링크형",
  };
  const TYPE_ORDER = ["code", "signup", "card", "member", "link"];

  const SORT_OPTIONS = [
    { id: "default", label: "기본순" },
    { id: "expiry", label: "마감임박순" },
    { id: "code", label: "코드 우선" },
  ];

  const PLATFORM_POPULARITY = [
    "coup-code",
    "coupangeats-coupon",
    "a-promo-code",
    "temu-coupon-promo-code",
    "11st-coupon",
    "gmarket-coupon",
    "musinsa-promo-code",
    "ably-coupon",
    "ohou-promo-code",
    "yanolja-promo-code",
    "kurly-promo-code",
    "zigzag-coupon",
    "agoda-promo-code",
    "auction-coupon",
    "lotteon-coupon",
    "trip-promo-code",
    "klook-promo-code",
    "kyobobook-coupon",
    "yes24-coupon",
    "nike-promo-code",
    "uniqlo-coupon",
    "kream-promo-code",
    "myrealtrip-coupon",
    "socar-coupon",
    "triple-promo-code",
    "booking-promo-code",
    "hotels-promo-code",
    "interparktour-coupon",
    "hanatour-coupon",
    "iherb-promo-code",
    "amazon-promo-code",
    "shein-promo-code",
    "wconcept-coupon",
    "kkday-promo-code",
    "hm-promo-code",
    "crocs-coupon-code",
    "cjmarket-coupon",
    "expedia-promo-code",
    "casetify-promo-code",
    "jejupass-promo-code",
    "pet-friends-code",
    "pulmuone-coupon",
    "myprotein-promo-code",
    "cos-promo-code",
    "lululemon-promo-code",
    "usimsa-coupon",
  ];
  const PLATFORM_RANK = new Map(PLATFORM_POPULARITY.map((id, idx) => [id, idx]));
  const platformRank = (id) => (PLATFORM_RANK.has(id) ? PLATFORM_RANK.get(id) : PLATFORM_POPULARITY.length);

  const POPULAR_KEYWORDS = ["쿠팡", "알리익스프레스", "트립닷컴", "아고다", "클룩", "무신사", "오늘의집", "마켓컬리"];

  /* 4대 모음ZIP의 표시 설정. 개수·대표 브랜드는 실제 데이터에서 채운다. */
  const ZIP_META = {
    travel: {
      keyword: "여행",
      lead: "항공·숙소·투어·교통",
      tone: "#d9e8fa",
      accent: "#2f5bea",
      art: "assets/zip-travel.webp",
      artFallback: "assets/zip-travel.png",
      artAlt: "지도와 항공권을 담은 여행 가방 일러스트",
      preferred: ["트립닷컴", "KKday", "클룩", "NOL(야놀자)", "아고다"],
    },
    deal: {
      keyword: "쇼핑·직구",
      lead: "종합몰·해외 직구",
      tone: "#fbe3d2",
      accent: "#cc5522",
      art: "assets/zip-deal.webp",
      artFallback: "assets/zip-deal.png",
      artAlt: "택이 달린 택배 상자와 쇼핑백 일러스트",
      preferred: ["알리익스프레스", "테무", "쿠팡", "11번가", "교보문고"],
    },
    living: {
      keyword: "생활",
      lead: "식품·배달·리빙·건강",
      tone: "#dcebd9",
      accent: "#3f8a4c",
      art: "assets/zip-living.webp",
      artFallback: "assets/zip-living.png",
      artAlt: "장바구니에 담긴 우유·채소와 쿠폰 일러스트",
      preferred: ["아이허브", "오늘의집", "마켓컬리", "쿠팡이츠", "CJ더마켓"],
    },
    fashion: {
      keyword: "패션",
      lead: "의류·잡화·스포츠",
      tone: "#e6dff5",
      accent: "#7a4fd0",
      art: "assets/zip-fashion.webp",
      artFallback: "assets/zip-fashion.png",
      artAlt: "옷걸이에 걸린 티셔츠와 스니커즈 일러스트",
      preferred: ["무신사", "지그재그", "에이블리", "나이키", "유니클로"],
    },
  };
  const ZIP_ORDER = ["travel", "deal", "living", "fashion"];

  const CONSENT_KEY = "coupon-kok:notice-agreed";
  const THEME_KEY = "coupon-kok:theme";
  const FAV_COUPONS_KEY = "coupon-kok:fav-coupons";
  const FAV_PLATFORMS_KEY = "coupon-kok:fav-platforms";
  const RECENT_SEARCH_KEY = "coupon-kok:recent-searches";
  const RECENT_PLATFORMS_KEY = "coupon-kok:recent-platforms";
  const USED_COUPONS_KEY = "coupon-kok:used-coupons";

  const PAY_FILTERS = [
    { id: "kb", label: "KB국민", re: /국민|\bkb\b/i },
    { id: "samsung", label: "삼성카드", re: /삼성/i },
    { id: "shinhan", label: "신한카드", re: /신한/i },
    { id: "hyundai", label: "현대카드", re: /현대/i },
    { id: "lotte", label: "롯데카드", re: /롯데/i },
    { id: "woori", label: "우리카드", re: /우리/i },
    { id: "bc", label: "BC카드", re: /\bbc\b|비씨/i },
    { id: "hana", label: "하나카드", re: /하나카드|하나\s*(?:신용|체크)|하나페이/i },
    { id: "nh", label: "NH농협", re: /농협|\bnh\b/i },
    { id: "kakaopay", label: "카카오페이", re: /카카오페이/i },
    { id: "tosspay", label: "토스페이", re: /토스페이/i },
    { id: "naverpay", label: "네이버페이", re: /네이버페이/i },
    { id: "payco", label: "페이코", re: /페이코/i },
    { id: "visa", label: "VISA", re: /\bvisa\b|비자/i },
    { id: "master", label: "Master", re: /master|마스터/i },
  ];
  const PAY_FILTER_MAP = new Map(PAY_FILTERS.map((p) => [p.id, p]));

  const PLATFORM_ALIASES = {
    "coup-code": ["coupang"],
    "coupangeats-coupon": ["coupangeats", "배달"],
    "a-promo-code": ["aliexpress", "ali", "알리"],
    "temu-coupon-promo-code": ["temu"],
    "amazon-promo-code": ["amazon"],
    "11st-coupon": ["11st", "십일번가"],
    "gmarket-coupon": ["gmarket", "지마켓"],
    "auction-coupon": ["auction"],
    "lotteon-coupon": ["lotteon", "롯데"],
    "kyobobook-coupon": ["kyobo", "교보", "서점", "책"],
    "yes24-coupon": ["예스이십사", "서점", "책"],
    "casetify-promo-code": ["casetify", "케이스"],
    "kurly-promo-code": ["kurly", "컬리"],
    "ohou-promo-code": ["ohouse", "인테리어"],
    "iherb-promo-code": ["iherb", "영양제"],
    "myprotein-promo-code": ["myprotein", "마프", "프로틴"],
    "cjmarket-coupon": ["cj", "씨제이", "씨제이더마켓"],
    "pulmuone-coupon": ["pulmuone"],
    "pet-friends-code": ["petfriends", "반려동물", "강아지", "고양이"],
    "trip-promo-code": ["trip", "tripcom", "트립"],
    "agoda-promo-code": ["agoda"],
    "hotels-promo-code": ["hotels", "호텔"],
    "booking-promo-code": ["booking", "부킹"],
    "expedia-promo-code": ["expedia"],
    "klook-promo-code": ["klook"],
    "kkday-promo-code": ["케이케이데이"],
    "myrealtrip-coupon": ["myrealtrip", "마리트"],
    "yanolja-promo-code": ["yanolja", "nol", "놀", "야놀자"],
    "triple-promo-code": ["triple"],
    "interparktour-coupon": ["interpark", "인터파크"],
    "hanatour-coupon": ["hanatour"],
    "jejupass-promo-code": ["jejupass", "제주"],
    "socar-coupon": ["socar", "렌터카"],
    "usimsa-coupon": ["usimsa", "esim", "이심", "유심"],
    "musinsa-promo-code": ["musinsa"],
    "zigzag-coupon": ["zigzag"],
    "ably-coupon": ["ably"],
    "wconcept-coupon": ["wconcept", "더블유컨셉"],
    "kream-promo-code": ["kream"],
    "nike-promo-code": ["nike"],
    "uniqlo-coupon": ["uniqlo"],
    "hm-promo-code": ["hm", "에이치앤엠"],
    "cos-promo-code": ["코스"],
    "crocs-coupon-code": ["crocs"],
    "shein-promo-code": ["shein"],
    "lululemon-promo-code": ["lululemon", "룰루"],
  };

  const state = { view: "home", zip: null, type: "all", pay: "all", platform: "all", sort: "default", q: "", platformsExpanded: false, guidePlatform: null, guideZip: "all" };
  const PLATFORM_COLLAPSE_LIMIT = 15;

  let DATA = null;
  let NOW_KST = null;
  let platformById = new Map();
  let favCoupons = new Set();
  let favPlatforms = new Set();
  let usedCoupons = new Set();
  let recentSearches = [];
  let recentPlatforms = [];
  let suggestIndex = -1;
  let pendingAction = null;
  let lastFocused = null;
  let consentMemory = false;

  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "children") { for (const ch of [].concat(v)) if (ch) node.appendChild(ch); }
      else if (k === "html") node.innerHTML = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const child of [].concat(children)) if (child) node.appendChild(child);
    return node;
  };
  const nf = (n) => Number(n || 0).toLocaleString("ko-KR");

  /* ---------- 날짜 / 만료 / D-Day ---------- */
  const formatDate = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "-";
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };

  function kstNow() {
    const now = new Date();
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);
      const get = (type) => (parts.find((p) => p.type === type) || {}).value || "";
      return {
        date: `${get("year")}-${get("month")}-${get("day")}`,
        time: `${get("hour")}:${get("minute")}`,
      };
    } catch (_) {
      const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
      const p = (n) => String(n).padStart(2, "0");
      return {
        date: `${kst.getUTCFullYear()}-${p(kst.getUTCMonth() + 1)}-${p(kst.getUTCDate())}`,
        time: `${p(kst.getUTCHours())}:${p(kst.getUTCMinutes())}`,
      };
    }
  }

  function isExpired(c, now) {
    if (!c || !c.expires_at) return false;
    const exp = String(c.expires_at).slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(exp)) return false;
    if (exp < now.date) return true;
    if (exp > now.date) return false;
    const tm = c.expiry && String(c.expiry).match(/(\d{1,2}):(\d{2})/);
    if (tm) {
      const hhmm = `${tm[1].padStart(2, "0")}:${tm[2]}`;
      if (hhmm < now.time) return true;
    }
    return false;
  }

  function daysUntil(expiresAt, todayDate) {
    if (!expiresAt || !/^\d{4}-\d{2}-\d{2}$/.test(expiresAt)) return null;
    const [ey, em, ed] = expiresAt.split("-").map(Number);
    const [ty, tm, td] = todayDate.split("-").map(Number);
    const ms = Date.UTC(ey, em - 1, ed) - Date.UTC(ty, tm - 1, td);
    return Math.round(ms / 86400000);
  }

  function ddayBadgeInfo(c) {
    if (!c.expires_at || !NOW_KST) return null;
    const diff = daysUntil(String(c.expires_at).slice(0, 10), NOW_KST.date);
    if (diff === null || diff < 0 || diff > 7) return null;
    if (diff === 0) return { text: "오늘 마감", cls: "urgent", diff };
    if (diff <= 3) return { text: `D-${diff}`, cls: "soon", diff };
    return { text: `D-${diff}`, cls: "week", diff };
  }

  /* ---------- 한글 자모·초성·부분 검색 ---------- */
  const CHOSEONG = [
    "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ",
    "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ",
  ];
  const JUNGSEONG = [
    "ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅗㅏ", "ㅗㅐ", "ㅗㅣ",
    "ㅛ", "ㅜ", "ㅜㅓ", "ㅜㅔ", "ㅜㅣ", "ㅠ", "ㅡ", "ㅡㅣ", "ㅣ",
  ];
  const JONGSEONG = [
    "", "ㄱ", "ㄲ", "ㄱㅅ", "ㄴ", "ㄴㅈ", "ㄴㅎ", "ㄷ", "ㄹ", "ㄹㄱ", "ㄹㅁ", "ㄹㅂ",
    "ㄹㅅ", "ㄹㅌ", "ㄹㅍ", "ㄹㅎ", "ㅁ", "ㅂ", "ㅂㅅ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ",
    "ㅋ", "ㅌ", "ㅍ", "ㅎ",
  ];
  const ONLY_CHOSEONG_RE = /^[ㄱ-ㅎ]+$/;

  function toChoseong(str) {
    let out = "";
    for (const ch of String(str || "")) {
      const code = ch.charCodeAt(0);
      if (code >= 0xac00 && code <= 0xd7a3) {
        out += CHOSEONG[Math.floor((code - 0xac00) / 588)];
      } else {
        out += ch;
      }
    }
    return out;
  }

  function toJamo(str) {
    let out = "";
    for (const ch of String(str || "")) {
      const code = ch.charCodeAt(0);
      if (code >= 0xac00 && code <= 0xd7a3) {
        const s = code - 0xac00;
        const cho = Math.floor(s / 588);
        const jung = Math.floor((s % 588) / 28);
        const jong = s % 28;
        out += CHOSEONG[cho] + JUNGSEONG[jung] + JONGSEONG[jong];
      } else {
        out += ch;
      }
    }
    return out;
  }

  function buildSearchIndex(text) {
    const raw = String(text || "").toLowerCase();
    const compact = raw.replace(/\s+/g, "");
    return {
      raw,
      compact,
      cho: toChoseong(compact),
      jamo: toJamo(compact),
    };
  }

  // 한글 음절 단위 부분 매칭: '쿠ㅍ', '쿠파', '트립다', 'ㅋㅍ' 모두 자연스럽게 매칭한다.
  function matchKoreanWord(idx, word) {
    if (!word) return 0;
    const clean = word.replace(/\s+/g, "").toLowerCase();
    if (!clean) return 0;
    if (idx.raw.includes(word) || idx.compact.includes(clean)) {
      return idx.compact.startsWith(clean) ? 100 : 80;
    }
    if (ONLY_CHOSEONG_RE.test(clean)) {
      if (idx.cho.startsWith(clean)) return 90;
      if (idx.cho.includes(clean)) return 65;
      return 0;
    }
    const qJamo = toJamo(clean);
    if (qJamo && idx.jamo.includes(qJamo)) {
      return idx.jamo.startsWith(qJamo) ? 85 : 60;
    }
    // 음절 + 뒤쪽 초성 혼합(예: '알리ㅇㅅ') 대응
    const qCho = toChoseong(clean);
    if (qCho.length >= 2 && idx.cho.includes(qCho)) {
      // 앞쪽 완성 음절들도 실제로 일치하는지 확인해 오탐을 막는다.
      let pos = idx.cho.indexOf(qCho);
      while (pos !== -1) {
        let ok = true;
        for (let i = 0; i < clean.length; i++) {
          const qc = clean[i];
          const tc = idx.compact[pos + i] || "";
          if (ONLY_CHOSEONG_RE.test(qc)) continue;
          const qj = toJamo(qc);
          const tj = toJamo(tc);
          if (!tj.startsWith(qj)) { ok = false; break; }
        }
        if (ok) return pos === 0 ? 82 : 58;
        pos = idx.cho.indexOf(qCho, pos + 1);
      }
    }
    return 0;
  }

  function platformMatchScore(p, words) {
    let total = 0;
    for (const w of words) {
      const s = matchKoreanWord(p._idx, w);
      if (!s) return 0;
      total += s;
    }
    return total;
  }

  function couponMatchScore(c, q, hasPlatformChoseongHit) {
    if (!q) return 1;
    const words = q.split(/\s+/).filter(Boolean);
    if (!words.length) return 1;

    // 1) 플랫폼명(및 영문/한글 별칭)이 먼저 매칭되면 최우선 점수를 준다.
    const pScore = matchKoreanWord(c._pIdx, words.join(""));
    let platAll = true;
    let platSum = 0;
    for (const w of words) {
      const s = matchKoreanWord(c._pIdx, w);
      if (!s) { platAll = false; break; }
      platSum += s;
    }
    if (platAll && platSum > 0) return 200 + Math.max(pScore, platSum);

    // 초성만 입력했을 때(예: 'ㅋㅍ') 일치하는 플랫폼('쿠팡')이 이미 있다면
    // 본문의 '쿠폰(ㅋㅍ)' 같은 일반 단어 오탐을 섞지 않아 검색 결과를 깔끔하게 유지한다.
    if (words.length === 1 && ONLY_CHOSEONG_RE.test(words[0]) && hasPlatformChoseongHit) {
      return 0;
    }

    let bodySum = 0;
    for (const w of words) {
      const ps = matchKoreanWord(c._pIdx, w);
      const bs = matchKoreanWord(c._bIdx, w);
      const best = Math.max(ps * 2, bs);
      if (!best) return 0;
      bodySum += best;
    }
    return bodySum;
  }

  function hasPlatformHitForQuery(q) {
    if (!DATA || !q) return false;
    const words = q.split(/\s+/).filter(Boolean);
    if (words.length !== 1 || !ONLY_CHOSEONG_RE.test(words[0])) return false;
    return DATA.platforms.some((p) => matchKoreanWord(p._idx, words[0]) > 0);
  }

  const matchesQuery = (c, q, hasPlatHit) => couponMatchScore(c, q, hasPlatHit) > 0;

  /* ---------- 최근 검색어 ---------- */
  function loadRecentSearches() {
    try {
      const raw = localStorage.getItem(RECENT_SEARCH_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter((x) => typeof x === "string" && x.trim()).slice(0, 6) : [];
    } catch (_) {
      return [];
    }
  }

  function pushRecentSearch(term) {
    const clean = String(term || "").trim();
    if (!clean) return;
    recentSearches = [clean, ...recentSearches.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    try { localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(recentSearches)); } catch (_) {}
  }

  function removeRecentSearch(term) {
    recentSearches = recentSearches.filter((x) => x !== term);
    try { localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(recentSearches)); } catch (_) {}
  }

  function clearRecentSearches() {
    recentSearches = [];
    try { localStorage.removeItem(RECENT_SEARCH_KEY); } catch (_) {}
  }

  /* ---------- 최근 본 플랫폼 & 오늘 사용한 쿠폰 ---------- */
  function loadRecentPlatforms() {
    try {
      const raw = localStorage.getItem(RECENT_PLATFORMS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter((x) => typeof x === "string" && x).slice(0, 6) : [];
    } catch (_) {
      return [];
    }
  }

  function pushRecentPlatform(id) {
    if (!id || !platformById.has(id)) return;
    recentPlatforms = [id, ...recentPlatforms.filter((x) => x !== id)].slice(0, 6);
    try { localStorage.setItem(RECENT_PLATFORMS_KEY, JSON.stringify(recentPlatforms)); } catch (_) {}
  }

  function clearRecentPlatforms() {
    recentPlatforms = [];
    try { localStorage.removeItem(RECENT_PLATFORMS_KEY); } catch (_) {}
  }

  function loadUsedCoupons(todayDate) {
    try {
      const raw = localStorage.getItem(USED_COUPONS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (parsed && parsed.date === todayDate && Array.isArray(parsed.keys)) {
        return new Set(parsed.keys);
      }
      return new Set();
    } catch (_) {
      return new Set();
    }
  }

  function markUsedCoupon(key, platformId, cardNode) {
    if (platformId) pushRecentPlatform(platformId);
    if (!key) return;
    usedCoupons.add(key);
    try {
      localStorage.setItem(USED_COUPONS_KEY, JSON.stringify({
        date: NOW_KST ? NOW_KST.date : "",
        keys: [...usedCoupons],
      }));
    } catch (_) {}
    if (cardNode) {
      cardNode.classList.add("used");
      const right = cardNode.querySelector(".card-top-right");
      if (right && !right.querySelector(".used-pill")) {
        right.insertBefore(el("span", { class: "used-pill", text: "사용함" }), right.firstChild);
      }
    }
  }

  function couponMatchesPay(c, payId) {
    if (!payId || payId === "all") return true;
    const rule = PAY_FILTER_MAP.get(payId);
    if (!rule) return true;
    const text = [c.benefit, c.condition, c.section].filter(Boolean).join(" ");
    return rule.re.test(text);
  }

  /* ---------- 즐겨찾기 (localStorage) ---------- */
  const couponKey = (c) => `${c.platform_id}::${c.code || ""}::${c.benefit}`;

  function loadSet(storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveSet(storageKey, set) {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...set]));
    } catch (_) { /* 저장이 막힌 브라우저 */ }
  }

  function updateSavedBadge() {
    if (!DATA) return;
    const activeCouponCount = DATA.coupons.filter((c) => favCoupons.has(c._key)).length;
    const activePlatformCount = DATA.platforms.filter((p) => favPlatforms.has(p.id)).length;
    const total = activeCouponCount + activePlatformCount;
    const badge = $("saved-badge");
    if (!badge) return;
    badge.textContent = nf(total);
    badge.hidden = total === 0;
  }

  function toggleFavCoupon(c) {
    if (favCoupons.has(c._key)) {
      favCoupons.delete(c._key);
      toast("즐겨찾기에서 뺐어요");
    } else {
      favCoupons.add(c._key);
      toast("즐겨찾기에 저장했어요");
    }
    saveSet(FAV_COUPONS_KEY, favCoupons);
    updateSavedBadge();
    renderAll();
  }

  function toggleFavPlatform(id, name) {
    if (favPlatforms.has(id)) {
      favPlatforms.delete(id);
      toast(`${name} 플랫폼 즐겨찾기 해제`);
    } else {
      favPlatforms.add(id);
      toast(`${name} 플랫폼을 즐겨찾기에 추가했어요`);
    }
    saveSet(FAV_PLATFORMS_KEY, favPlatforms);
    updateSavedBadge();
    renderAll();
  }

  /* ---------- 다크 모드 ---------- */
  const ICON_SUN = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z"/></svg>';

  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function renderThemeButton() {
    const btn = $("theme-toggle");
    if (!btn) return;
    const isDark = currentTheme() === "dark";
    btn.innerHTML = isDark ? ICON_SUN : ICON_MOON;
    const label = isDark ? "라이트 모드로 전환" : "다크 모드로 전환";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function initTheme() {
    if (!document.documentElement.dataset.theme) {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.dataset.theme = prefersDark ? "dark" : "light";
    }
    renderThemeButton();
    $("theme-toggle").addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
      renderThemeButton();
    });
  }

  const zipOf = (c) => c.zip || (platformById.get(c.platform_id) || {}).zip || "deal";

  /* ---------- 모음ZIP 카드 ---------- */
  const ARROW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13"/><path d="M12 5.5 18.5 12 12 18.5"/></svg>';

  function zipSummary() {
    const list = Array.isArray(DATA.zips) ? DATA.zips : [];
    if (list.length) return list;
    return ZIP_ORDER.map((key) => {
      const ps = DATA.platforms.filter((p) => zipOf(p) === key);
      const ids = new Set(ps.map((p) => p.id));
      return {
        key,
        label: `${ZIP_META[key].keyword} 쿠폰`,
        platforms: ps.length,
        coupons: DATA.coupons.filter((c) => ids.has(c.platform_id)).length,
      };
    });
  }

  function pickBrands(key) {
    const inZip = DATA.platforms
      .filter((p) => zipOf(p) === key)
      .sort((a, b) => platformRank(a.id) - platformRank(b.id) || (b.count || 0) - (a.count || 0));
    return inZip.slice(0, 5).map((p) => p.name);
  }

  function buildZipCard(zip, index) {
    const key = zip.key;
    const meta = ZIP_META[key] || { keyword: zip.label || key, lead: "", tone: "#eef2ff", accent: "#2f5bea" };
    const brands = pickBrands(key);
    const card = el("a", {
      class: `zip-card${index % 2 ? " flip" : ""}`,
      href: `#/zip/${key}`,
      "aria-label": `${zip.label || meta.keyword} — ${nf(zip.coupons)}개 모아보기`,
    });
    card.style.setProperty("--tone", meta.tone);
    card.style.setProperty("--zip-accent", meta.accent);

    const text = el("div", { class: "zip-text" }, [
      el("span", { class: "zip-kicker", text: `${String(index + 1).padStart(2, "0")} · ${meta.lead}` }),
      el("h3", { class: "zip-title" }, [
        el("span", { class: "line line1", text: meta.keyword }),
        el("span", { class: "line line2" }, [
          document.createTextNode("쿠폰 "),
          el("span", { class: "zipword", text: "모음ZIP" }),
        ]),
      ]),
      el("p", { class: "zip-brands", "aria-label": brands.join(", ") },
        brands.map((name) => el("span", { text: name }))),
      el("span", { class: "zip-cta", html: `쿠폰 ${nf(zip.coupons)}개 보기 ${ARROW}` }),
    ]);

    const art = el("div", { class: "zip-art" }, [
      el("picture", {}, [
        el("source", { type: "image/webp", srcset: meta.art }),
        el("img", {
          src: meta.artFallback,
          alt: meta.artAlt || "",
          width: "720",
          height: "720",
          loading: index === 0 ? "eager" : "lazy",
          decoding: "async",
        }),
      ]),
    ]);

    card.append(text, art);
    return card;
  }

  function renderQuickKeywords() {
    const soonCount = DATA.coupons.filter((c) => ddayBadgeInfo(c)).length;
    const items = [];
    if (soonCount > 0) {
      items.push(
        el("a", {
          class: "quick-chip expiring",
          href: "#/all?sort=expiry",
          text: `마감 임박 ${nf(soonCount)}`,
        })
      );
    }
    for (const kw of POPULAR_KEYWORDS) {
      items.push(
        el("button", {
          class: "quick-chip",
          type: "button",
          text: kw,
          onclick: () => {
            $("search").value = kw;
            syncClearButton();
            state.view = "list";
            state.zip = null;
            state.q = kw.toLowerCase();
            state.type = "all";
            state.platform = "all";
            syncUrl();
            renderAll();
          },
        })
      );
    }
    $("quick-keywords").replaceChildren(...items);
  }

  function renderRecentPlatforms() {
    const box = $("recent-platforms");
    if (!box) return;
    const active = recentPlatforms.map((id) => platformById.get(id)).filter(Boolean);
    if (!active.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    const items = [
      el("span", { class: "recent-label", text: "최근 본" }),
      ...active.map((p) =>
        el("button", {
          class: "recent-chip",
          type: "button",
          onclick: () => {
            pushRecentPlatform(p.id);
            state.view = "list";
            state.zip = null;
            state.q = "";
            $("search").value = "";
            syncClearButton();
            state.type = "all";
            state.pay = "all";
            state.platform = p.id;
            syncUrl();
            renderAll();
          },
          children: [document.createTextNode(p.name), el("em", { text: nf(p.count) })],
        })
      ),
      el("button", {
        class: "recent-clear",
        type: "button",
        text: "지우기",
        onclick: () => { clearRecentPlatforms(); renderRecentPlatforms(); },
      }),
    ];
    box.replaceChildren(...items);
  }

  function renderHome() {
    const zips = zipSummary();
    renderQuickKeywords();
    renderRecentPlatforms();
    $("zip-list").replaceChildren(...zips.map(buildZipCard));
    $("stat-platforms").textContent = nf(DATA.platforms.length);
    $("stat-coupons").textContent = nf(DATA.coupons.length);
    const allLink = document.querySelector(".home-foot a");
    if (allLink) allLink.textContent = `전체 쿠폰 ${nf(DATA.coupons.length)}개 한 번에 보기`;
  }

  /* ---------- 목록 필터 / 정렬 ---------- */
  const inView = (c) => {
    if (state.view === "saved") return favCoupons.has(c._key);
    if (state.zip) return zipOf(c) === state.zip;
    return true;
  };
  const baseSet = () => {
    const hasPlatHit = hasPlatformHitForQuery(state.q);
    return DATA.coupons.filter((c) => inView(c) && matchesQuery(c, state.q, hasPlatHit));
  };
  const typedSet = () => baseSet().filter((c) => (state.type === "all" ? true : c.type === state.type));
  const paySet = () => (state.type === "card" && state.pay !== "all"
    ? typedSet().filter((c) => couponMatchesPay(c, state.pay))
    : typedSet());
  const finalSet = () => paySet().filter((c) => (state.platform === "all" ? true : c.platform_id === state.platform));

  function renderSavedPlatforms() {
    const box = $("saved-platforms");
    if (state.view !== "saved") {
      box.hidden = true;
      return;
    }
    const saved = DATA.platforms.filter((p) => favPlatforms.has(p.id));
    if (!saved.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    const chips = saved.map((p) =>
      el("button", {
        class: "chip",
        type: "button",
        onclick: () => {
          state.view = "list";
          state.zip = null;
          state.q = "";
          $("search").value = "";
          syncClearButton();
          state.type = "all";
          state.platform = p.id;
          syncUrl();
          renderAll();
        },
        children: [
          el("span", { class: "chip-star", text: "★" }),
          document.createTextNode(p.name),
          el("em", { text: nf(p.count) }),
        ],
      })
    );
    box.replaceChildren(
      el("p", { class: "saved-platforms-title", text: `즐겨찾기 플랫폼 ${saved.length}개 — 누르면 해당 플랫폼 쿠폰을 바로 봅니다` }),
      el("div", { class: "saved-platforms-list" }, chips)
    );
  }

  function renderSortBar() {
    const items = SORT_OPTIONS.map((opt) =>
      el("button", {
        class: "sort-btn",
        type: "button",
        "aria-pressed": String(state.sort === opt.id),
        text: opt.label,
        onclick: () => {
          if (state.sort === opt.id) return;
          state.sort = opt.id;
          syncUrl();
          renderAll();
        },
      })
    );
    $("sort-bar").replaceChildren(...items);
  }

  function renderTypeChips() {
    const pool = baseSet();
    const counts = new Map();
    for (const c of pool) counts.set(c.type, (counts.get(c.type) || 0) + 1);
    const items = [
      el("button", {
        class: "chip", type: "button",
        "aria-pressed": String(state.type === "all"),
        text: `유형 전체 ${nf(pool.length)}`,
        onclick: () => { state.type = "all"; state.pay = "all"; syncUrl(); renderAll(); },
      }),
    ];
    for (const type of TYPE_ORDER) {
      if (!counts.get(type)) continue;
      items.push(
        el("button", {
          class: "chip", type: "button",
          "aria-pressed": String(state.type === type),
          onclick: () => {
            state.type = state.type === type ? "all" : type;
            if (state.type !== "card") state.pay = "all";
            syncUrl();
            renderAll();
          },
          children: [document.createTextNode(TYPE_LABEL[type]), el("em", { text: nf(counts.get(type)) })],
        })
      );
    }
    $("type-chips").replaceChildren(...items);
  }

  function renderPayChips() {
    const box = $("pay-chips");
    if (!box) return;
    if (state.type !== "card") {
      box.hidden = true;
      return;
    }
    const pool = typedSet();
    const matched = PAY_FILTERS
      .map((f) => ({ ...f, count: pool.filter((c) => couponMatchesPay(c, f.id)).length }))
      .filter((f) => f.count > 0);
    if (!matched.length) {
      box.hidden = true;
      return;
    }
    if (state.pay !== "all" && !matched.some((m) => m.id === state.pay)) {
      state.pay = "all";
    }
    box.hidden = false;
    const items = [
      el("button", {
        class: "chip pay-chip", type: "button",
        "aria-pressed": String(state.pay === "all"),
        text: `전체 카드·페이 ${nf(pool.length)}`,
        onclick: () => { state.pay = "all"; syncUrl(); renderAll(); },
      }),
      ...matched.map((m) =>
        el("button", {
          class: "chip pay-chip", type: "button",
          "aria-pressed": String(state.pay === m.id),
          onclick: () => {
            state.pay = state.pay === m.id ? "all" : m.id;
            syncUrl();
            renderAll();
          },
          children: [document.createTextNode(m.label), el("em", { text: nf(m.count) })],
        })
      ),
    ];
    box.replaceChildren(...items);
  }

  function renderPlatformChips() {
    const pool = paySet();
    const counts = new Map();
    for (const c of pool) counts.set(c.platform_id, (counts.get(c.platform_id) || 0) + 1);
    const order = DATA.platforms
      .map((p) => p.id)
      .filter((id) => counts.has(id))
      .sort((a, b) => {
        const favDiff = Number(favPlatforms.has(b)) - Number(favPlatforms.has(a));
        if (favDiff) return favDiff;
        return platformRank(a) - platformRank(b);
      });

    const items = [
      el("button", {
        class: "chip", type: "button",
        "aria-pressed": String(state.platform === "all"),
        text: `전체 플랫폼 ${nf(pool.length)}`,
        onclick: () => { state.platform = "all"; syncUrl(); renderAll(); },
      }),
    ];

    const needsCollapse = order.length > PLATFORM_COLLAPSE_LIMIT;
    const selectedIdx = state.platform === "all" ? -1 : order.indexOf(state.platform);
    const expanded = state.platformsExpanded || selectedIdx >= PLATFORM_COLLAPSE_LIMIT;
    const visibleOrder = needsCollapse && !expanded ? order.slice(0, PLATFORM_COLLAPSE_LIMIT) : order;

    for (const id of visibleOrder) {
      const meta = platformById.get(id);
      const isFav = favPlatforms.has(id);
      items.push(
        el("button", {
          class: "chip", type: "button",
          "aria-pressed": String(state.platform === id),
          onclick: () => {
            const next = state.platform === id ? "all" : id;
            state.platform = next;
            if (next !== "all") pushRecentPlatform(next);
            syncUrl();
            renderAll();
          },
          children: [
            isFav ? el("span", { class: "chip-star", text: "★" }) : null,
            document.createTextNode(meta ? meta.name : id),
            el("em", { text: nf(counts.get(id)) }),
          ],
        })
      );
    }

    if (needsCollapse) {
      const hiddenCount = order.length - PLATFORM_COLLAPSE_LIMIT;
      items.push(
        el("button", {
          class: "chip chip-more",
          type: "button",
          "aria-expanded": String(expanded),
          text: expanded ? "접기 ▲" : `+${hiddenCount}개 더보기`,
          onclick: () => {
            state.platformsExpanded = !expanded;
            renderPlatformChips();
          },
        })
      );
    }
    $("platform-chips").replaceChildren(...items);
  }

  /* ---------- 쿠폰 카드 ---------- */
  const ICON_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5V5a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 0 3 5.5V13a2 2 0 0 0 2 2h.5"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7.5"/></svg>';
  const ICON_GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>';
  const ICON_CHEVRON = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const ICON_BOOKMARK = (filled) =>
    `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`;
  const ICON_STAR = (filled) =>
    `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m12 3.5 2.65 5.37 5.93.86-4.29 4.18 1.01 5.91L12 17.03l-5.3 2.79 1.01-5.91-4.29-4.18 5.93-.86L12 3.5Z" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

  const tidyKoreanWrap = (text) =>
    String(text || "").replace(/([\]\)])(?=[가-힣])/g, "$1\u2060");

  function buildBenefitNode(text) {
    const raw = tidyKoreanWrap(String(text || "").trim());
    if (/^[–—\-•]/.test(raw)) {
      const items = raw
        .replace(/^[–—\-•]\s*/, "")
        .split(/\s+[–—\-•]\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (items.length >= 2) {
        return el("ul", { class: "benefit-list" }, items.map((item) => el("li", { text: item })));
      }
      if (items.length === 1) return el("h3", { text: items[0] });
    }
    return el("h3", { text: raw });
  }

  function buildCard(c, showPlatform) {
    const dday = ddayBadgeInfo(c);
    const saved = favCoupons.has(c._key);
    const used = usedCoupons.has(c._key);

    const badges = el("div", { class: "card-badges" }, [
      showPlatform ? el("span", { class: "platform-pill", text: c.platform }) : null,
      el("span", { class: `badge ${c.type}`, text: TYPE_LABEL[c.type] }),
      c.section ? el("span", { class: "section-tag", text: c.section, title: c.section }) : null,
    ]);

    const favBtn = el("button", {
      class: "fav-btn",
      type: "button",
      "aria-pressed": String(saved),
      "aria-label": saved ? `${c.platform} 쿠폰 즐겨찾기 해제` : `${c.platform} 쿠폰 즐겨찾기 저장`,
      title: saved ? "즐겨찾기 해제" : "즐겨찾기 저장",
      html: ICON_BOOKMARK(saved),
      onclick: () => toggleFavCoupon(c),
    });

    const topRight = el("div", { class: "card-top-right" }, [
      used ? el("span", { class: "used-pill", text: "사용함" }) : null,
      dday ? el("span", { class: `dday ${dday.cls}`, text: dday.text }) : null,
      favBtn,
    ]);

    const top = el("div", { class: "card-top" }, [badges, topRight]);

    const expiryCls = c.expiry && c.expiry.includes("무기한")
      ? "none"
      : (dday && (dday.cls === "urgent" || dday.cls === "soon") ? dday.cls : "");

    const metaRow = el("div", { class: "card-meta" }, [
      el("div", { class: "meta-expiry" }, [
        el("span", { class: "meta-label", text: "사용 기한" }),
        el("span", { class: `meta-value${expiryCls ? ` ${expiryCls}` : ""}`, text: c.expiry || "무기한" }),
      ]),
      el("a", {
        class: "apply-link",
        href: `#/guide/${c.platform_id}`,
        "aria-label": `${c.platform} 쿠폰 적용 방법 보기`,
        html: `적용 방법 ${ICON_CHEVRON}`,
      }),
    ]);

    const foot = el("div", { class: "card-foot" });
    const kids = [top, buildBenefitNode(c.benefit)];
    if (c.condition) kids.push(el("p", { class: "cond", text: tidyKoreanWrap(c.condition) }));
    kids.push(metaRow, foot);

    const card = el("article", { class: `card${c.code ? "" : " no-code"}${used ? " used" : ""}` }, kids);
    if (c.code) {
      const copyBtn = el("button", {
        class: "copy", type: "button", "aria-label": `${c.code} 코드 복사`, html: ICON_COPY,
        onclick: () => {
          copyText(c.code, copyBtn);
          markUsedCoupon(c._key, c.platform_id, card);
        },
      });
      foot.appendChild(el("span", { class: "code-box" }, [el("code", { text: c.code }), copyBtn]));
    }

    const goProps = {
      class: "go",
      href: c.link || c.source,
      target: "_blank",
      rel: "noopener noreferrer nofollow",
      "data-key": c._key,
      "data-platform-id": c.platform_id,
      html: c.code ? `복사 후 바로가기 ${ICON_GO}` : `전용 링크 바로가기 ${ICON_GO}`,
      "aria-label": c.code
        ? `${c.platform} 코드 ${c.code} 복사 후 전용 링크 열기 (새 탭)`
        : `${c.platform} 전용 링크 열기 (새 탭)`,
    };
    if (c.code) goProps["data-code"] = c.code;
    foot.appendChild(el("a", goProps));
    return card;
  }

  function renderList() {
    const list = finalSet();
    $("count").innerHTML = `<b>${nf(list.length)}</b>개 쿠폰`;

    const empty = $("empty");
    if (!list.length) {
      empty.textContent = state.view === "saved"
        ? "저장한 쿠폰이 아직 없습니다. 마음에 드는 쿠폰 카드의 북마크 아이콘을 눌러 저장해 보세요."
        : "조건에 맞는 쿠폰이 없습니다. 검색어나 유형을 바꿔 보세요.";
      empty.hidden = false;
      $("content").replaceChildren();
      return;
    }
    empty.hidden = true;

    // 마감임박순은 마감 구간별(7일 이내 / 기한 지정 / 무기한)로 나누어 한눈에 보여준다.
    if (state.sort === "expiry") {
      const sorted = [...list].sort((a, b) => {
        const ae = a.expires_at || "9999-99-99";
        const be = b.expires_at || "9999-99-99";
        if (ae !== be) return ae.localeCompare(be);
        return a.platform.localeCompare(b.platform, "ko");
      });
      const buckets = [
        { key: "urgent", label: "마감 임박 · 7일 이내", items: sorted.filter((c) => ddayBadgeInfo(c)) },
        { key: "dated", label: "기한 지정 쿠폰", items: sorted.filter((c) => c.expires_at && !ddayBadgeInfo(c)) },
        { key: "none", label: "무기한 상시 쿠폰", items: sorted.filter((c) => !c.expires_at) },
      ].filter((b) => b.items.length > 0);

      const sections = buckets.map((bucket) =>
        el("section", { class: "type-subgroup expiry-bucket" }, [
          el("div", { class: "type-subhead" }, [
            el("span", { class: `type-dot ${bucket.key}`, "aria-hidden": "true" }),
            el("h3", { class: "type-subhead-title", text: bucket.label }),
            el("span", { class: "type-subhead-count", text: `${nf(bucket.items.length)}개` }),
            el("span", { class: "type-subhead-line", "aria-hidden": "true" }),
          ]),
          el("div", { class: "grid" }, bucket.items.map((c) => buildCard(c, true))),
        ])
      );
      $("content").replaceChildren(...sections);
      return;
    }

    const groupsByPlatform = new Map();
    for (const c of list) {
      if (!groupsByPlatform.has(c.platform_id)) groupsByPlatform.set(c.platform_id, []);
      groupsByPlatform.get(c.platform_id).push(c);
    }

    const entries = [...groupsByPlatform.entries()];
    const hasPlatHit = hasPlatformHitForQuery(state.q);
    if (state.q) {
      const scoreByPlat = new Map();
      for (const [id, coupons] of entries) {
        const meta = platformById.get(id);
        const pScore = meta ? platformMatchScore(meta, state.q.split(/\s+/).filter(Boolean)) : 0;
        const maxC = Math.max(...coupons.map((c) => couponMatchScore(c, state.q, hasPlatHit)));
        scoreByPlat.set(id, pScore * 10 + maxC);
      }
      entries.sort(([idA, a], [idB, b]) => {
        const diff = (scoreByPlat.get(idB) || 0) - (scoreByPlat.get(idA) || 0);
        if (diff) return diff;
        return b.length - a.length;
      });
    } else if (state.sort === "code") {
      entries.sort(([idA, a], [idB, b]) => {
        const favDiff = Number(favPlatforms.has(idB)) - Number(favPlatforms.has(idA));
        if (favDiff) return favDiff;
        const codeA = a.filter((c) => c.code).length;
        const codeB = b.filter((c) => c.code).length;
        if (codeB !== codeA) return codeB - codeA;
        return b.length - a.length;
      });
    } else {
      entries.sort(([idA], [idB]) => {
        const favDiff = Number(favPlatforms.has(idB)) - Number(favPlatforms.has(idA));
        if (favDiff) return favDiff;
        return platformRank(idA) - platformRank(idB);
      });
    }

    const groups = [];
    for (const [id, coupons] of entries) {
      const meta = platformById.get(id);
      const name = meta ? meta.name : coupons[0].platform;
      const isFavPlat = favPlatforms.has(id);
      const head = el("div", { class: "platform-head" }, [
        el("button", {
          class: "plat-fav-btn",
          type: "button",
          "aria-pressed": String(isFavPlat),
          "aria-label": isFavPlat ? `${name} 플랫폼 즐겨찾기 해제` : `${name} 플랫폼 즐겨찾기`,
          title: isFavPlat ? "플랫폼 즐겨찾기 해제" : "플랫폼 즐겨찾기",
          html: ICON_STAR(isFavPlat),
          onclick: () => toggleFavPlatform(id, name),
        }),
        el("h2", { text: name }),
        el("span", { class: "cat", text: zipLabel(meta ? zipOf(meta) : "deal") }),
        el("span", { class: "num", text: `${coupons.length}개` }),
        el("a", { class: "filter-link guide-link", href: `#/guide/${id}`, text: "적용 방법" }),
        state.platform === "all"
          ? el("button", {
              class: "filter-link", type: "button", text: "이 플랫폼만 보기",
              onclick: () => { state.platform = id; pushRecentPlatform(id); syncUrl(); renderAll(); },
            })
          : null,
      ]);

      // 유형 필터가 '전체'일 때는 플랫폼 내부도 쿠폰 유형별로 구분해서 보여준다.
      if (state.type === "all") {
        const byType = new Map();
        for (const c of coupons) {
          if (!byType.has(c.type)) byType.set(c.type, []);
          byType.get(c.type).push(c);
        }
        const subgroups = [];
        for (const t of TYPE_ORDER) {
          const items = byType.get(t);
          if (!items || !items.length) continue;
          if (state.sort === "code") {
            items.sort((a, b) => Number(Boolean(b.code)) - Number(Boolean(a.code)));
          }
          subgroups.push(
            el("div", { class: "type-subgroup" }, [
              el("div", { class: "type-subhead" }, [
                el("span", { class: `type-dot ${t}`, "aria-hidden": "true" }),
                el("h3", { class: "type-subhead-title", text: TYPE_LABEL[t] }),
                el("span", { class: "type-subhead-count", text: `${items.length}개` }),
                el("span", { class: "type-subhead-line", "aria-hidden": "true" }),
              ]),
              el("div", { class: "grid" }, items.map((c) => buildCard(c, false))),
            ])
          );
        }
        groups.push(el("section", { class: "platform-group" }, [head, ...subgroups]));
      } else {
        const ordered = state.sort === "code"
          ? [...coupons].sort((a, b) => Number(Boolean(b.code)) - Number(Boolean(a.code)))
          : coupons;
        groups.push(el("section", { class: "platform-group" }, [
          head,
          el("div", { class: "grid" }, ordered.map((c) => buildCard(c, false))),
        ]));
      }
    }
    $("content").replaceChildren(...groups);
  }

  function zipLabel(key) {
    const found = zipSummary().find((z) => z.key === key);
    return found ? found.label : "";
  }

  function renderHeader() {
    const zips = zipSummary();
    const zip = state.zip ? zips.find((z) => z.key === state.zip) : null;
    let title = "전체 쿠폰";
    if (state.view === "saved") title = state.q ? `저장함 · ‘${state.q}’` : "저장함";
    else if (zip && state.q) title = `${zip.label} · ‘${state.q}’`;
    else if (zip) title = zip.label;
    else if (state.q) title = `‘${state.q}’ 검색 결과`;

    const pool = finalSet();
    $("view-title").textContent = title;
    $("view-sub").textContent = `${nf(groupsOf(pool))}개 플랫폼`;
  }

  const groupsOf = (list) => new Set(list.map((c) => c.platform_id)).size;

  /* ---------- 적용 방법 전용 페이지 ---------- */
  function collectPlatformGuides(platformId) {
    const coupons = DATA.coupons.filter((c) => c.platform_id === platformId);
    const byApply = new Map();
    for (const c of coupons) {
      const text = (c.apply || "").trim();
      if (!text) continue;
      if (!byApply.has(text)) byApply.set(text, new Set());
      byApply.get(text).add(c.type);
    }
    return [...byApply.entries()].map(([text, types]) => ({
      text,
      types: TYPE_ORDER.filter((t) => types.has(t)),
      steps: text.split(/\s*→\s*/).map((s) => s.trim()).filter(Boolean),
    }));
  }

  function buildGuideCard(meta, isDetail) {
    const guides = collectPlatformGuides(meta.id);
    const body = guides.map((g) => {
      const typeBadges = el("div", { class: "guide-types" },
        g.types.map((t) => el("span", { class: `badge ${t}`, text: TYPE_LABEL[t] }))
      );
      const stepList = g.steps.length > 1
        ? el("ol", { class: "guide-steps" }, g.steps.map((step, idx) =>
            el("li", {}, [
              el("span", { class: "step-num", text: String(idx + 1) }),
              el("span", { class: "step-text", text: tidyKoreanWrap(step) }),
            ])
          ))
        : el("p", { class: "guide-single", text: tidyKoreanWrap(g.text) });
      return el("div", { class: "guide-entry" }, [typeBadges, stepList]);
    });

    const head = el("div", { class: "guide-card-head" }, [
      el("div", { class: "guide-card-title" }, [
        el("h3", { text: meta.name }),
        el("span", { class: "cat", text: zipLabel(zipOf(meta)) }),
      ]),
      el("a", {
        class: "guide-coupons-btn",
        href: `#/all?platform=${meta.id}`,
        html: `쿠폰 ${nf(meta.count)}개 보기 ${ICON_CHEVRON}`,
      }),
    ]);

    return el("article", { class: `guide-card${isDetail ? " detail" : ""}` }, [head, ...body]);
  }

  function renderGuidePage() {
    const targetId = state.guidePlatform;
    const chipsBox = $("guide-zip-chips");

    if (targetId && platformById.has(targetId)) {
      pushRecentPlatform(targetId);
      const meta = platformById.get(targetId);
      $("guide-title").textContent = `${meta.name} 적용 방법`;
      $("guide-sub").textContent = `${zipLabel(zipOf(meta))} · 쿠폰 ${nf(meta.count)}개`;
      $("guide-count").innerHTML = "";
      chipsBox.hidden = true;

      const card = buildGuideCard(meta, true);
      const tipBox = el("div", { class: "guide-tip" }, [
        el("h4", { text: "쿠폰 사용 시 참고 사항" }),
        el("ul", {}, [
          el("li", { text: "코드 입력형 쿠폰은 결제 단계의 프로모션/할인코드 입력란에 복사한 코드를 붙여넣고 적용 버튼을 눌러 주세요." }),
          el("li", { text: "전용 링크형 쿠폰은 카드의 [전용 링크 바로가기]로 이동한 뒤 페이지 내 쿠폰받기 또는 자동 적용 혜택을 확인하세요." }),
          el("li", { text: "최소 결제 금액·특정 카드·신규 회원 등 조건이 맞지 않으면 적용되지 않을 수 있으니 결제 전 최종 할인 금액을 꼭 확인하세요." }),
        ]),
      ]);
      const actions = el("div", { class: "guide-footer-actions" }, [
        el("a", { class: "go", href: `#/all?platform=${meta.id}`, html: `${meta.name} 쿠폰 ${nf(meta.count)}개 보러가기 ${ARROW}` }),
        el("a", { class: "ghost-btn", href: "#/guide", text: "전체 플랫폼 적용 방법 보기" }),
      ]);
      $("guide-content").replaceChildren(card, tipBox, actions);
      return;
    }

    chipsBox.hidden = false;
    $("guide-title").textContent = "플랫폼별 적용 방법";
    $("guide-sub").textContent = "잘림 없이 전체 적용 단계를 확인할 수 있습니다";

    const zipChips = [
      el("button", {
        class: "chip", type: "button",
        "aria-pressed": String(state.guideZip === "all"),
        text: `전체 ${nf(DATA.platforms.length)}`,
        onclick: () => { state.guideZip = "all"; renderGuidePage(); },
      }),
      ...ZIP_ORDER.map((key) => {
        const count = DATA.platforms.filter((p) => zipOf(p) === key).length;
        return el("button", {
          class: "chip", type: "button",
          "aria-pressed": String(state.guideZip === key),
          onclick: () => { state.guideZip = state.guideZip === key ? "all" : key; renderGuidePage(); },
          children: [document.createTextNode(ZIP_META[key].keyword), el("em", { text: nf(count) })],
        });
      }),
    ];
    chipsBox.replaceChildren(...zipChips);

    let platforms = DATA.platforms.filter((p) => state.guideZip === "all" || zipOf(p) === state.guideZip);
    if (state.q) {
      const words = state.q.split(/\s+/).filter(Boolean);
      platforms = platforms
        .map((p) => ({ p, score: platformMatchScore(p, words) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.p);
    }
    $("guide-count").innerHTML = `<b>${nf(platforms.length)}</b>개 플랫폼`;

    if (!platforms.length) {
      $("guide-content").replaceChildren(
        el("p", { class: "empty", text: "일치하는 플랫폼이 없습니다. 검색어를 바꿔 보세요." })
      );
      return;
    }
    $("guide-content").replaceChildren(
      el("div", { class: "guide-grid" }, platforms.map((p) => buildGuideCard(p, false)))
    );
  }

  function updateNavHighlight() {
    const guideBtn = $("guide-btn");
    const savedBtn = $("saved-btn");
    const allBtn = $("all-btn");
    if (guideBtn) {
      if (state.view === "guide") guideBtn.setAttribute("aria-current", "page");
      else guideBtn.removeAttribute("aria-current");
    }
    if (savedBtn) {
      if (state.view === "saved") savedBtn.setAttribute("aria-current", "page");
      else savedBtn.removeAttribute("aria-current");
    }
    if (allBtn) {
      if (state.view === "list" && !state.zip && !state.q) allBtn.setAttribute("aria-current", "page");
      else allBtn.removeAttribute("aria-current");
    }
  }

  function renderAll() {
    const isGuide = state.view === "guide";
    const isHome = !isGuide && state.view === "home" && !state.q && !state.zip;
    $("home").hidden = !isHome;
    $("results").hidden = isHome || isGuide;
    $("guide").hidden = !isGuide;
    updateNavHighlight();
    if (isHome) {
      renderHome();
      return;
    }
    if (isGuide) {
      renderGuidePage();
      return;
    }
    renderHeader();
    renderSavedPlatforms();
    renderSortBar();
    renderTypeChips();
    renderPayChips();
    renderPlatformChips();
    renderList();
  }

  /* ---------- 첫 방문 고지 ---------- */
  const hasConsent = () => {
    try { return localStorage.getItem(CONSENT_KEY) === "1"; } catch (_) { return consentMemory; }
  };
  const saveConsent = () => {
    consentMemory = true;
    try { localStorage.setItem(CONSENT_KEY, "1"); } catch (_) { /* 저장이 막힌 브라우저 */ }
  };

  function openLink(href) {
    let win = null;
    try { win = window.open(href, "_blank"); } catch (_) { win = null; }
    if (win) {
      try { win.opener = null; } catch (_) { /* 건널 수 없는 창 */ }
      return;
    }
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function closeModal() {
    const modal = $("notice");
    modal.hidden = true;
    document.body.style.overflow = "";
    pendingAction = null;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function showNotice(trigger) {
    const modal = $("notice");
    lastFocused = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("notice-agree").focus();
  }

  function runCouponGoAction(action, alreadyNavigated) {
    if (!action) return;
    markUsedCoupon(action.key, action.platformId, action.card);
    if (action.code) {
      copyRaw(
        action.code,
        () => toast(`코드 ${action.code} 복사됨 · 페이지로 이동합니다`),
        () => toast("페이지로 이동합니다")
      );
    }
    if (!alreadyNavigated && action.href) openLink(action.href);
  }

  function initNotice() {
    $("notice-agree").addEventListener("click", () => {
      const action = pendingAction;
      saveConsent();
      closeModal();
      if (action) runCouponGoAction(action, false);
    });
    $("notice-decline").addEventListener("click", closeModal);
    $("notice").addEventListener("click", (event) => {
      if (event.target === $("notice")) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if ($("notice").hidden) return;
      if (event.key === "Escape") { closeModal(); return; }
      if (event.key === "Tab") {
        const focusables = [$("notice-decline"), $("notice-agree")];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        else if (!focusables.includes(document.activeElement)) { event.preventDefault(); first.focus(); }
      }
    });

    document.addEventListener("click", (event) => {
      const link = event.target.closest ? event.target.closest("a.go") : null;
      if (!link || !link.hasAttribute("data-key")) return;
      const action = {
        href: link.getAttribute("href"),
        code: link.getAttribute("data-code") || "",
        key: link.getAttribute("data-key") || "",
        platformId: link.getAttribute("data-platform-id") || "",
        card: link.closest ? link.closest("article.card") : null,
      };
      if (!hasConsent()) {
        event.preventDefault();
        pendingAction = action;
        showNotice(link);
        return;
      }
      runCouponGoAction(action, true);
    });
  }

  function copyRaw(text, onDone, onFail) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallback());
    } else fallback();

    function fallback() {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); onDone(); } catch (_) { onFail(); }
      document.body.removeChild(area);
    }
  }

  function copyText(text, button) {
    copyRaw(
      text,
      () => {
        toast(`코드 ${text} 복사됨`);
        const old = button.getAttribute("aria-label");
        button.setAttribute("aria-label", "복사됨");
        button.classList.add("copied");
        button.innerHTML = ICON_CHECK;
        setTimeout(() => {
          button.setAttribute("aria-label", old || "코드 복사");
          button.classList.remove("copied");
          button.innerHTML = ICON_COPY;
        }, 1200);
      },
      () => toast("복사에 실패했습니다. 코드를 직접 선택해 주세요.")
    );
  }

  let toastTimer;
  function toast(message) {
    const node = $("toast");
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("show"), 1600);
  }

  /* ---------- 화면 전환 및 해시 URL 공유 ---------- */
  const VALID_SORTS = new Set(SORT_OPTIONS.map((s) => s.id));

  function routeFromHash() {
    const raw = (location.hash || "").replace(/^#/, "");
    const [path, queryStr = ""] = raw.split("?");
    const params = new URLSearchParams(queryStr);
    const q = (params.get("q") || "").trim().toLowerCase();
    const rawType = params.get("type") || "all";
    const type = rawType === "all" || TYPE_LABEL[rawType] ? rawType : "all";
    const rawPay = params.get("pay") || "all";
    const pay = type === "card" && (rawPay === "all" || PAY_FILTER_MAP.has(rawPay)) ? rawPay : "all";
    const rawPlat = params.get("platform") || "all";
    const platform = rawPlat === "all" || platformById.has(rawPlat) ? rawPlat : "all";
    const rawSort = params.get("sort") || "default";
    const sort = VALID_SORTS.has(rawSort) ? rawSort : "default";

    const guideMatch = path.match(/^\/guide(?:\/([a-z0-9_\-]+))?$/);
    if (guideMatch) {
      const pid = guideMatch[1] && platformById.has(guideMatch[1]) ? guideMatch[1] : null;
      return { view: "guide", zip: null, guidePlatform: pid, q, type: "all", pay: "all", platform: "all", sort: "default" };
    }
    const zipMatch = path.match(/^\/zip\/([a-z]+)$/);
    if (zipMatch && ZIP_META[zipMatch[1]]) {
      return { view: "list", zip: zipMatch[1], guidePlatform: null, q, type, pay, platform, sort };
    }
    if (path === "/saved") {
      return { view: "saved", zip: null, guidePlatform: null, q, type, pay, platform, sort };
    }
    if (path === "/all" || q) {
      return { view: "list", zip: null, guidePlatform: null, q, type, pay, platform, sort };
    }
    return { view: "home", zip: null, guidePlatform: null, q: "", type: "all", pay: "all", platform: "all", sort: "default" };
  }

  function buildHash() {
    if (state.view === "guide") {
      const base = state.guidePlatform ? `#/guide/${state.guidePlatform}` : "#/guide";
      return state.q && !state.guidePlatform ? `${base}?q=${encodeURIComponent(state.q)}` : base;
    }
    if (state.view === "home" && !state.q && !state.zip) return "#/";
    const base = state.view === "saved"
      ? "#/saved"
      : (state.zip ? `#/zip/${state.zip}` : "#/all");
    const params = new URLSearchParams();
    if (state.q) params.set("q", state.q);
    if (state.type && state.type !== "all") params.set("type", state.type);
    if (state.type === "card" && state.pay && state.pay !== "all") params.set("pay", state.pay);
    if (state.platform && state.platform !== "all") params.set("platform", state.platform);
    if (state.sort && state.sort !== "default") params.set("sort", state.sort);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }

  function syncUrl() {
    const next = buildHash();
    if (location.hash !== next) {
      try {
        history.replaceState(null, "", next);
      } catch (_) {
        location.hash = next;
      }
    }
  }

  function syncClearButton() {
    const btn = $("search-clear");
    if (btn) btn.hidden = !$("search").value;
  }

  function applyRoute() {
    const route = routeFromHash();
    state.view = route.view;
    state.zip = route.zip;
    state.guidePlatform = route.guidePlatform || null;
    state.type = route.type;
    state.pay = route.pay || "all";
    state.platform = route.platform;
    state.sort = route.sort;
    state.q = route.q;
    state.platformsExpanded = false;
    if (route.platform && route.platform !== "all") pushRecentPlatform(route.platform);
    $("search").value = route.q;
    syncClearButton();
    renderAll();
    if (route.view === "home" || route.view === "guide") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goHome() {
    state.view = "home";
    state.zip = null;
    state.q = "";
    state.type = "all";
    state.platform = "all";
    state.sort = "default";
    $("search").value = "";
    syncClearButton();
    if (location.hash && location.hash !== "#/") location.hash = "#/";
    else applyRoute();
  }

  /* ---------- 시작 ---------- */
  function initScrollTop() {
    const btn = $("scroll-top");
    if (!btn) return;
    const onScroll = () => { btn.hidden = window.scrollY < 420; };
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    onScroll();
  }

  function initHorizontalWheel() {
    for (const id of ["quick-keywords", "recent-platforms", "type-chips", "pay-chips", "platform-chips"]) {
      const box = $(id);
      if (!box) continue;
      box.addEventListener("wheel", (event) => {
        if (box.scrollWidth <= box.clientWidth) return;
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          box.scrollLeft += event.deltaY;
        }
      }, { passive: false });
    }
  }

  /* ---------- 실시간 검색 자동완성 드롭다운 ---------- */
  function closeSuggest() {
    const box = $("search-suggest");
    if (!box) return;
    box.hidden = true;
    suggestIndex = -1;
    $("search").setAttribute("aria-expanded", "false");
  }

  function selectPlatformFromSearch(meta, queryText) {
    pushRecentSearch(meta.name || queryText);
    pushRecentPlatform(meta.id);
    closeSuggest();
    $("search").value = "";
    syncClearButton();
    state.view = "list";
    state.zip = null;
    state.guidePlatform = null;
    state.q = "";
    state.type = "all";
    state.pay = "all";
    state.platform = meta.id;
    syncUrl();
    renderAll();
  }

  function submitSearchQuery(queryText) {
    const clean = String(queryText || "").trim();
    closeSuggest();
    $("search").value = clean;
    syncClearButton();
    if (!clean) {
      state.q = "";
      if (state.zip || state.view === "saved" || state.view === "guide") {
        syncUrl();
        renderAll();
      } else {
        goHome();
      }
      return;
    }
    pushRecentSearch(clean);
    state.q = clean.toLowerCase();
    state.type = "all";
    state.platform = "all";
    if (state.view === "guide") {
      state.guidePlatform = null;
    } else if (state.view === "home") {
      state.view = "list";
    }
    syncUrl();
    renderAll();
  }

  function renderSuggest() {
    const box = $("search-suggest");
    if (!box || !DATA) return;
    const raw = $("search").value.trim();
    const q = raw.toLowerCase();
    suggestIndex = -1;

    if (!q) {
      const sections = [];
      if (recentSearches.length) {
        const head = el("div", { class: "suggest-head" }, [
          el("span", { text: "최근 검색어" }),
          el("button", {
            class: "suggest-clear-all",
            type: "button",
            text: "전체 삭제",
            onmousedown: (e) => { e.preventDefault(); clearRecentSearches(); renderSuggest(); },
          }),
        ]);
        const list = el("div", { class: "suggest-recent-list" }, recentSearches.map((term) =>
          el("div", { class: "suggest-recent-item" }, [
            el("button", {
              class: "suggest-recent-btn",
              type: "button",
              text: term,
              onmousedown: (e) => { e.preventDefault(); submitSearchQuery(term); },
            }),
            el("button", {
              class: "suggest-recent-del",
              type: "button",
              "aria-label": `${term} 삭제`,
              text: "×",
              onmousedown: (e) => { e.preventDefault(); removeRecentSearch(term); renderSuggest(); },
            }),
          ])
        ));
        sections.push(el("div", { class: "suggest-sec" }, [head, list]));
      }

      const quickPlats = ["klook-promo-code", "trip-promo-code", "a-promo-code", "coup-code", "musinsa-promo-code", "kurly-promo-code"]
        .map((id) => platformById.get(id))
        .filter(Boolean);
      if (quickPlats.length) {
        sections.push(el("div", { class: "suggest-sec" }, [
          el("div", { class: "suggest-head" }, [el("span", { text: "자주 찾는 플랫폼" })]),
          el("div", { class: "suggest-pills" }, quickPlats.map((p) =>
            el("button", {
              class: "suggest-pill",
              type: "button",
              onmousedown: (e) => { e.preventDefault(); selectPlatformFromSearch(p); },
              children: [document.createTextNode(p.name), el("em", { text: nf(p.count) })],
            })
          )),
        ]));
      }

      if (!sections.length) {
        closeSuggest();
        return;
      }
      box.replaceChildren(...sections);
      box.hidden = false;
      $("search").setAttribute("aria-expanded", "true");
      return;
    }

    const words = q.split(/\s+/).filter(Boolean);
    const platHits = DATA.platforms
      .map((p) => ({ p, score: platformMatchScore(p, words) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || b.p.count - a.p.count)
      .slice(0, 6);

    const hasPlatHit = hasPlatformHitForQuery(q);
    const couponHits = DATA.coupons
      .map((c) => ({ c, score: couponMatchScore(c, q, hasPlatHit) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const sections = [];

    if (platHits.length) {
      sections.push(el("div", { class: "suggest-sec" }, [
        el("div", { class: "suggest-head" }, [el("span", { text: "플랫폼 바로가기" })]),
        ...platHits.map(({ p }) =>
          el("button", {
            class: "suggest-row",
            type: "button",
            role: "option",
            onmousedown: (e) => { e.preventDefault(); selectPlatformFromSearch(p, raw); },
          }, [
            el("span", { class: "suggest-plat-name", text: p.name }),
            el("span", { class: "suggest-plat-cat", text: zipLabel(zipOf(p)) }),
            el("span", { class: "suggest-plat-cnt", text: `쿠폰 ${nf(p.count)}개` }),
          ])
        ),
      ]));
    }

    const previewCoupons = couponHits.slice(0, 4);
    if (previewCoupons.length) {
      sections.push(el("div", { class: "suggest-sec" }, [
        el("div", { class: "suggest-head" }, [el("span", { text: "관련 쿠폰" })]),
        ...previewCoupons.map(({ c }) =>
          el("button", {
            class: "suggest-row suggest-coupon",
            type: "button",
            role: "option",
            onmousedown: (e) => {
              e.preventDefault();
              const meta = platformById.get(c.platform_id);
              if (meta) selectPlatformFromSearch(meta, raw);
              else submitSearchQuery(raw);
            },
          }, [
            el("span", { class: "suggest-c-plat", text: c.platform }),
            el("span", { class: "suggest-c-benefit", text: c.benefit }),
            c.code ? el("span", { class: "suggest-c-code", text: c.code }) : null,
          ])
        ),
      ]));
    }

    if (couponHits.length) {
      sections.push(
        el("button", {
          class: "suggest-all",
          type: "button",
          role: "option",
          onmousedown: (e) => { e.preventDefault(); submitSearchQuery(raw); },
          text: `‘${raw}’ 전체 검색 결과 ${nf(couponHits.length)}개 보기 ↵`,
        })
      );
    } else {
      sections.push(
        el("p", { class: "suggest-empty", text: `‘${raw}’에 맞는 플랫폼이나 쿠폰이 없습니다.` })
      );
    }

    box.replaceChildren(...sections);
    box.hidden = false;
    $("search").setAttribute("aria-expanded", "true");
  }

  function moveSuggestCursor(delta) {
    const box = $("search-suggest");
    if (!box || box.hidden) return false;
    const options = [...box.querySelectorAll('[role="option"]')];
    if (!options.length) return false;
    suggestIndex = (suggestIndex + delta + options.length) % options.length;
    options.forEach((opt, i) => opt.classList.toggle("active", i === suggestIndex));
    options[suggestIndex].scrollIntoView({ block: "nearest" });
    return true;
  }

  function boot(data) {
    NOW_KST = kstNow();
    favCoupons = loadSet(FAV_COUPONS_KEY);
    favPlatforms = loadSet(FAV_PLATFORMS_KEY);
    usedCoupons = loadUsedCoupons(NOW_KST.date);
    recentSearches = loadRecentSearches();
    recentPlatforms = loadRecentPlatforms();

    const activeCoupons = (data.coupons || [])
      .filter((c) => !isExpired(c, NOW_KST))
      .map((c) => {
        const aliases = (PLATFORM_ALIASES[c.platform_id] || []).join(" ");
        const pText = `${c.platform} ${aliases}`;
        const bText = [c.benefit, c.section, c.condition, c.code, TYPE_LABEL[c.type]]
          .filter(Boolean).join(" ");
        return {
          ...c,
          _key: couponKey(c),
          _pIdx: buildSearchIndex(pText),
          _bIdx: buildSearchIndex(bText),
        };
      });

    const countByPlatform = new Map();
    for (const c of activeCoupons) {
      countByPlatform.set(c.platform_id, (countByPlatform.get(c.platform_id) || 0) + 1);
    }

    const activePlatforms = (data.platforms || [])
      .filter((p) => countByPlatform.has(p.id))
      .map((p) => {
        const aliases = (PLATFORM_ALIASES[p.id] || []).join(" ");
        return {
          ...p,
          zip: p.zip || "deal",
          count: countByPlatform.get(p.id),
          _idx: buildSearchIndex(`${p.name} ${aliases}`),
        };
      })
      .sort((a, b) => platformRank(a.id) - platformRank(b.id) || b.count - a.count);

    DATA = {
      ...data,
      count: activeCoupons.length,
      coupons: activeCoupons,
      platforms: activePlatforms,
    };
    platformById = new Map(activePlatforms.map((p) => [p.id, p]));
    DATA.zips = ZIP_ORDER.map((key) => {
      const ps = activePlatforms.filter((p) => zipOf(p) === key);
      const ids = new Set(ps.map((p) => p.id));
      return {
        key,
        label: `${ZIP_META[key].keyword} 쿠폰`,
        platforms: ps.length,
        coupons: activeCoupons.filter((c) => ids.has(c.platform_id)).length,
      };
    });

    const stamp = formatDate(data.generated_at);
    $("updated").textContent = `업데이트 ${stamp}`;
    $("updated-foot").textContent = stamp;

    updateSavedBadge();
    initNotice();
    initScrollTop();
    initHorizontalWheel();
    applyRoute();

    let timer;
    const onSearch = (event) => {
      syncClearButton();
      renderSuggest();
      clearTimeout(timer);
      const value = event.target.value.trim().toLowerCase();
      timer = setTimeout(() => {
        state.q = value;
        state.type = "all";
        state.platform = "all";
        if (state.view === "guide") {
          state.guidePlatform = null;
          syncUrl();
          renderAll();
        } else if (value) {
          if (state.view === "home") state.view = "list";
          syncUrl();
          renderAll();
        } else if (state.zip || state.view === "saved") {
          syncUrl();
          renderAll();
        } else {
          goHome();
        }
      }, 140);
    };
    const searchInput = $("search");
    searchInput.addEventListener("input", onSearch);
    searchInput.addEventListener("focus", renderSuggest);
    searchInput.addEventListener("keydown", (event) => {
      if (event.isComposing) return;
      if (event.key === "ArrowDown") {
        if (moveSuggestCursor(1)) event.preventDefault();
      } else if (event.key === "ArrowUp") {
        if (moveSuggestCursor(-1)) event.preventDefault();
      } else if (event.key === "Enter") {
        const box = $("search-suggest");
        const active = box && !box.hidden ? box.querySelector('[role="option"].active') : null;
        if (active) {
          event.preventDefault();
          active.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
        } else {
          event.preventDefault();
          submitSearchQuery(searchInput.value);
          searchInput.blur();
        }
      } else if (event.key === "Escape") {
        closeSuggest();
        searchInput.blur();
      }
    });
    document.addEventListener("click", (event) => {
      const wrap = $("search-wrap");
      if (wrap && !wrap.contains(event.target)) closeSuggest();
    });

    $("search-clear").addEventListener("click", () => {
      searchInput.value = "";
      syncClearButton();
      state.q = "";
      state.type = "all";
      state.platform = "all";
      if (state.zip || state.view === "saved" || state.view === "guide") {
        syncUrl();
        renderAll();
      } else {
        goHome();
      }
      renderSuggest();
      searchInput.focus();
    });

    $("back-btn").addEventListener("click", goHome);
    $("guide-back-btn").addEventListener("click", () => {
      if (window.history.length > 1) window.history.back();
      else goHome();
    });

    $("all-btn").addEventListener("click", (event) => {
      event.preventDefault();
      $("search").value = "";
      syncClearButton();
      state.q = "";
      state.type = "all";
      state.platform = "all";
      state.sort = "default";
      state.view = "list";
      state.zip = null;
      if (location.hash === "#/all") renderAll();
      else location.hash = "#/all";
    });

    $("share-btn").addEventListener("click", () => {
      syncUrl();
      copyRaw(
        location.href,
        () => toast("현재 화면 링크가 복사되었어요"),
        () => toast("링크 복사에 실패했어요")
      );
    });

    window.addEventListener("hashchange", applyRoute);
  }

  initTheme();

  fetch("./data/coupons.json", { cache: "no-cache" })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(boot)
    .catch((err) => {
      $("updated").textContent = "데이터를 불러오지 못했습니다";
      $("status-dot").style.background = "#e0554d";
      $("home").hidden = true;
      $("results").hidden = false;
      $("content").replaceChildren(
        el("p", { class: "empty", text: `쿠폰 데이터를 불러오지 못했습니다 (${err.message}). 잠시 후 새로고침해 주세요.` })
      );
    });
})();
