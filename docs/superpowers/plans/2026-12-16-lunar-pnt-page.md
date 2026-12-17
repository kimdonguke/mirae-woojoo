# Lunar PNT 페이지 간소화 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/lunanet/`을 도입문 + 와이드 사진 + 서비스 카드 3장 + 추진 일정 + 관련 기관 링크로 된 짧은 페이지로 바꾼다.

**Architecture:** 내용은 `content/lunanet.md` 앞부분(YAML)에, 화면 틀은 전용 레이아웃 `layouts/_default/lunanet.html`. 사진은 `assets/img/lunanet/`에 두고 Hugo 이미지 처리로 webp 변환. CSS는 `assets/css/main.css` 끝에 `/* Lunar PNT */` 블록 하나.

**Tech Stack:** Hugo extended v0.163.2 (테마 없음), 순수 CSS.

**Spec:** `docs/superpowers/specs/2026-12-16-lunar-pnt-page-design.md`

## Global Constraints
- 사진은 NASA 자료만: art002e009280b, PIA00225, PIA12077, PIA24573. 출처 표기 "NASA", "NASA/JPL".
- 일정·사실은 `docs/research/lunar-pnt.md` 검증 항목만. "5개 노드" 수치 금지. Altus-1은 2027.
- 숫자 지표 띠·모션 없음. 기존 CSS 변수(`--primary`, `--border`, `--ink`, `--bg-alt`, `--text-muted`)만 사용.
- 문체: '~합니다'체, 절제된 설명조.

## Review Focus
- 사진 파일이 없을 때: 해당 사진만 빠지고 페이지는 빌드되어야 함 → `with resources.Get` 가드.
- 모바일(≤ 720px): 카드 3장이 1열로 내려가야 함.
- 예정 일정(`plan: true`)과 지난 일정이 시각적으로 구분되어야 함.
- 외부 링크는 새 창 + `rel="noopener"`.
- 기존 `basic` 레이아웃·다른 페이지 CSS에 영향 없어야 함(새 클래스는 `ln-` 접두사).

---

### Task 1: 사진 4장 받아 오기

**Files:** Create `assets/img/lunanet/{earthrise,farside,southpole,clock}.jpg`

- [ ] NASA Images API(`images-api.nasa.gov/asset/<id>`)에서 large(없으면 orig) 해상도로 받기
- [ ] 확인: 4개 파일 모두 JPEG이고 가로 1000px 이상(와이드는 1600px 이상)

### Task 2: 레이아웃 + 내용 + CSS

**Files:**
- Create: `layouts/_default/lunanet.html`
- Modify: `content/lunanet.md` (front matter `layout: lunanet`, `lead`, `hero{image,caption,credit}`, `services[]{title,image,alt,desc,credit}`, `timeline[]{date,text,plan}`, `links[]{label,url}`; 본문 장문 제거)
- Modify: `assets/css/main.css` (끝에 Lunar PNT 블록)

- [ ] 레이아웃: `page-hero` → `.section > .container` → `.page-section` 4개(`#intro`, `#services`, `#timeline`, `#links`) + 사진 출처 줄
- [ ] 확인: `hugo --gc --minify` EXIT 0, `public/lunanet/index.html`에 `ln-card` 3개, `ln-plan` 3개, webp 이미지 4개, 장문 제목("왜 달에서도") 없음
- [ ] 확인: `basic` 레이아웃을 쓰는 다른 페이지가 그대로 빌드됨
