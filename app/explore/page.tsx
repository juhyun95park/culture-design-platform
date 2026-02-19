"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import {
  Compass,
  Sparkles,
  TrendingUp,
  Calendar,
  MapPin,
  Search,
  Loader2,
} from "lucide-react";
import { PlatformHeader, SearchFilter, ContentList } from "@/components/platform";
import { MOCK_CONTENTS, filterContents, REGIONS } from "@/lib/data/mock-data";
import type { ContentCategory, SortOption } from "@/lib/types";
import type { ContentItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CultureIllustration } from "@/components/CultureIllustration";
import { useBookmarks } from "@/hooks/use-bookmarks";

interface FilterState {
  region?: string;
  category?: ContentCategory;
  sort: SortOption;
  keyword?: string;
}

function applySort(items: ContentItem[], sort: SortOption): ContentItem[] {
  const list = [...items];
  switch (sort) {
    case "latest":
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "popular":
      list.sort((a, b) => b.viewCount - a.viewCount);
      break;
    case "bookmarks":
      list.sort((a, b) => b.bookmarkCount - a.bookmarkCount);
      break;
    case "deadline":
      list.sort((a, b) => {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return (
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
        );
      });
      break;
    default:
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }
  return list;
}

const useMockOnly =
  typeof process.env.NEXT_PUBLIC_USE_MOCK_ONLY !== "undefined" &&
  process.env.NEXT_PUBLIC_USE_MOCK_ONLY === "true";

export default function ExplorePage() {
  const [filters, setFilters] = useState<FilterState>({ sort: "latest" });
  const { bookmarkedIds, toggleBookmark } = useBookmarks();
  const [apiContents, setApiContents] = useState<ContentItem[] | null>(null);
  const [loading, setLoading] = useState(true);

  // 공공데이터 API 연동 (NEXT_PUBLIC_USE_MOCK_ONLY=true면 API 호출 생략)
  useEffect(() => {
    if (useMockOnly) {
      setApiContents(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);

    const run = async () => {
      try {
        if (filters.keyword?.trim()) {
          const res = await fetch(
            `/api/public-data/search?keyword=${encodeURIComponent(filters.keyword)}&regionId=${filters.region ?? ""}&pageSize=50`
          );
          const json = await res.json();
          if (!cancelled && json.success && Array.isArray(json.data)) {
            setApiContents(json.data);
            return;
          }
        } else {
          const q = new URLSearchParams();
          if (filters.region) q.set("regionId", filters.region);
          if (filters.category) q.set("category", filters.category);
          q.set("pageSize", "50");
          const res = await fetch(`/api/public-data/list?${q.toString()}`);
          const json = await res.json();
          if (!cancelled && json.success && Array.isArray(json.data)) {
            setApiContents(json.data.length > 0 ? json.data : null);
            return;
          }
        }
      } catch (_e) {
        if (!cancelled) setApiContents(null);
      }
      if (!cancelled) setApiContents(null);
    };

    run().finally(() => {
      if (!cancelled) setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [filters.region, filters.category, filters.keyword]);

  // API 결과가 있으면 사용, 없으면 목 데이터 (폴백)
  const filteredContents = useMemo(() => {
    const list =
      apiContents && apiContents.length > 0
        ? apiContents
        : filterContents(MOCK_CONTENTS, {
            region: filters.region,
            category: filters.category,
            keyword: filters.keyword,
            sort: filters.sort,
          });
    return applySort(list, filters.sort);
  }, [apiContents, filters]);

  const handleFilterChange = useCallback(
    (newFilters: Omit<FilterState, "keyword">) => {
      setFilters((prev) => ({ ...prev, ...newFilters }));
    },
    []
  );

  const handleSearch = useCallback((keyword: string) => {
    setFilters((prev) => ({ ...prev, keyword: keyword || undefined }));
  }, []);

  const handleBookmark = useCallback(
    (id: string, bookmarked: boolean) => {
      const content = (apiContents ?? MOCK_CONTENTS).find((c) => c.id === id);
      toggleBookmark(
        id,
        bookmarked,
        content?.category,
        content?.region?.label
      );
    },
    [toggleBookmark, apiContents]
  );

  // 통계 계산
  const stats = useMemo(() => {
    const contents = apiContents ?? MOCK_CONTENTS;
    const totalViews = contents.reduce((sum, c) => sum + c.viewCount, 0);
    const uniqueRegions = new Set(contents.map((c) => c.region.id)).size;
    const deadlineSoon = contents.filter((c) => {
      if (!c.deadline) return false;
      const days = Math.ceil(
        (new Date(c.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      );
      return days > 0 && days <= 14;
    }).length;
    return { total: contents.length, totalViews, uniqueRegions, deadlineSoon };
  }, [apiContents]);

  const selectedRegion = REGIONS.find((r) => r.id === filters.region);

  return (
    <div className="min-h-screen bg-background">
      <PlatformHeader onSearch={handleSearch} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background to-muted/30">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl animate-pulse" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-primary/3 blur-3xl" />
        </div>
        
        {/* Background Illustration */}
        <div className="absolute top-10 right-10 w-40 h-40 opacity-5 hidden lg:block">
          <CultureIllustration variant="local" />
        </div>

        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            {/* Title Area */}
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Compass className="h-4 w-4" />
                <span>문화 탐색</span>
              </div>
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text">
                  문화·정책 정보를
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  한눈에 탐색하세요
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                지역 문화예술, 창작지원, 공공사업 정보를 통합 검색하고
                <br className="hidden sm:block" />
                나에게 맞는 기회를 찾아보세요
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid w-full grid-cols-2 gap-3 md:w-auto md:grid-cols-2">
              <StatCard
                icon={<Sparkles className="h-5 w-5" />}
                label="총 콘텐츠"
                value={stats.total.toLocaleString()}
                color="primary"
              />
              <StatCard
                icon={<TrendingUp className="h-5 w-5" />}
                label="총 조회수"
                value={`${(stats.totalViews / 1000).toFixed(1)}K`}
                color="accent"
              />
              <StatCard
                icon={<MapPin className="h-5 w-5" />}
                label="지역"
                value={stats.uniqueRegions.toString()}
                color="emerald"
              />
              <StatCard
                icon={<Calendar className="h-5 w-5" />}
                label="마감 임박"
                value={stats.deadlineSoon.toString()}
                color="amber"
              />
            </div>
          </div>
        </div>
      </section>

      <SearchFilter
        onFilterChange={handleFilterChange}
        initialFilters={filters}
      />

      <main className="container mx-auto px-4 py-8">
        {/* Active Filter Info */}
        {(filters.keyword || filters.region || filters.category) && (
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-primary/20 bg-white shadow-sm px-5 py-4">
            <Search className="h-5 w-5 text-primary" />
            <div className="flex flex-wrap items-center gap-2">
              {filters.keyword && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm">
                  <span className="text-muted-foreground">검색:</span>
                  <span className="font-medium text-foreground">
                    &quot;{filters.keyword}&quot;
                  </span>
                </span>
              )}
              {selectedRegion && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-sm">
                  <MapPin className="h-3 w-3 text-accent" />
                  <span className="font-medium text-foreground">
                    {selectedRegion.label}
                  </span>
                </span>
              )}
              {filters.category && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-sm">
                  <span className="font-medium text-foreground">
                    {filters.category}
                  </span>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Content List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="relative mb-6">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
              </div>
            </div>
            <p className="text-lg font-medium text-foreground">데이터를 불러오는 중...</p>
            <p className="mt-1 text-sm text-muted-foreground">
              공공데이터 API에서 최신 정보를 가져오고 있습니다
            </p>
          </div>
        ) : (
          <ContentList
            contents={filteredContents}
            onBookmark={handleBookmark}
            bookmarkedIds={bookmarkedIds}
            emptyMessage="검색 결과가 없습니다. 다른 조건으로 검색해보세요."
          />
        )}
      </main>
    </div>
  );
}

// Stat Card Component
function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: "primary" | "accent" | "emerald" | "amber";
}) {
  const colorClasses = {
    primary: "from-primary/10 to-primary/5 text-primary border-primary/30 bg-white",
    accent: "from-accent/10 to-accent/5 text-accent border-accent/30 bg-white",
    emerald: "from-emerald-500/10 to-emerald-500/5 text-emerald-600 border-emerald-500/30 bg-white",
    amber: "from-amber-500/10 to-amber-500/5 text-amber-600 border-amber-500/30 bg-white",
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg shadow-sm",
        colorClasses[color]
      )}
    >
      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-current opacity-5 blur-xl transition-all duration-300 group-hover:opacity-10" />
      <div className="relative">
        <div className="mb-2 flex items-center gap-2">
          {icon}
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
        </div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  );
}
