# ENG 전환 구현 계획

> 설계: `docs/superpowers/specs/2026-12-21-eng-toggle-design.md`. 사용자가 "끝까지 진행"을 요청해 이 세션에서 직접 구현한다.

**목표:** KOR · ENG 버튼으로 메뉴·푸터·페이지 제목·버튼 글자를 영어로 바꾼다(본문은 한국어 유지).

## 작업 1: 전환 장치
- `layouts/partials/t.html` 생성: 입력 `(dict "ko" 문자열 "en" 문자열)`, 출력 `<span class="t-ko">ko</span><span class="t-en" lang="en">en</span>`; en이 비면 ko만.
- `layouts/partials/head.html` 맨 앞: localStorage `lang` 이 `en` 이면 `<html>`에 `lang-en` 클래스를 붙이는 인라인 스크립트.
- `assets/css/main.css`: `.t-en{display:none}`, `html.lang-en .t-ko{display:none}`, `html.lang-en .t-en{display:inline}`; KOR/ENG 버튼 활성 색을 `lang-en` 클래스 기준으로.
- `layouts/partials/header.html`: KOR/ENG를 `button[data-lang]`(aria-pressed)로, ENG의 `data-todo` 제거, 검색창에 `data-en-placeholder="Search"`.
- `assets/js/main.js`: 버튼 클릭 → 클래스·localStorage·aria-pressed·placeholder 갱신. 검색 안내 토스트도 영어 화면이면 영어로.
- 확인: ENG를 누르면 메뉴가 영어로 바뀌고, 다른 페이지로 이동해도 유지되며, KOR로 돌아온다.

## 작업 2: 글자 넣기
- `data/gnb.yaml`: 각 메뉴·하위 메뉴에 `en:` (설계의 표).
- header·footer: 메뉴/사이트맵을 t.html로. 푸터 설명은 `hugo.toml`의 `descriptionEn`, "이메일" → Email, 저작권 줄.
- `layouts/partials/page-hero.html`: 제목 `title_en`, 영문 표기는 `kicker_en` → 상위 메뉴 영어 이름 → `kicker` 순.
- 콘텐츠 파일 앞부분에 `title_en`(필요하면 `kicker_en`); kicker 세 개 이름 변경.
- 버튼·안내 문구: list, single, basic, research list/single, 홈 섹션(quick-links, research-highlights, trends, news-latest), floating, 건너뛰기 링크, trends 페이지 제목.
- 확인: 빌드 경고·오류 없음, 한국어 화면이 바뀌기 전과 같음(영문 표기 세 개 제외).

## 작업 3: 화면 점검
- PC 1100·1280·1366·1536·1920, 폰 390에서 영어 화면 메뉴가 한 줄에 들어가고 하위 메뉴 열이 겹치지 않는지, 가로 넘침이 없는지 확인.
- 넘치면 영어 화면에서만 메뉴 간격·열 폭을 줄인다.
