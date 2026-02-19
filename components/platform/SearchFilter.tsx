"use client";

import { useState } from "react";
import {
  Filter,
  MapPin,
  Tag,
  ArrowUpDown,
  X,
  ChevronDown,
  Sparkles,
  Clock,
  TrendingUp,
  Bookmark,
  RotateCcw,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { REGIONS, CATEGORY_COLORS } from "@/lib/data/mock-data";
import type { ContentCategory, SortOption } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORIES: ContentCategory[] = [
  "문화시설",
  "지역사업",
  "창작지원",
  "정책",
  "공공프로그램",
  "뉴미디어아트",
];

const SORT_OPTIONS: { value: SortOption; label: string; icon: React.ReactNode }[] = [
  { value: "latest", label: "최신순", icon: <Clock className="h-4 w-4" /> },
  { value: "popular", label: "인기순", icon: <TrendingUp className="h-4 w-4" /> },
  { value: "bookmarks", label: "저장 많은순", icon: <Bookmark className="h-4 w-4" /> },
  { value: "deadline", label: "마감 임박순", icon: <Sparkles className="h-4 w-4" /> },
];

interface FilterState {
  region?: string;
  category?: ContentCategory;
  sort: SortOption;
}

interface SearchFilterProps {
  onFilterChange: (filters: FilterState) => void;
  initialFilters?: Partial<FilterState>;
}

export default function SearchFilter({
  onFilterChange,
  initialFilters,
}: SearchFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    region: initialFilters?.region,
    category: initialFilters?.category,
    sort: initialFilters?.sort || "latest",
  });

  const updateFilter = (key: keyof FilterState, value: string | undefined) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilter = (key: keyof FilterState) => {
    const newFilters = { ...filters, [key]: undefined };
    if (key === "sort") {
      newFilters.sort = "latest";
    }
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    const newFilters: FilterState = { sort: "latest" };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const activeFilterCount = [filters.region, filters.category].filter(
    Boolean
  ).length;

  const selectedRegion = REGIONS.find((r) => r.id === filters.region);

  return (
    <div className="sticky top-16 z-40 border-b border-border bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-4 py-4">
        {/* Desktop Filters */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Region Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "gap-2 rounded-full border-border/50 px-4 transition-all duration-300",
                  filters.region
                    ? "border-primary/50 bg-primary/10 text-primary hover:bg-primary/20"
                    : "hover:border-primary/30 hover:bg-secondary/50"
                )}
              >
                <MapPin className="h-4 w-4" />
                {selectedRegion?.label || "지역 선택"}
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 rounded-2xl border-border/50 p-4" align="start">
              <div className="mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold">지역 선택</span>
                {filters.region && (
                  <Badge variant="secondary" className="ml-auto text-xs">
                    {selectedRegion?.label}
                  </Badge>
                )}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {REGIONS.map((region) => (
                  <button
                    key={region.id}
                    onClick={() =>
                      updateFilter(
                        "region",
                        filters.region === region.id ? undefined : region.id
                      )
                    }
                    className={cn(
                      "relative rounded-xl px-2 py-2 text-xs font-medium transition-all duration-200",
                      filters.region === region.id
                        ? "bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20"
                        : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {filters.region === region.id && (
                      <Check className="absolute right-1 top-1 h-3 w-3" />
                    )}
                    {region.label}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* Category Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "gap-2 rounded-full border-border/50 px-4 transition-all duration-300",
                  filters.category
                    ? "border-accent/50 bg-accent/10 text-accent hover:bg-accent/20"
                    : "hover:border-accent/30 hover:bg-secondary/50"
                )}
              >
                <Tag className="h-4 w-4" />
                {filters.category || "정보 유형"}
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 rounded-2xl border-border/50 p-4" align="start">
              <div className="mb-3 flex items-center gap-2">
                <Tag className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold">정보 유형</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() =>
                      updateFilter(
                        "category",
                        filters.category === category ? undefined : category
                      )
                    }
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      filters.category === category
                        ? "bg-gradient-to-r from-accent/20 to-primary/20 text-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <div
                      className={cn(
                        "h-3 w-3 rounded-full",
                        CATEGORY_COLORS[category]?.split(" ")[0] || "bg-gray-500"
                      )}
                    />
                    {category}
                    {filters.category === category && (
                      <Check className="ml-auto h-4 w-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          {/* Sort */}
          <Select
            value={filters.sort}
            onValueChange={(value) => updateFilter("sort", value)}
          >
            <SelectTrigger className="w-40 gap-2 rounded-full border-border/50 bg-background/50">
              <ArrowUpDown className="h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {SORT_OPTIONS.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="rounded-lg"
                >
                  <span className="flex items-center gap-2">
                    {option.icon}
                    {option.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Clear Filters */}
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              onClick={clearAllFilters}
            >
              <RotateCcw className="h-4 w-4" />
              초기화
            </Button>
          )}

          {/* Active Filter Indicators */}
          {activeFilterCount > 0 && (
            <div className="ml-auto flex items-center gap-2">
              {filters.region && (
                <Badge
                  variant="secondary"
                  className="gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary hover:bg-primary/20"
                >
                  <MapPin className="h-3 w-3" />
                  {selectedRegion?.label}
                  <button
                    onClick={() => clearFilter("region")}
                    className="ml-1 rounded-full p-0.5 hover:bg-primary/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.category && (
                <Badge
                  variant="secondary"
                  className="gap-1 rounded-full bg-accent/10 px-3 py-1 text-accent hover:bg-accent/20"
                >
                  <Tag className="h-3 w-3" />
                  {filters.category}
                  <button
                    onClick={() => clearFilter("category")}
                    className="ml-1 rounded-full p-0.5 hover:bg-accent/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Mobile Filters - Horizontal Scroll */}
        <div className="md:hidden">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex items-center gap-2 pb-2">
              {/* Filter Button */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                      "gap-2 rounded-full",
                      activeFilterCount > 0
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : ""
                    )}
                  >
                    <Filter className="h-4 w-4" />
                    필터
                    {activeFilterCount > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 rounded-2xl p-4" align="start">
                  <div className="space-y-5">
                    {/* Region */}
                    <div>
                      <label className="mb-3 flex items-center gap-2 text-sm font-semibold">
                        <MapPin className="h-4 w-4 text-primary" />
                        지역
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {REGIONS.slice(0, 8).map((region) => (
                          <button
                            key={region.id}
                            onClick={() =>
                              updateFilter(
                                "region",
                                filters.region === region.id
                                  ? undefined
                                  : region.id
                              )
                            }
                            className={cn(
                              "rounded-xl px-2 py-2 text-xs font-medium transition-all",
                              filters.region === region.id
                                ? "bg-gradient-to-br from-primary to-accent text-white"
                                : "bg-secondary/50 text-muted-foreground"
                            )}
                          >
                            {region.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <label className="mb-3 flex items-center gap-2 text-sm font-semibold">
                        <Tag className="h-4 w-4 text-accent" />
                        정보 유형
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {CATEGORIES.map((category) => (
                          <button
                            key={category}
                            onClick={() =>
                              updateFilter(
                                "category",
                                filters.category === category
                                  ? undefined
                                  : category
                              )
                            }
                            className={cn(
                              "rounded-xl px-3 py-2 text-xs font-medium transition-all",
                              filters.category === category
                                ? "bg-gradient-to-r from-accent/20 to-primary/20 text-foreground"
                                : "bg-secondary/50 text-muted-foreground"
                            )}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </div>

                    {activeFilterCount > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2 rounded-full"
                        onClick={clearAllFilters}
                      >
                        <RotateCcw className="h-4 w-4" />
                        필터 초기화
                      </Button>
                    )}
                  </div>
                </PopoverContent>
              </Popover>

              {/* Quick Category Badges */}
              {CATEGORIES.map((category) => (
                <Badge
                  key={category}
                  variant={filters.category === category ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer whitespace-nowrap rounded-full px-3 py-1 transition-all",
                    filters.category === category
                      ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20"
                      : "border-border/50 hover:border-primary/30 hover:bg-primary/5"
                  )}
                  onClick={() =>
                    updateFilter(
                      "category",
                      filters.category === category ? undefined : category
                    )
                  }
                >
                  {category}
                </Badge>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>

          {/* Mobile Sort */}
          <div className="mt-3 flex items-center justify-between">
            <Select
              value={filters.sort}
              onValueChange={(value) => updateFilter("sort", value)}
            >
              <SelectTrigger className="w-36 rounded-full border-border/50 text-xs">
                <ArrowUpDown className="mr-1 h-3 w-3" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <span className="flex items-center gap-2">
                      {option.icon}
                      {option.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Active Filters Display */}
            {(filters.region || filters.category) && (
              <div className="flex items-center gap-1">
                {filters.region && (
                  <Badge
                    variant="secondary"
                    className="gap-1 rounded-full bg-primary/10 text-xs text-primary"
                    onClick={() => clearFilter("region")}
                  >
                    {selectedRegion?.label}
                    <X className="h-3 w-3 cursor-pointer" />
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
