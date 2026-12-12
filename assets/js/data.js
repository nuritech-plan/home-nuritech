/* 디자인 확인용 예시 데이터 (등록일 · 조회수 모두 예시)
 * Laravel 설치 후에는 주요사례 · 게시판 테이블에서 가져오는 API 로 교체합니다.
 * 목록은 등록일 최신순으로 정렬되어 표시됩니다. */
const WORKS = [
  { id: 1, cat: '웹 솔루션', title: '포항시 국민여가캠핑장 웹사이트 및 예약관리시스템', date: '2024-11-20', img: 'work_web' },
  { id: 2, cat: '웹 솔루션', title: '포항공과대학교 융합대학원 홈페이지', date: '2024-08-05', img: 'work_web' },
  { id: 3, cat: '웹 솔루션', title: '(주)더프라임 입점식쇼핑몰 농사프렌즈', date: '2023-12-14', img: 'work_web' },
  { id: 4, cat: '웹 솔루션', title: '6PM 안드로이드용 모바일 어플리케이션 개발', date: '2023-06-30', img: 'work_web' },
  { id: 5, cat: '웹 솔루션', title: '포항공과대학교 창의적미래기계기술사업단 홈페이지', date: '2022-10-12', img: 'work_web' },
  { id: 6, cat: '사이니지', title: '주차안내시스템 연동 옥외용 DID', date: '2024-05-17', img: 'work_signage' },
  { id: 7, cat: '사이니지', title: '대구와룡시장 디지털 사이니지 비즈큐 공급', date: '2023-09-21', img: 'work_signage' },
  { id: 8, cat: '사이니지', title: '대구 신매시장 스마트상점정보제공시스템', date: '2023-03-08', img: 'work_signage' },
  { id: 9, cat: '키오스크', title: '조달청 해외전자조달시스템 구축 현황 홍보용 키오스크', date: '2022-12-02', img: 'work_kiosk' }
];
const POSTS = [
  { id: 15, cat: '공지사항', title: '[예시] 누리텍 홈페이지가 새롭게 개편되었습니다', date: '2026-12-10', author: '누리텍', views: 128 },
  { id: 14, cat: '문의 및 상담', title: '비공개 문의입니다.', secret: true, date: '2026-12-09', author: '홍*동', views: 6 },
  { id: 13, cat: '자료실', title: '[예시] 디지털 사이니지 제품 소개서', date: '2026-12-08', author: '누리텍', views: 94 },
  { id: 12, cat: '공지사항', title: '[예시] 연말 고객지원 운영 일정 안내', date: '2026-12-05', author: '누리텍', views: 77 },
  { id: 11, cat: '자료실', title: '[예시] 키오스크 설치 환경 체크리스트', date: '2026-12-02', author: '누리텍', views: 65 },
  { id: 10, cat: '문의 및 상담', title: '비공개 문의입니다.', secret: true, date: '2026-12-01', author: '김*영', views: 4 },
  { id: 9, cat: '공지사항', title: '[예시] 2026년 지역기업 우수사례 수상 소식', date: '2026-11-27', author: '누리텍', views: 112 },
  { id: 8, cat: '자료실', title: '[예시] 웹 호스팅 이용 안내서', date: '2026-11-20', author: '누리텍', views: 58 },
  { id: 7, cat: '문의 및 상담', title: '[예시] 상점 사이니지 설치 비용이 궁금합니다', date: '2026-11-14', author: '이*수', views: 31 },
  { id: 6, cat: '공지사항', title: '[예시] 서버 정기 점검 안내', date: '2026-11-08', author: '누리텍', views: 49 },
  { id: 5, cat: '자료실', title: '[예시] 회사 소개서', date: '2026-10-30', author: '누리텍', views: 140 },
  { id: 4, cat: '문의 및 상담', title: '비공개 문의입니다.', secret: true, date: '2026-10-22', author: '박*호', views: 3 },
  { id: 3, cat: '공지사항', title: '[예시] 추석 연휴 고객지원 안내', date: '2026-09-24', author: '누리텍', views: 61 },
  { id: 2, cat: '자료실', title: '[예시] 모바일 앱 개발 사례집', date: '2026-09-10', author: '누리텍', views: 37 },
  { id: 1, cat: '공지사항', title: '[예시] 홈페이지 이용 안내', date: '2026-09-01', author: '누리텍', views: 52 }
];
/* 메인 화면 '고객지원 새소식'용 : 최신 게시글 (게시글 상세로 연결) */
const NEWS = POSTS.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 8).map(function (p) {
  return { cat: p.cat, title: p.title, secret: p.secret, date: p.date, href: 'board-view.html?id=' + p.id };
});
