"use client";

import { useState, useCallback, useEffect } from "react";

export interface BookmarkRecord {
  id: string;
  user_id: string;
  asset_id: string;
  asset_type: string;
  region: string | null;
  created_at: string;
}

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [list, setList] = useState<BookmarkRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookmarks", { credentials: "include" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setList(json.data);
        setBookmarkedIds(new Set(json.data.map((b: BookmarkRecord) => b.asset_id)));
      }
    } catch {
      setList([]);
      setBookmarkedIds(new Set());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  const addBookmark = useCallback(
    async (assetId: string, assetType?: string, region?: string) => {
      try {
        const res = await fetch("/api/bookmarks", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            asset_id: assetId,
            asset_type: assetType ?? "콘텐츠",
            region: region ?? null,
          }),
        });
        const json = await res.json();
        if (json.success) {
          setBookmarkedIds((prev) => new Set(prev).add(assetId));
          await fetchBookmarks();
          return true;
        }
      } catch {
        // ignore
      }
      return false;
    },
    [fetchBookmarks]
  );

  const removeBookmark = useCallback(
    async (assetId: string) => {
      try {
        const res = await fetch(
          `/api/bookmarks?asset_id=${encodeURIComponent(assetId)}`,
          { method: "DELETE", credentials: "include" }
        );
        const json = await res.json();
        if (json.success) {
          setBookmarkedIds((prev) => {
            const next = new Set(prev);
            next.delete(assetId);
            return next;
          });
          setList((prev) => prev.filter((b) => b.asset_id !== assetId));
          return true;
        }
      } catch {
        // ignore
      }
      return false;
    },
    []
  );

  const toggleBookmark = useCallback(
    async (
      assetId: string,
      bookmarked: boolean,
      assetType?: string,
      region?: string
    ) => {
      if (bookmarked) {
        return addBookmark(assetId, assetType, region);
      }
      return removeBookmark(assetId);
    },
    [addBookmark, removeBookmark]
  );

  return {
    bookmarkedIds,
    list,
    loading,
    fetchBookmarks,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    isBookmarked: (id: string) => bookmarkedIds.has(id),
  };
}
