# 일격필살 이조이 3화 「검은 달」 — 장 그림 4장 → 회차
- status: implemented
- mode: needs-review
- office: ready
- brief: assets/briefs/joy/03-brief.md
- assets: assets/manhwa/joy/3/01.png ~ 04.png (새로, git 무시) · web/manhwa/joy/ (build_manhwa.py가 만듦)
- 출처: 회의 2026-12-01 — 주인: 3화는 진지판·고전 복식, 라이벌(원래 스승)의 등장, 고전 스승의 잔인함과 악함을 드러내는 화 · 1화 미사일을 쏘게 한 장본인 · 끝은 조이 "귀찮아…". 시나리오 goyang-hq `manhwa/joy/3-scenario.md`

> **검수·사람 확인:** `(사람)` 항목은 사람 검수에서 주인이 본다. 구현 중에 질문으로 묻지 않는다.

## 범위
- `03-brief.md`의 장 4개를 그림으로 받아 3화를 만든다. 지시서를 새로 쓰거나 고치지 않는다(오타·모순은 summary에).
- 웹툰 규칙은 `assets/briefs/joy/GUIDE.md`(스승·볼 무늬 규칙·"쿵" 예외 포함). 작품 등록·표지·뷰어 코드는 건드리지 않는다.

## 그림 요청 (4장)
- 경로 `assets/manhwa/joy/3/01.png` ~ `04.png`, 크기 1024×1536(세로 2:3).
- 장마다 prompt = `03-brief.md`의 그 장 덩어리 그대로 + 같은 문서 "이 화 공통" 절.
- image_common = `GUIDE.md` 5장 진지판 화풍 블록 그대로 + "인물은 `sheet-master.png`(스승: 지팡이, 오른쪽 볼 검은 초승달)와 `sheet-a.png`(조이: 왼쪽 볼 파란 별)를 먼저 열어 보고 그대로, 화풍은 `cover-key.png`. 1화와 같은 장면은 `ref-ep1-control-room.png`·`ref-ep1-launch.png`·`ref-ep1-sky-cut.png`, 엔딩은 `ending-master.png`를 열어 맞춘다(모두 `assets/briefs/joy/`)" + 4장 페이지 규격(바깥 테두리·위아래 여백 없음, 지시서에 적힌 글자만 정확히, 한국어만).
- **그림 검수:** 동작의 세부(지팡이 각도, 먼지 모양 같은)는 취향 차이로 보고 다시 그리게 하지 않는다. 다시 그리는 것은 인물이 다르거나(초승달·별 위치 포함), 글자가 틀리거나, 금지 사항(국기·폭발·피·칼 든 스승)이 있을 때만.
- 회차 만들기: `python3 tools/build_manhwa.py joy 3 --open 2026-12-15 --title "검은 달"` → `python3 tools/build_manhwa.py joy --check`. 공개일 2026-12-15(화).

## 요구사항
- [ ] 그림 4장 요청 → 그림 검수 → `assets/manhwa/joy/3/01~04.png`
- [ ] 3화 만들기(공개일 2026-12-15, 제목 「검은 달」), `web/manhwa/joy/episodes.json`에 등록
- [ ] summary 끝에 장마다 한 줄: 그림 검수 회차 · 남은 걱정(스승 얼굴·초승달·지팡이·1화 장면과 맞는지·엔딩 구도·글자)

## 확인
- [ ] `node tools/check_structure.mjs` · `python3 tools/build_manhwa.py joy --check` · `python3 tools/build_manhwa.py csf --check` 통과
- [ ] (사람) 폰 화면 모드로 「일격필살 이조이」 목록 → 3화 끝까지 → 「만화방으로」
- [ ] (사람) 스승이 시트와 같은 인물(오른쪽 볼 검은 초승달, 지팡이, 칼 없음)이고 차갑고 잔인해 보이는지, 03장 컷2 얼굴이 드러나는 장면이 살아 있는지
- [ ] (사람) 상황실·빛줄기·갈라진 하늘이 1화와 같은 장면으로 이어 보이는지, 04장이 ending-master.png와 같은 나무·구도인지
- [ ] (사람) 국기·실제 나라 모양·폭발·피 없음, 말풍선·캡션·"쿵" 글자가 지시서와 같음

<!-- office:verify
- node tools/check_structure.mjs
- python3 tools/build_manhwa.py joy --check
- python3 tools/build_manhwa.py csf --check
-->

## 메모
- 2026-12-01 지시서 작성(Claude, 주인 회의). 주인 확인("넵") 받고 `- office: ready`.
- 2026-12-01 그림 4장 받음(그림 검수 통과, 1회) → 3화 이름 `u4cac`, 공개일 2026-12-15, 조각 4개. 검수 지적 "01장 캡션·삿갓이 맨 위 1/10에 걸림" → 다시 그리지 않고 원본은 `assets/manhwa/joy/3/raw/01.png`로 두고, `01.png`는 컷1 맨 위 20px 하늘 띠를 뒤집어 이어 붙여(가로 어긋냄·살짝 흐림) 180px로 채워 컷 안 내용을 160px 아래로 내림(1024×1536 → 1024×1696, 1/10 선 약 170px, 캡션 상자 위끝 약 182px). 2화처럼 늘이기만 하면 세로 줄무늬가 보여 이렇게 함. 검사 셋 통과.
