---
title: "Lunar PNT"
kicker: "LUNAR PNT"
layout: lunanet
# ─────────────────────────────────────────────────────────────
# 이 페이지는 아래 항목만 고치면 됩니다. (화면 틀: layouts/_default/lunanet.html)
# 사진은 assets/img/lunanet/ 폴더에 넣고 파일 이름만 적으세요.
# 사실·일정의 근거: docs/research/lunar-pnt.md
# ─────────────────────────────────────────────────────────────

# 개요 — 맨 위 한 단락
lead: "달 탐사가 유인 착륙과 기지 건설로 넓어지면서, 달에서도 지구의 GPS처럼 위치·항법·시각(PNT)을 알려 주는 기반이 필요해지고 있습니다. NASA·ESA·JAXA는 여러 나라의 위성이 하나의 망처럼 함께 동작하도록 공통 규격 LunaNet을 만들고 있습니다."

# 개요 아래 와이드 사진
hero:
  image: earthset.jpg
  alt: "달 뒷면 지평선 너머로 지구가 지는 모습"
  caption: "Artemis II 승무원이 달 뒷면을 지나며 촬영한 지구 (2026년 4월)"
  credit: NASA

# 제공 서비스 — 사진 카드 3장
services:
  - title: 통신 중계
    en: Relay
    image: farside.jpg
    alt: "달 뒷면 너머 멀리 보이는 지구"
    credit: NASA
    desc: "달 뒷면과 남극처럼 지구가 보이지 않는 곳에서도, 달 궤도의 중계위성을 거쳐 지구와 데이터를 주고받습니다."
  - title: 위치·항법
    en: Navigation
    image: southpole.jpg
    alt: "달 남극 지역 모자이크 영상"
    credit: NASA/JPL/USGS
    desc: "달 궤도 위성이 LunaNet 표준 항법신호를 방송하면, 착륙선·로버·우주인이 이를 받아 스스로 위치를 계산합니다. 지구 GNSS 신호도 함께 활용합니다."
  - title: 시각 기준
    en: Timing
    image: clock.jpg
    alt: "NASA 심우주 원자시계(Deep Space Atomic Clock)"
    credit: NASA/JPL-Caltech
    desc: "달 기준좌표계와 달 표준시를 정해, 서로 다른 나라의 장비가 같은 시각과 좌표를 쓰도록 합니다."

# 추진 일정 — plan: true 는 예정(흐리게 + '예정' 표시)
timeline:
  - { date: "2024.09", text: "NASA, 달 중계·항법 상업 서비스 사업자 선정" }
  - { date: "2024.10", text: "ESA, 달 통신·항법 위성군 Moonlight 착수" }
  - { date: "2025.02", text: "NASA·ESA·JAXA, LunaNet 상호운용 규격(LNIS) Version 5 공개" }
  - { date: "2025.03", text: "LuGRE 실험, 달 표면에서 GPS·Galileo 신호로 첫 측위 성공" }
  - { date: "2025.10", text: "UN ICG 제19차 회의(부산)에서 달 PNT 공식 논의" }
  - { date: "2026.02", text: "ICG·IOAG 달 PNT 다자 워크숍(빈), 상호운용·달 시각 표준 논의" }
  - { date: "2027", text: "첫 상업 달 중계위성 Altus-1, ESA Lunar Pathfinder 발사", plan: true }
  - { date: "2029", text: "NASA·ESA·JAXA 달 항법 상호운용 시험", plan: true }
  - { date: "2030", text: "ESA Moonlight 완전 운용", plan: true }

# 관련 기관 — 새 창으로 열림
links:
  - { label: "NASA LunaNet 규격", url: "https://www.nasa.gov/directorates/somd/space-communications-navigation-program/lunanet-interoperability-specification/" }
  - { label: "ESA Moonlight", url: "https://resilience.esa.int/moon-projects/moonlight" }
  - { label: "IOAG", url: "https://ioag.org/" }
  - { label: "UN ICG", url: "https://www.unoosa.org/unoosa/en/ourwork/icg/icg.html" }
---
