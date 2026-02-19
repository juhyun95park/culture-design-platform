"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bookmark,
  BookmarkCheck,
  Share2,
  ExternalLink,
  MapPin,
  Calendar,
  Clock,
  Eye,
  Building2,
  FileText,
  Phone,
  Mail,
  User,
  Tag,
  Lightbulb,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PlatformHeader, ContentCard } from "@/components/platform";
import {
  MOCK_CONTENTS,
  MOCK_CONTENT_DETAILS,
  CATEGORY_COLORS,
} from "@/lib/data/mock-data";
import type { ContentDetail as ContentDetailType, RegionInsight } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useBookmarks } from "@/hooks/use-bookmarks";

const useMockOnly =
  typeof process.env.NEXT_PUBLIC_USE_MOCK_ONLY !== "undefined" &&
  process.env.NEXT_PUBLIC_USE_MOCK_ONLY === "true";

export default function ContentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(id);
  const [apiDetail, setApiDetail] = useState<ContentDetailType | null | undefined>(undefined);
  const [regionInsight, setRegionInsight] = useState<RegionInsight | null>(null);
  const [loading, setLoading] = useState(true);

  // 공공데이터 API 상세 조회 (NEXT_PUBLIC_USE_MOCK_ONLY=true면 API 호출 생략)
  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    if (useMockOnly) {
      setApiDetail(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setApiDetail(undefined);

    fetch(`/api/public-data/detail/${encodeURIComponent(id)}`)
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled && json.success && json.data) {
          setApiDetail(json.data as ContentDetailType);
        } else {
          setApiDetail(null);
        }
      })
      .catch(() => {
        if (!cancelled) setApiDetail(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  // API 결과가 있으면 사용, 없으면 목 데이터
  const content =
    loading && apiDetail === undefined
      ? undefined
      : (apiDetail ?? MOCK_CONTENT_DETAILS[id] ?? MOCK_CONTENTS.find((c) => c.id === id));

  // Get related contents
  const relatedContents = useMemo(() => {
    if (!content) return [];
    if (content.relatedIds?.length) {
      return MOCK_CONTENTS.filter((c) =>
        content.relatedIds!.includes(c.id)
      );
    }
    // Fallback: same category contents
    return MOCK_CONTENTS.filter(
      (c) => c.category === content.category && c.id !== content.id
    ).slice(0, 3);
  }, [content]);

  // 지역 인사이트 (NEXT_PUBLIC_USE_MOCK_ONLY=true면 API 호출 생략)
  useEffect(() => {
    if (!content?.region?.id || useMockOnly) {
      setRegionInsight(null);
      return;
    }
    let cancelled = false;
    fetch(
      `/api/public-data/insight?regionId=${encodeURIComponent(content.region.id)}`
    )
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled && json.success && json.data) {
          setRegionInsight(json.data as RegionInsight);
        } else {
          setRegionInsight(null);
        }
      })
      .catch(() => {
        if (!cancelled) setRegionInsight(null);
      });
    return () => {
      cancelled = true;
    };
  }, [content?.region?.id]);

  const handleBookmark = () => {
    if (!content) return;
    toggleBookmark(id, !bookmarked, content.category, content.region?.label);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: content?.title,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      // TODO: Show toast notification
    }
  };

  if (loading && content === undefined) {
    return (
      <div className="min-h-screen bg-background">
        <PlatformHeader showSearch={false} />
        <main className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">공공데이터를 불러오는 중…</p>
        </main>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-background">
        <PlatformHeader showSearch={false} />
        <main className="container mx-auto px-4 py-16 text-center">
          <h1 className="mb-4 text-2xl font-bold">콘텐츠를 찾을 수 없습니다</h1>
          <p className="mb-8 text-muted-foreground">
            요청하신 콘텐츠가 존재하지 않거나 삭제되었습니다.
          </p>
          <Link href="/explore">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              탐색으로 돌아가기
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  const hasDeadline = !!content.deadline;
  const deadlineDate = hasDeadline ? new Date(content.deadline!) : null;
  const showSampleDataMessage = content && apiDetail === null;

  return (
    <div className="min-h-screen bg-background">
      <PlatformHeader showSearch={false} />

      <main className="container mx-auto px-4 py-6">
        {/* Back Button */}
        <Link
          href="/explore"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          목록으로 돌아가기
        </Link>

        {/* 샘플 데이터 안내 (API 미연결/실패 시) */}
        {showSampleDataMessage && (
          <Alert className="mb-6 border-primary/30 bg-primary/5">
            <Info className="h-4 w-4 text-primary" />
            <AlertDescription>
              일시적으로 데이터를 불러오지 못했습니다. 샘플 데이터로 보여드립니다.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-6">
              {/* Badges */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "text-sm font-medium",
                    CATEGORY_COLORS[content.category]
                  )}
                >
                  {content.category}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <MapPin className="h-3 w-3" />
                  {content.region.label}
                </Badge>
                {hasDeadline && (
                  <Badge variant="outline" className="gap-1 border-amber-500/50 text-amber-500">
                    <Clock className="h-3 w-3" />
                    ~{format(deadlineDate!, "yyyy.M.d", { locale: ko })}
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                {content.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {content.organization && (
                  <span className="flex items-center gap-1">
                    <Building2 className="h-4 w-4" />
                    {content.organization}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(content.createdAt), "yyyy.M.d", {
                    locale: ko,
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {content.viewCount.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Bookmark className="h-4 w-4" />
                  {content.bookmarkCount}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mb-6 flex items-center gap-3">
              <Button
                variant={bookmarked ? "secondary" : "outline"}
                className="gap-2"
                onClick={handleBookmark}
              >
                {bookmarked ? (
                  <BookmarkCheck className="h-4 w-4 fill-current" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
                {bookmarked ? "저장됨" : "저장하기"}
              </Button>
              <Button variant="outline" className="gap-2" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
                공유
              </Button>
              {content.sourceUrl && (
                <Link href={content.sourceUrl} target="_blank">
                  <Button variant="outline" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    원문 보기
                  </Button>
                </Link>
              )}
            </div>

            <Separator className="mb-6" />

            {/* Summary */}
            <Card className="mb-6 border-primary/20 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="mb-1 text-sm font-medium text-primary">
                      한눈에 보기
                    </p>
                    <p className="text-sm text-foreground">{content.summary}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Insight Summary */}
            {content.insightSummary && (
              <Card className="mb-6 border-accent/20 bg-accent/5">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Tag className="mt-0.5 h-5 w-5 text-accent" />
                    <div>
                      <p className="mb-1 text-sm font-medium text-accent">
                        실무 인사이트
                      </p>
                      <p className="text-sm text-foreground">
                        {content.insightSummary}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* 지역 인사이트 (getRegionInsight) */}
            {regionInsight && (
              <Card className="mb-6 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <BarChart3 className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-sm font-medium text-primary">
                        {content?.region?.label} 지역 인사이트
                      </p>
                      <p className="text-sm text-foreground">
                        {regionInsight.insightText}
                      </p>
                      <Link
                        href={`/insight`}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        인사이트 대시보드 보기
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Full Content (if available) */}
            {content?.fullContent && (
              <Card className="mb-6">
                <CardContent className="prose prose-invert max-w-none p-6">
                  <div
                    className="text-sm leading-relaxed text-foreground/90"
                    dangerouslySetInnerHTML={{
                      __html: content.fullContent
                        .replace(/\n/g, "<br/>")
                        .replace(/## (.*)/g, "<h2 class='text-lg font-semibold mt-6 mb-3'>$1</h2>")
                        .replace(/- (.*)/g, "<li class='ml-4'>$1</li>"),
                    }}
                  />
                </CardContent>
              </Card>
            )}

            {/* Application Info */}
            {content?.applicationInfo && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="h-5 w-5" />
                    신청 안내
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="grid gap-4 sm:grid-cols-2">
                    {content.applicationInfo.target && (
                      <div>
                        <dt className="text-sm font-medium text-muted-foreground">
                          지원 대상
                        </dt>
                        <dd className="mt-1 text-sm">
                          {content.applicationInfo.target}
                        </dd>
                      </div>
                    )}
                    {content.applicationInfo.amount && (
                      <div>
                        <dt className="text-sm font-medium text-muted-foreground">
                          지원 금액
                        </dt>
                        <dd className="mt-1 text-sm">
                          {content.applicationInfo.amount}
                        </dd>
                      </div>
                    )}
                    {content.applicationInfo.period && (
                      <div>
                        <dt className="text-sm font-medium text-muted-foreground">
                          지원 기간
                        </dt>
                        <dd className="mt-1 text-sm">
                          {content.applicationInfo.period}
                        </dd>
                      </div>
                    )}
                    {content.applicationInfo.method && (
                      <div>
                        <dt className="text-sm font-medium text-muted-foreground">
                          신청 방법
                        </dt>
                        <dd className="mt-1 text-sm">
                          {content.applicationInfo.method}
                        </dd>
                      </div>
                    )}
                  </dl>
                </CardContent>
              </Card>
            )}

            {/* Documents */}
            {content?.documents && content.documents.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="h-5 w-5" />
                    관련 문서
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {content.documents.map((doc, i) => (
                      <li key={i}>
                        <Link
                          href={doc.url}
                          className="flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                          <FileText className="h-4 w-4" />
                          {doc.title}
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Tags */}
            {content.tags && content.tags.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {content.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            {content?.contactInfo && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">문의처</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {content.contactInfo.name && (
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      {content.contactInfo.name}
                    </div>
                  )}
                  {content.contactInfo.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a
                        href={`tel:${content.contactInfo.phone}`}
                        className="text-primary hover:underline"
                      >
                        {content.contactInfo.phone}
                      </a>
                    </div>
                  )}
                  {content.contactInfo.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a
                        href={`mailto:${content.contactInfo.email}`}
                        className="text-primary hover:underline"
                      >
                        {content.contactInfo.email}
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Related Contents */}
            {relatedContents.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">관련 콘텐츠</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedContents.map((related) => (
                    <Link
                      key={related.id}
                      href={`/contents/${related.id}`}
                      className="block rounded-lg border border-border/50 p-3 transition-colors hover:border-primary/30 hover:bg-secondary/50"
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            CATEGORY_COLORS[related.category]
                          )}
                        >
                          {related.category}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {related.region.label}
                        </Badge>
                      </div>
                      <h4 className="line-clamp-2 text-sm font-medium">
                        {related.title}
                      </h4>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
