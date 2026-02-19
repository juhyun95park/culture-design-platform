import { NextRequest, NextResponse } from "next/server";
import { getAssetsByRegion } from "@/lib/api/public-data-api";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const regionId = searchParams.get("regionId") ?? undefined;
    const category = searchParams.get("category") as
      | "문화시설"
      | "지역사업"
      | "창작지원"
      | "정책"
      | "공공프로그램"
      | "뉴미디어아트"
      | undefined;
    const page = parseInt(searchParams.get("page") ?? "1", 10);
    const pageSize = parseInt(searchParams.get("pageSize") ?? "20", 10);

    const result = await getAssetsByRegion({
      regionId,
      category: category || undefined,
      page,
      pageSize,
    });

    return NextResponse.json({
      success: true,
      data: result.items,
      totalCount: result.totalCount,
    });
  } catch (e) {
    console.error("[API] public-data/list error:", e);
    return NextResponse.json(
      { success: false, error: "목록 조회 실패", data: [], totalCount: 0 },
      { status: 500 }
    );
  }
}
