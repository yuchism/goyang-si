# 일격필살 이조이 — 스승 SD(개그판) 시트 1장
- status: brief
- mode: needs-review
- office: ready
- brief: assets/briefs/joy/sheet-master-sd-brief.md
- assets: assets/briefs/joy/sheet-master-sd.png (새로, git 추적)
- 출처: 회의 2026-12-01 — 주인: "스승도 (개그캐가) 있었으면". 스승 시트(`manhwa-joy-sheet-master`)가 main에 들어온 뒤 연다.

> **검수·사람 확인:** `(사람)` 항목은 사람 검수에서 주인이 본다. 구현 중에 질문으로 묻지 않는다.

## 범위
- `sheet-master-sd-brief.md`의 그림 요청대로 스승 SD 시트 1장을 그려 `assets/briefs/joy/sheet-master-sd.png`로 둔다. 지시서를 새로 쓰거나 고치지 않는다(오타·모순은 summary에).
- 원고·만화방 코드·뷰어는 건드리지 않는다.

## 그림 요청 (1장)
- 경로 `assets/briefs/joy/sheet-master-sd.png`, 크기 1536×1024(가로).
- prompt = `sheet-master-sd-brief.md`의 "그림 요청" 덩어리 그대로.
- image_common = "참고 그림 `sheet-master.png`·`sheet-master-modern.png`·`sheet-b.png`·`sheet-modern.png`(모두 `assets/briefs/joy/`)를 먼저 열어 본다. 화풍은 sheet-b.png 아래 줄의 SD와 같게. 글자는 제목과 짧은 영어 이름표만."

## 요구사항
- [ ] 그림 1장 요청 → 그림 검수(`sheet-master-sd-brief.md` "검수 볼 것") → `assets/briefs/joy/sheet-master-sd.png`
- [ ] `GUIDE.md` 1장 재료 표에 스승 SD 시트 줄 추가
- [ ] summary 끝에 한 줄: 그림 검수 회차 · 남은 걱정(SD 비율·초승달 위치·지팡이/폴)

## 확인
- [ ] `node tools/check_structure.mjs` 통과
- [ ] (사람) SD 조이 옆에 세웠을 때 같은 만화의 인물로 보이는지, 무섭지 않고 짓궂은지

<!-- office:verify
- node tools/check_structure.mjs
-->

## 메모
- 2026-12-01 지시서 작성(Claude, 주인 회의). 스승 시트 2장이 main에 들어오면 `- office: ready` 줄을 머리에 넣어 연다.
- 2026-12-01 스승 시트 2장(초승달 편집본) main에 들어옴 → `- office: ready`.
- 2026-12-01 그림 1장 들어옴(그림 검수 3회차 통과) → `sheet-master-sd.png` 원본 그대로(1536×1024) 두고 GUIDE 1장 재료 표에 줄 추가.
