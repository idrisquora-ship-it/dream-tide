import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Featured projects and case studies by Dreamtide.",
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
