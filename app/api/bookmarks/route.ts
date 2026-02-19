import { NextRequest, NextResponse } from "next/server";
import {
  getBookmarksByUserId,
  addBookmark,
  removeBookmark,
} from "@/lib/bookmarks-store";

const GUEST_USER_COOKIE = "guest_user_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function getOrCreateGuestUserId(request: NextRequest): string {
  const cookie = request.cookies.get(GUEST_USER_COOKIE)?.value;
  if (cookie && /^[a-f0-9-]{36}$/i.test(cookie)) return cookie;
  return crypto.randomUUID();
}

function setGuestUserIdCookie(userId: string, res: NextResponse) {
  res.cookies.set(GUEST_USER_COOKIE, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}

/** GET: 현재 사용자(게스트) 북마크 목록 */
export async function GET(request: NextRequest) {
  const userId = getOrCreateGuestUserId(request);
  const list = getBookmarksByUserId(userId);
  const res = NextResponse.json({ success: true, data: list });
  setGuestUserIdCookie(userId, res);
  return res;
}

/** POST: 북마크 추가. body: { asset_id: string, asset_type?: string, region?: string } */
export async function POST(request: NextRequest) {
  const userId = getOrCreateGuestUserId(request);
  let body: { asset_id?: string; asset_type?: string; region?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "JSON body 필요" },
      { status: 400 }
    );
  }
  const assetId = body.asset_id?.trim();
  if (!assetId) {
    return NextResponse.json(
      { success: false, error: "asset_id 필요" },
      { status: 400 }
    );
  }
  const record = addBookmark(
    userId,
    assetId,
    body.asset_type ?? "콘텐츠",
    body.region ?? null
  );
  const res = NextResponse.json({ success: true, data: record });
  setGuestUserIdCookie(userId, res);
  return res;
}

/** DELETE: 북마크 제거. query: asset_id=xxx */
export async function DELETE(request: NextRequest) {
  const userId = getOrCreateGuestUserId(request);
  const assetId = request.nextUrl.searchParams.get("asset_id")?.trim();
  if (!assetId) {
    return NextResponse.json(
      { success: false, error: "asset_id 쿼리 필요" },
      { status: 400 }
    );
  }
  const removed = removeBookmark(userId, assetId);
  const res = NextResponse.json({
    success: true,
    removed,
  });
  setGuestUserIdCookie(userId, res);
  return res;
}
