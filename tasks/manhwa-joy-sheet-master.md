# 일격필살 이조이 — 스승(라이벌) 캐릭터 시트 2장 (고전 · 현대)
- status: brief
- mode: needs-review
- office: ready 2
- brief: assets/briefs/joy/sheet-master-brief.md
- assets: assets/briefs/joy/sheet-master.png · assets/briefs/joy/sheet-master-modern.png (새로, git 추적)
- 출처: 회의 2026-12-01 — 주인: 3화는 진지판·고전 복식, 라이벌 등장. 라이벌은 원래 스승 · 조이의 검은 원래 악에서 출발했지만 조이의 선함으로 세상을 좋은 쪽으로 바꾸고 있다 · 스승은 크게 휘두르지 않는다 — 고전은 칼 대신 지팡이로 땅을 "쿵"(주인: 칼날막이 "차착"은 어색해서 바꿈) · 현대의 스승은 빨간 등산조끼에 등산 폴, 폴로 "샤샥", 흰머리에 얼굴은 말끔 · 현대편은 사소한 복수를 좋아하는 짓궂은 흰머리 아저씨, 고전편(3화)은 잔인함과 악함을 드러내는 장본인.

> **검수·사람 확인:** `(사람)` 항목은 사람 검수에서 주인이 본다. 구현 중에 질문으로 묻지 않는다.

## 범위
- `sheet-master-brief.md`의 그림 요청 두 개대로 스승 캐릭터 시트 2장을 그린다: 고전 `sheet-master.png`, 현대 `sheet-master-modern.png`. **고전을 먼저** 그리고 검수 통과한 뒤, 그 그림을 참고로 현대를 그린다. 지시서를 새로 쓰거나 고치지 않는다(오타·모순은 summary에).
- 3화 원고·만화방 코드·뷰어는 건드리지 않는다(3화는 시트 확정 뒤 따로 티켓).

## 그림 요청 (2장, 두 번에 나눠)
- 1차: `assets/briefs/joy/sheet-master.png`, 1536×1024(가로). prompt = `sheet-master-brief.md`의 "그림 요청"(고전) 덩어리 그대로.
- 2차(1차 검수 통과 뒤): `assets/briefs/joy/sheet-master-modern.png`, 1536×1024(가로). prompt = "그림 요청 2 — 현대 복식" 덩어리 그대로. 참고 그림에 `sheet-master.png`·`sheet-modern.png` 추가.
- image_common = "참고 그림 `assets/briefs/joy/sheet-a.png`·`assets/briefs/joy/master-flashback-ref.png`를 먼저 열어 본다. 화풍은 sheet-a.png와 같게. 글자는 MASTER와 짧은 영어 이름표만."

## 요구사항
- [ ] 고전 시트 요청 → 그림 검수(`sheet-master-brief.md` "검수 볼 것") → `assets/briefs/joy/sheet-master.png`
- [ ] 현대 시트 요청(고전 시트 참고) → 그림 검수 → `assets/briefs/joy/sheet-master-modern.png`
- [ ] `GUIDE.md` 1장 재료 표의 스승 시트 줄에서 "(시트 티켓 진행 중)"을 지우고, 현대 시트 줄 추가
- [ ] summary 끝에 시트마다 한 줄: 그림 검수 회차 · 남은 걱정(머리 모양·별 위치·검은 술·"쿵"/"샤샥" 칸·현대에서 같은 사람으로 보이는지)

## 확인
- [ ] `node tools/check_structure.mjs` 통과
- [ ] (사람) 1화 회상 속 그 스승으로 보이는지, 고전은 차갑고 잔인하게·현대는 짓궂은 아저씨로 갈리는지, 조이와 반대되는 색인데 같은 문파로 보이는지
- [ ] (사람) 지팡이 "쿵" 칸이 작은 동작인데 무서운지, 어린 조이 두 모습(검은 별·파란 별)이 조이로 보이는지
- [ ] (사람) 현대 시트의 등산복 스승이 고전 시트와 같은 사람으로 보이는지, 흰머리에 말끔한 얼굴, 등산 폴 "샤샥"

<!-- office:verify
- node tools/check_structure.mjs
-->

## 메모
- 2026-12-01 지시서 작성(Claude, 주인 회의). 주인이 "너가 해줘" — 시트를 하네스로 그리기로. `- office: ready`.
- 2026-12-01 다시 엶(`ready 2`): 첫 판(#63)은 칼날막이 "차착" 칸에서 그림 검수가 4번 다시 그리게 해 막힘 → #63은 주인이 손으로 끝냄(03:15 UTC, 이 지시서 커밋보다 늦어 하네스가 못 열었음 → 이 줄 커밋으로 다시 훑게 함). 주인이 기술을 지팡이 "쿵"으로 바꿈.
- 2026-12-01 현대 복식 추가(주인): 등산복·등산 폴·"샤샥"·흰머리에 말끔한 얼굴. 같은 티켓에 시트 한 장 더.
- `master-flashback-ref.png`는 1화 02장 컷3을 잘라 둔 것(원고 `assets/manhwa/joy/1/`은 git 무시라 일꾼이 못 봐서).
