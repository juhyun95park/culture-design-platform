/**
 * 공공데이터포털 API 호출 유틸리티
 * https://www.data.go.kr/ 에서 발급받은 인증키를 .env 파일에 설정하세요
 */

// 환경 변수에서 API 키 가져오기
const getApiKey = (): string => {
  const apiKey = process.env.DATA_GO_KR_API_KEY;
  if (!apiKey) {
    throw new Error(
      'DATA_GO_KR_API_KEY가 설정되지 않았습니다. .env 파일에 인증키를 추가하세요.'
    );
  }
  return apiKey;
};

/**
 * 공공데이터포털 API 호출 기본 함수
 * @param baseUrl API 기본 URL (예: 'http://apis.data.go.kr/B551011/KorService1/...')
 * @param params 추가 파라미터 객체
 * @returns API 응답 데이터
 */
export async function fetchPublicData<T = any>(
  baseUrl: string,
  params: Record<string, string | number | undefined> = {}
): Promise<T> {
  const apiKey = getApiKey();

  const paramEntries = Object.entries(params)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => [key, String(value)] as const);

  // serviceKey는 인코딩 키를 그대로 써야 하므로 URLSearchParams로 넣지 않음 (이중 인코딩 방지)
  const searchParams = new URLSearchParams({
    numOfRows: '10',
    pageNo: '1',
    MobileOS: 'WIN',
    MobileApp: 'CultureDesignPlatform',
    _type: 'json',
    ...Object.fromEntries(paramEntries),
  });

  // 공공데이터포털: 일반인증키(인코딩)는 이미 % 인코딩되어 있으므로 그대로 전달(이중 인코딩 방지).
  // 디코딩 키(+ or = 포함)만 encodeURIComponent 처리.
  const keyParam =
    apiKey.includes('%')
      ? `serviceKey=${apiKey}`
      : apiKey.includes('+') || apiKey.includes('=')
        ? `serviceKey=${encodeURIComponent(apiKey)}`
        : `serviceKey=${apiKey}`;
  const url = `${baseUrl}?${keyParam}&${searchParams.toString()}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'CultureDesignPlatform/1.0 (compatible; Public Data Portal)',
      },
    });

    const responseText = await response.text();

    if (!response.ok) {
      const detail = responseText.slice(0, 500);
      const hint =
        response.status === 500 && /Unexpected errors?/i.test(detail)
          ? ' 인증키가 해당 API(한국관광공사 관광빅데이터 DataLabService 또는 국문 관광정보 KorService1)용인지 확인하세요.'
          : '';
      throw new Error(
        `API 호출 실패: ${response.status} ${response.statusText}. 응답: ${detail}${hint}`
      );
    }

    let data: T;
    try {
      data = JSON.parse(responseText) as T;
    } catch {
      throw new Error(`API 응답이 JSON이 아닙니다. 응답: ${responseText.slice(0, 300)}`);
    }

    // 공공데이터 API는 200이어도 body에 resultCode로 에러를 줄 수 있음
    const res = data as { response?: { header?: { resultCode?: string; resultMsg?: string } } };
    if (res?.response?.header?.resultCode && res.response.header.resultCode !== '0000') {
      const msg = res.response.header.resultMsg ?? res.response.header.resultCode;
      throw new Error(`공공데이터 API 오류: ${msg} (코드: ${res.response.header.resultCode})`);
    }

    return data;
  } catch (error) {
    console.error('공공데이터 API 호출 중 오류 발생:', error);
    throw error;
  }
}

// ========== 한국관광공사 관광빅데이터 정보서비스 (DataLabService) ==========
// End Point: https://apis.data.go.kr/B551011/DataLabService
// 활용신청: 관광빅데이터 정보서비스_GW (metcoRegnVisitrDDList, locgoRegnVisitrDDList 등)

const DATA_LAB_BASE = 'https://apis.data.go.kr/B551011/DataLabService';

export interface DataLabVisitorParams {
  /** 조회 시작일 (YYYYMMDD) */
  startYmd?: string;
  /** 조회 종료일 (YYYYMMDD) */
  endYmd?: string;
  numOfRows?: number;
  pageNo?: number;
}

/** 광역 지자체 지역방문자수 집계 응답 (메타데이터 구조는 API 응답에 따름) */
export interface MetcoRegnVisitrDDListResponse {
  response?: {
    header?: { resultCode?: string; resultMsg?: string };
    body?: {
      items?: { item?: Array<Record<string, string | number>> };
      numOfRows?: number;
      pageNo?: number;
      totalCount?: number;
    };
  };
}

/** 광역 지자체 지역방문자수 집계 데이터 조회 */
export async function getMetcoRegnVisitrDDList(
  params: DataLabVisitorParams = {}
): Promise<MetcoRegnVisitrDDListResponse> {
  const startYmd = params.startYmd ?? (() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
  })();
  const endYmd = params.endYmd ?? (() => {
    return new Date().toISOString().slice(0, 10).replace(/-/g, '');
  })();
  const url = `${DATA_LAB_BASE}/metcoRegnVisitrDDList`;
  return fetchPublicData<MetcoRegnVisitrDDListResponse>(url, {
    ...params,
    startYmd,
    endYmd,
  });
}

/** 기초 지자체 지역방문자수 집계 데이터 조회 */
export async function getLocgoRegnVisitrDDList(
  params: DataLabVisitorParams = {}
): Promise<MetcoRegnVisitrDDListResponse> {
  const startYmd = params.startYmd ?? (() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
  })();
  const endYmd = params.endYmd ?? (() => {
    return new Date().toISOString().slice(0, 10).replace(/-/g, '');
  })();
  const url = `${DATA_LAB_BASE}/locgoRegnVisitrDDList`;
  return fetchPublicData<MetcoRegnVisitrDDListResponse>(url, {
    ...params,
    startYmd,
    endYmd,
  });
}

/**
 * 문화시설 정보 조회 API 예시
 * 실제 사용할 API의 URL과 파라미터에 맞게 수정하세요
 */
export interface CulturalFacilityParams {
  areaCode?: string; // 지역코드
  sigunguCode?: string; // 시군구코드
  cat1?: string; // 대분류
  cat2?: string; // 중분류
  cat3?: string; // 소분류
  numOfRows?: number;
  pageNo?: number;
}

/** 한국관광공사 API 지역코드 (areaCode) - 구 API (2026 이전) */
export const AREA_CODE_BY_REGION_ID: Record<string, string> = {
  seoul: "1",
  incheon: "2",
  daejeon: "3",
  daegu: "4",
  gwangju: "5",
  busan: "6",
  ulsan: "7",
  sejong: "8",
  gyeonggi: "31",
  gangwon: "32",
  chungbuk: "33",
  chungnam: "34",
  gyeongbuk: "35",
  gyeongnam: "36",
  jeonbuk: "37",
  jeonnam: "38",
  jeju: "39",
};

/** 2026.01.12~ 법정동시도코드(lDongRegnCd) - 행정표준코드 시도 기준 */
export const L_DONG_REGION_CD_BY_REGION_ID: Record<string, string> = {
  seoul: "11",
  busan: "26",
  daegu: "27",
  incheon: "28",
  gwangju: "29",
  daejeon: "30",
  ulsan: "31",
  sejong: "36",
  gyeonggi: "41",
  gangwon: "42",
  chungbuk: "43",
  chungnam: "44",
  jeonbuk: "45",
  jeonnam: "46",
  gyeongbuk: "47",
  gyeongnam: "48",
  jeju: "50",
};

export interface CulturalFacilityItem {
  contentid: string;
  contenttypeid: string;
  title: string;
  addr1: string;
  addr2?: string;
  mapx: string;
  mapy: string;
  tel?: string;
  firstimage?: string;
  firstimage2?: string;
  areacode?: string;
}

export interface CulturalFacilityResponse {
  response: {
    header: {
      resultCode: string;
      resultMsg: string;
    };
    body: {
      items?: {
        item: CulturalFacilityItem | CulturalFacilityItem[];
      };
      numOfRows: number;
      pageNo: number;
      totalCount: number;
    };
  };
}

/**
 * 문화시설 정보 조회 (구 API: areaCode 사용, 2026 이전)
 * https://www.data.go.kr/data/15101578/openapi.do
 */
export async function getCulturalFacilities(
  params: CulturalFacilityParams = {}
): Promise<CulturalFacilityResponse> {
  const baseUrl =
    'https://apis.data.go.kr/B551011/KorService1/areaBasedList1';
  const areaCode = params.areaCode ?? '1';
  return fetchPublicData<CulturalFacilityResponse>(baseUrl, {
    ...params,
    areaCode,
    listYN: 'Y',
    arrange: 'A',
  });
}

/** 2026.01.12~ 지역기반 목록 요청 파라미터 (법정동시도코드) */
export interface CulturalFacilityParams2 {
  lDongRegnCd?: string; // 법정동시도코드 (11=서울, 26=부산 등)
  lDongSignguCd?: string; // 법정동시군구코드 (선택)
  numOfRows?: number;
  pageNo?: number;
}

/**
 * 지역기반 관광정보 조회 (2026 신규: lDongRegnCd 사용)
 * 26.01.12~ areaCode 미표출 대체.
 */
export async function getCulturalFacilities2(
  params: CulturalFacilityParams2 = {}
): Promise<CulturalFacilityResponse> {
  const baseUrl =
    'https://apis.data.go.kr/B551011/KorService1/areaBasedList2';
  const lDongRegnCd = params.lDongRegnCd ?? '11'; // 기본 서울
  return fetchPublicData<CulturalFacilityResponse>(baseUrl, {
    ...params,
    lDongRegnCd,
    listYN: 'Y',
    arrange: 'A',
  });
}

/**
 * 지역 정보 조회 예시 함수
 */
export interface AreaResponse {
  response: {
    header: {
      resultCode: string;
      resultMsg: string;
    };
    body: {
      items: {
        item: Array<{
          code: string;
          name: string;
          rnum: number;
        }>;
      };
    };
  };
}

export async function getAreas(): Promise<AreaResponse> {
  const baseUrl = 'https://apis.data.go.kr/B551011/KorService1/areaCode1';

  return fetchPublicData<AreaResponse>(baseUrl, {
    numOfRows: 100,
  });
}

/**
 * 키워드 검색 API (한국관광공사 국문 관광정보)
 * https://www.data.go.kr/data/15101972/openapi.do
 */
export interface SearchKeywordParams {
  keyword: string;
  areaCode?: string;
  numOfRows?: number;
  pageNo?: number;
  contentTypeId?: string;
}

export interface SearchKeywordResponse {
  response: {
    header: { resultCode: string; resultMsg: string };
    body: {
      items?: {
        item: Array<{
          contentid: string;
          contenttypeid: string;
          title: string;
          addr1: string;
          addr2?: string;
          mapx: string;
          mapy: string;
          tel?: string;
          firstimage?: string;
          firstimage2?: string;
          areacode?: string;
        }>;
      };
      numOfRows: number;
      pageNo: number;
      totalCount: number;
    };
  };
}

export async function searchKeyword(
  params: SearchKeywordParams
): Promise<SearchKeywordResponse> {
  const baseUrl =
    'https://apis.data.go.kr/B551011/KorService1/searchKeyword1';
  return fetchPublicData<SearchKeywordResponse>(baseUrl, {
    ...params,
    listYN: 'Y',
    arrange: 'A',
  });
}

/** 2026.01.12~ 키워드 검색 요청 (lDongRegnCd 사용) */
export interface SearchKeywordParams2 {
  keyword: string;
  lDongRegnCd?: string;
  numOfRows?: number;
  pageNo?: number;
}

export async function searchKeyword2(
  params: SearchKeywordParams2
): Promise<SearchKeywordResponse> {
  const baseUrl =
    'https://apis.data.go.kr/B551011/KorService1/searchKeyword2';
  return fetchPublicData<SearchKeywordResponse>(baseUrl, {
    ...params,
    listYN: 'Y',
    arrange: 'A',
  });
}

/**
 * 공통 상세정보 조회 (한국관광공사 국문 관광정보)
 */
export interface DetailCommonParams {
  contentId: string;
  contentTypeId?: string;
}

export interface DetailCommonItem {
  contentid: string;
  contenttypeid: string;
  title: string;
  addr1: string;
  addr2?: string;
  mapx: string;
  mapy: string;
  tel?: string;
  firstimage?: string;
  overview?: string;
  homepage?: string;
}

export interface DetailCommonResponse {
  response: {
    header: { resultCode: string; resultMsg: string };
    body: {
      items?: {
        item: DetailCommonItem | DetailCommonItem[];
      };
    };
  };
}

export async function getDetailCommon(
  params: DetailCommonParams
): Promise<DetailCommonResponse> {
  const baseUrl =
    'https://apis.data.go.kr/B551011/KorService1/detailCommon1';
  return fetchPublicData<DetailCommonResponse>(baseUrl, {
    ...params,
    defaultYN: 'Y',
    firstImageYN: 'Y',
    addrinfoYN: 'Y',
    overviewYN: 'Y',
  });
}

// ========== 한국문화정보원 전국문화기반시설총람 정보조회서비스 (B553457) ==========
// https://www.data.go.kr/data/15125097/openapi.do

const CULTURE_FACILITY_BASE = 'https://apis.data.go.kr/B553457/rgnCltrFcltExmnv1';

/** 시설 유형별 경로: 도서관, 박물관, 미술관, 생활문화센터, 문학관 */
const CULTURE_FACILITY_PATHS: Record<string, string> = {
  library: 'clifLbrryv1',
  museum: 'clifMsmv1',
  art: 'clifArglv1',
  center: 'clifLvclCntrv1',
  literature: 'clifLtrm1',
};

export interface CultureFacilityItem {
  fcltNm?: string;      // 시설명
  rdnmadr?: string;     // 소재지도로명주소
  lnmadr?: string;      // 소재지지번주소
  telno?: string;       // 연락처
  hmpgUrl?: string;     // 홈페이지
  opnngTime?: string;   // 개관일정
  etc?: string;         // 기타
  [key: string]: string | number | undefined;
}

export interface CultureFacilityResponse {
  response?: {
    header?: { resultCode?: string; resultMsg?: string };
    body?: {
      items?: { item?: CultureFacilityItem | CultureFacilityItem[] };
      numOfRows?: number;
      pageNo?: number;
      totalCount?: number;
    };
  };
  body?: {
    items?: { item?: CultureFacilityItem | CultureFacilityItem[] };
    numOfRows?: number;
    pageNo?: number;
    totalCount?: number;
  };
}

/**
 * 한국문화정보원 문화기반시설 목록 조회 (전국문화기반시설총람)
 * @param facilityType library | museum | art | center | literature
 */
export async function getCultureFacilityList(
  facilityType: keyof typeof CULTURE_FACILITY_PATHS = 'library',
  params: { numOfRows?: number; pageNo?: number } = {}
): Promise<CultureFacilityResponse> {
  const path = CULTURE_FACILITY_PATHS[facilityType] ?? CULTURE_FACILITY_PATHS.library;
  const baseUrl = `${CULTURE_FACILITY_BASE}/${path}`;
  return fetchPublicData<CultureFacilityResponse>(baseUrl, {
    numOfRows: params.numOfRows ?? 20,
    pageNo: params.pageNo ?? 1,
  });
}

/**
 * 여러 유형의 문화기반시설을 합쳐서 조회 (도서관+박물관+미술관 등)
 */
export async function getCultureFacilityListAll(
  params: { numOfRows?: number; pageNo?: number } = {}
): Promise<{ items: CultureFacilityItem[]; totalCount: number }> {
  const perType = Math.min(20, Math.max(5, (params.numOfRows ?? 20) / 4));
  const types = ['library', 'museum', 'art', 'center'] as const;
  const all: CultureFacilityItem[] = [];
  let totalCount = 0;

  for (const t of types) {
    try {
      const res = await getCultureFacilityList(t, { numOfRows: perType, pageNo: params.pageNo ?? 1 });
      const raw = res.response?.body?.items?.item ?? res.body?.items?.item;
      const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
      all.push(...list);
      totalCount += res.response?.body?.totalCount ?? res.body?.totalCount ?? list.length;
    } catch {
      // 유형별 실패 시 무시
    }
  }
  return { items: all, totalCount: totalCount || all.length };
}
