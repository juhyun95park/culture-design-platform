"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Bookmark,
  Trash2,
  FolderOpen,
  ArrowUpDown,
  Filter,
  LogIn,
  Heart,
  Sparkles,
  Compass,
  ArrowRight,
  BookmarkCheck,
  X,
  Tag,
  Clock,
  LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { PlatformHeader, ContentCard } from "@/components/platform";
import { MOCK_CONTENTS, CATEGORY_COLORS } from "@/lib/data/mock-data";
import type { ContentItem, SortOption, ContentCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useBookmarks } from "@/hooks/use-bookmarks";

// 로그인은 추후 Clerk 연동 시 처리. 현재는 게스트 쿠키 기반 북마크 사용.
const IS_LOGGED_IN = true;

type SortType = "latest" | "oldest" | "title";

export default function BookmarksPage() {
  const { list: bookmarkList, bookmarkedIds, removeBookmark, fetchBookmarks, loading: bookmarksLoading } = useBookmarks();
  const [sortBy, setSortBy] = useState<SortType>("latest");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [contentMap, setContentMap] = useState<Record<string, ContentItem>>({});

  // 북마크 목록의 asset_id별로 콘텐츠 정보 조회 (상세 API 또는 목 데이터)
  useEffect(() => {
    if (bookmarkList.length === 0) {
      setContentMap({});
      return;
    }
    let cancelled = false;
    const load = async () => {
      const map: Record<string, ContentItem> = {};
      await Promise.all(
        bookmarkList.map(async (b) => {
          try {
            const res = await fetch(`/api/public-data/detail/${encodeURIComponent(b.asset_id)}`);
            const json = await res.json();
            if (!cancelled && json.success && json.data) {
              map[b.asset_id] = json.data as ContentItem;
              return;
            }
          } catch {
            // ignore
          }
          const mock = MOCK_CONTENTS.find((c) => c.id === b.asset_id);
          if (mock) map[b.asset_id] = mock;
        })
      );
      if (!cancelled) setContentMap(map);
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [bookmarkList]);

  // 정렬·필터 적용된 북마크 콘텐츠 목록
  const bookmarkedContents = useMemo(() => {
    let contents = bookmarkList
      .map((b) => contentMap[b.asset_id])
      .filter((c): c is ContentItem => !!c);

    if (filterCategory !== "all") {
      contents = contents.filter((c) => c.category === filterCategory);
    }

    switch (sortBy) {
      case "latest":
        contents.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "oldest":
        contents.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case "title":
        contents.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return contents;
  }, [bookmarkList, contentMap, sortBy, filterCategory]);

  const categories = useMemo(() => {
    const cats = new Set(
      bookmarkList
        .map((b) => contentMap[b.asset_id]?.category)
        .filter((c): c is ContentCategory => !!c)
    );
    return Array.from(cats);
  }, [bookmarkList, contentMap]);

  const categoryStats = useMemo(() => {
    const stats: Record<string, number> = {};
    bookmarkedContents.forEach((c) => {
      stats[c.category] = (stats[c.category] || 0) + 1;
    });
    return stats;
  }, [bookmarkedContents]);

  const handleRemoveBookmark = async (id: string) => {
    await removeBookmark(id);
  };

  const handleClearAll = async () => {
    await Promise.all(bookmarkList.map((b) => removeBookmark(b.asset_id)));
    await fetchBookmarks();
  };

  const isEmpty = bookmarkList.length === 0;

  // Not logged in state
  if (!IS_LOGGED_IN) {
    return (
      <div className="min-h-screen bg-background">
        <PlatformHeader showSearch={false} />
        <main className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-lg text-center">
            {/* Animated Illustration */}
            <div className="relative mb-8 flex justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 rounded-full bg-primary/10 blur-3xl animate-pulse" />
              </div>
              <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm">
                <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-lg">
                  <LogIn className="h-5 w-5 text-white" />
                </div>
                <Bookmark className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="mb-4 text-3xl font-bold text-foreground">
              로그인이 필요합니다
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              저장한 콘텐츠를 확인하려면 먼저 로그인해주세요.
              <br />
              로그인하면 관심 있는 정보를 저장하고 관리할 수 있습니다.
            </p>
            <Button size="lg" className="gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40">
              <LogIn className="h-5 w-5" />
              로그인하기
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <PlatformHeader showSearch={false} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/30">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-pulse" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            {/* Title Area */}
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 px-4 py-1.5 text-sm font-medium text-primary">
                <Heart className="h-4 w-4" />
                <span>나의 저장소</span>
                <Sparkles className="h-3 w-3 text-accent" />
              </div>
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
                  저장한 콘텐츠를
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  한곳에서 관리하세요
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                관심 있는 문화·정책 정보를 저장하고,
                <br className="hidden sm:block" />
                필요할 때 빠르게 찾아보세요
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid w-full grid-cols-2 gap-4 md:w-auto">
              <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
                      <BookmarkCheck className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">저장됨</p>
                      <p className="text-3xl font-bold text-foreground">
                        {bookmarkList.length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="overflow-hidden border-accent/20 bg-gradient-to-br from-accent/10 to-transparent">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-amber-500 shadow-lg shadow-accent/20">
                      <Tag className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">카테고리</p>
                      <p className="text-3xl font-bold text-foreground">
                        {categories.length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        {bookmarksLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="mt-4 text-muted-foreground">저장 목록을 불러오는 중...</p>
          </div>
        ) : isEmpty ? (
          <div className="flex flex-col items-center justify-center py-20">
            {/* Animated Empty State */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-48 w-48 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl animate-pulse" />
              </div>
              <div className="relative">
                <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-muted/50 to-muted/30 backdrop-blur-sm">
                  <FolderOpen className="h-16 w-16 text-muted-foreground/50" />
                </div>
                <div className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20">
                  <Bookmark className="h-6 w-6 text-primary/50" />
                </div>
              </div>
            </div>
            <h2 className="mb-3 text-2xl font-bold text-foreground">
              아직 저장한 콘텐츠가 없어요
            </h2>
            <p className="mb-8 max-w-md text-center text-muted-foreground">
              탐색 페이지에서 관심 있는 콘텐츠를 발견하면
              <br />
              북마크 아이콘을 눌러 저장해보세요
            </p>
            <Link href="/explore">
              <Button size="lg" className="gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/40">
                <Compass className="h-5 w-5" />
                콘텐츠 탐색하기
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Category Quick Filter */}
            {categories.length > 1 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="mr-2 text-sm font-medium text-muted-foreground">
                  카테고리:
                </span>
                <button
                  onClick={() => setFilterCategory("all")}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                    filterCategory === "all"
                      ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  전체 ({bookmarkList.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                      filterCategory === cat
                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20"
                        : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {cat} ({categoryStats[cat]})
                  </button>
                ))}
              </div>
            )}

            {/* Filters & Actions Bar */}
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border/50 bg-gradient-to-r from-card/50 to-secondary/20 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {/* Category Filter (for mobile) */}
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-36 gap-2 rounded-xl border-border/50 bg-background/50 sm:hidden">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="카테고리" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Sort */}
                <Select
                  value={sortBy}
                  onValueChange={(v) => setSortBy(v as SortType)}
                >
                  <SelectTrigger className="w-36 gap-2 rounded-xl border-border/50 bg-background/50">
                    <ArrowUpDown className="h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">
                      <span className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        최신순
                      </span>
                    </SelectItem>
                    <SelectItem value="oldest">오래된순</SelectItem>
                    <SelectItem value="title">제목순</SelectItem>
                  </SelectContent>
                </Select>

                {/* Results Count */}
                <div className="flex items-center gap-2 rounded-xl bg-primary/5 px-3 py-2">
                  <LayoutGrid className="h-4 w-4 text-primary" />
                  <span className="text-sm">
                    <span className="font-semibold text-foreground">
                      {bookmarkedContents.length}
                    </span>
                    <span className="text-muted-foreground">개의 콘텐츠</span>
                  </span>
                </div>
              </div>

              {/* Clear All */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    전체 삭제
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="rounded-2xl">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                      <Trash2 className="h-5 w-5 text-destructive" />
                      전체 삭제
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      저장된 모든 콘텐츠({bookmarkList.length}개)를 삭제하시겠습니까?
                      <br />이 작업은 되돌릴 수 없습니다.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="rounded-xl">취소</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleClearAll}
                      className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      전체 삭제
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>

            {/* Filtered Results Info */}
            {filterCategory !== "all" && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 px-5 py-3">
                <Badge
                  variant="outline"
                  className={cn("text-sm", CATEGORY_COLORS[filterCategory as keyof typeof CATEGORY_COLORS])}
                >
                  {filterCategory}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {bookmarkedContents.length}개의 콘텐츠
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilterCategory("all")}
                  className="ml-auto gap-1 text-xs hover:bg-primary/10"
                >
                  <X className="h-3 w-3" />
                  필터 해제
                </Button>
              </div>
            )}

            {/* Content Grid */}
            {bookmarkedContents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/50">
                  <Filter className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <p className="text-center text-muted-foreground">
                  선택한 카테고리에 해당하는 저장된 콘텐츠가 없습니다.
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilterCategory("all")}
                  className="mt-4"
                >
                  전체 보기
                </Button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {bookmarkedContents.map((content) => (
                  <ContentCard
                    key={content.id}
                    content={content}
                    isBookmarked={true}
                    onBookmark={(id, bookmarked) => {
                      if (!bookmarked) void handleRemoveBookmark(id);
                    }}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
