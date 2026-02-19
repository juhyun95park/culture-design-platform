import { NextResponse } from "next/server";
import {
  getCultureFacilityList,
  getCulturalFacilities,
  getCulturalFacilities2,
} from "@/lib/api/data-go-kr";
import {
  getCultureStatsFromKcisa,
  isCultureStatsKcisaConfigured,
} from "@/lib/api/culture-stats-api";

/**
 * 공공데이터 API 연동 테스트
 * GET /api/public-data/test
 * 1순위: 한국문화정보원 전국문화기반시설총람(B553457)
 * 2순위: 문화기반시설 통계(15105210, kcisa) - CULTURE_KCISA_STATS_PATH 설정 시
 * 3순위: 한국관광공사 국문 관광정보(KorService1)
 */
export async function GET() {
  try {
    const hasKey = !!(
      process.env.DATA_GO_KR_API_KEY ?? process.env.CULTURE_OPENAPI_KEY
    );
    if (!hasKey) {
      return NextResponse.json({
        ok: false,
        message: "DATA_GO_KR_API_KEY 또는 CULTURE_OPENAPI_KEY가 .env.local에 없습니다.",
        hint: "공공데이터포털에서 '한국문화정보원_전국문화기반시설총람 정보조회서비스'(15125097) 또는 '한국관광공사_국문 관광정보서비스_GW'(15101578) 활용신청 후 일반인증키(인코딩)를 넣으세요. 문화기반시설 통계(15105210)는 문화공공데이터광장(culture.go.kr)에서 안내하는 URL 경로를 CULTURE_KCISA_STATS_PATH로 설정하세요.",
      });
    }

    try {
      const res = await getCultureFacilityList("library", { numOfRows: 3, pageNo: 1 });
      const raw = res.response?.body?.items?.item ?? res.body?.items?.item;
      const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
      const sample = list[0] as { fcltNm?: string } | undefined;
      return NextResponse.json({
        ok: true,
        message: "한국문화정보원 문화기반시설 API 연동 성공",
        api: "한국문화정보원_전국문화기반시설총람(B553457)",
        itemCount: list.length,
        sampleTitle: sample?.fcltNm ?? null,
      });
    } catch {
      if (isCultureStatsKcisaConfigured()) {
        try {
          const res = await getCultureStatsFromKcisa({ numOfRows: 3, pageNo: 1 });
          const raw = res.response?.body?.items?.item ?? res.body?.items?.item;
          const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
          const sample = list[0] as Record<string, unknown> | undefined;
          const sampleTitle =
            sample && typeof sample.title === "string"
              ? sample.title
              : sample && typeof sample.fcltNm === "string"
                ? sample.fcltNm
                : list.length
                  ? "(통계 데이터)"
                  : null;
          return NextResponse.json({
            ok: true,
            message: "문화기반시설 통계(15105210) API 연동 성공",
            api: "문화공공데이터광장_문화기반시설 통계(kcisa)",
            itemCount: list.length,
            sampleTitle,
          });
        } catch {
          // 폴백: KorService1
        }
      }
      let res: { response?: { body?: { items?: { item?: unknown }; totalCount?: number } } };
      try {
        res = await getCulturalFacilities2({ lDongRegnCd: "11", numOfRows: 3, pageNo: 1 });
      } catch {
        res = await getCulturalFacilities({ areaCode: "1", numOfRows: 3, pageNo: 1 }) as typeof res;
      }
      const raw = res.response?.body?.items?.item;
      const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
      const sample = list[0] as { title?: string } | undefined;
      return NextResponse.json({
        ok: true,
        message: "한국관광공사 국문 관광정보 API 연동 성공",
        api: "KorService1",
        itemCount: list.length,
        sampleTitle: sample?.title ?? null,
      });
    }
  } catch (e: unknown) {
    const err = e instanceof Error ? e : new Error(String(e));
    const is500 = /500|Unexpected errors?/i.test(err.message);
    return NextResponse.json(
      {
        ok: false,
        message: "API 호출 실패",
        error: err.message.slice(0, 200),
        hint: is500
          ? "공공데이터포털에서 '한국문화정보원_전국문화기반시설총람 정보조회서비스'(데이터셋 ID: 15125097) 또는 '한국관광공사_국문 관광정보서비스_GW'(15101578) 활용신청 후 일반인증키(인코딩)를 .env.local에 넣고 서버를 재시작하세요."
          : "인증키와 .env.local 설정을 확인하세요.",
      },
      { status: 200 }
    );
  }
}
