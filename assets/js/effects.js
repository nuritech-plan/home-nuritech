/* 메인 페이지 움직임 효과 (대전사격연맹 홈페이지 방식)
 * 1) 메인 슬라이드의 집중선  2) 스크롤하면 도는 배경 장식  3) 스크롤 등장 효과  4) 고객지원 새소식 */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = $('.nt-hero');
  if (!hero) return;

  /* ---------- 고객지원 새소식 ---------- */
  var list = $('#newsList'), more = $('#newsMore');
  function dot(d) { return d.replace(/-/g, '.'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function news(cat, animate) {
    var rows = (typeof NEWS !== 'undefined' ? NEWS : []).filter(function (n) { return cat === '전체' || n.cat === cat; }).slice(0, 4);
    list.innerHTML = rows.length ? rows.map(function (n) {
      return '<li><a href="' + esc(n.href) + '"><em>' + esc(n.cat) + '</em><b>' + (n.secret ? '🔒 ' : '') + esc(n.title) + '</b><time datetime="' + n.date + '">' + dot(n.date) + '</time></a></li>';
    }).join('') : '<li class="empty">등록된 게시물이 없습니다.</li>';
    if (animate && !still) $$('li', list).forEach(function (li, i) {
      li.style.animationDelay = i * 90 + 'ms';
      li.classList.add(i % 2 ? 'fx-right' : 'fx-left');
    });
  }
  $$('#newsTabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#newsTabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
      more.setAttribute('href', b.getAttribute('data-href'));
      news(b.getAttribute('data-v'), true);
    });
  });
  news('전체');
  list.addEventListener('animationend', function (e) { e.target.classList.remove('fx-left', 'fx-right'); e.target.style.animationDelay = ''; });

  if (still) return;

  /* ---------- 1) 메인 슬라이드 집중선 ---------- */
  var SPEED = { idle: 1, max: 14, line: 0.018, turn: 0.012 };
  // 휴대폰·태블릿(터치)에서는 집중선/회전 장식을 끄고 가볍게 (사파리 메모리 부족 방지)
  var lite = window.matchMedia('(max-width:1100px), (pointer:coarse)').matches;
  var cv = document.createElement('canvas');
  cv.className = 'focus-lines'; cv.setAttribute('aria-hidden', 'true');
  if (!lite) hero.insertBefore(cv, $('.slide', hero));
  var g = cv.getContext('2d');
  var lines = [], i, n = 150;
  for (i = 0; i < n; i++) lines.push({
    a: (i + Math.random() * 0.8) / n * Math.PI * 2, p: Math.random(),
    len: 0.12 + Math.random() * 0.22, w: 0.002 + Math.random() * 0.006,
    o: 0.06 + Math.random() * 0.15, s: 0.6 + Math.random() * 0.9
  });
  var W = 0, H = 0, turn = 0, boost = 0, seen = true;
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 1.5);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  }
  function paintLines(dt) {
    var cx = W * (W >= 1100 ? 0.68 : 0.5), cy = H * 0.5, R = Math.hypot(Math.max(cx, W - cx), H / 2);
    var v = SPEED.idle + boost;
    turn += SPEED.turn * dt * v;
    g.clearRect(0, 0, W, H);
    for (var k = 0; k < lines.length; k++) {
      var l = lines[k];
      l.p = (l.p + SPEED.line * dt * v * l.s) % 1;
      var r0 = R * (1.05 - l.p * 0.75), r1 = r0 + R * l.len * (1 + boost * 0.09), a = l.a + turn;
      var fade = Math.min(1, l.p * 5, (1 - l.p) * 4);
      g.fillStyle = 'rgba(255,255,255,' + (l.o * fade * (1 + boost * 0.05)).toFixed(3) + ')';
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a - l.w) * r1, cy + Math.sin(a - l.w) * r1);
      g.lineTo(cx + Math.cos(a + l.w) * r1, cy + Math.sin(a + l.w) * r1);
      g.fill();
    }
  }

  /* ---------- 2) 슬라이드 아래 구역의 회전 장식 ---------- */
  function C(r, extra) { return '<circle cx="100" cy="100" r="' + r + '" ' + (extra || '') + '/>'; }
  function ticks(num, r1, r2) {
    var out = '';
    for (var t = 0; t < num; t++) out += '<path d="M100 ' + (100 - r2) + 'V' + (100 - r1) + '" transform="rotate(' + (t * 360 / num) + ' 100 100)"/>';
    return out;
  }
  function gear(teeth, r1, r2) {      // 톱니바퀴 (시스템·기술)
    var d = '', step = Math.PI * 2 / teeth, q;
    for (q = 0; q < teeth; q++) {
      var a0 = q * step, pts = [[r2, a0], [r1, a0 + step * 0.2], [r1, a0 + step * 0.5], [r2, a0 + step * 0.7]];
      pts.forEach(function (p, j) { d += (q === 0 && j === 0 ? 'M' : 'L') + (100 + Math.cos(p[1]) * p[0]).toFixed(1) + ' ' + (100 + Math.sin(p[1]) * p[0]).toFixed(1); });
    }
    return d + 'Z';
  }
  function net() {                     // 네트워크 (웹·연결)
    var out = '', pts = [], q;
    for (q = 0; q < 8; q++) pts.push([100 + Math.cos(q * Math.PI / 4) * 78, 100 + Math.sin(q * Math.PI / 4) * 78]);
    pts.forEach(function (p, j) {
      var n = pts[(j + 1) % 8], m = pts[(j + 3) % 8];
      out += '<path d="M' + p[0] + ' ' + p[1] + 'L' + n[0] + ' ' + n[1] + '"/><path d="M' + p[0] + ' ' + p[1] + 'L100 100"/><path d="M' + p[0] + ' ' + p[1] + 'L' + m[0] + ' ' + m[1] + '" opacity=".5"/>';
      out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="currentColor"/>';
    });
    return out + C(14, 'fill="currentColor"') + C(96, 'stroke-dasharray="4 8"');
  }
  var ART = {
    gear: '<path d="' + gear(14, 94, 80) + '"/>' + C(62) + C(26) + ticks(28, 40, 56),
    net: net(),
    signal: C(94, 'stroke-dasharray="60 20"') + C(72, 'stroke-dasharray="40 16"') + C(50, 'stroke-dasharray="26 12"') + C(28, 'stroke-dasharray="14 10"') + C(8, 'fill="currentColor"') +
      '<path d="M100 6V40M100 160v34M6 100h34M160 100h34" stroke-width="2"/>'
  };
  var PLACE = [   // [구역 번호(슬라이드 다음부터), 모양, 위치, 색, 회전 방향·배율]
    [0, 'net', 'right:-260px;top:90px', 'w', -0.22],
    [0, 'gear', 'left:-240px;bottom:-80px', 'w', 0.18],
    [1, 'gear', 'left:-220px;top:60px', '', 0.2],
    [2, 'net', 'right:-250px;top:60px', '', -0.24],
    [3, 'signal', 'right:-240px;top:70px', 'w', 0.2]
  ];
  var secs = $$('.nt-section').slice(1, 5);
  var decos = PLACE.filter(function (p) { return !lite && secs[p[0]]; }).map(function (p) {
    var d = document.createElement('div');
    d.className = 'deco ' + p[3]; d.style.cssText = p[2]; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2">' + ART[p[1]] + '</svg>';
    secs[p[0]].insertBefore(d, secs[p[0]].firstChild);
    return { el: d.firstChild, k: p[4] };
  });

  if (!lite) { size(); window.addEventListener('resize', size); }
  if (!lite && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(hero);

  var last = performance.now(), lastY = window.scrollY, smooth = window.scrollY;
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000) || 0.016; last = now;
    var moved = Math.abs(window.scrollY - lastY); lastY = window.scrollY;
    boost = Math.min(SPEED.max, Math.max(boost * Math.pow(0.08, dt), moved * 0.35));   // 스크롤이 빠를수록 집중선이 빨라집니다
    if (seen) paintLines(dt);
    if (Math.abs(window.scrollY - smooth) > 0.3) {
      smooth += (window.scrollY - smooth) * Math.min(1, dt * 7);
      decos.forEach(function (d) { d.el.style.transform = 'rotate(' + (smooth * d.k).toFixed(2) + 'deg)'; });
    }
    requestAnimationFrame(frame);
  }
  decos.forEach(function (d) { d.el.style.transform = 'rotate(0deg)'; });
  if (!lite) requestAnimationFrame(frame);

  /* ---------- 3) 스크롤 등장 효과 : [묶음, 대상, 효과(번갈아 적용), 간격ms] ---------- */
  if (!('IntersectionObserver' in window)) return;
  var FX = [
    ['.nt-sol .sol-head', '.nt-label,h3,p,.nt-more,.arrows', ['left'], 110],
    ['.nt-sol .sol-view', 'li', ['up', 'zoom'], 130],
    ['.nt-ref .nt-title', '.nt-label,h3,.lead,.ref-bar', ['sway'], 150],
    ['.nt-ref .ref-wrap', 'li', ['up', 'zoom'], 110],
    ['.nt-contact .nt-inner', '.nt-label,h3', ['sway'], 150],
    ['.nt-contact .sec-head', '.tabs,.more', ['right'], 110],
    ['#newsList', 'li', ['left', 'right'], 120],
    ['.contact-bar', 'p,.nt-more', ['left', 'right'], 100],
    ['.nt-footer .nt-sitemap', '>div', ['up'], 90],
    ['.nt-footer-btm', '>div', ['left', 'right'], 120]
  ];
  var jobs = new Map(), played = new Set();
  FX.forEach(function (f) {
    $$(f[0]).forEach(function (el) { jobs.set(el, (jobs.get(el) || []).concat([[f[1], f[2], f[3]]])); });
  });
  function targets(g, sel) {
    if (sel.charAt(0) === '>') return Array.prototype.filter.call(g.children, function (c) { return c.matches(sel.slice(1)); });
    return $$(sel, g);
  }
  function each(g, fn) {
    jobs.get(g).forEach(function (j) {
      targets(g, j[0]).forEach(function (el, i) { fn(el, j[1][i % j[1].length], i * j[2]); });
    });
  }
  function clear(el) {
    Array.prototype.slice.call(el.classList).filter(function (c) { return c.indexOf('fx-') === 0; }).forEach(function (c) { el.classList.remove(c); });
    el.style.animationDelay = '';
  }
  function hide(g) { each(g, function (el) { clear(el); el.classList.add('fx-wait'); }); }
  document.addEventListener('animationend', function (e) { if (e.animationName.indexOf('fx') === 0 && e.target.className.indexOf('fx-') > -1) clear(e.target); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var g = en.target;
      if (en.isIntersecting) {
        if (played.has(g)) return;
        played.add(g);
        each(g, function (el, name, delay) { clear(el); el.style.animationDelay = delay + 'ms'; el.classList.add('fx-' + name); });
      } else if (en.rootBounds && en.boundingClientRect.top >= en.rootBounds.bottom) {
        played.delete(g); hide(g);      // 화면 아래로 벗어나면 초기화 → 다시 내려오면 재실행
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  jobs.forEach(function (_, g) { hide(g); io.observe(g); });
})();
