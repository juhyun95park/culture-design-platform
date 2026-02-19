"use client";

import { useState } from "react";
import { LayoutGrid, LayoutList, Sparkles, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import ContentCard from "./ContentCard";
import { cn } from "@/lib/utils";
import type { ContentItem } from "@/lib/types";

interface ContentListProps {
  contents: ContentItem[];
  isLoading?: boolean;
  emptyMessage?: string;
  onBookmark?: (id: string, bookmarked: boolean) => void;
  bookmarkedIds?: Set<string>;
}

export default function ContentList({
  contents,
  isLoading = false,
  emptyMessage = "콘텐츠가 없습니다.",
  onBookmark,
  bookmarkedIds = new Set(),
}: ContentListProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Loading State
  if (isLoading) {
    return (
      <div
        className={cn(
          "grid gap-5",
          viewMode === "grid"
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1"
        )}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <ContentCardSkeleton key={i} index={i} />
        ))}
      </div>
    );
  }

  // Empty State
  if (contents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary/5 to-accent/5 blur-2xl" />
          </div>
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white border border-border shadow-sm">
            <Search className="h-10 w-10 text-muted-foreground" />
          </div>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">
          검색 결과가 없습니다
        </h3>
        <p className="max-w-sm text-center text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div>
      {/* View Toggle & Results Count */}
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-border bg-white shadow-sm p-4">
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-primary">
            <Sparkles className="h-3 w-3" />
            {contents.length}개 발견
          </Badge>
          <p className="hidden text-sm text-muted-foreground sm:block">
            조건에 맞는 콘텐츠를 찾았습니다
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-border bg-muted/50 p-1">
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 rounded-lg transition-all duration-200",
              viewMode === "grid" && "bg-primary/10 text-primary"
            )}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 rounded-lg transition-all duration-200",
              viewMode === "list" && "bg-primary/10 text-primary"
            )}
            onClick={() => setViewMode("list")}
          >
            <LayoutList className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content Grid/List */}
      <div
        className={cn(
          "grid gap-5",
          viewMode === "grid"
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1"
        )}
      >
        {contents.map((content, index) => (
          <div
            key={content.id}
            className="animate-in fade-in-0 slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
          >
            <ContentCard
              content={content}
              onBookmark={onBookmark}
              isBookmarked={bookmarkedIds.has(content.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Skeleton Component
function ContentCardSkeleton({ index = 0 }: { index?: number }) {
  return (
    <div
      className="animate-pulse rounded-2xl border border-border bg-white p-5 shadow-sm"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="mb-4 flex gap-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
      <Skeleton className="mb-3 h-7 w-full rounded-lg" />
      <Skeleton className="mb-2 h-4 w-full rounded" />
      <Skeleton className="mb-5 h-4 w-3/4 rounded" />
      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="flex gap-4">
          <Skeleton className="h-4 w-16 rounded" />
          <Skeleton className="h-4 w-12 rounded" />
        </div>
        <Skeleton className="h-9 w-9 rounded-full" />
      </div>
    </div>
  );
}
