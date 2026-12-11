# 누리텍 리뉴얼 홈페이지 (프론트엔드 테스트)

디자인 확정용 HTML/CSS/JS 시안입니다. 확정 후 최신 Laravel 설치본으로 옮깁니다.

## 보는 방법
- GitHub Pages: 저장소 Settings > Pages > Source "Deploy from a branch" > main / (root) > Save
- 주소: https://nuritech-plan.github.io/home-nuritech/
- 내 PC: index.html 을 브라우저로 열기

## 파일
- index.html : 메인 (MAIN, BUSINESS, SOLUTION, REFERENCE, CONTACT, BOTTOM)
- *.html : 하위 페이지
- assets/css/style.css, assets/js/nuritech.js, assets/img/

## 참고
- 문구와 이미지는 시안입니다. 게시판과 문의 양식은 모양만 있고 저장되지 않습니다.
- 검색엔진에 노출되지 않도록 noindex 를 넣었습니다. 정식 오픈 때 제거합니다.
- 상단 메뉴와 하단은 모든 HTML 에 반복되어 있습니다. Laravel 전환 때 공통 레이아웃으로 합칩니다.
