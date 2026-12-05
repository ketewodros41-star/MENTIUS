import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Mentius Solutions — Join Our Team",
  description: "Build mission-critical enterprise technology with a world-class engineering team. View open positions at Mentius Solutions.",
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
