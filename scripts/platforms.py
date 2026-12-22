# -*- coding: utf-8 -*-
"""수집 대상 플랫폼 목록과 분류 규칙.

각 항목: slug -> (표시 이름, 카테고리)
카테고리: shopping / travel / fashion
"""

BASE = "https://benefitshub.co.kr"

CATEGORY_LABELS = {
    "shopping": "쇼핑",
    "travel": "여행",
    "fashion": "패션",
}

# 카테고리 인덱스 페이지: 새 플랫폼 페이지를 자동 발견하는 데 사용한다.
CATEGORY_INDEXES = {
    "shopping": "promo-code",
    "travel": "travel-promo-code",
    "fashion": "fashion-coupon",
}

# 자동 발견에서 제외할 슬러그(플랫폼 페이지가 아니거나 국내 활용도가 낮은 니치 사이트)
EXCLUDE_SLUGS = {
    # 비플랫폼/표 없음
    "card_promo_code",
    "pay_code",
    "laptop-coupang",
    "apple-discount",
    "oliveyoung-sale",
    "skyscanner-coupon",
    "hotelscombined-promo-code",
    "emart-coupon",
    # 여행 (마이너·중복)
    "minda-coupon",
    "getyourguide-promo-code",
    "saily-promo-code",
    "airalo-esim-code",
    "traveloka-promo-code",
    "tripbtoz-promo-code",
    "rakuten-travel-promo-code",
    "ihg-promotion",
    "ttang-coupon",
    "ybtour-coupon",
    "waug-coupon",
    # 쇼핑·생활 (특수·비주류)
    "jomashop-promo-code",
    "lenovo-promo-code",
    "lego-promo-code",
    "lge-coupon",
    "ypbooks-coupon",
    "donquijote-coupon",
    "metree-promo-code",
    "club-clio-coupon",
    "jomalone-coupon",
    # 패션 (해외 명품 편집숍·니치 브랜드)
    "shopbop-promo-code",
    "cettire-promo-code",
    "mytheresa-promo-code",
    "24s-promo-code",
    "yoox-promo-code",
    "ssense-promo-code",
    "mrporter-promo-code",
    "farfetch-promo-code",
    "theoutnet-promo-code",
    "endclothing-promo-code",
    "fwrd-promo-code",
    "giglio-promo-code",
    "hbx-promo-code",
    "netaporter-promo-code",
    "arket-promo-code",
    "diesel-promo-code",
    "theory-promo-code",
    "swarovski-promo-code",
    "cider-promo-code",
    "aloyoga-promo-code",
}

PLATFORMS = {
    # 쇼핑·직구
    "coup-code": ("쿠팡", "shopping"),
    "a-promo-code": ("알리익스프레스", "shopping"),
    "temu-coupon-promo-code": ("테무", "shopping"),
    "amazon-promo-code": ("아마존", "shopping"),
    "11st-coupon": ("11번가", "shopping"),
    "gmarket-coupon": ("지마켓", "shopping"),
    "auction-coupon": ("옥션", "shopping"),
    "lotteon-coupon": ("롯데온", "shopping"),
    "kyobobook-coupon": ("교보문고", "shopping"),
    "yes24-coupon": ("예스24", "shopping"),
    "casetify-promo-code": ("케이스티파이", "shopping"),
    # 생활
    "coupangeats-coupon": ("쿠팡이츠", "shopping"),
    "kurly-promo-code": ("마켓컬리", "shopping"),
    "ohou-promo-code": ("오늘의집", "shopping"),
    "iherb-promo-code": ("아이허브", "shopping"),
    "myprotein-promo-code": ("마이프로틴", "shopping"),
    "cjmarket-coupon": ("CJ더마켓", "shopping"),
    "pulmuone-coupon": ("풀무원", "shopping"),
    "pet-friends-code": ("펫프렌즈", "shopping"),
    # 여행
    "trip-promo-code": ("트립닷컴", "travel"),
    "agoda-promo-code": ("아고다", "travel"),
    "hotels-promo-code": ("호텔스닷컴", "travel"),
    "booking-promo-code": ("부킹닷컴", "travel"),
    "expedia-promo-code": ("익스피디아", "travel"),
    "klook-promo-code": ("클룩", "travel"),
    "kkday-promo-code": ("KKday", "travel"),
    "myrealtrip-coupon": ("마이리얼트립", "travel"),
    "yanolja-promo-code": ("NOL(야놀자)", "travel"),
    "triple-promo-code": ("트리플", "travel"),
    "interparktour-coupon": ("인터파크투어", "travel"),
    "hanatour-coupon": ("하나투어", "travel"),
    "jejupass-promo-code": ("제주패스", "travel"),
    "socar-coupon": ("쏘카", "travel"),
    "usimsa-coupon": ("유심사", "travel"),
    # 패션
    "musinsa-promo-code": ("무신사", "fashion"),
    "zigzag-coupon": ("지그재그", "fashion"),
    "ably-coupon": ("에이블리", "fashion"),
    "wconcept-coupon": ("W컨셉", "fashion"),
    "kream-promo-code": ("크림", "fashion"),
    "nike-promo-code": ("나이키", "fashion"),
    "uniqlo-coupon": ("유니클로", "fashion"),
    "hm-promo-code": ("H&M", "fashion"),
    "cos-promo-code": ("COS", "fashion"),
    "crocs-coupon-code": ("크록스", "fashion"),
    "shein-promo-code": ("쉬인", "fashion"),
    "lululemon-promo-code": ("룰루레몬", "fashion"),
}

# 표의 첫 번째 열 머리글에 이 단어가 있으면 쿠폰 표로 본다.
COUPON_COLUMN_HINTS = ("코드", "쿠폰", "프로모션", "할인 세일", "할인행사")

# 두 번째 열 머리글이 이런 값이면 쿠폰 표가 아니다(상품 카테고리 색인 등).
BENEFIT_COLUMN_BLOCKLIST = ("쿠폰 최대 할인율",)

# 표 전체 머리글에 이 단어가 있으면 쿠폰 표가 아니다.
TABLE_BLOCKLIST = (
    "수수료",
    "배송비",
    "관세",
    "결제 수단",
    "결제수단",
    "통화",
    "카드 모음",
    "구분",
    "가격",
    "환율",
)

TYPE_LABELS = {
    "signup": "신규·첫구매",
    "card": "카드·간편결제",
    "member": "멤버십·대상자 전용",
    "code": "코드 입력형",
    "link": "전용 링크형",
}

# 유형 판별 키워드(앞에 있는 유형이 우선)
TYPE_KEYWORDS = {
    "card": (
        "카드", "VISA", "비자카드", "마스터", "MASTER", "AMEX", "아멕스",
        "카카오페이", "네이버페이", "페이코", "토스페이", "삼성페이", "애플페이",
        "간편결제", "간편 결제", "무이자", "할부",
    ),
    "member": (
        "멤버십", "와우", "프라임", "등급", "전용", "대상", "인플루언서",
        "기자단", "학생", "교사", "생일", "VIP", "골드", "실버", "채널추가",
        "채널 추가", "앱 전용", "구독", "사장님", "크리에이터", "파트너",
    ),
    "signup": (
        "신규", "첫구매", "첫 구매", "첫주문", "첫 주문", "회원가입", "가입",
        "웰컴", "추천인", "초대", "신규회원", "첫결제", "첫 결제", "첫예약",
    ),
}

# 유형별 기본 적용 방법(플랫폼 페이지에서 사용법을 찾지 못했을 때)
DEFAULT_APPLY = {
    "code": "결제 화면의 프로모션 코드 입력란에 코드를 입력하고 적용",
    "link": "전용 링크로 접속해 쿠폰을 받은 뒤 결제",
    "card": "해당 카드·간편결제로 결제하면 자동 적용",
    "signup": "신규 가입 후 쿠폰함에서 확인하고 결제 시 적용",
    "member": "해당 멤버십·조건을 충족한 뒤 쿠폰함에서 확인하고 결제 시 적용",
}

# ---------------------------------------------------------------------------
# 4대 모음ZIP: 첫 화면에서 보여 주는 묶음. 모든 플랫폼이 정확히 한 곳에 들어간다.
#   travel  - 항공·숙소·투어·교통·이심
#   deal    - 종합 쇼핑·해외 직구
#   living  - 식품·배달·리빙·건강
#   fashion - 의류·잡화·스포츠
# ---------------------------------------------------------------------------

ZIP_LABELS = {
    "travel": "여행 쿠폰",
    "deal": "쇼핑·직구 쿠폰",
    "living": "생활 쿠폰",
    "fashion": "패션 쿠폰",
}

ZIP_ORDER = ("travel", "deal", "living", "fashion")

ZIP_OF = {
    # 여행
    "trip-promo-code": "travel",
    "kkday-promo-code": "travel",
    "klook-promo-code": "travel",
    "yanolja-promo-code": "travel",
    "myrealtrip-coupon": "travel",
    "agoda-promo-code": "travel",
    "triple-promo-code": "travel",
    "hotels-promo-code": "travel",
    "jejupass-promo-code": "travel",
    "interparktour-coupon": "travel",
    "booking-promo-code": "travel",
    "hanatour-coupon": "travel",
    "socar-coupon": "travel",
    "usimsa-coupon": "travel",
    "expedia-promo-code": "travel",
    # 쇼핑·직구
    "coup-code": "deal",
    "a-promo-code": "deal",
    "temu-coupon-promo-code": "deal",
    "amazon-promo-code": "deal",
    "11st-coupon": "deal",
    "gmarket-coupon": "deal",
    "auction-coupon": "deal",
    "lotteon-coupon": "deal",
    "kyobobook-coupon": "deal",
    "yes24-coupon": "deal",
    "casetify-promo-code": "deal",
    # 생활
    "coupangeats-coupon": "living",
    "kurly-promo-code": "living",
    "ohou-promo-code": "living",
    "iherb-promo-code": "living",
    "myprotein-promo-code": "living",
    "cjmarket-coupon": "living",
    "pulmuone-coupon": "living",
    "pet-friends-code": "living",
    # 패션
    "musinsa-promo-code": "fashion",
    "zigzag-coupon": "fashion",
    "ably-coupon": "fashion",
    "wconcept-coupon": "fashion",
    "kream-promo-code": "fashion",
    "nike-promo-code": "fashion",
    "uniqlo-coupon": "fashion",
    "hm-promo-code": "fashion",
    "cos-promo-code": "fashion",
    "crocs-coupon-code": "fashion",
    "shein-promo-code": "fashion",
    "lululemon-promo-code": "fashion",
}

# 새로 발견된 플랫폼은 카테고리 기본값으로 배정한다.
DEFAULT_ZIP_BY_CATEGORY = {"travel": "travel", "fashion": "fashion", "shopping": "deal"}

# 국내 사용자 규모·대중성 기준 인기순(앞에 있을수록 상단 노출)
POPULARITY_ORDER = (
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
)
POPULARITY_RANK = {slug: idx for idx, slug in enumerate(POPULARITY_ORDER)}


def popularity_rank(slug: str) -> int:
    return POPULARITY_RANK.get(slug, len(POPULARITY_ORDER))


def zip_for(slug: str, category: str = "shopping") -> str:
    return ZIP_OF.get(slug) or DEFAULT_ZIP_BY_CATEGORY.get(category, "deal")
