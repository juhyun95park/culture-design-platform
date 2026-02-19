"use client";

import { useState, useEffect } from "react";
import {
  BarChart3,
  MapPin,
  TrendingUp,
  Building2,
  Users,
  Lightbulb,
  ChevronRight,
  Sparkles,
  Globe2,
  Loader2,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlatformHeader, ContentCard } from "@/components/platform";
import {
  REGIONS,
  MOCK_REGION_INSIGHTS,
  MOCK_CONTENTS,
  CATEGORY_COLORS,
} from "@/lib/data/mock-data";
import type { RegionInsight } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

const useMockOnly =
  typeof process.env.NEXT_PUBLIC_USE_MOCK_ONLY !== "undefined" &&
  process.env.NEXT_PUBLIC_USE_MOCK_ONLY === "true";

export default function InsightPage() {
  const [selectedRegion, setSelectedRegion] = useState<string>("seoul");
  const [apiInsight, setApiInsight] = useState<RegionInsight | null | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(true);

  // 공공데이터 지역 인사이트 API 연동 (NEXT_PUBLIC_USE_MOCK_ONLY=true면 API 호출 생략)
  useEffect(() => {
    if (useMockOnly) {
      setApiInsight(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setApiInsight(undefined);

    fetch(
      `/api/public-data/insight?regionId=${encodeURIComponent(selectedRegion)}`
    )
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled && json.success && json.data) {
          setApiInsight(json.data as RegionInsight);
        } else {
          setApiInsight(null);
        }
      })
      .catch(() => {
        if (!cancelled) setApiInsight(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedRegion]);

  // API 결과가 있으면 사용, 없으면 목 데이터
  const insight =
    apiInsight ??
    (MOCK_REGION_INSIGHTS.find((i) => i.region.id === selectedRegion) ||
      MOCK_REGION_INSIGHTS[0]);

  // 지역 대표 콘텐츠: API면 topBookmarked, 목 데이터면 MOCK_CONTENTS 필터
  const regionContents =
    apiInsight && apiInsight.topBookmarked.length > 0
      ? apiInsight.topBookmarked
      : MOCK_CONTENTS.filter((c) => c.region.id === selectedRegion).slice(0, 4);

  const selectedRegionData = REGIONS.find((r) => r.id === selectedRegion);

  return (
    <div className="min-h-screen bg-background">
      <PlatformHeader showSearch={false} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/30">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-gradient-to-br from-primary/20 to-accent/10 blur-3xl animate-pulse" />
          <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-gradient-to-tl from-accent/20 to-primary/10 blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
          <div className="absolute left-1/3 top-1/4 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
        </div>

        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 px-4 py-1.5 text-sm font-medium text-primary">
              <BarChart3 className="h-4 w-4" />
              <span>데이터 인사이트</span>
              <Sparkles className="h-3 w-3 text-accent" />
            </div>
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
                지역별 문화
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                인사이트 대시보드
              </span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              각 지역의 문화예술·정책 현황을 데이터로 분석하고,
              <br className="hidden sm:block" />
              트렌드와 인사이트를 한눈에 파악하세요
            </p>
          </div>

          {/* Region Selector - Visual Map Style */}
          <div className="rounded-3xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-2">
              <Globe2 className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-foreground">지역 선택</h2>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-9">
              {REGIONS.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  disabled={loading}
                  className={cn(
                    "group relative overflow-hidden rounded-xl px-3 py-3 text-sm font-medium transition-all duration-300",
                    selectedRegion === region.id
                      ? "bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/30"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground hover:scale-105"
                  )}
                >
                  {selectedRegion === region.id && (
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  )}
                  <span className="relative">{region.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="relative mb-6">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
              </div>
            </div>
            <p className="text-lg font-medium text-foreground">인사이트 분석 중...</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {selectedRegionData?.sido}의 데이터를 분석하고 있습니다
            </p>
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <InsightStatCard
                icon={<Building2 className="h-6 w-6" />}
                label="총 자산 수"
                value={insight.totalAssets.toLocaleString()}
                suffix="개"
                color="primary"
                trend="+12%"
              />
              <InsightStatCard
                icon={<TrendingUp className="h-6 w-6" />}
                label="카테고리"
                value={insight.categoryBreakdown.length.toString()}
                suffix="종류"
                color="accent"
              />
              <InsightStatCard
                icon={<Users className="h-6 w-6" />}
                label="인기 콘텐츠"
                value={insight.topBookmarked.length.toString()}
                suffix="개"
                color="emerald"
                trend="+8%"
              />
              <InsightStatCard
                icon={<BarChart3 className="h-6 w-6" />}
                label="상위 카테고리"
                value={insight.categoryBreakdown[0]?.category || "-"}
                color="blue"
              />
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Main Content */}
              <div className="space-y-8 lg:col-span-2">
                {/* Insight Text */}
                <Card className="group relative overflow-hidden border-primary/20">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl transition-all duration-500 group-hover:bg-primary/20" />
                  <CardContent className="relative p-6">
                    <div className="flex gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
                        <Lightbulb className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <h3 className="text-lg font-semibold text-foreground">
                            {insight.region.sido} 인사이트
                          </h3>
                          <Badge className="bg-primary/10 text-primary">
                            <Zap className="mr-1 h-3 w-3" />
                            AI 분석
                          </Badge>
                        </div>
                        <p className="text-base leading-relaxed text-foreground/80">
                          {insight.insightText}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Category Breakdown - Visual Chart Style */}
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-border/30 bg-gradient-to-r from-card to-secondary/20">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        카테고리별 분포
                      </CardTitle>
                      <Badge variant="outline" className="text-xs">
                        총 {insight.categoryBreakdown.reduce((a, b) => a + b.count, 0).toLocaleString()}개
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-5">
                      {insight.categoryBreakdown.map((item, index) => (
                        <div key={item.category} className="group">
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-xs font-bold text-primary">
                                {index + 1}
                              </span>
                              <Badge
                                variant="outline"
                                className={cn("text-sm font-medium", CATEGORY_COLORS[item.category])}
                              >
                                {item.category}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {item.count.toLocaleString()}개
                              </span>
                            </div>
                            <span className="text-lg font-bold text-foreground">
                              {item.percentage}%
                            </span>
                          </div>
                          <div className="relative h-3 overflow-hidden rounded-full bg-secondary/50">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500 group-hover:shadow-lg group-hover:shadow-primary/30"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Region Contents */}
                {regionContents.length > 0 && (
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-foreground">
                          {insight.region.label} 주요 콘텐츠
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                          이 지역에서 가장 인기 있는 문화·정책 정보
                        </p>
                      </div>
                      <Link href={`/explore?region=${selectedRegion}`}>
                        <Button variant="outline" size="sm" className="gap-2 rounded-full">
                          더보기
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {regionContents.map((content) => (
                        <ContentCard key={content.id} content={content} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Region Navigation */}
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-border/30 bg-gradient-to-r from-card to-secondary/20">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <MapPin className="h-4 w-4 text-primary" />
                      다른 지역 인사이트
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="grid grid-cols-3 gap-2">
                      {REGIONS.slice(0, 9).map((region) => (
                        <button
                          key={region.id}
                          onClick={() => setSelectedRegion(region.id)}
                          className={cn(
                            "rounded-xl px-2 py-2.5 text-xs font-medium transition-all duration-200",
                            selectedRegion === region.id
                              ? "bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20"
                              : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                          )}
                        >
                          {region.label}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Top Bookmarked */}
                {insight.topBookmarked.length > 0 && (
                  <Card className="overflow-hidden">
                    <CardHeader className="border-b border-border/30 bg-gradient-to-r from-card to-secondary/20">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <TrendingUp className="h-4 w-4 text-accent" />
                        인기 저장 콘텐츠
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        {insight.topBookmarked.map((content, index) => (
                          <Link
                            key={content.id}
                            href={`/contents/${content.id}`}
                            className="group flex items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5"
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                                index === 0
                                  ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30"
                                  : index === 1
                                    ? "bg-gradient-to-br from-slate-300 to-slate-400 text-white"
                                    : index === 2
                                      ? "bg-gradient-to-br from-amber-600 to-amber-700 text-white"
                                      : "bg-secondary text-muted-foreground"
                              )}
                            >
                              {index + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-primary">
                                {content.title}
                              </p>
                              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <Users className="h-3 w-3" />
                                저장 {content.bookmarkCount}회
                              </p>
                            </div>
                            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

// Insight Stat Card Component
function InsightStatCard({
  icon,
  label,
  value,
  suffix,
  color,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
  color: "primary" | "accent" | "emerald" | "blue";
  trend?: string;
}) {
  const colorClasses = {
    primary: "from-primary/20 to-primary/5 border-primary/20 text-primary",
    accent: "from-accent/20 to-accent/5 border-accent/20 text-accent",
    emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-500",
    blue: "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-500",
  };

  const iconBgClasses = {
    primary: "from-primary to-primary/80",
    accent: "from-accent to-accent/80",
    emerald: "from-emerald-500 to-emerald-600",
    blue: "from-blue-500 to-blue-600",
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border bg-gradient-to-br transition-all duration-300 hover:scale-[1.02] hover:shadow-xl",
        colorClasses[color]
      )}
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-current opacity-10 blur-2xl transition-all duration-300 group-hover:opacity-20" />
      <CardContent className="relative p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-foreground">{value}</span>
              {suffix && (
                <span className="text-sm text-muted-foreground">{suffix}</span>
              )}
            </div>
            {trend && (
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-500">
                <TrendingUp className="h-3 w-3" />
                {trend}
              </div>
            )}
          </div>
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
              iconBgClasses[color]
            )}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
