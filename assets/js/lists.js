/* 주요사례 · 게시판 목록/상세 (data.js 의 예시 데이터 사용, 최신순) */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function byDate(a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id; }
  var BOARD_PAGE = { '공지사항': 'notice.html', '자료실': 'data.html', '문의 및 상담': 'inquiry.html' };
  var WORK_PAGE = { '사이니지': 'works-signage.html', '키오스크': 'works-kiosk.html', '웹 솔루션': 'works-web.html' };
  function pager(el, total, size, page, go) {
    var n = Math.ceil(total / size); if (n <= 1) { el.innerHTML = ''; return; }
    var h = '<a data-p="' + Math.max(1, page - 1) + '">‹</a>';
    for (var i = 1; i <= n; i++) h += '<a data-p="' + i + '"' + (i === page ? ' class="on"' : '') + '>' + i + '</a>';
    el.innerHTML = h + '<a data-p="' + Math.min(n, page + 1) + '">›</a>';
    el.onclick = function (e) { var p = e.target.getAttribute('data-p'); if (p) go(+p); };
  }
  /* 주요사례 목록 */
  var wl = $('#worksList');
  if (wl && typeof WORKS !== 'undefined') {
    var wc = wl.getAttribute('data-cat') || '', wsize = 9, wpage = 1;
    var wrows = WORKS.filter(function (w) { return !wc || w.cat === wc; }).sort(byDate);
    var draw = function () {
      var part = wrows.slice((wpage - 1) * wsize, wpage * wsize);
      wl.innerHTML = '<p class="nt-count">총 <b>' + wrows.length + '</b>건</p>' +
        '<ul class="wk">' + part.map(function (w) {
          return '<li><a href="works-view.html?id=' + w.id + '"><span class="im"><img src="assets/img/' + w.img + '.svg" alt=""></span><em>' + esc(w.cat) + '</em><strong>' + esc(w.title) + '</strong><time>' + w.date + '</time></a></li>';
        }).join('') + '</ul><div class="bo-page" id="worksPage"></div>';
      pager($('#worksPage'), wrows.length, wsize, wpage, function (p) { wpage = p; draw(); window.scrollTo({ top: wl.getBoundingClientRect().top + window.pageYOffset - 150, behavior: 'smooth' }); });
    };
    draw();
  }
  /* 게시판 목록 */
  var bl = $('#boardList');
  if (bl && typeof POSTS !== 'undefined') {
    var bc = bl.getAttribute('data-cat') || '', bsize = 10, bpage = 1, q = '';
    var all = POSTS.filter(function (p) { return !bc || p.cat === bc; }).sort(byDate);
    var render = function () {
      var rows = all.filter(function (p) { return !q || (!p.secret && p.title.indexOf(q) > -1); });
      var part = rows.slice((bpage - 1) * bsize, bpage * bsize);
      bl.innerHTML = '<div class="bo-top"><p>총 <b>' + rows.length + '</b>건</p><form class="bo-search" id="boSearch"><input type="text" placeholder="제목 검색" aria-label="제목 검색" value="' + esc(q) + '"><button type="submit">검색</button></form></div>' +
        '<table class="bo"><thead><tr><th class="n">번호</th>' + (bc ? '' : '<th class="c">분류</th>') + '<th>제목</th><th class="w">작성자</th><th class="d">등록일</th><th class="v">조회</th></tr></thead><tbody>' +
        part.map(function (p, i) {
          var isNew = (new Date('2026-12-12') - new Date(p.date)) / 864e5 <= 7;
          return '<tr><td class="n">' + (rows.length - (bpage - 1) * bsize - i) + '</td>' + (bc ? '' : '<td class="c"><span class="cat">' + esc(p.cat) + '</span></td>') +
            '<td class="t"><a href="board-view.html?id=' + p.id + '">' + (p.secret ? '<svg class="lock" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg> ' : '') + esc(p.title) + '</a>' + (isNew ? '<i class="new">N</i>' : '') + '</td>' +
            '<td class="w">' + esc(p.author) + '</td><td class="d">' + p.date + '</td><td class="v">' + p.views + '</td></tr>';
        }).join('') + (part.length ? '' : '<tr><td colspan="6" class="empty">게시글이 없습니다.</td></tr>') + '</tbody></table><div class="bo-page" id="boPage"></div>';
      $('#boSearch').onsubmit = function (e) { e.preventDefault(); q = $('#boSearch input').value.trim(); bpage = 1; render(); };
      pager($('#boPage'), rows.length, bsize, bpage, function (p) { bpage = p; render(); window.scrollTo({ top: bl.getBoundingClientRect().top + window.pageYOffset - 150, behavior: 'smooth' }); });
    };
    render();
  }
  /* 게시글 상세 */
  var pv = $('#postView');
  if (pv && typeof POSTS !== 'undefined') {
    var id = +(new URLSearchParams(location.search).get('id')) || POSTS[0].id;
    var list = POSTS.slice().sort(byDate), idx = list.findIndex(function (p) { return p.id === id; });
    if (idx < 0) idx = 0;
    var p = list[idx], same = list.filter(function (x) { return x.cat === p.cat; }), si = same.indexOf(p);
    var prev = same[si + 1], next = same[si - 1], listHref = BOARD_PAGE[p.cat] || 'board.html';
    var link = function (x) { return x ? '<a href="board-view.html?id=' + x.id + '">' + esc(x.title) + '</a>' : '<span class="none">없습니다.</span>'; };
    document.title = p.title + ' | 주식회사 누리텍';
    pv.innerHTML = '<header><em class="cat">' + esc(p.cat) + '</em><h3>' + esc(p.title) + '</h3><div class="meta"><span>작성자 <b>' + esc(p.author) + '</b></span><span>등록일 <b>' + p.date + '</b></span><span>조회 <b>' + p.views + '</b></span></div></header>' +
      '<div class="body">' + (p.secret ? '<p class="secret">비공개 문의입니다. 작성자 본인과 관리자만 볼 수 있습니다.</p>' : '<p>게시글 본문이 들어가는 영역입니다. 본문에는 문단, 이미지, 표 등이 들어갈 수 있습니다.</p><p>예시 문구이므로 실제 내용으로 교체됩니다.</p>') + '</div>' +
      (p.cat === '자료실' ? '<div class="att"><strong>첨부파일</strong><a href="#">(예시) 첨부자료.pdf <i>1.2MB</i></a></div>' : '') +
      '<ul class="pn"><li><span>이전글</span>' + link(prev) + '</li><li><span>다음글</span>' + link(next) + '</li></ul>' +
      '<div class="bv-btn"><a class="nt-more dark" href="' + listHref + '">목록으로</a></div>';
  }
  /* 주요사례 상세 */
  var wv = $('#workView');
  if (wv && typeof WORKS !== 'undefined') {
    var wid = +(new URLSearchParams(location.search).get('id')) || WORKS[0].id;
    var wlist = WORKS.slice().sort(byDate), wi = wlist.findIndex(function (w) { return w.id === wid; });
    if (wi < 0) wi = 0;
    var w = wlist[wi], wsame = wlist.filter(function (x) { return x.cat === w.cat; }), wsi = wsame.indexOf(w);
    var wprev = wsame[wsi + 1], wnext = wsame[wsi - 1];
    var wlink = function (x) { return x ? '<a href="works-view.html?id=' + x.id + '">' + esc(x.title) + '</a>' : '<span class="none">없습니다.</span>'; };
    document.title = w.title + ' | 주식회사 누리텍';
    wv.innerHTML = '<header><em class="cat">' + esc(w.cat) + '</em><h3>' + esc(w.title) + '</h3><div class="meta"><span>등록일 <b>' + w.date + '</b></span></div></header>' +
      '<div class="body"><p class="wv-im"><img src="assets/img/' + w.img + '.svg" alt=""></p><p>사례 상세 내용(발주처, 구축 내용, 현장 사진)이 들어가는 영역입니다. 자료를 받는 대로 등록합니다.</p></div>' +
      '<ul class="pn"><li><span>이전글</span>' + wlink(wprev) + '</li><li><span>다음글</span>' + wlink(wnext) + '</li></ul>' +
      '<div class="bv-btn"><a class="nt-more dark" href="' + (WORK_PAGE[w.cat] || 'works.html') + '">목록으로</a></div>';
  }
})();
