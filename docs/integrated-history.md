# Integrated development history / 통합 개발기 / 統合開発記録

## KO
### 관람 준비의 정보 구조
홈 소스는 카탈로그, 날짜별 프로그램 탐색, 예매 선택, 방문 안내를 연결한다. 교통·주차, 공간·좌석, 접근성 서비스가 별도 경로로 선언된다. 실제 링크 동작과 대관 여정의 완성은 미검증이다. [E1]
### 루트 정본과 회귀 복구
2026-11-26의 루트 통합 기록은 v5 하위 앱을 루트로 옮기는 결정과 실행 계약의 변화를 보여준다. 이후 프로그램 그리드의 최소 너비와 반응형 열, 방문 사진·소개 레이아웃, 소식 목록의 grid 표시가 복구됐다. CSS 변경의 의미를 확인했지만 전체 화면 재현은 하지 못했다. [E2] [E3] [E4] [E5]
### 포스터의 차별화
2026-12-02의 개발 기록은 15개 중 14개 프로그램의 포스터 누락을 설명한다. 이번 조사에서 14개 WebP 원본의 시각적 차이를 직접 확인했다. 코드는 기존 이미지가 있으면 보존하고 지정된 ID에만 편집 그래픽과 대체 텍스트를 연결한다. 공식 홍보물로 간주하지 않으며 권리와 실제 카드 렌더는 별도 검증 대상이다. [E6]
### 디자인 시스템과 검증의 경계
Next.js 정적 export의 준비 단계에 단일 Markdown 기반 생성기를 연결했다. 기존 SiteShell의 main 안에서 공용 텍스트·표면·링크 컴포넌트를 사용하며, 언어와 근거 탐색을 제공하도록 설계했다. 원본 전체 checkout과 전체 제품 빌드, 모든 역사적 diff, 실제 제품 접근성·배포는 검증되지 않았다. [E7] [E8]

## EN
### Information architecture for planning a visit
The home source connects the catalog, date-based discovery, booking selection and visitor guidance. Transport and parking, venues and seating, and accessibility services have separate declared routes. Link behavior and the complete venue-hire journey remain unverified. [E1]
### Canonical root and regression recovery
The root consolidation record dated 2026-11-26 shows the decision to move the v5 app to the root and the resulting execution contract. Subsequent changes restore minimum widths and responsive columns for the program grid, the visit photo and identity layout, and grid display for news rows. The CSS changes were inspected, but the complete screens were not reproduced. [E2] [E3] [E4] [E5]
### Distinct program artwork
The 2026-12-02 development record describes missing posters for 14 of 15 programs. This review directly inspected the visual differences among the 14 original WebP files. Code preserves existing imagery and adds editorial graphics and alt text only to mapped IDs. These are not treated as official publicity; rights and actual card rendering require separate verification. [E6]
### Design system and verification boundaries
A generator based on one Markdown source is connected to Next.js static-export preparation. The page is designed to use shared text, surface and link components inside the existing SiteShell main landmark and provide language and evidence navigation. A full checkout, complete product build, all historical diffs, actual product accessibility and deployment remain unverified. [E7] [E8]

## JA
### 来館準備の情報設計
ホームのソースはカタログ、日付別の公演検索、予約選択、来館案内を結び付ける。交通・駐車場、施設・座席、アクセシビリティサービスには個別の経路が宣言されている。リンクの動作と施設貸出の全体的な利用経路は未検証である。[E1]
### ルートの正本化と回帰の修復
2026-11-26のルート統合記録はv5のアプリをルートに移す決定と実行契約の変更を示す。その後、公演グリッドの最小幅とレスポンシブ列、来館写真と施設紹介の配置、ニュース行のgrid表示が復元された。CSSの変更を確認したが、画面全体は再現していない。[E2] [E3] [E4] [E5]
### 公演画像の差別化
2026-12-02の開発記録では15件中14件の公演にポスターがなかった問題が説明されている。今回は14個のWebP原本の視覚的な違いを直接確認した。コードは既存画像を保持し、指定IDに限り編集用画像と代替テキストを追加する。公式広報物とは扱わず、権利と実際のカード描画は別途検証する必要がある。[E6]
### デザインシステムと検証範囲
単一Markdownを原本とする生成器をNext.jsの静的エクスポート準備に接続した。既存SiteShellのmain内で共通のテキスト・表面・リンクを使い、言語と根拠のナビゲーションを提供する設計である。完全なチェックアウト、製品全体のビルド、全履歴の差分、実製品のアクセシビリティと公開は未検証である。[E7] [E8]

## Evidence
- E1: https://github.com/hslcrb/resejongnewpac-himedia/blob/0b5827ecbd4b39159f75b8fee7012c9d4b984174/app/page.tsx | Home imports and visit declarations
- E2: https://github.com/hslcrb/resejongnewpac-himedia/commit/f4a3b76ad966b2b5dd48438fc0fb5856341c0ded | Root consolidation; README patch, first file page only
- E3: https://github.com/hslcrb/resejongnewpac-himedia/commit/106c212c81bfd6605b14aa3141a360d5d6bad2b8 | Program grid restoration
- E4: https://github.com/hslcrb/resejongnewpac-himedia/commit/cf8f1a63ff14764c7b92e2a0d66cac3cff572754 | Visit and identity layout restoration
- E5: https://github.com/hslcrb/resejongnewpac-himedia/commit/5335383b8266796005aa0e24cc17c599aa0a233c | News grid restoration
- E6: https://github.com/hslcrb/resejongnewpac-himedia/commit/0b5827ecbd4b39159f75b8fee7012c9d4b984174 | Artwork change and source evidence; 14 originals directly viewed
- E7: https://github.com/hslcrb/resejongnewpac-himedia/blob/0b5827ecbd4b39159f75b8fee7012c9d4b984174/components/SiteShell.tsx | Shared main landmark and skip link
- E8: https://github.com/hslcrb/resejongnewpac-himedia/blob/0b5827ecbd4b39159f75b8fee7012c9d4b984174/scripts/prepare-design-system.ts | Existing build preparation contract
