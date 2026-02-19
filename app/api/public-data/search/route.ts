import { NextRequest, NextResponse } from "next/server";
import { searchAssets } from "@/lib/api/public-data-api";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const keyword = searchParams.get("keyword") ?? "";
    const regionId = searchParams.get("regionId") ?? undefined;
    const page = parseInt(searchParams.get("page") ?? "1", 10);
    const pageSize = parseInt(searchParams.get("pageSize") ?? "20", 10);

    const result = await searchAssets({
      keyword,
      regionId,
      page,
      pageSize,
    });

    return NextResponse.json({
      success: true,
      data: result.items,
      totalCount: result.totalCount,
    });
  } catch (e) {
    console.error("[API] public-data/search error:", e);
    return NextResponse.json(
      { success: false, error: "검색 실패", data: [], totalCount: 0 },
      { status: 500 }
    );
  }
}
