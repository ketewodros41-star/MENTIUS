import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Mentius Solutions — Enterprise Technology Partner",
  description: "Mentius Solutions is an enterprise technology company that governments and enterprises hire when technology becomes mission-critical.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
