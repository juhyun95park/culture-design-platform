"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CultureIllustrationProps {
  variant?: "data" | "culture" | "design" | "local";
  className?: string;
}

/**
 * 문화예술·디자인 톤앤매너에 맞는 일러스트레이션 컴포넌트
 * SVG 기반의 깔끔하고 모던한 디자인
 */
export function CultureIllustration({ 
  variant = "culture", 
  className 
}: CultureIllustrationProps) {
  const illustrations = {
    data: (
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* 데이터 시각화 일러스트 */}
        <defs>
          <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.55 0.20 25)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="oklch(0.65 0.18 45)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* 차트 바 */}
        <rect x="50" y="200" width="40" height="80" fill="oklch(0.55 0.20 25)" opacity="0.8" rx="4" />
        <rect x="110" y="150" width="40" height="130" fill="oklch(0.55 0.20 25)" opacity="0.8" rx="4" />
        <rect x="170" y="120" width="40" height="160" fill="oklch(0.65 0.18 45)" opacity="0.8" rx="4" />
        <rect x="230" y="180" width="40" height="100" fill="oklch(0.55 0.20 25)" opacity="0.8" rx="4" />
        <rect x="290" y="100" width="40" height="180" fill="oklch(0.65 0.18 45)" opacity="0.8" rx="4" />
        {/* 연결선 */}
        <circle cx="200" cy="50" r="30" fill="oklch(0.55 0.20 25)" opacity="0.2" />
        <path d="M 200 50 Q 150 100 100 150 Q 50 200 50 250" stroke="oklch(0.55 0.20 25)" strokeWidth="2" fill="none" opacity="0.3" />
        <path d="M 200 50 Q 250 100 300 150 Q 350 200 350 250" stroke="oklch(0.65 0.18 45)" strokeWidth="2" fill="none" opacity="0.3" />
      </svg>
    ),
    culture: (
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* 문화예술 일러스트 - 브러시와 팔레트 */}
        <defs>
          <linearGradient id="cultureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.55 0.20 25)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="oklch(0.65 0.18 45)" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {/* 팔레트 */}
        <ellipse cx="120" cy="180" rx="50" ry="35" fill="url(#cultureGrad)" />
        <circle cx="100" cy="170" r="12" fill="oklch(0.55 0.20 25)" opacity="0.6" />
        <circle cx="130" cy="175" r="12" fill="oklch(0.65 0.18 45)" opacity="0.6" />
        <circle cx="115" cy="190" r="12" fill="oklch(0.50 0.15 200)" opacity="0.6" />
        {/* 브러시 */}
        <rect x="250" y="100" width="8" height="100" fill="oklch(0.40 0.05 250)" rx="4" />
        <path d="M 254 100 L 260 90 L 258 100 Z" fill="oklch(0.55 0.20 25)" opacity="0.7" />
        {/* 페인트 방울 */}
        <circle cx="280" cy="140" r="8" fill="oklch(0.55 0.20 25)" opacity="0.4" />
        <circle cx="300" cy="160" r="6" fill="oklch(0.65 0.18 45)" opacity="0.4" />
        {/* 추상적인 선 */}
        <path d="M 50 80 Q 150 120 250 100 Q 300 90 350 80" stroke="oklch(0.55 0.20 25)" strokeWidth="3" fill="none" opacity="0.2" />
        <path d="M 50 120 Q 150 140 250 130 Q 300 125 350 120" stroke="oklch(0.65 0.18 45)" strokeWidth="3" fill="none" opacity="0.2" />
      </svg>
    ),
    design: (
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* 디자인 도구 일러스트 */}
        <defs>
          <linearGradient id="designGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.55 0.20 25)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="oklch(0.65 0.18 45)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* 디자인 그리드 */}
        <rect x="80" y="80" width="120" height="120" fill="none" stroke="oklch(0.55 0.20 25)" strokeWidth="2" opacity="0.2" />
        <line x1="140" y1="80" x2="140" y2="200" stroke="oklch(0.55 0.20 25)" strokeWidth="1" opacity="0.2" />
        <line x1="80" y1="140" x2="200" y2="140" stroke="oklch(0.55 0.20 25)" strokeWidth="1" opacity="0.2" />
        {/* 도형들 */}
        <circle cx="110" cy="110" r="15" fill="oklch(0.55 0.20 25)" opacity="0.3" />
        <rect x="165" y="95" width="25" height="25" fill="oklch(0.65 0.18 45)" opacity="0.3" rx="4" />
        {/* 컴퍼스 */}
        <circle cx="280" cy="150" r="40" fill="none" stroke="oklch(0.55 0.20 25)" strokeWidth="2" opacity="0.3" />
        <line x1="280" y1="150" x2="320" y2="150" stroke="oklch(0.55 0.20 25)" strokeWidth="2" opacity="0.3" />
        {/* 펜 */}
        <path d="M 250 200 L 270 180 L 275 185 L 255 205 Z" fill="oklch(0.55 0.20 25)" opacity="0.4" />
        <line x1="270" y1="180" x2="300" y2="150" stroke="oklch(0.55 0.20 25)" strokeWidth="2" opacity="0.3" />
      </svg>
    ),
    local: (
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* 로컬/지역 일러스트 - 건물과 지도 */}
        <defs>
          <linearGradient id="localGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.55 0.20 25)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="oklch(0.65 0.18 45)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* 건물들 */}
        <rect x="80" y="120" width="50" height="100" fill="oklch(0.55 0.20 25)" opacity="0.2" rx="2" />
        <rect x="90" y="100" width="30" height="20" fill="oklch(0.55 0.20 25)" opacity="0.3" />
        <rect x="150" y="140" width="50" height="80" fill="oklch(0.65 0.18 45)" opacity="0.2" rx="2" />
        <rect x="160" y="120" width="30" height="20" fill="oklch(0.65 0.18 45)" opacity="0.3" />
        <rect x="220" y="110" width="50" height="110" fill="oklch(0.55 0.20 25)" opacity="0.2" rx="2" />
        <rect x="230" y="90" width="30" height="20" fill="oklch(0.55 0.20 25)" opacity="0.3" />
        {/* 지도 핀 */}
        <circle cx="280" cy="180" r="25" fill="oklch(0.65 0.18 45)" opacity="0.15" />
        <circle cx="280" cy="180" r="15" fill="oklch(0.65 0.18 45)" opacity="0.3" />
        <path d="M 280 195 L 275 210 L 285 210 Z" fill="oklch(0.65 0.18 45)" opacity="0.4" />
        {/* 연결선 */}
        <path d="M 105 170 Q 150 150 200 160 Q 250 170 280 180" stroke="oklch(0.55 0.20 25)" strokeWidth="2" fill="none" opacity="0.2" strokeDasharray="5,5" />
      </svg>
    ),
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn("relative", className)}
    >
      {illustrations[variant]}
    </motion.div>
  );
}
