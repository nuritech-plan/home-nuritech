/* 네이버 지도 (Maps JavaScript API v3) */
(function () {
  var box = document.getElementById('naverMap');
  if (!box) return;
  var cfg = window.NURI_CONFIG || {};
  var canvas = box.querySelector('.map-canvas'), fb = box.querySelector('.map-fallback');
  function fail() { box.classList.remove('ready'); box.classList.add('fail'); }
  if (!cfg.naverMapClientId) return;                 // 키가 없으면 안내 영역 유지
  window.navermap_authFailure = fail;                // 인증 실패(키·등록 URL 오류) 시
  var s = document.createElement('script');
  s.src = 'https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=' + encodeURIComponent(cfg.naverMapClientId) + '&submodules=geocoder';
  s.onerror = fail;
  s.onload = function () {
    try {
      var def = new naver.maps.LatLng(36.0105, 129.3225);   // 주소 변환 전 임시 중심 좌표
      var map = new naver.maps.Map(canvas, { center: def, zoom: 16, zoomControl: true, zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT } });
      var marker = new naver.maps.Marker({ position: def, map: map, title: cfg.title });
      var info = new naver.maps.InfoWindow({ content: '<div style="padding:10px 14px;font:600 14px sans-serif">' + (cfg.title || '') + '</div>' });
      box.classList.add('ready');
      if (naver.maps.Service && naver.maps.Service.geocode) {
        naver.maps.Service.geocode({ query: cfg.address }, function (status, res) {
          if (status !== naver.maps.Service.Status.OK || !res.v2.addresses.length) return;
          var a = res.v2.addresses[0], p = new naver.maps.LatLng(a.y, a.x);
          map.setCenter(p); marker.setPosition(p); info.open(map, marker);
        });
      }
    } catch (e) { fail(); }
  };
  document.head.appendChild(s);
})();
