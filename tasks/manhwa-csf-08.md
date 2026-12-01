# 쫄깃 소넷맛 치킨 8화 「시식 용돈」 — 장 그림 8장 → 회차
- status: brief
- office: ready
- mode: needs-review
- brief: assets/briefs/csf/08-brief.md
- assets: assets/manhwa/csf/8/01.png ~ 08.png (새로, git 무시) · web/manhwa/csf/ 회차 (build_manhwa.py가 만듦)
- 출처: 주인과 쓴 시나리오 "시식 용돈"(2026-12-01 회의) → 회차 지시서 `08-brief.md`(Claude, 진지판 8장)

> **검수·사람 확인:** `(사람)` 항목은 사람 검수에서 주인이 본다. 구현 중에 질문으로 묻지 않고, 검수자도 "사람 확인 결과가 없다"를 꼭 고칠 것으로 내지 않는다(사람 확인 남음에만).


## 범위
- `08-brief.md`의 장 8개를 그림으로 받아 회차 8화를 만든다. 지시서는 이미 있다 — **지시서를 새로 쓰거나 고치지 않는다**(오타·모순을 찾으면 summary에 적기만).
- 웹툰 규칙은 `assets/briefs/csf/GUIDE.md`(세계 규칙 2장 · 페이지 규격 3장 · 진지판 화풍 4장 · 그림 검수 기준 6장), 원고 폴더·올리기는 `assets/briefs/manhwa-manuscript.md`.
- 이 화에서 가장 중요한 것: 진지판 화풍으로 따뜻한 크리스마스(트리 없이 튀김기 위 전구 줄 하나). 태블릿은 01장부터 **대추나무 거치대** 위(7화 12장 컷2 기준 모양 하나). 소넷 화면 속 창(장부·쇼핑·결제)의 글자는 지시서에 적힌 것만, 실제 앱·카드사 이름 금지. 세일 딱지 장갑은 06~08장 같은 모양. 07장 컷3이 이 화의 큰 컷.
- 4·7화에서 배운 것: 태블릿이 보이는 컷에는 소넷이 꼭 있다(빈 화면은 내용 문제). 메뉴판 시안은 닭 그림이 든 것. 거치대는 한 가지 모양(낮고 넓은 모양·가로 꽂기 금지).

## 그림 요청 (그림 8장)
- 한 요청에 8장 전부: 경로 `assets/manhwa/csf/8/01.png` ~ `08.png`(새로 만들 파일), 크기 1024×1536(세로 2:3).
- 장마다 prompt = `08-brief.md`의 그 장 덩어리(```text 블록) 그대로 + 같은 문서 "이 화 공통" 절.
- image_common = `GUIDE.md` 4장 진지판 화풍 블록 그대로 + "인물은 `assets/briefs/csf/sheet-serious.png`(캐릭터 시트)를 먼저 열어 보고 얼굴·머리·체격·의상을 그대로" + "거치대는 `assets/manhwa/csf/7/12.png` 컷2를 열어 보고 그 모양 그대로" + 3장 페이지 규격(바깥 테두리·위아래 여백 없음, 지시서에 적힌 글자만 정확히, 한국어만, 실제 로고 금지).
- 장 번호 순서대로 그리게 한다(01부터).

## 그림을 받은 뒤
- 그림 검수가 남긴 "다듬을 것"(여백·크기)은 코드로 다듬는다. `build_manhwa.py`가 바깥 여백·테두리를 잘라내니 대부분은 그대로 둬도 된다.
- 회차 만들기: `python3 tools/build_manhwa.py csf 8 --open 2026-12-25 --title "시식 용돈"` → `python3 tools/build_manhwa.py csf --check`.

## 요구사항
- [ ] 그림 8장 요청 → 그림 검수 → `assets/manhwa/csf/8/01~08.png`
- [ ] 회차 8화 만들기(공개일 2026-12-25, 제목 「시식 용돈」), `episodes.json`에 등록
- [ ] summary 끝에 장마다 한 줄: 그림 검수 회차 · 남은 걱정(얼굴·글자·거치대·화면 속 창·세일 딱지·태블릿 속 소넷)

## 확인
- [ ] `node tools/check_structure.mjs` · `node tools/check_time.mjs` · `python3 tools/build_manhwa.py csf --check` 통과
- [ ] (사람) 사람 검수에서: 8장을 이어서 볼 때 아저씨·소넷 얼굴이 장마다 같은 인물로 보임(시트 기준), 거치대가 7화 12장과 같은 물건으로 보임
- [ ] (사람) 사람 검수에서: 크리스마스가 따뜻하게 보임(튀김기 위 전구 줄), 07장 컷3 "너도 월급 받자"가 뭉클함
- [ ] (사람) 사람 검수에서: 말풍선·캡션·화면 속 창 글자가 지시서와 같음(소넷 속마음 손글씨의 괄호 포함), 실제 로고·앱·카드사 이름·실존 인물을 닮은 얼굴이 없음

<!-- office:verify
- node tools/check_structure.mjs
- node tools/check_time.mjs
- python3 tools/build_manhwa.py csf --check
-->

## 메모
- 2026-12-01 지시서·티켓 작성(Claude, 주인과 회의). 진지판, 8장. 주인 확인(2026-12-01) → `office: ready`.
- 2026-12-01 그림 8장 요청(강고양이 씨, 하네스): `08-brief.md` 장 덩어리 + "이 화 공통" 그대로, 01~08 순서, 1024×1536. 거치대 기준 `assets/manhwa/csf/7/12.png`는 작업 공간에 없어(git 무시) 공개본 `web/manhwa/csf/ekzuz/12.webp`를 png로 옮겨 둠.
