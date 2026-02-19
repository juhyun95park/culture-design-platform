import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "저장한 콘텐츠 | 문화인사이트",
  description: "저장한 문화예술·디자인·공공사업 정보를 한곳에서 관리하세요",
};

export default function BookmarksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
