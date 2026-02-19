import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "지역별 인사이트 | 문화인사이트",
  description: "각 지역의 문화예술·정책 현황을 한눈에 파악하세요",
};

export default function InsightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
