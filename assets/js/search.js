/* 통합검색 (/search/?q=검색어) — layouts/_default/search.html 에서만 불러옴
   1) 페이지 목록(#searchPages)의 각 페이지를 불러와 본문(<main>) 글자만 뽑아 둠
      (같은 배포 안에서는 sessionStorage 에 저장해 두고 다시 쓰므로 두 번째 검색부터는 바로 나옴)
   2) 검색어를 띄어쓰기 단위로 나눠, 모든 단어가 들어 있는 페이지를 제목 일치 > 본문 일치 횟수 순으로 보여 줌
      (단어 안의 띄어쓰기는 무시: "위성항법" 으로 "위성 항법" 도 찾음, 영문 대소문자 무시) */
(function () {
  'use strict';
  var dataEl = document.getElementById('searchPages');
  var form = document.querySelector('.search-form');
  var input = document.getElementById('searchQ');
  var statusEl = document.getElementById('searchStatus');
  var listEl = document.getElementById('searchResults');
  if (!dataEl || !form || !input || !statusEl || !listEl) return;

  var pages = JSON.parse(dataEl.textContent || '[]');
  var build = dataEl.getAttribute('data-build') || '';
  var CACHE_KEY = 'mirae-search-v1';
  // 검색에서 뺄 부분: 페이지 제목 띠(제목은 따로 씀)·게시판 탭·안내 문구·버튼·그림·영상·영어 전환용 글자 등
  var DROP = '.page-hero, .board-nav, .page-empty, .post-empty, script, style, noscript, template, svg, button, iframe, video, audio, .t-en, [aria-hidden="true"], [hidden]';
  // 줄을 나눌 요소(결과의 미리보기 문장이 다른 칸의 글자와 이어 붙지 않게)
  var BLOCK = 'p, li, h1, h2, h3, h4, h5, h6, dt, dd, td, th, tr, figcaption, blockquote, caption, div, section, article, header, footer, nav, ul, ol, dl, table, figure';

  var indexPromise = null;
  var bodies = null;

  function nfc(s) { s = String(s == null ? '' : s); return s.normalize ? s.normalize('NFC') : s; }
  function esc(s) { return nfc(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function extract(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var main = doc.getElementById('mainContent');
    if (!main) return '';
    [].forEach.call(main.querySelectorAll(DROP), function (el) { el.remove(); });
    [].forEach.call(main.querySelectorAll('br'), function (el) { el.replaceWith('\n'); });
    [].forEach.call(main.querySelectorAll(BLOCK), function (el) { el.insertBefore(doc.createTextNode('\n'), el.firstChild); el.appendChild(doc.createTextNode('\n')); });
    var seen = {};
    return nfc(main.textContent).split('\n')
      .map(function (s) { return s.replace(/\s+/g, ' ').trim(); })
      .filter(function (s) { if (!s || seen[s]) return false; seen[s] = 1; return true; })
      .join('\n');
  }

  function loadIndex() {
    if (indexPromise) return indexPromise;
    try {
      var c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (c && c.build === build && c.bodies && c.bodies.length === pages.length) { bodies = c.bodies; indexPromise = Promise.resolve(bodies); return indexPromise; }
    } catch (e) {}
    indexPromise = Promise.all(pages.map(function (p) {
      return fetch(p.url, { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(extract)
        .catch(function () { return ''; });
    })).then(function (list) {
      bodies = list;
      var ok = list.some(function (b) { return b; });
      if (ok) { try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ build: build, bodies: list })); } catch (e) {} }
      else indexPromise = null; // 전부 실패했으면 다음 검색 때 다시 시도
      return list;
    });
    return indexPromise;
  }

  // 검색어 한 단어 → 글자 사이 띄어쓰기를 허용하는 정규식.
  // 영문·숫자로 시작하는 단어는 단어 첫머리에서만 찾음("ION" 이 "Iteration" 속에서 걸리지 않게; 지원 안 하는 브라우저는 생략)
  var LOOKBEHIND = (function () { try { return new RegExp('(?<![a-z0-9])a', 'i').test('a'); } catch (e) { return false; } })();
  function termPattern(t) {
    var core = Array.from(t).map(reEsc).join('\\s*');
    return (LOOKBEHIND && /^[a-z0-9]/i.test(t)) ? '(?<![a-z0-9])' + core : core;
  }
  function parseQuery(q) {
    var seen = {};
    return nfc(q).trim().split(/\s+/).filter(function (t) { var k = t.toLowerCase(); if (!t || seen[k]) return false; seen[k] = 1; return true; }).slice(0, 8);
  }
  function count(re, s) { re.lastIndex = 0; var n = 0; while (re.exec(s) && n < 50) n++; return n; }

  // 두 언어 글자를 함께 넣어 두면 main.css 가 지금 언어 쪽만 보여 줌(ENG 버튼을 눌러도 바로 바뀜)
  function t(ko, en) { return '<span class="t-ko">' + ko + '</span><span class="t-en" lang="en">' + en + '</span>'; }
  function mark(text, allRe) {
    var out = '', last = 0, m;
    allRe.lastIndex = 0;
    while ((m = allRe.exec(text))) {
      if (!m[0]) { allRe.lastIndex++; continue; }
      out += esc(text.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }
  // 결과를 누르면 그 페이지에서 찾은 문장으로 바로 스크롤(지원하는 브라우저에서만, 아니면 그냥 페이지 맨 위)
  function fragment(s) { return encodeURIComponent(s).replace(/-/g, '%2D'); }

  function snippet(body, res, allRe) {
    var lines = body.split('\n'), best = -1, bestHits = 0;
    for (var i = 0; i < lines.length; i++) {
      var hits = 0;
      for (var j = 0; j < res.length; j++) { res[j].lastIndex = 0; if (res[j].test(lines[i])) hits++; }
      if (hits > bestHits) { best = i; bestHits = hits; if (hits === res.length) break; }
    }
    if (best < 0) return null;
    var line = lines[best];
    allRe.lastIndex = 0;
    var m = allRe.exec(line), at = m ? m.index : 0;
    var start = 0, end = line.length, MAX = 150;
    if (line.length > MAX) { start = Math.max(0, Math.min(at - 45, line.length - MAX)); end = start + MAX; }
    var piece = line.slice(start, end);
    // 스크롤 대상 문장: 찾은 단어부터 뒤로 조금 더(띄어쓰기 경계에서 자름)
    var target = m ? m[0] : '';
    if (m) {
      var tail = line.slice(at + m[0].length, at + m[0].length + 16);
      var cut = tail.lastIndexOf(' ');
      target += (tail.length < 16 || cut < 0) ? tail : tail.slice(0, cut);
      target = target.trim();
    }
    return { html: (start > 0 ? '… ' : '') + mark(piece, allRe) + (end < line.length ? ' …' : ''), target: target };
  }

  function render(q) {
    var terms = parseQuery(q);
    listEl.innerHTML = '';
    if (!terms.length) { statusEl.innerHTML = t('검색어를 입력하세요.', 'Enter a search term.'); return; }
    if (!bodies) {
      statusEl.innerHTML = t('검색하는 중…', 'Searching…');
      loadIndex().then(function () { if (bodies && input.value === q) render(q); else if (!bodies) failed(); }, failed);
      return;
    }
    if (!bodies.some(function (b) { return b; })) { failed(); return; }
    var res = terms.map(function (w) { return new RegExp(termPattern(w), 'gi'); });
    var allRe = new RegExp(terms.map(termPattern).sort(function (a, b) { return b.length - a.length; }).join('|'), 'gi');
    var results = [];
    pages.forEach(function (p, i) {
      var body = bodies[i] || '';
      var titles = nfc(p.title) + '\n' + nfc(p.title_en);
      var crumbs = (p.path || []).map(function (c) { return c.ko + ' ' + c.en; }).join(' ');
      var score = 0;
      for (var j = 0; j < res.length; j++) {
        var inTitle = count(res[j], titles), inBody = count(res[j], body), inPath = count(res[j], crumbs);
        if (!inTitle && !inBody && !inPath) return; // 모든 단어가 있어야 함
        score += (inTitle ? 30 : 0) + (inPath ? 5 : 0) + Math.min(inBody, 20);
      }
      results.push({ p: p, i: i, score: score });
    });
    results.sort(function (a, b) { return b.score - a.score || a.i - b.i; });

    var qh = esc(terms.join(' '));
    if (!results.length) {
      statusEl.innerHTML = t('‘' + qh + '’에 대한 검색 결과가 없습니다. 다른 낱말이나 더 짧은 검색어로 찾아보세요.', 'No results for “' + qh + '”. Try a different or shorter term.');
      return;
    }
    statusEl.innerHTML = t('‘' + qh + '’ 검색 결과 <b>' + results.length + '</b>건', '<b>' + results.length + '</b> result' + (results.length > 1 ? 's' : '') + ' for “' + qh + '”');

    listEl.innerHTML = results.map(function (r) {
      var p = r.p;
      var sn = snippet(bodies[r.i] || '', res, allRe);
      var href = p.url + (sn && sn.target ? '#:~:text=' + fragment(sn.target) : '');
      var titleKo = mark(nfc(p.title), allRe);
      var titleEn = p.title_en ? mark(nfc(p.title_en), allRe) : titleKo;
      var path = (p.path || []);
      if (path.length === 1 && path[0].ko === p.title) path = []; // 위치가 제목과 같으면(인사말 등) 생략
      var crumb = path.length ? '<span class="search-result-path">' + t(path.map(function (c) { return esc(c.ko); }).join(' › '), path.map(function (c) { return esc(c.en); }).join(' › ')) + '</span>' : '';
      return '<li class="search-result"><a href="' + esc(href) + '">' + crumb +
        '<span class="search-result-title">' + (p.title_en ? t(titleKo, titleEn) : titleKo) + '</span>' +
        (sn ? '<span class="search-result-snippet">' + sn.html + '</span>' : '') +
        '</a></li>';
    }).join('');
  }

  function failed() {
    statusEl.innerHTML = t('검색 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 'Could not load the search index. Please try again later.');
  }

  function setUrl(q) {
    try {
      var u = new URL(location.href);
      if (q) u.searchParams.set('q', q); else u.searchParams.delete('q');
      history.replaceState(null, '', u.pathname + u.search);
    } catch (e) {}
  }

  var timer;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearTimeout(timer);
    setUrl(input.value.trim());
    render(input.value);
  });
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { setUrl(input.value.trim()); render(input.value); }, 250);
  });

  var q0 = '';
  try { q0 = new URLSearchParams(location.search).get('q') || ''; } catch (e) {}
  input.value = q0;
  loadIndex(); // 들어오자마자 미리 불러 둠
  render(q0);
  if (!q0) input.focus();
})();
