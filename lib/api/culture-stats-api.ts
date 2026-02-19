/**
 * 문화공공데이터광장(kcisa) 문화기반시설 통계정보 API (15105210 / culture.go.kr id=416)
 * 공공데이터포털에서는 LINK 타입으로 안내되며, 실제 호출은 api.kcisa.kr 또는 culture.go.kr에서 제공.
 * 활용신청: 공공데이터포털 15105210 또는 문화공공데이터광장에서 OpenAPI 키 발급.
 */

const KCISA_BASE = "https://api.kcisa.kr/openapi/service/rest";

function getCultureStatsApiKey(): string | null {
  return process.env.CULTURE_OPENAPI_KEY ?? process.env.DATA_GO_KR_API_KEY ?? null;
}

/** 문화기반시설 통계 한 건 (시도·군구별, 연도별 등 - API 명세에 따라 필드 상이) */
export interface CultureStatsItem {
  [key: string]: string | number | undefined;
}

export interface CultureStatsResponse {
  response?: {
    header?: { resultCode?: string; resultMsg?: string };
    body?: {
      items?: { item?: CultureStatsItem | CultureStatsItem[] };
      numOfRows?: number;
      pageNo?: number;
      totalCount?: number;
    };
  };
  body?: {
    items?: { item?: CultureStatsItem | CultureStatsItem[] };
    numOfRows?: number;
    pageNo?: number;
    totalCount?: number;
  };
}

/**
 * 문화기반시설 통계정보 API 호출 (api.kcisa.kr)
 * 서비스 경로는 문화공공데이터광장(culture.go.kr) 상세에서 확인 후
 * .env에 CULTURE_KCISA_STATS_PATH 로 설정 (예: meta16/getCultureFacilityStats).
 * @param params numOfRows, pageNo
 * @returns 통계 목록 또는 실패 시 throw
 */
export async function getCultureStatsFromKcisa(params: {
  numOfRows?: number;
  pageNo?: number;
}): Promise<CultureStatsResponse> {
  const path = process.env.CULTURE_KCISA_STATS_PATH;
  if (!path) {
    throw new Error(
      "CULTURE_KCISA_STATS_PATH가 설정되지 않았습니다. 문화공공데이터광장(culture.go.kr) API 상세에서 요청 URL 경로를 확인해 넣으세요."
    );
  }

  const apiKey = getCultureStatsApiKey();
  if (!apiKey) {
    throw new Error(
      "CULTURE_OPENAPI_KEY 또는 DATA_GO_KR_API_KEY가 설정되지 않았습니다."
    );
  }

  const baseUrl = `${KCISA_BASE}/${path}`;
  const searchParams = new URLSearchParams({
    numOfRows: String(params.numOfRows ?? 10),
    pageNo: String(params.pageNo ?? 1),
  });
  const keyParam =
    apiKey.includes("%")
      ? `serviceKey=${apiKey}`
      : apiKey.includes("+") || apiKey.includes("=")
        ? `serviceKey=${encodeURIComponent(apiKey)}`
        : `serviceKey=${apiKey}`;
  const url = `${baseUrl}?${keyParam}&${searchParams.toString()}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "CultureDesignPlatform/1.0 (compatible; KCISA OpenAPI)",
    },
  });

  const responseText = await response.text();
  if (!response.ok) {
    const detail = responseText.slice(0, 500);
    throw new Error(
      `문화기반시설 통계 API 호출 실패: ${response.status} ${response.statusText}. 응답: ${detail}`
    );
  }

  let data: CultureStatsResponse;
  try {
    data = JSON.parse(responseText) as CultureStatsResponse;
  } catch {
    throw new Error(
      `API 응답이 JSON이 아닙니다. 응답: ${responseText.slice(0, 300)}`
    );
  }

  return data;
}

/**
 * 문화기반시설 통계 연동 가능 여부 (키와 경로가 모두 있을 때만 true)
 */
export function isCultureStatsKcisaConfigured(): boolean {
  return !!(
    process.env.CULTURE_KCISA_STATS_PATH &&
    (process.env.CULTURE_OPENAPI_KEY ?? process.env.DATA_GO_KR_API_KEY)
  );
}
