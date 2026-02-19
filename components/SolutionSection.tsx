"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Layers, FileText, Lightbulb, BookOpen } from "lucide-react";
import { useRef } from "react";

const features = [
  { icon: Layers, label: "데이터 카드", description: "핵심 정보 요약" },
  { icon: FileText, label: "인사이트 요약", description: "실무 관점 해석" },
  { icon: Lightbulb, label: "참고 사례", description: "관련 디자인 레퍼런스" },
  { icon: BookOpen, label: "리서치 노트", description: "개인 자료 축적" },
];

// Sticky Section with Horizontal Scroll
export default function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "-50%"]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.9, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.3, 1, 1, 0.3]);

  return (
    <section ref={sectionRef} className="relative h-[200vh] bg-gradient-to-b from-background to-muted/10">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        {/* Background glow with parallax */}
        <motion.div
          style={{ scale }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"
        />

        <motion.div
          ref={containerRef}
          style={{ x, opacity }}
          className="flex gap-8 px-6 min-w-max"
        >
          {/* Title Card */}
          <div className="w-[80vw] md:w-[50vw] lg:w-[40vw] flex-shrink-0 flex items-center justify-center">
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-balance"
              >
                디자인 실무자를 위한
                <br />
                <span className="text-gradient">공공데이터 탐색·축적 플랫폼</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed text-pretty"
              >
                공공데이터를 단순 나열하지 않고, 문화예술·로컬창업·공간·콘텐츠
                디자인 관점에서 참고 가능한 인사이트와 사례로 재구성합니다.
              </motion.p>
            </div>
          </div>

          {/* Feature Cards - Horizontal Scroll */}
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              whileHover={{
                y: -15,
                rotateY: 5,
                transition: { duration: 0.3 },
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="w-[70vw] md:w-[35vw] lg:w-[25vw] flex-shrink-0 group"
            >
              <div className="h-full p-8 rounded-3xl bg-white border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden shadow-sm">
                {/* Animated gradient background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <feature.icon className="w-10 h-10 text-primary" />
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {feature.label}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}

          {/* Summary Card */}
          <div className="w-[80vw] md:w-[50vw] lg:w-[40vw] flex-shrink-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-3xl bg-white border border-primary/30 shadow-lg shadow-primary/10"
            >
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    style={{ transformOrigin: "left" }}
                    className="h-4 rounded-full bg-gradient-to-r from-primary/30 to-accent/20"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
