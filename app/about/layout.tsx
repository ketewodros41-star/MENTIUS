import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Negad Mind — Enterprise Technology Partner",
  description: "Negad Mind is an enterprise technology company that governments and enterprises hire when technology becomes mission-critical.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
