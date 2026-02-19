import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "탐색 | 문화인사이트",
  description:
    "지역 문화예술, 창작지원, 공공사업 정보를 한눈에 확인하세요. 문화예술·디자인·공공사업 정보 통합 플랫폼",
};

export default function ExploreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
