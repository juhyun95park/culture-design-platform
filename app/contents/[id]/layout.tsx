import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "콘텐츠 상세 | 문화인사이트",
  description: "문화예술·디자인·공공사업 정보 상세 페이지",
};

export default function ContentDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
