/* 디자인 확인용 예시 데이터
 * Laravel 설치 후 게시판(공지사항·자료실·문의 및 상담)의 최신글 API 로 교체합니다.
 * cat: 게시판 이름 / secret: 비밀글(제목을 가립니다) */
const NEWS = [
  { cat: '공지사항', title: '[예시] 누리텍 홈페이지가 새롭게 개편되었습니다', date: '2026-12-10', href: 'notice.html' },
  { cat: '문의 및 상담', title: '비공개 문의입니다.', secret: true, date: '2026-12-09', href: 'inquiry.html' },
  { cat: '자료실', title: '[예시] 디지털 사이니지 제품 소개서', date: '2026-12-08', href: 'data.html' },
  { cat: '공지사항', title: '[예시] 연말 고객지원 운영 일정 안내', date: '2026-12-05', href: 'notice.html' },
  { cat: '자료실', title: '[예시] 키오스크 설치 환경 체크리스트', date: '2026-12-02', href: 'data.html' },
  { cat: '문의 및 상담', title: '비공개 문의입니다.', secret: true, date: '2026-12-01', href: 'inquiry.html' },
  { cat: '공지사항', title: '[예시] 2026년 지역기업 우수사례 수상 소식', date: '2026-11-27', href: 'notice.html' },
  { cat: '자료실', title: '[예시] 웹 호스팅 이용 안내서', date: '2026-11-20', href: 'data.html' }
];
