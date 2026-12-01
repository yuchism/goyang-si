# 일격필살 이조이 4화 「두루마리 휴지」 — 장 그림 4장 → 회차
- status: implemented
- mode: needs-review
- office: ready
- brief: assets/briefs/joy/04-brief.md
- assets: assets/manhwa/joy/4/01.png ~ 04.png (새로, git 무시) · web/manhwa/joy/ (build_manhwa.py가 만듦)
- 출처: 회의 2026-12-01 — 주인: 도둑이 스승과 조이의 지갑을 훔침 → 꼬르륵 → 조이는 먹을 것, 스승은 폴로 "쿠쿵" 뒤 두루마리 휴지 → 도둑은 화장실로. 현대편의 둘은 친하다. 시나리오 goyang-hq `manhwa/joy/4-scenario.md`

> **검수·사람 확인:** `(사람)` 항목은 사람 검수에서 주인이 본다. 구현 중에 질문으로 묻지 않는다.

## 범위
- `04-brief.md`의 장 4개를 그림으로 받아 4화를 만든다. 지시서를 새로 쓰거나 고치지 않는다(오타·모순은 summary에).
- 웹툰 규칙은 `assets/briefs/joy/GUIDE.md`. 작품 등록·표지·뷰어 코드는 건드리지 않는다.

## 그림 요청 (4장)
- 경로 `assets/manhwa/joy/4/01.png` ~ `04.png`, 크기 1024×1536(세로 2:3).
- 장마다 prompt = `04-brief.md`의 그 장 덩어리 그대로 + 같은 문서 "이 화 공통" 절.
- image_common = `GUIDE.md` 5장 개그판 블록 그대로 + "인물은 `sheet-modern.png`·`sheet-b.png`(조이: 왼쪽 볼 파란 별, 추리닝, 대파)와 `sheet-master-sd.png`·`sheet-master-modern.png`(스승: 오른쪽 볼 검은 초승달, 빨간 조끼, 등산 폴)를 먼저 열어 보고 그대로(모두 `assets/briefs/joy/`). 그림체는 2화와 같은 SD. 04장 컷3만 `ending-master.png`를 열어 진지판 화풍으로" + 4장 페이지 규격(바깥 테두리·위아래 여백 없음, 지시서에 적힌 글자만 정확히, 한국어만).
- **그림 검수:** 동작의 세부(폴 각도, 먼지 모양, 말풍선 줄바꿈 같은)는 취향 차이로 보고 다시 그리게 하지 않는다. 다시 그리는 것은 인물이 다르거나(별·초승달 위치 포함), 글자가 틀리거나, 금지 사항(간판 글자·상표·다친 사람)이 있을 때만.
- 회차 만들기: `python3 tools/build_manhwa.py joy 4 --open 2026-12-22 --title "두루마리 휴지"` → `python3 tools/build_manhwa.py joy --check`. 공개일 2026-12-22(화).

## 요구사항
- [ ] 그림 4장 요청 → 그림 검수 → `assets/manhwa/joy/4/01~04.png`
- [ ] 4화 만들기(공개일 2026-12-22, 제목 「두루마리 휴지」), `web/manhwa/joy/episodes.json`에 등록
- [ ] summary 끝에 장마다 한 줄: 그림 검수 회차 · 남은 걱정(조이·스승 얼굴, 별·초승달, 휴지 컷, 엔딩 구도, 글자)

## 확인
- [ ] `node tools/check_structure.mjs` · `python3 tools/build_manhwa.py joy --check` · `python3 tools/build_manhwa.py csf --check` 통과
- [ ] (사람) 폰 화면 모드로 「일격필살 이조이」 목록 → 4화 끝까지 → 「만화방으로」
- [ ] (사람) 조이와 스승이 시트와 같은 인물이고, 티격태격해도 친한 사이로 보이는지
- [ ] (사람) 03장 컷2 휴지 건네기가 이 화의 큰 컷으로 웃긴지, 04장 컷3이 ending-master.png와 같은 나무·구도인지
- [ ] (사람) 간판·메뉴판 글자·상표 없음, 말풍선·캡션·"쿠쿵" 글자가 지시서와 같음

<!-- office:verify
- node tools/check_structure.mjs
- python3 tools/build_manhwa.py joy --check
- python3 tools/build_manhwa.py csf --check
-->

## 메모
- 2026-12-01 지시서 작성(Claude, 주인 회의). 주인 "응응" 받고 `- office: ready`. 확정은 하네스 이슈에서.
- `sheet-master-sd.png`는 #67(배포 대기)의 그림을 main에 먼저 들여 둠(같은 파일).
- 2026-12-01 그림 4장 받음(그림 검수 통과, 1회) → 4화 이름 `g66t5`, 공개일 2026-12-22, 조각 4개. 원본은 `assets/manhwa/joy/4/raw/01.png`·`03.png`로 둠.
  - 03장: 검수 지적 "페이지 바깥 테두리" → 다시 그리지 않고 둘레 2px 검은 선을 잘라 냄(1024×1536 → 1020×1532). 칸 테두리가 바깥 선과 겹쳐 있어 컷 바깥쪽 선도 같이 빠짐.
  - 01장: 검수 지적은 없었지만 캡션 상자가 맨 위 1/10(약 35~105px)에 걸려 2·3화처럼 컷1 내용을 160px 내림(1024×1536 → 1024×1696). 맨 위 띠는 위 60px를 늘여 흐리게 채움(얕은 피사계 심도처럼 보임).
  - 그림 검수 남은 걱정: 02장 컷3 말풍선이 왼쪽 스승 "아니, 내가." → 오른쪽 조이 "제가 먼저." 순이라 왼→오로 읽으면 순서가 거꾸로 · 도둑 생김이 01장(밀짚모자·누더기)과 02~04장(검은 비니·검은 옷, 03장은 눈가리개 같은 검은 띠)에서 다름 · 04장 컷1 "그건 너무하잖아요!"가 두 줄.
