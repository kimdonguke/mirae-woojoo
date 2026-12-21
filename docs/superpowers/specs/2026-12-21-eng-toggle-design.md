# ENG 전환(화면 틀만 영어) 설계

## 목적
상단 KOR · ENG 버튼이 "준비 중" 안내만 띄우고 있다. 영어를 쓰는 방문자가 메뉴를 읽고 원하는 페이지를 찾아갈 수 있게, 화면 틀만 영어로 바꾸는 전환을 만든다. 본문은 한국어로 둔다(사용자 결정, 2026-12-21).

## 범위
- 영어로 바뀌는 것: 상단 메뉴와 하위 메뉴, 맨 위 줄(검색창 안내 문구), 푸터(사이트맵, 설명, 이메일 표기, 저작권 줄), 각 페이지 상단 제목과 그 위 영문 표기, 홈의 섹션 제목·바로가기, 게시판 탭, "자세히"·"더보기"·"크게 보기"·"바로가기" 같은 버튼 글자, "준비 중"·"글이 없습니다" 같은 안내 문구, 건너뛰기 링크.
- 한국어로 남는 것: 본문, 카드·목록·데이터 내용, 그림, 각 페이지 안의 소제목(연구개요, 주요 동향 등), 브라우저 탭 제목, 화면에 안 보이는 aria-label.
- 하지 않는 것: `/en/` 같은 영어 전용 주소. 본문이 한국어라 페이지만 두 벌 생기고 관리할 곳이 늘어난다.

## 방식
- 번역 글자는 `<span class="t-ko">한국어</span><span class="t-en" lang="en">English</span>` 두 개를 함께 출력하고, `<html>`에 `lang-en` 클래스가 있으면 영어만 보이게 CSS로 전환한다. 출력은 `layouts/partials/t.html` 한 곳에서 한다(영어가 없으면 한국어만).
- 선택한 언어는 브라우저 localStorage(`lang`)에 저장한다. `<head>` 맨 앞의 짧은 인라인 스크립트가 첫 화면을 그리기 전에 클래스를 붙여, 페이지를 넘길 때 한국어가 잠깐 보였다 바뀌지 않게 한다.
- 검색창 안내 문구(placeholder)는 CSS로 못 바꾸므로 main.js가 바꾼다.
- 메뉴 영어 이름은 `data/gnb.yaml`의 각 항목 `en:` 에, 페이지 제목은 각 콘텐츠 파일의 `title_en:` 에 둔다.
- 페이지 제목 위 영문 표기(kicker): 한국어 화면에서는 지금처럼 `kicker`를 쓴다. 영어 화면에서는 제목과 같은 말이 겹치지 않게 `kicker_en`이 있으면 그것을, 없으면 그 페이지가 속한 상위 메뉴의 영어 이름(대문자)을 쓴다.
- 1~5세부 페이지의 `kicker: "세부 연구과제"`는 연구 내용 목록이 세부과제를 고르는 기준이라 바꾸지 않고 `kicker_en`만 더한다.

## 메뉴 이름 (사용자 승인, 영어권 연구센터·학회 13곳 메뉴 참고)
| 메뉴 | 하위 메뉴 |
|---|---|
| 인사말 → Director's Message | |
| 센터 안내 → About | Overview · Partner Institutions · Researchers · Contact |
| 연구 내용 → Research | Overview · Project 1~5 |
| 연구 실적 → Outcomes | Publications · Presentations · Alumni · Seminars · Gallery |
| 게시판 → News | Announcements · Latest News · Global Trends |
| Lunar PNT | |

검색 Search, 자세히 Learn more, 크게 보기 View larger. 페이지 제목 위 영문 표기 중 GREETING → DIRECTOR'S MESSAGE, ACTIVITIES → GALLERY, INSTITUTIONS → PARTNER INSTITUTIONS 로 바꾼다.

## 구현 시 결정에 맡긴 것 (구현하며 정한 것)
- PC 메뉴: 영어 이름이 길어 같은 폭 6칸이 안 들어가므로, 영어 화면에서만 칸마다 자기 글자 폭만큼 차지하게 함(1025~1920px 확인).
- 폰·태블릿(1024px 이하): 위 유틸리티 바가 숨겨져 있어 메뉴 버튼 옆에 언어 버튼을 둠(지금 언어가 아닌 쪽만 표시).
- 폰 홈의 바로가기 세 칸: 영어 이름이 길어 영어 화면에서만 두 줄 허용.
- 메뉴에 없는 페이지 제목: 세미나·교육 Seminars & Training, 행사일정 Events.
