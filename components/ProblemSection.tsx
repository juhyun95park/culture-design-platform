"use client";

import React from "react"

import { motion, useScroll, useTransform } from "framer-motion";
import { BarChart3, Compass, FolderOpen } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const problems = [
  {
    icon: BarChart3,
    text: "공공데이터는 방대하지만\n디자인 관점으로 해석하기 어렵다",
    stat: 2500,
    statLabel: "개 이상의 공공 API",
  },
  {
    icon: Compass,
    text: "문화·지역·창업 데이터가\n여러 사이트에 흩어져 있다",
    stat: 47,
    statLabel: "개 관련 정부 플랫폼",
  },
  {
    icon: FolderOpen,
    text: "프로젝트가 끝나면\n리서치 자료가 축적되지 않는다",
    stat: 82,
    statLabel: "% 리서치 자료 손실률",
  },
];

// Number Counter Component
function CountUp({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

// Direction Aware Card
function DirectionAwareCard({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setDirection({ x: x * 10, y: y * -10 });
  };

  const handleMouseLeave = () => {
    setDirection({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      animate={{
        rotateY: direction.x,
        rotateX: direction.y,
      }}
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
      className="group"
    >
      {children}
    </motion.div>
  );
}

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={sectionRef} className="py-24 px-6 relative overflow-hidden bg-gradient-to-b from-background to-muted/10">
      {/* Parallax Background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-5xl mx-auto">
        {/* Scroll Stagger Text */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 leading-tight text-balance"
        >
          {"리서치는 많은데,".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
          <br />
          <span className="text-muted-foreground">
            {"디자인에 쓸 인사이트는 부족하지 않나요?".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.02, duration: 0.3 }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        <div
          className="grid md:grid-cols-3 gap-6"
          style={{ perspective: "1000px" }}
        >
          {problems.map((problem, index) => (
            <DirectionAwareCard key={index} index={index}>
              <div className="p-8 rounded-2xl glass border border-border/50 h-full hover:border-primary/50 transition-all duration-300 hover:glow-primary relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <problem.icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Number Counting Effect */}
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-primary">
                      <CountUp target={problem.stat} />
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">
                      {problem.statLabel}
                    </span>
                  </div>

                  <p className="text-lg text-foreground/90 whitespace-pre-line leading-relaxed">
                    {problem.text}
                  </p>
                </div>
              </div>
            </DirectionAwareCard>
          ))}
        </div>
      </div>
    </section>
  );
}
