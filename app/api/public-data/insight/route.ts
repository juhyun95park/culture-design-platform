import { NextRequest, NextResponse } from "next/server";
import { getRegionInsight } from "@/lib/api/public-data-api";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const regionId = searchParams.get("regionId") ?? "seoul";

    const insight = await getRegionInsight(regionId);

    if (!insight) {
      return NextResponse.json(
        { success: false, error: "해당 지역 인사이트 없음", data: null },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: insight });
  } catch (e) {
    console.error("[API] public-data/insight error:", e);
    return NextResponse.json(
      { success: false, error: "지역 인사이트 조회 실패", data: null },
      { status: 500 }
    );
  }
}
