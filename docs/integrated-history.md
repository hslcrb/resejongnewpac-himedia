# Integrated development history / 통합 개발기 / 統合開発記録

## KO
### 관람 준비의 정보 구조
홈 소스는 카탈로그, 날짜별 프로그램 탐색, 예매 선택, 방문 안내를 연결한다. 방문 안내에는 교통·주차, 공간·좌석, 접근성 서비스가 별도 경로로 선언된다. 이는 코드에서 직접 확인한 구조이며 실제 링크 동작이나 대관 여정의 완성은 아직 검증하지 않았다. [E1]

### 포스터의 차별화
2026-12-02 커밋의 기록은 15개 중 14개 프로그램에 포스터가 없었던 문제를 설명한다. 공식 이미지 우선순위를 유지하면서 편집용 그래픽을 추가했다는 당시 기록이며, 변경 파일 목록에는 WebP 자산이 존재한다. 실제 이미지의 외관·권리·렌더링은 미검증이다. [E2]

### 구현과 한계
Next.js 정적 export와 기존 디자인 시스템 준비 스크립트를 확인했다. 이번 개발기는 단일 Markdown에서 TSX를 생성하는 별도 페이지로 설계한다. 전체 이력, 빌드, 접근성 및 배포 성공을 주장하지 않는다. [E3]

## EN
### Information architecture for planning a visit
The home source connects the catalog, date-based discovery, booking selection and visitor guidance. Separate paths are declared for transport and parking, venues and seating, and accessibility services. This is directly observed code structure; link behavior and the complete venue-hire journey remain unverified. [E1]

### Distinct program artwork
A record in the 2026-12-02 commit describes missing posters for 14 of 15 programs. It reports adding editorial graphics while preserving official-image priority, and the changed-file list includes WebP assets. Actual appearance, rights and rendering remain unverified. [E2]

### Implementation and limits
Next.js static export and the existing design-system preparation script were inspected. This history is designed as a separate page generated from one Markdown source into TSX. No claim is made of complete history coverage, build success, accessibility or deployment. [E3]

## JA
### 来館準備の情報設計
ホームのソースはカタログ、日付別の公演検索、予約選択、来館案内を結び付ける。交通・駐車場、施設・座席、アクセシビリティサービスには個別の経路が宣言されている。コードで直接確認した構造であり、リンクの動作と施設貸出の全体的な利用経路は未検証である。[E1]

### 公演画像の差別化
2026-12-02のコミット内の記録では15件中14件の公演にポスターがなかった問題が説明されている。公式画像の優先順位を保ちながら編集用画像を追加したと記録され、変更ファイルにはWebP素材が含まれる。実際の外観、権利、描画は未検証である。[E2]

### 実装と制約
Next.jsの静的エクスポートと既存のデザインシステム準備スクリプトを確認した。本記録は単一のMarkdownからTSXを生成する独立ページとして設計する。全履歴の網羅、ビルド成功、アクセシビリティ、公開を達成したとは主張しない。[E3]

## Evidence
- E1: app/page.tsx blob 82a21e5556e4de14aeb20cccd986e381bbe012df (lines 1–70).
- E2: https://github.com/hslcrb/resejongnewpac-himedia/commit/0b5827ecbd4b39159f75b8fee7012c9d4b984174 — documentation patch and asset filenames, not visual inspection.
- E3: package.json blob dacd730dc61b49b89cebec721dd1698dcaa3be0f; next.config.mjs blob a9b81e6710f037d48eaba9a222420887b3e1c4e8; scripts/prepare-design-system.ts blob 34a6984d9db810ba4df59a5fd8517263d9ec5e73.
