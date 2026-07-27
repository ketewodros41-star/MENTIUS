import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Negad Mind — Join Our Team",
  description: "Build mission-critical enterprise technology with a world-class engineering team. View open positions at Negad Mind.",
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
