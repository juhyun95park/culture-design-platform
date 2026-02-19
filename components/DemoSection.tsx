"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Building,
  FileText,
  Bookmark,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState, useEffect } from "react";
import { CultureIllustration } from "./CultureIllustration";

const resultItems = [
  { icon: MapPin, label: "지역·문화 요약 인사이트" },
  { icon: FileText, label: "관련 공공데이터 카드" },
  { icon: Building, label: "참고 가능한 디자인 사례" },
  { icon: Bookmark, label: "저장된 리서치 노트" },
];

const searchExamples = ["성수동", "문화시설", "청년 창업", "로컬 브랜드", "공간 디자인"];

// Typing Search Animation
function AnimatedSearch() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = searchExamples[currentIndex];

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentWord.length) {
            setDisplayText(currentWord.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentIndex((prev) => (prev + 1) % searchExamples.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentIndex]);

  return (
    <span className="text-foreground">
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
        className="inline-block w-0.5 h-5 bg-primary ml-0.5 align-middle"
      />
    </span>
  );
}

// Stacked Cards with Pinned Scroll
export default function DemoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0.2, 0.5], [-100, 0]);
  const rightX = useTransform(scrollYProgress, [0.2, 0.5], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-cycle through results
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % resultItems.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 relative overflow-hidden bg-gradient-to-b from-background to-muted/10">
      {/* Animated background elements */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </motion.div>
      
      {/* Background Illustration */}
      <div className="absolute bottom-20 right-20 w-48 h-48 opacity-5 hidden lg:block">
        <CultureIllustration variant="data" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-balance"
        >
          이렇게 <span className="text-gradient">인사이트</span>를 탐색합니다
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Search Interface with Wipe Animation */}
          <motion.div
            style={{ x: leftX, opacity }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-white border border-border relative overflow-hidden shadow-sm">
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,107,74,0.3), transparent)",
                  backgroundSize: "200% 100%",
                }}
                animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-input border border-border/50 mb-4">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <span className="text-muted-foreground">예: </span>
                  <AnimatedSearch />
                </div>

                <Button
                  disabled
                  className="w-full py-6 text-base relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    style={{ width: "200%" }}
                  />
                  <span className="relative z-10 flex items-center justify-center">
                    인사이트 탐색하기
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-3 flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  베타 출시 후 사용 가능합니다
                </p>
              </div>
            </div>

            {/* Animated Tags */}
            <div className="flex flex-wrap gap-2">
              {searchExamples.map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3 py-1.5 rounded-full text-sm bg-secondary border border-border/50 text-muted-foreground cursor-pointer hover:border-primary/50 hover:text-foreground transition-colors"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Results Preview with Stacking Cards */}
          <motion.div
            style={{ x: rightX, opacity }}
            className="p-6 rounded-2xl bg-white border border-border shadow-lg relative"
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5 text-primary" />
              </motion.div>
              탐색 결과 미리보기
            </h3>

            <div className="space-y-4 relative">
              <AnimatePresence mode="wait">
                {resultItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0.5, x: 0, scale: 0.98 }}
                    animate={{
                      opacity: index === activeIndex ? 1 : 0.6,
                      scale: index === activeIndex ? 1 : 0.98,
                      x: index === activeIndex ? 8 : 0,
                      boxShadow:
                        index === activeIndex
                          ? "0 0 30px rgba(255,107,74,0.2)"
                          : "none",
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/30 transition-all cursor-pointer group"
                  >
                    <motion.div
                      animate={
                        index === activeIndex
                          ? { scale: [1, 1.2, 1], rotate: [0, 10, 0] }
                          : {}
                      }
                      transition={{ duration: 0.5 }}
                      className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                    >
                      <item.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <span className="font-medium text-foreground/90">
                      {index + 1}. {item.label}
                    </span>
                    {index === activeIndex && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2 }}
                        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
