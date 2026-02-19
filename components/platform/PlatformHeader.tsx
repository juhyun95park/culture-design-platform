"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Bookmark,
  User,
  Menu,
  X,
  Compass,
  BarChart3,
  Home,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface PlatformHeaderProps {
  onSearch?: (keyword: string) => void;
  showSearch?: boolean;
}

const NAV_ITEMS = [
  { href: "/explore", label: "탐색", icon: Compass, description: "문화·정책 정보 검색" },
  { href: "/insight", label: "인사이트", icon: BarChart3, description: "지역별 데이터 분석" },
  { href: "/bookmarks", label: "저장", icon: Bookmark, description: "나의 저장 목록" },
];

export default function PlatformHeader({
  onSearch,
  showSearch = true,
}: PlatformHeaderProps) {
  const pathname = usePathname();
  const [searchValue, setSearchValue] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchValue);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/30">
            <Home className="h-5 w-5 text-white" />
            <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent">
              <Sparkles className="h-2.5 w-2.5 text-white" />
            </div>
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              문화인사이트
            </span>
            <span className="text-[10px] text-muted-foreground">Culture Data Platform</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-gradient-to-r from-primary/20 to-accent/20 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/10 to-accent/10" />
                )}
                <Icon
                  className={cn(
                    "relative h-4 w-4 transition-all duration-300",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-primary"
                  )}
                />
                <span className="relative">{item.label}</span>
                {/* Hover Effect */}
                <div
                  className={cn(
                    "absolute inset-0 rounded-full bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300",
                    !isActive && "group-hover:opacity-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-3">
          {/* Desktop Search */}
          {showSearch && (
            <form
              onSubmit={handleSearch}
              className="hidden items-center gap-2 md:flex"
            >
              <div
                className={cn(
                  "relative rounded-full transition-all duration-300",
                  isSearchFocused && "ring-2 ring-primary/30"
                )}
              >
                <Search
                  className={cn(
                    "absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors duration-200",
                    isSearchFocused ? "text-primary" : "text-muted-foreground"
                  )}
                />
                <Input
                  type="search"
                  placeholder="검색어를 입력하세요..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className="w-64 rounded-full border-border bg-muted/50 pl-11 pr-4 transition-all duration-300 placeholder:text-muted-foreground/60 focus:w-80 focus:bg-white focus:shadow-sm"
                />
                {searchValue && (
                  <Button
                    type="submit"
                    size="icon"
                    className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </form>
          )}

          {/* User Menu */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden h-10 w-10 rounded-full border border-border bg-muted/50 transition-all duration-300 hover:border-primary/30 hover:bg-muted md:flex"
          >
            <User className="h-5 w-5" />
          </Button>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 rounded-l-3xl border-l-border/30 bg-gradient-to-b from-background to-background/95">
              <SheetTitle className="sr-only">메뉴</SheetTitle>
              <div className="flex flex-col gap-6 pt-6">
                {/* Mobile Search */}
                {showSearch && (
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="검색어를 입력하세요..."
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="w-full rounded-xl border-border bg-muted/50 pl-11"
                      />
                    </div>
                  </form>
                )}

                {/* Mobile Navigation */}
                <nav className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300",
                          isActive
                            ? "bg-gradient-to-r from-primary/15 to-accent/15"
                            : "hover:bg-muted/50"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300",
                            isActive
                              ? "bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20"
                              : "bg-muted/50 text-muted-foreground group-hover:bg-muted group-hover:text-foreground"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                          <span
                            className={cn(
                              "font-semibold",
                              isActive ? "text-primary" : "text-foreground"
                            )}
                          >
                            {item.label}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {item.description}
                          </span>
                        </div>
                        {isActive && (
                          <div className="ml-auto h-2 w-2 rounded-full bg-primary" />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                {/* Mobile User */}
                <div className="mt-auto border-t border-border/30 pt-6">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 rounded-xl border-border/50 py-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/50">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">로그인</span>
                      <span className="text-xs text-muted-foreground">
                        더 많은 기능을 이용하세요
                      </span>
                    </div>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
