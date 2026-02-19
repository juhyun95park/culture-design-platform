// 콘텐츠/자산 관련 타입 정의

// 지역 타입
export interface Region {
  id: string;
  sido: string; // 시/도
  sigungu?: string; // 시/군/구
  label: string; // 표시용 라벨
}

// 콘텐츠 카테고리/정보 유형
export type ContentCategory =
  | "문화시설"
  | "지역사업"
  | "창작지원"
  | "정책"
  | "공공프로그램"
  | "뉴미디어아트";

// 이용 목적 타입
export type UsagePurpose =
  | "정보탐색"
  | "지역정보"
  | "문화권"
  | "실무활용"
  | "정책분석";

// 정렬 옵션
export type SortOption =
  | "latest"
  | "popular"
  | "bookmarks"
  | "deadline";

// 콘텐츠 아이템 인터페이스
export interface ContentItem {
  id: string;
  title: string;
  category: ContentCategory;
  region: Region;
  summary: string; // 한 줄 요약
  description?: string; // 상세 설명
  organization?: string; // 제공 기관
  deadline?: string; // 마감일 (ISO string)
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  bookmarkCount: number;
  viewCount: number;
  tags?: string[];
  sourceUrl?: string; // 원문 링크
  insightSummary?: string; // 인사이트 요약
  relatedIds?: string[]; // 관련 콘텐츠 ID
}

// 콘텐츠 상세 정보 (상세 페이지용)
export interface ContentDetail extends ContentItem {
  fullContent: string; // 전체 내용
  images?: string[];
  documents?: {
    title: string;
    url: string;
  }[];
  contactInfo?: {
    name?: string;
    phone?: string;
    email?: string;
  };
  applicationInfo?: {
    target: string; // 지원 대상
    amount?: string; // 지원 금액
    period?: string; // 지원 기간
    method?: string; // 신청 방법
  };
}

// 필터 상태 인터페이스
export interface FilterState {
  region?: string; // 지역 ID
  category?: ContentCategory;
  purpose?: UsagePurpose;
  sort: SortOption;
  keyword?: string;
}

// 페이지네이션 정보
export interface PaginationInfo {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

// API 응답 타입
export interface ContentListResponse {
  items: ContentItem[];
  pagination: PaginationInfo;
}

// 북마크 아이템
export interface BookmarkItem {
  id: string;
  userId: string;
  contentId: string;
  content: ContentItem;
  createdAt: string;
  memo?: string;
}

// 지역 인사이트
export interface RegionInsight {
  region: Region;
  totalAssets: number;
  categoryBreakdown: {
    category: ContentCategory;
    count: number;
    percentage: number;
  }[];
  topBookmarked: ContentItem[];
  insightText: string; // 인사이트 문구
}
