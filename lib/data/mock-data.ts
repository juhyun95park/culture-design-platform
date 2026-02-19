import type {
  ContentItem,
  ContentDetail,
  Region,
  RegionInsight,
} from "@/lib/types";

// 지역 데이터
export const REGIONS: Region[] = [
  { id: "seoul", sido: "서울특별시", label: "서울" },
  { id: "busan", sido: "부산광역시", label: "부산" },
  { id: "daegu", sido: "대구광역시", label: "대구" },
  { id: "incheon", sido: "인천광역시", label: "인천" },
  { id: "gwangju", sido: "광주광역시", label: "광주" },
  { id: "daejeon", sido: "대전광역시", label: "대전" },
  { id: "ulsan", sido: "울산광역시", label: "울산" },
  { id: "sejong", sido: "세종특별자치시", label: "세종" },
  { id: "gyeonggi", sido: "경기도", label: "경기" },
  { id: "gangwon", sido: "강원특별자치도", label: "강원" },
  { id: "chungbuk", sido: "충청북도", label: "충북" },
  { id: "chungnam", sido: "충청남도", label: "충남" },
  { id: "jeonbuk", sido: "전북특별자치도", label: "전북" },
  { id: "jeonnam", sido: "전라남도", label: "전남" },
  { id: "gyeongbuk", sido: "경상북도", label: "경북" },
  { id: "gyeongnam", sido: "경상남도", label: "경남" },
  { id: "jeju", sido: "제주특별자치도", label: "제주" },
];

// 카테고리별 색상 매핑
export const CATEGORY_COLORS: Record<string, string> = {
  문화시설: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  지역사업: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  창작지원: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  정책: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  공공프로그램: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  뉴미디어아트: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
};

// 목 콘텐츠 데이터
export const MOCK_CONTENTS: ContentItem[] = [
  {
    id: "1",
    title: "2025 지역문화 활성화 지원사업",
    category: "지역사업",
    region: { id: "seoul", sido: "서울특별시", label: "서울" },
    summary:
      "지역 문화예술 생태계 활성화를 위한 공모형 지원사업으로, 문화 소외지역 우선 지원",
    organization: "문화체육관광부",
    deadline: "2026-03-31T23:59:59Z",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-01-20T00:00:00Z",
    bookmarkCount: 342,
    viewCount: 1520,
    tags: ["지역문화", "공모사업", "문화예술"],
    sourceUrl: "https://www.mcst.go.kr",
    insightSummary:
      "문화 소외지역 중심의 프로젝트에 적합하며, 지역 협력 네트워크 구축 시 가점",
  },
  {
    id: "2",
    title: "예술인 창작지원 레지던시 프로그램",
    category: "창작지원",
    region: { id: "gyeonggi", sido: "경기도", label: "경기" },
    summary:
      "신진 예술인을 위한 3개월 단위 창작 공간 및 월 지원금 제공 레지던시",
    organization: "경기문화재단",
    deadline: "2026-02-28T23:59:59Z",
    createdAt: "2025-01-10T00:00:00Z",
    updatedAt: "2025-01-18T00:00:00Z",
    bookmarkCount: 256,
    viewCount: 980,
    tags: ["레지던시", "신진예술인", "창작공간"],
    sourceUrl: "https://www.ggcf.kr",
    insightSummary: "데뷔 5년 이내 예술인 대상, 포트폴리오 심사 비중 높음",
  },
  {
    id: "3",
    title: "부산 영화의전당 시설 이용 안내",
    category: "문화시설",
    region: { id: "busan", sido: "부산광역시", label: "부산" },
    summary:
      "아시아 최대 규모의 영화 전용 복합문화시설, 국제영화제 개최지",
    organization: "부산광역시",
    createdAt: "2024-12-01T00:00:00Z",
    updatedAt: "2025-01-05T00:00:00Z",
    bookmarkCount: 189,
    viewCount: 2340,
    tags: ["영화", "문화시설", "국제영화제"],
    sourceUrl: "https://www.dureraum.org",
    insightSummary:
      "영상/미디어아트 전시 및 상영에 적합, 연간 대관 일정 사전 확인 필요",
  },
  {
    id: "4",
    title: "문화비전 2030 지역문화진흥 기본계획",
    category: "정책",
    region: { id: "sejong", sido: "세종특별자치시", label: "세종" },
    summary:
      "지역 문화자원 발굴 및 문화 다양성 확대를 위한 중장기 정책 방향",
    organization: "문화체육관광부",
    createdAt: "2024-11-20T00:00:00Z",
    updatedAt: "2024-12-15T00:00:00Z",
    bookmarkCount: 421,
    viewCount: 3120,
    tags: ["문화정책", "문화비전", "지역문화"],
    sourceUrl: "https://www.mcst.go.kr",
    insightSummary:
      "정책 연구 및 사업 기획 시 참고 필수, 지역문화재단 연계사업 근거",
  },
  {
    id: "5",
    title: "광주 미디어아트 페스티벌 2025",
    category: "뉴미디어아트",
    region: { id: "gwangju", sido: "광주광역시", label: "광주" },
    summary:
      "아시아문화전당 중심의 미디어아트 국제 페스티벌, 신진작가 공모 진행",
    organization: "아시아문화원",
    deadline: "2026-04-15T23:59:59Z",
    createdAt: "2025-01-08T00:00:00Z",
    updatedAt: "2025-01-22T00:00:00Z",
    bookmarkCount: 178,
    viewCount: 890,
    tags: ["미디어아트", "페스티벌", "신진작가"],
    sourceUrl: "https://www.acc.go.kr",
    insightSummary:
      "미디어아트·인터랙티브 작품 전시 기회, 국제 네트워킹 가능",
  },
  {
    id: "6",
    title: "제주 문화예술 창업 인큐베이팅",
    category: "창작지원",
    region: { id: "jeju", sido: "제주특별자치도", label: "제주" },
    summary:
      "문화예술 기반 창업자를 위한 멘토링, 사업화 지원, 공간 제공 프로그램",
    organization: "제주문화예술재단",
    deadline: "2026-03-15T23:59:59Z",
    createdAt: "2025-01-12T00:00:00Z",
    updatedAt: "2025-01-19T00:00:00Z",
    bookmarkCount: 134,
    viewCount: 567,
    tags: ["창업지원", "인큐베이팅", "문화예술"],
    sourceUrl: "https://www.jfac.kr",
    insightSummary: "제주 이주 창작자 우대, 로컬 브랜딩 연계 가능",
  },
  {
    id: "7",
    title: "강원 산촌 문화체험 마을 조성사업",
    category: "공공프로그램",
    region: { id: "gangwon", sido: "강원특별자치도", label: "강원" },
    summary:
      "산촌 지역의 문화자원을 활용한 체험형 문화마을 조성 및 운영 지원",
    organization: "강원특별자치도",
    deadline: "2026-02-20T23:59:59Z",
    createdAt: "2025-01-05T00:00:00Z",
    updatedAt: "2025-01-16T00:00:00Z",
    bookmarkCount: 98,
    viewCount: 432,
    tags: ["산촌문화", "체험마을", "지역재생"],
    sourceUrl: "https://www.gwd.go.kr",
    insightSummary:
      "마을 단위 협력체 구성 필수, 지역주민 참여형 프로그램 가점",
  },
  {
    id: "8",
    title: "전통문화 디지털 아카이브 구축 지원",
    category: "정책",
    region: { id: "jeonbuk", sido: "전북특별자치도", label: "전북" },
    summary:
      "지역 전통문화 콘텐츠의 디지털화 및 아카이브 플랫폼 구축 지원사업",
    organization: "한국문화정보원",
    deadline: "2026-04-30T23:59:59Z",
    createdAt: "2025-01-18T00:00:00Z",
    updatedAt: "2025-01-23T00:00:00Z",
    bookmarkCount: 167,
    viewCount: 723,
    tags: ["디지털아카이브", "전통문화", "콘텐츠"],
    sourceUrl: "https://www.kcisa.kr",
    insightSummary:
      "디지털 전환 역량 보유 기관/단체 유리, 메타데이터 표준 적용 필수",
  },
  {
    id: "9",
    title: "대전 과학문화 융합 전시 공모",
    category: "뉴미디어아트",
    region: { id: "daejeon", sido: "대전광역시", label: "대전" },
    summary:
      "과학과 예술의 융합을 주제로 한 인터랙티브 전시 작품 공모전",
    organization: "대전시립미술관",
    deadline: "2026-03-20T23:59:59Z",
    createdAt: "2025-01-14T00:00:00Z",
    updatedAt: "2025-01-21T00:00:00Z",
    bookmarkCount: 145,
    viewCount: 612,
    tags: ["과학예술", "융합전시", "인터랙티브"],
    sourceUrl: "https://www.djmoca.go.kr",
    insightSummary: "KAIST, 대덕연구단지 협력 프로젝트 우대",
  },
  {
    id: "10",
    title: "인천 개항장 문화지구 활성화 사업",
    category: "지역사업",
    region: { id: "incheon", sido: "인천광역시", label: "인천" },
    summary:
      "개항장 역사문화자원을 활용한 문화예술 활성화 및 관광 연계 사업",
    organization: "인천광역시",
    deadline: "2026-02-15T23:59:59Z",
    createdAt: "2025-01-03T00:00:00Z",
    updatedAt: "2025-01-17T00:00:00Z",
    bookmarkCount: 112,
    viewCount: 534,
    tags: ["개항장", "역사문화", "도시재생"],
    sourceUrl: "https://www.incheon.go.kr",
    insightSummary:
      "근대건축물 활용 프로젝트에 적합, 중구청 협력 사전 조율 필요",
  },
  {
    id: "11",
    title: "울산 산업유산 문화콘텐츠 개발",
    category: "공공프로그램",
    region: { id: "ulsan", sido: "울산광역시", label: "울산" },
    summary:
      "산업도시 울산의 산업유산을 활용한 문화콘텐츠 기획 및 제작 지원",
    organization: "울산문화재단",
    deadline: "2026-03-10T23:59:59Z",
    createdAt: "2025-01-09T00:00:00Z",
    updatedAt: "2025-01-20T00:00:00Z",
    bookmarkCount: 87,
    viewCount: 389,
    tags: ["산업유산", "문화콘텐츠", "지역자원"],
    sourceUrl: "https://www.ucf.or.kr",
    insightSummary: "산업시설 접근 허가 사전 협의 필수, 안전교육 이수 필요",
  },
  {
    id: "12",
    title: "대구 예술인 복지지원 프로그램",
    category: "창작지원",
    region: { id: "daegu", sido: "대구광역시", label: "대구" },
    summary:
      "예술활동 증명 예술인 대상 의료비, 창작준비금, 자녀돌봄 지원",
    organization: "대구문화재단",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-15T00:00:00Z",
    bookmarkCount: 203,
    viewCount: 876,
    tags: ["예술인복지", "지원금", "의료비"],
    sourceUrl: "https://www.dgfc.or.kr",
    insightSummary:
      "예술활동증명 필수, 소득 기준 확인 필요, 중복 지원 제한 있음",
  },
];

// 목 상세 콘텐츠 데이터
export const MOCK_CONTENT_DETAILS: Record<string, ContentDetail> = {
  "1": {
    ...MOCK_CONTENTS[0],
    fullContent: `
## 사업 개요

2025 지역문화 활성화 지원사업은 문화체육관광부에서 주관하는 공모형 지원사업으로, 
지역 문화예술 생태계 활성화와 문화 소외지역 해소를 목표로 합니다.

## 지원 내용

- 사업비: 프로젝트당 최대 5천만원
- 지원 기간: 2025년 4월 ~ 12월 (9개월)
- 지원 분야: 공연, 전시, 축제, 문화교육, 커뮤니티 아트

## 신청 자격

- 지역 문화예술 단체 및 기관
- 비영리 민간단체
- 사회적기업, 협동조합
- 지역 문화재단

## 심사 기준

1. 사업의 창의성 및 예술성 (30%)
2. 지역사회 기여도 (25%)
3. 사업 실행 가능성 (25%)
4. 지속가능성 및 확산 가능성 (20%)
    `,
    applicationInfo: {
      target: "지역 문화예술 단체 및 기관, 비영리 민간단체",
      amount: "프로젝트당 최대 5천만원",
      period: "2025년 4월 ~ 12월",
      method: "온라인 접수 (문화체육관광부 공모사업 시스템)",
    },
    contactInfo: {
      name: "문화체육관광부 지역문화정책과",
      phone: "044-203-2613",
      email: "localculture@mcst.go.kr",
    },
    documents: [
      { title: "사업 공고문", url: "#" },
      { title: "신청서 양식", url: "#" },
      { title: "사업계획서 양식", url: "#" },
    ],
    relatedIds: ["4", "7", "10"],
  },
};

// 지역 인사이트 목 데이터
export const MOCK_REGION_INSIGHTS: RegionInsight[] = [
  {
    region: { id: "seoul", sido: "서울특별시", label: "서울" },
    totalAssets: 1234,
    categoryBreakdown: [
      { category: "문화시설", count: 456, percentage: 37 },
      { category: "창작지원", count: 312, percentage: 25 },
      { category: "정책", count: 198, percentage: 16 },
      { category: "지역사업", count: 156, percentage: 13 },
      { category: "공공프로그램", count: 78, percentage: 6 },
      { category: "뉴미디어아트", count: 34, percentage: 3 },
    ],
    topBookmarked: MOCK_CONTENTS.slice(0, 3),
    insightText:
      "서울은 문화시설 밀집도가 가장 높으며, 창작지원 프로그램이 활발합니다. 신진 예술인을 위한 레지던시와 전시 기회가 풍부합니다.",
  },
  {
    region: { id: "busan", sido: "부산광역시", label: "부산" },
    totalAssets: 567,
    categoryBreakdown: [
      { category: "문화시설", count: 189, percentage: 33 },
      { category: "지역사업", count: 156, percentage: 28 },
      { category: "창작지원", count: 98, percentage: 17 },
      { category: "뉴미디어아트", count: 67, percentage: 12 },
      { category: "정책", count: 34, percentage: 6 },
      { category: "공공프로그램", count: 23, percentage: 4 },
    ],
    topBookmarked: [MOCK_CONTENTS[2]],
    insightText:
      "부산은 영화·영상 분야 인프라가 강점이며, 국제영화제를 중심으로 한 문화사업이 활발합니다.",
  },
];

// 콘텐츠 검색/필터 함수
export function filterContents(
  contents: ContentItem[],
  filters: {
    region?: string;
    category?: string;
    keyword?: string;
    sort?: string;
  }
): ContentItem[] {
  let result = [...contents];

  // 지역 필터
  if (filters.region) {
    result = result.filter((c) => c.region.id === filters.region);
  }

  // 카테고리 필터
  if (filters.category) {
    result = result.filter((c) => c.category === filters.category);
  }

  // 키워드 검색
  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(keyword) ||
        c.summary.toLowerCase().includes(keyword) ||
        c.tags?.some((t) => t.toLowerCase().includes(keyword))
    );
  }

  // 정렬
  switch (filters.sort) {
    case "latest":
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "popular":
      result.sort((a, b) => b.viewCount - a.viewCount);
      break;
    case "bookmarks":
      result.sort((a, b) => b.bookmarkCount - a.bookmarkCount);
      break;
    case "deadline":
      result.sort((a, b) => {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return (
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
        );
      });
      break;
    default:
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  return result;
}
