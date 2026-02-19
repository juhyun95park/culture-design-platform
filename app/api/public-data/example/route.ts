/**
 * 공공데이터 API 호출 예시 API Route
 * 한국관광공사 관광빅데이터 정보서비스(DataLabService) - 광역 지자체 지역방문자수 조회
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMetcoRegnVisitrDDList } from '@/lib/api/data-go-kr';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const startYmd = searchParams.get('startYmd') ?? undefined;
    const endYmd = searchParams.get('endYmd') ?? undefined;
    const pageNo = parseInt(searchParams.get('pageNo') || '1');
    const numOfRows = parseInt(searchParams.get('numOfRows') || '10');

    const data = await getMetcoRegnVisitrDDList({
      startYmd,
      endYmd,
      pageNo,
      numOfRows,
    });

    const items = data.response?.body?.items?.item;
    const list = Array.isArray(items) ? items : [];
    const totalCount = data.response?.body?.totalCount ?? list.length;

    return NextResponse.json({
      success: true,
      data: list,
      totalCount,
    });
  } catch (error) {
    console.error('공공데이터 API 호출 오류:', error);
    const message =
      error instanceof Error ? error.message : 'API 호출 중 오류가 발생했습니다.';
    return NextResponse.json(
      {
        success: false,
        error: message,
        hint:
          message.includes('500') || message.includes('Unexpected')
            ? '한국관광공사 관광빅데이터 정보서비스(DataLabService) 활용신청 후 발급된 인증키를 .env.local의 DATA_GO_KR_API_KEY에 넣어주세요.'
            : undefined,
      },
      { status: 500 }
    );
  }
}
