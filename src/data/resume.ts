export const resumeContact = {
  name: '박상아',
  jobTitle: 'Frontend Developer',
  email: 'sangapark34@naver.com',
};

export const resumeSkills = [
  { title: '언어', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { title: '프론트엔드', items: ['React', 'Next.js'] },
  { title: '상태', items: ['Zustand', 'TanStack Query'] },
  { title: '플랫폼', items: ['Shopify (Liquid)', 'NHN Shopby', '카페24', '아임웹'] },
];

export const workHighlights: Record<string, string[]> = {
  '(주)모리엔티드': [
    '영업 제안용 Shopify 데모 스토어를 기획하고 화면 디자인부터 UI 구현과 QA까지 담당',
    '테마 커스터마이징 범위를 검토하고 개발 환경을 구성한 뒤, 구축 절차와 작업 기준을 문서화',
    '타 부서의 요청에 따라 자사 홈페이지의 기존 코드를 분석하고 UI 개선 사항을 반영',
    '고객사 이벤트 당첨자 조회 시 전화번호 노출을 발견해 마스킹을 강화하고 조회 로직을 수정',
  ],
  케이에이치이노베이션: [
    '작업안내서와 디자인 시안을 바탕으로 카페24·NHN Shopby 쇼핑몰의 PC·모바일 화면과 JavaScript 인터랙션 구현',
    '전북생생장터 주문서에서 배송지별로 상품과 수량을 지정하고, 주문상세 화면에서도 각 배송지의 주문 내역을 확인할 수 있도록 기능 확장',
    '여러 쇼핑몰에서 반복되는 슬라이드와 타임세일 타이머를 모듈화해 유사 페이지 개발 시간을 약 30% 단축',
    '신규 입사자가 개발 환경을 설정하고 공통 UI를 재사용할 수 있도록 사내 위키에 설정 절차와 사용 예시를 정리',
  ],
};

export const resumeProjects = [
  {
    slug: 'naeconcertbutakhae',
    role: '데브코스 팀 프로젝트 · 프론트엔드 팀장',
    highlights: [
      '장소 사이의 이동 일정을 자동 생성해 일정 입력을 21회에서 16회로 단축',
      '장소 검색에 디바운스를 적용해 API 호출을 평균 6회에서 1회로 줄임',
    ],
  },
  {
    slug: 'freshjb',
    role: '케이에이치이노베이션 · 프론트엔드 개발',
    highlights: [
      '한 주문에서 여러 배송지에 상품을 나누어 보낼 수 있도록 주문서를 확장하고, 배송지별 배정 수량과 총 주문 수량이 일치하는지 검증',
    ],
  },
  {
    slug: 'pokemonstore',
    role: '케이에이치이노베이션 · 웹 퍼블리싱',
    highlights: [
      '공식몰의 PC·모바일 UI를 구현하고, 상품과 이벤트 이미지를 카드로 살펴볼 수 있는 갤러리형 게시판을 JavaScript로 개발',
    ],
  },
];
