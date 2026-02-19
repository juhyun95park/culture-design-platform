/**
 * 공공데이터 API → 앱 타입 변환 및 통합 API
 * 1순위: 한국문화정보원 전국문화기반시설총람(B553457) - 문화기반시설 통계/목록
 * 2순위: 한국관광공사 국문 관광정보(KorService1)
 * 실패 시 빈 결과 반환 (호출부에서 목 데이터로 폴백 가능)
 */

import {
  getCultureFacilityListAll,
  getCulturalFacilities,
  getCulturalFacilities2,
  searchKeyword,
  searchKeyword2,
  getDetailCommon,
  AREA_CODE_BY_REGION_ID,
  L_DONG_REGION_CD_BY_REGION_ID,
  type CulturalFacilityItem,
  type CultureFacilityItem,
  type DetailCommonItem,
} from "@/lib/api/data-go-kr";
import type {
  ContentItem,
  ContentDetail,
  Region,
  RegionInsight,
} from "@/lib/types";
import type { ContentCategory } from "@/lib/types";
import { REGIONS } from "@/lib/data/mock-data";

const AREA_CODE_TO_REGION_ID: Record<string, string> = Object.fromEntries(
  Object.entries(AREA_CODE_BY_REGION_ID).map(([id, code]) => [code, id])
);

const L_DONG_REGION_CD_TO_REGION_ID: Record<string, string> = Object.fromEntries(
  Object.entries(L_DONG_REGION_CD_BY_REGION_ID).map(([id, code]) => [code, id])
);

function getRegionByRegionId(regionId: string): Region {
  return REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
}

function getRegionByAreaCode(areaCode: string | undefined): Region {
  if (!areaCode) return REGIONS[0];
  const regionId = AREA_CODE_TO_REGION_ID[areaCode] ?? "seoul";
  return getRegionByRegionId(regionId);
}

function getRegionByLDongRegnCd(lDongRegnCd: string | undefined): Region {
  if (!lDongRegnCd) return REGIONS[0];
  const regionId = L_DONG_REGION_CD_TO_REGION_ID[lDongRegnCd] ?? "seoul";
  return getRegionByRegionId(regionId);
}

/** 관광정보 콘텐츠유형 → 앱 카테고리 */
function contentTypeToCategory(contentTypeId: string): ContentCategory {
  const id = String(contentTypeId);
  if (id === "14") return "문화시설";
  if (id === "15") return "공공프로그램"; // 축제·행사
  if (id === "12") return "지역사업"; // 관광지
  if (id === "28") return "뉴미디어아트"; // 레포츠
  if (id === "25") return "지역사업"; // 여행코스
  return "문화시설";
}

/** API 단일 객체가 배열인 경우 정규화 */
function normalizeItemArray<T>(item: T | T[] | undefined): T[] {
  if (item == null) return [];
  return Array.isArray(item) ? item : [item];
}

/** KorService1 목록/검색 한 건 → ContentItem */
function mapKorItemToContentItem(
  raw: CulturalFacilityItem | (Omit<CulturalFacilityItem, "areacode"> & { areacode?: string }),
  region?: Region
): ContentItem {
  const r = raw as { contentid: string; contenttypeid: string; title: string; addr1?: string; areacode?: string };
  const reg = region ?? getRegionByAreaCode(r.areacode);
  const now = new Date().toISOString();
  const id = `kor-${r.contentid}`;
  const summary = r.addr1 ? `${r.addr1}` : "한국관광공사 제공 관광정보";
  return {
    id,
    title: r.title || "제목 없음",
    category: contentTypeToCategory(r.contenttypeid),
    region: reg,
    summary,
    organization: "한국관광공사",
    createdAt: now,
    updatedAt: now,
    bookmarkCount: 0,
    viewCount: 0,
    tags: ["공공데이터", "관광정보"],
    sourceUrl: undefined,
    insightSummary: summary,
  };
}

/** 주소 문자열에서 지역 추론 (시도명 포함 여부) */
function getRegionFromAddress(addr: string | undefined): Region {
  if (!addr) return REGIONS[0];
  for (const r of REGIONS) {
    if (addr.includes(r.sido) || addr.includes(r.label)) return r;
  }
  return REGIONS[0];
}

/** 한국문화정보원 시설 한 건 → ContentItem */
function mapCultureFacilityToContentItem(
  raw: CultureFacilityItem,
  index: number
): ContentItem {
  const now = new Date().toISOString();
  const addr = raw.rdnmadr ?? raw.lnmadr ?? "";
  const region = getRegionFromAddress(addr);
  const title = raw.fcltNm ?? "문화기반시설";
  const id = `culture-${region.id}-${index}-${String(raw.fcltNm ?? index).slice(0, 20)}`.replace(/\s/g, "_");
  const summary = addr || raw.etc || "한국문화정보원 전국문화기반시설총람";
  return {
    id,
    title,
    category: "문화시설",
    region,
    summary,
    organization: "한국문화정보원",
    createdAt: now,
    updatedAt: now,
    bookmarkCount: 0,
    viewCount: 0,
    tags: ["문화기반시설", "공공데이터"],
    sourceUrl: raw.hmpgUrl ?? undefined,
    insightSummary: summary,
  };
}

/** 지역 ID → areaCode (구 API) */
function regionIdToAreaCode(regionId: string | undefined): string {
  if (!regionId) return "1";
  return AREA_CODE_BY_REGION_ID[regionId] ?? "1";
}

/** 지역 ID → 법정동시도코드 lDongRegnCd (2026 신규 API) */
function regionIdToLDongRegnCd(regionId: string | undefined): string {
  if (!regionId) return "11";
  return L_DONG_REGION_CD_BY_REGION_ID[regionId] ?? "11";
}

/** 지역/카테고리별 자산 목록 - 1순위 한국문화정보원, 2순위 한국관광공사 */
export interface GetAssetsByRegionParams {
  regionId?: string;
  category?: ContentCategory;
  page?: number;
  pageSize?: number;
}

export async function getAssetsByRegion(
  params: GetAssetsByRegionParams = {}
): Promise<{ items: ContentItem[]; totalCount: number }> {
  const page = params.page ?? 1;
  const pageSize = Math.min(params.pageSize ?? 20, 100);
  const region = params.regionId ? getRegionByRegionId(params.regionId) : undefined;

  try {
    const { items: cultureItems, totalCount: cultureTotal } = await getCultureFacilityListAll({
      numOfRows: pageSize * 2,
      pageNo: page,
    });
    if (cultureItems.length > 0) {
      const items: ContentItem[] = cultureItems.map((row, i) =>
        mapCultureFacilityToContentItem(row, (page - 1) * pageSize + i)
      );
      let filtered = params.regionId
        ? items.filter((c) => c.region.id === params.regionId)
        : items;
      if (params.category) filtered = filtered.filter((c) => c.category === params.category);
      filtered = filtered.slice(0, pageSize);
      return { items: filtered, totalCount: params.regionId ? filtered.length : cultureTotal };
    }
  } catch (e) {
    console.warn("[public-data-api] getCultureFacilityListAll fallback:", e);
  }

  try {
    let res: Awaited<ReturnType<typeof getCulturalFacilities2>>;
    try {
      res = await getCulturalFacilities2({
        lDongRegnCd: regionIdToLDongRegnCd(params.regionId),
        numOfRows: pageSize,
        pageNo: page,
      });
    } catch {
      res = await getCulturalFacilities({
        areaCode: regionIdToAreaCode(params.regionId),
        numOfRows: pageSize,
        pageNo: page,
      }) as Awaited<ReturnType<typeof getCulturalFacilities2>>;
    }

    const raw = res.response?.body?.items?.item;
    const list = normalizeItemArray(raw);
    const totalCount = res.response?.body?.totalCount ?? list.length;
    const items: ContentItem[] = list.map((row) => {
      const r = row as CulturalFacilityItem & { lDongRegnCd?: string; areacode?: string };
      const reg =
        region ??
        (r.areacode ? getRegionByAreaCode(r.areacode) : null) ??
        (r.lDongRegnCd ? getRegionByLDongRegnCd(r.lDongRegnCd) : null);
      return mapKorItemToContentItem(row, reg ?? undefined);
    });
    if (params.category) {
      const filtered = items.filter((c) => c.category === params.category);
      return { items: filtered, totalCount: filtered.length };
    }
    return { items, totalCount };
  } catch (e) {
    console.error("[public-data-api] getAssetsByRegion error:", e);
    return { items: [], totalCount: 0 };
  }
}

/** 키워드 검색 - KorService1 searchKeyword1 */
export interface SearchAssetsParams {
  keyword: string;
  regionId?: string;
  page?: number;
  pageSize?: number;
}

export async function searchAssets(
  params: SearchAssetsParams
): Promise<{ items: ContentItem[]; totalCount: number }> {
  const keyword = params.keyword?.trim();
  const pageSize = Math.min(params.pageSize ?? 20, 100);

  if (keyword) {
    try {
      const { items: cultureItems } = await getCultureFacilityListAll({
        numOfRows: 100,
        pageNo: 1,
      });
      const k = keyword.toLowerCase();
      const matched = cultureItems.filter(
        (row) =>
          (row.fcltNm && row.fcltNm.toLowerCase().includes(k)) ||
          (row.rdnmadr && row.rdnmadr.toLowerCase().includes(k)) ||
          (row.lnmadr && row.lnmadr.toLowerCase().includes(k)) ||
          (row.etc && row.etc.toLowerCase().includes(k))
      );
      const items: ContentItem[] = matched.map((row, i) =>
        mapCultureFacilityToContentItem(row, i)
      );
      const byRegion = params.regionId
        ? items.filter((c) => c.region.id === params.regionId)
        : items;
      const page = params.page ?? 1;
      const start = (page - 1) * pageSize;
      return {
        items: byRegion.slice(start, start + pageSize),
        totalCount: byRegion.length,
      };
    } catch (e) {
      console.warn("[public-data-api] searchAssets culture fallback:", e);
    }
  }

  try {
    if (!keyword) return { items: [], totalCount: 0 };
    const page = params.page ?? 1;
    const lDongRegnCd = params.regionId ? regionIdToLDongRegnCd(params.regionId) : undefined;
    const areaCode = params.regionId ? regionIdToAreaCode(params.regionId) : undefined;

    let res: Awaited<ReturnType<typeof searchKeyword2>>;
    try {
      res = await searchKeyword2({
        keyword,
        lDongRegnCd,
        numOfRows: pageSize,
        pageNo: page,
      });
    } catch {
      res = await searchKeyword({
        keyword,
        areaCode,
        numOfRows: pageSize,
        pageNo: page,
      });
    }

    const raw = res.response?.body?.items?.item;
    const list = Array.isArray(raw) ? raw : [];
    const totalCount = res.response?.body?.totalCount ?? list.length;

    const items: ContentItem[] = list.map((row) => {
      const r = row as { areacode?: string; lDongRegnCd?: string };
      const region = r.lDongRegnCd
        ? getRegionByLDongRegnCd(r.lDongRegnCd)
        : getRegionByAreaCode(r.areacode);
      return mapKorItemToContentItem(row as CulturalFacilityItem, region);
    });

    return { items, totalCount };
  } catch (e) {
    console.error("[public-data-api] searchAssets error:", e);
    return { items: [], totalCount: 0 };
  }
}

/** 자산 상세 - KorService1 detailCommon1 (id는 "kor-123" 형식 가능) */
export async function getAssetDetail(
  contentId: string
): Promise<ContentDetail | null> {
  try {
    const rawId = contentId.startsWith("kor-") ? contentId.slice(4) : contentId;
    if (!rawId) return null;

    const res = await getDetailCommon({ contentId: rawId });
    const raw = res.response?.body?.items?.item;
    const list = normalizeItemArray(raw as DetailCommonItem | DetailCommonItem[] | undefined);
    const item = list[0];
    if (!item) return null;

    const region = getRegionByAreaCode(undefined);
    const base = mapKorItemToContentItem(
      { ...item, areacode: undefined } as CulturalFacilityItem,
      region
    );
    const fullContent = item.overview ?? base.summary;
    const detail: ContentDetail = {
      ...base,
      id: `kor-${item.contentid}`,
      fullContent: fullContent || "상세 정보가 없습니다.",
      sourceUrl: item.homepage ?? undefined,
      contactInfo: item.tel ? { phone: item.tel } : undefined,
    };
    return detail;
  } catch (e) {
    console.error("[public-data-api] getAssetDetail error:", e);
    return null;
  }
}

/** 지역 목록 - 앱 REGIONS 기반 반환 */
export async function getAreasFromApi(): Promise<
  { code: string; name: string }[]
> {
  return REGIONS.map((r) => ({ code: r.id, name: r.label }));
}

/** 지역별 인사이트 - 1순위 한국문화정보원, 2순위 한국관광공사 */
export async function getRegionInsight(
  regionId: string
): Promise<RegionInsight | null> {
  const region = getRegionByRegionId(regionId);

  try {
    const { items: cultureItems } = await getCultureFacilityListAll({
      numOfRows: 100,
      pageNo: 1,
    });
    if (cultureItems.length > 0) {
      const items: ContentItem[] = cultureItems.map((row, i) =>
        mapCultureFacilityToContentItem(row, i)
      );
      const regionItems = items.filter((c) => c.region.id === regionId);
      const categoryBreakdown: { category: ContentCategory; count: number; percentage: number }[] = [
        { category: "문화시설" as ContentCategory, count: regionItems.length, percentage: regionItems.length ? 100 : 0 },
      ].filter((x) => x.count > 0);
      const topBookmarked = regionItems.slice(0, 4);
      const insightText =
        regionItems.length > 0
          ? `${region.label} 지역 문화기반시설 ${regionItems.length}건 (한국문화정보원 전국문화기반시설총람)`
          : `${region.label} 지역의 문화기반시설 정보를 조회했습니다.`;
      return {
        region,
        totalAssets: regionItems.length,
        categoryBreakdown,
        topBookmarked,
        insightText,
      };
    }
  } catch (e) {
    console.warn("[public-data-api] getRegionInsight culture fallback:", e);
  }

  try {
    let res: Awaited<ReturnType<typeof getCulturalFacilities2>>;
    try {
      res = await getCulturalFacilities2({
        lDongRegnCd: regionIdToLDongRegnCd(regionId),
        numOfRows: 50,
        pageNo: 1,
      });
    } catch {
      res = await getCulturalFacilities({
        areaCode: regionIdToAreaCode(regionId),
        numOfRows: 50,
        pageNo: 1,
      }) as Awaited<ReturnType<typeof getCulturalFacilities2>>;
    }

    const raw = res.response?.body?.items?.item;
    const list = normalizeItemArray(raw);
    const totalCount = res.response?.body?.totalCount ?? list.length;

    const items: ContentItem[] = list.map((row) =>
      mapKorItemToContentItem(row as CulturalFacilityItem, region)
    );

    const categoryCounts = new Map<ContentCategory, number>();
    items.forEach((c) => {
      categoryCounts.set(c.category, (categoryCounts.get(c.category) ?? 0) + 1);
    });
    const categoryBreakdown: { category: ContentCategory; count: number; percentage: number }[] =
      Array.from(categoryCounts.entries()).map(([category, count]) => ({
        category,
        count,
        percentage: totalCount ? Math.round((count / totalCount) * 100) : 0,
      }));

    const topBookmarked = items.slice(0, 4);
    const insightText =
      items.length > 0
        ? `${region.label} 지역 관광·문화 정보 ${items.length}건 (한국관광공사 공공데이터)`
        : `${region.label} 지역의 관광·문화 정보를 조회했습니다.`;

    return {
      region,
      totalAssets: items.length,
      categoryBreakdown,
      topBookmarked,
      insightText,
    };
  } catch (e) {
    console.error("[public-data-api] getRegionInsight error:", e);
    return null;
  }
}
