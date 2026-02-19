/**
 * 북마크 저장소 (db.sql bookmarks 스키마 기준)
 * Supabase 미설정 시 메모리 저장소 사용. 추후 SUPABASE_URL 설정 시 DB 연동 가능.
 */

export interface BookmarkRecord {
  id: string;
  user_id: string;
  asset_id: string;
  asset_type: string;
  region: string | null;
  created_at: string; // ISO
}

const store = new Map<string, BookmarkRecord[]>();

function generateId(): string {
  return crypto.randomUUID?.() ?? `bk-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** 사용자별 북마크 목록 조회 */
export function getBookmarksByUserId(userId: string): BookmarkRecord[] {
  const list = store.get(userId) ?? [];
  return [...list].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

/** 북마크 추가 (동일 user_id + asset_id면 기존 유지) */
export function addBookmark(
  userId: string,
  assetId: string,
  assetType: string,
  region: string | null
): BookmarkRecord | null {
  const list = store.get(userId) ?? [];
  if (list.some((b) => b.asset_id === assetId)) return list.find((b) => b.asset_id === assetId) ?? null;
  const record: BookmarkRecord = {
    id: generateId(),
    user_id: userId,
    asset_id: assetId,
    asset_type: assetType,
    region,
    created_at: new Date().toISOString(),
  };
  list.push(record);
  store.set(userId, list);
  return record;
}

/** 북마크 삭제 */
export function removeBookmark(userId: string, assetId: string): boolean {
  const list = store.get(userId) ?? [];
  const idx = list.findIndex((b) => b.asset_id === assetId);
  if (idx === -1) return false;
  list.splice(idx, 1);
  store.set(userId, list);
  return true;
}

/** 해당 사용자가 asset_id를 북마크했는지 */
export function hasBookmark(userId: string, assetId: string): boolean {
  return (store.get(userId) ?? []).some((b) => b.asset_id === assetId);
}
