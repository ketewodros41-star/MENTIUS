import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Syne, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Mentius Solutions — Enterprise Technology & Digital Transformation",
    template: "%s | Mentius Solutions",
  },
  description:
    "Mentius Solutions builds mission-critical technology infrastructure for governments, enterprises, universities, hospitals, and NGOs worldwide.",
  keywords: [
    "enterprise software",
    "digital transformation",
    "AI systems",
    "ERP platform",
    "hospital management system",
    "school management system",
    "cloud infrastructure",
    "cybersecurity",
  ],
  authors: [{ name: "Mentius Solutions" }],
  creator: "Mentius Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mentiussolutions.com",
    siteName: "Mentius Solutions",
    title: "Mentius Solutions — Enterprise Technology & Digital Transformation",
    description:
      "Mission-critical technology infrastructure for the world's most important organizations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentius Solutions — Enterprise Technology & Digital Transformation",
    description:
      "Mission-critical technology infrastructure for the world's most important organizations.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${instrumentSerif.variable} ${syne.variable} ${playfair.variable} ${jakarta.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('negad-theme');
                if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
              } catch(e) {}
            `,
          }}
        />
        <CommandPalette />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
