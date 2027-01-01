# Shap Blue

거짓 없는 진짜 쿠폰(첫구매·신규, 카드·간편결제, 멤버십·대상자 전용, 코드 입력형, 공식 혜택 링크)만 모아
플랫폼별 · 유형별로 정리한 정적 웹 & **앱인토스(Apps in Toss) WebView 미니앱**입니다.

- 로그인·회원가입·개인정보 수집 없음. 접속하면 바로 목록이 보입니다.
- 첫 화면은 **4대 모음ZIP**(여행 / 쇼핑·직구 / 생활 / 패션) 카드로 시작하고, 카드를 누르면 그 묶음의 쿠폰 목록이 열립니다.
- 각 쿠폰은 **할인 혜택 / 적용 방법 / 사용 기한**을 함께 표시합니다.
  사용 기한이 정해지지 않은 상시 쿠폰은 `무기한`으로 표시하고, 기한이 지난 쿠폰은 KST 기준으로 자동 숨김·정리됩니다. 마감 7일 이내 쿠폰에는 `오늘 마감` / `D-N` 배지를 띄웁니다.
- 금액 표기는 한국 `원` 하나로 통일합니다. 해외 사이트의 외화 금액은 `scripts/currency.py` 가 기준 환율로 환산해 `약 14,000원` 처럼 적습니다.
- **앱인토스(Apps in Toss) 비게임 출시 가이드 준수**:
  - `@apps-in-toss/web-framework` v3 (`apps-in-toss.config.ts`) 연동
  - 라이트 모드 전용, 핀치 줌 비활성화, 진입 시 자동 모달/바텀시트 제거
  - 외부 이동은 공식 HTTPS 플랫폼 주소만 허용하며 `Device.openURL` 로 안전하게 열림
  - 클립보드 복사는 `Clipboard.setText`, 공유는 `intoss://` 딥링크(`Share.createLink` + `Share.sendMessage`) 사용
  - 토스 네비게이션 바 중복 방지 및 시스템 뒤로가기(`backEvent` / `closeView`) 대응

## 구조

```text
index.html                  화면 (정적 웹 & Vite 진입점)
styles.css                  스타일 (라이트 모드 전용 · 앱인토스 레이아웃 대응)
app.js                      필터·검색·복사·라우팅
src/toss-bridge.ts          앱인토스 SDK v3 브리지 (Clipboard, Device.openURL, Share, backEvent)
apps-in-toss.config.ts      앱인토스 WebView 미니앱 설정 (appName, webView, navigationBar, permissions)
vite.config.ts              앱인토스 배포 번들(dist/) 빌드 설정
data/catalog.json           Shap Blue 자체 관리 공식 쿠폰 카탈로그
data/curated.json           대표 조건부 쿠폰 직접 큐레이션 항목
data/coupons.json           검증·빌드된 최종 쿠폰 데이터
scripts/update_coupons.py   자체 카탈로그 빌드 및 앱인토스 정책 검증 스크립트
scripts/platforms.py        플랫폼 목록·분류 규칙, 4대 모음ZIP 배정(ZIP_OF)
scripts/currency.py         외화→원 환산·정규화
scripts/official_urls.py    각 플랫폼 공식 HTTPS 주소 목록
assets/zip-*.webp|png       모음ZIP 카드 일러스트
.github/workflows/update-coupons.yml   정기 만료 정리 및 정책 검증 워크플로우
```

## 자체 데이터 관리 및 정기 갱신

`data/catalog.json` 및 `data/curated.json` 에서 쿠폰을 자체 관리하며, 제3자 사이트 스크래핑이나 제휴 단축 링크를 사용하지 않습니다.

1. `python3 scripts/update_coupons.py` 가 만료된 쿠폰(KST 기준)을 자동 제거하고 외화 환산·공식 HTTPS 링크 정규화를 거쳐 `data/coupons.json` 을 생성합니다.
2. `python3 scripts/update_coupons.py --check` 가 필수 항목, 외화 잔존, 제3자 제휴/단축 도메인, 앱 설치 유도 문구, 비공식 URL 여부를 검증합니다.
3. GitHub Actions 워크플로우가 매달 1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 30일 오전 10시(KST)에 만료 항목을 자동 정리합니다.

## 로컬 실행 및 앱인토스 빌드

```bash
# 1) 데이터 빌드 및 정책 검증
python3 scripts/update_coupons.py
python3 scripts/update_coupons.py --check

# 2) 의존성 설치 및 로컬 개발 서버
npm install
npm run dev

# 3) 앱인토스(.ait) 번들 빌드 (apps-in-toss.config.ts 의 appName 을 콘솔 등록값과 맞추세요)
npm run ait:build

# 4) 앱인토스 콘솔 배포 (API 키 등록 후)
npm run ait:deploy
```

## 주의

표시된 혜택·기한은 각 플랫폼 사정에 따라 바뀔 수 있습니다. 결제 전 해당 공식 사이트에서 다시 확인하세요.

## 저작권 (Copyright)

© 2027 Shap Blue (`gubin0425k-a11y`). All rights reserved.

본 레포지토리의 소스코드, UI/UX 디자인, 브랜드명(`Shap Blue`), 로고 및 아이콘은 저작권법에 의해 보호됩니다. 저작권자의 사전 서면 동의 없이 무단 복제·수정·재배포·상업적 이용을 금지합니다. 자세한 내용은 [LICENSE](./LICENSE) 파일을 참고하세요.
