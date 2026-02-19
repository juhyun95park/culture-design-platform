"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { format, formatDistanceToNow, isPast, differenceInDays } from "date-fns";
import { ko } from "date-fns/locale";
import {
  Bookmark,
  BookmarkCheck,
  MapPin,
  Calendar,
  Eye,
  ArrowUpRight,
  Clock,
  Sparkles,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/lib/data/mock-data";
import type { ContentItem } from "@/lib/types";

interface ContentCardProps {
  content: ContentItem;
  onBookmark?: (id: string, bookmarked: boolean) => void;
  isBookmarked?: boolean;
}

export default function ContentCard({
  content,
  onBookmark,
  isBookmarked = false,
}: ContentCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setBookmarked(isBookmarked);
  }, [isBookmarked]);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = !bookmarked;
    setBookmarked(newState);
    onBookmark?.(content.id, newState);
  };

  // 마감일 관련 계산
  const hasDeadline = !!content.deadline;
  const deadlineDate = hasDeadline ? new Date(content.deadline!) : null;
  const isExpired = deadlineDate ? isPast(deadlineDate) : false;
  const daysUntilDeadline = deadlineDate
    ? differenceInDays(deadlineDate, new Date())
    : null;
  const isUrgent = daysUntilDeadline !== null && daysUntilDeadline <= 7 && !isExpired;

  return (
    <Link href={`/contents/${content.id}`}>
      <Card
        className={cn(
          "group relative h-full cursor-pointer overflow-hidden rounded-2xl border-border bg-white transition-all duration-500 shadow-sm",
          "hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10",
          isHovered && "scale-[1.02] -translate-y-1"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Gradient Effect */}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-500",
            isHovered && "opacity-100"
          )}
        />

        {/* Urgent Badge */}
        {isUrgent && (
          <div className="absolute right-3 top-3 z-10">
            <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-red-500/30">
              <Zap className="h-3 w-3" />
              D-{daysUntilDeadline}
            </div>
          </div>
        )}

        {/* Expired Badge */}
        {isExpired && (
          <div className="absolute right-3 top-3 z-10">
            <div className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
              마감됨
            </div>
          </div>
        )}

        <CardContent className="relative p-5">
          {/* Category & Region Badges */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300",
                CATEGORY_COLORS[content.category],
                isHovered && "shadow-sm"
              )}
            >
              {content.category}
            </Badge>
            <Badge
              variant="secondary"
              className="gap-1.5 rounded-full bg-secondary/80 px-3 py-1 text-xs"
            >
              <MapPin className="h-3 w-3" />
              {content.region.label}
            </Badge>
          </div>

          {/* Title */}
          <h3
            className={cn(
              "mb-3 line-clamp-2 text-lg font-bold leading-tight text-foreground transition-all duration-300",
              isHovered && "text-primary"
            )}
          >
            {content.title}
          </h3>

          {/* Summary */}
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {content.summary}
          </p>

          {/* Insight Summary */}
          {content.insightSummary && (
            <div
              className={cn(
                "mb-4 rounded-xl border border-primary/10 bg-gradient-to-r from-primary/5 to-accent/5 p-3 transition-all duration-300",
                isHovered && "border-primary/20 from-primary/10 to-accent/10"
              )}
            >
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3 w-3" />
                AI 인사이트
              </div>
              <p className="text-xs leading-relaxed text-foreground/80">
                {content.insightSummary}
              </p>
            </div>
          )}

          {/* Tags */}
          {content.tags && content.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {content.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "rounded-md bg-secondary/50 px-2 py-0.5 text-xs text-muted-foreground transition-all duration-300",
                    isHovered && "bg-secondary/80"
                  )}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="relative flex items-center justify-between border-t border-border bg-gradient-to-r from-transparent via-muted/30 to-transparent px-5 py-4">
          {/* Meta Info */}
          <div className="flex items-center gap-4 text-xs">
            {/* Deadline or Date */}
            {hasDeadline && !isExpired ? (
              <span
                className={cn(
                  "flex items-center gap-1.5 font-medium",
                  isUrgent
                    ? "text-orange-500"
                    : "text-muted-foreground"
                )}
              >
                <Clock className="h-3.5 w-3.5" />
                ~{format(deadlineDate!, "M.d", { locale: ko })}
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {formatDistanceToNow(new Date(content.createdAt), {
                  addSuffix: true,
                  locale: ko,
                })}
              </span>
            )}

            {/* View Count */}
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Eye className="h-3.5 w-3.5" />
              {content.viewCount.toLocaleString()}
            </span>

            {/* Bookmark Count */}
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Bookmark className="h-3.5 w-3.5" />
              {content.bookmarkCount}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Bookmark Button */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-9 w-9 rounded-full transition-all duration-300",
                bookmarked
                  ? "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
                  : "hover:bg-secondary"
              )}
              onClick={handleBookmark}
            >
              {bookmarked ? (
                <BookmarkCheck className="h-4 w-4 fill-current" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>

            {/* View Arrow */}
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300",
                isHovered
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-2"
              )}
            >
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
