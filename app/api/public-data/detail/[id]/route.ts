import { NextRequest, NextResponse } from "next/server";
import { getAssetDetail } from "@/lib/api/public-data-api";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { success: false, error: "콘텐츠 ID 필요" },
        { status: 400 }
      );
    }

    const detail = await getAssetDetail(id);

    if (!detail) {
      return NextResponse.json(
        { success: false, error: "상세 정보 없음", data: null },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: detail });
  } catch (e) {
    console.error("[API] public-data/detail error:", e);
    return NextResponse.json(
      { success: false, error: "상세 조회 실패", data: null },
      { status: 500 }
    );
  }
}
