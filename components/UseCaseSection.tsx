"use client";

import React from "react"

import { motion, useScroll, useTransform } from "framer-motion";
import { Palette, Store, PenTool, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { CultureIllustration } from "./CultureIllustration";

const useCases = [
  {
    icon: Palette,
    title: "문화예술 기획자",
    description: "지역 문화 데이터 기반 전시·프로그램 기획",
    details: "지역별 문화시설, 축제, 예술 활동 데이터를 한눈에",
    gradient: "from-primary/20 to-accent/10",
  },
  {
    icon: Store,
    title: "로컬 창업가",
    description: "상권·인구·문화 흐름을 참고한 공간·브랜드 기획",
    details: "상권 분석, 유동인구, 소비 트렌드 인사이트",
    gradient: "from-accent/20 to-primary/10",
  },
  {
    icon: PenTool,
    title: "공간·콘텐츠 디자이너",
    description: "지역 맥락이 담긴 디자인 레퍼런스 축적",
    details: "공간 디자인, 브랜딩, 콘텐츠 사례 아카이브",
    gradient: "from-primary/15 to-accent/15",
  },
];

// Expandable Card with Shared Element Transition feel
function ExpandableCard({
  useCase,
  index,
}: {
  useCase: (typeof useCases)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{
        scale: 1.03,
        rotateY: 5,
        rotateX: -5,
        z: 50,
        transition: { duration: 0.3 },
      }}
      style={{ transformStyle: "preserve-3d" }}
      className="group cursor-pointer relative"
    >
      {/* Spotlight effect following cursor */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 107, 74, 0.15), transparent 40%)`,
        }}
      />

      <div className="relative p-8 rounded-2xl bg-white border border-border h-full overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all duration-300 shadow-sm">
        {/* Gradient background */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        />

        <div className="relative z-10">
          <motion.div
            animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center mb-6`}
          >
            <useCase.icon className="w-8 h-8 text-primary" />
          </motion.div>

          <h3 className="text-xl font-semibold mb-3 text-foreground flex items-center gap-2">
            {useCase.title}
            <motion.span
              animate={isHovered ? { x: 5, y: -5, opacity: 1 } : { x: 0, y: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight className="w-5 h-5 text-primary" />
            </motion.span>
          </h3>

          <p className="text-muted-foreground leading-relaxed mb-4">
            {useCase.description}
          </p>

          {/* Expandable details */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={isHovered ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-primary pt-2 border-t border-border">
              {useCase.details}
            </p>
          </motion.div>
        </div>

        {/* Decorative corner glow */}
        <motion.div
          animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-full"
        />
      </div>
    </motion.div>
  );
}

export default function UseCaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={sectionRef} className="py-24 px-6 relative overflow-hidden bg-gradient-to-b from-background to-muted/10">
      {/* Parallax background elements */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-56 h-56 bg-accent/10 rounded-full blur-3xl" />
      </motion.div>
      
      {/* Background Illustration */}
      <div className="absolute top-10 left-10 w-40 h-40 opacity-5 hidden md:block">
        <CultureIllustration variant="culture" />
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 text-balance"
        >
          {"이런 분들을 위해 만들어졌어요".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, rotateX: -90 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.02, duration: 0.4 }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h2>

        <div
          className="grid md:grid-cols-3 gap-6"
          style={{ perspective: "1200px" }}
        >
          {useCases.map((useCase, index) => (
            <ExpandableCard key={index} useCase={useCase} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
