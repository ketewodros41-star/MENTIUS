import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, TrendingUp } from "lucide-react";
import { FadeInUp } from "@/components/animations";
import { solutions } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) return {};
  return {
    title: `${sol.label} | Mentius Solutions`,
    description: sol.description,
  };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) notFound();

  return (
    <div className="aether-theme">
      {/* Hero */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <div className="aether-hero-meta">{sol.category} solution</div>
          <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
            Architecture
          </h1>
          
          {/* Metadata Row inspired by the Aether screenshot */}
          <div className="aether-hero-badge-row">
            {/* Left: Avatar Stack */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div>
                <div className="aether-label-cap">PLATFORM: {sol.label}</div>
                <div className="aether-meta-text">{sol.roi}</div>
              </div>
            </div>

            {/* Center Description */}
            <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
              {sol.description}
            </p>

            {/* Right description */}
            <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
              {sol.headline}
            </div>
          </div>

          {/* Large Rounded Page Image */}
          <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
            <Image src={sol.imagePath} alt={sol.label} fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover", objectPosition: "center 20%" }} priority />
          </div>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "40px" }}>
            <Link href="/contact" className="btn btn-primary btn-lg" style={{ padding: "10px 24px" }}>
              Request a Demo <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-lg" style={{ padding: "10px 24px" }}>Get a Quote</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          <div className="grid-responsive-2" style={{ gap: "80px", alignItems: "center" }}>
            <div>
              <span className="badge" style={{ marginBottom: "16px" }}>Core Features</span>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "32px" }}>
                Everything you need to operate at scale.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {sol.features.map((f) => (
                  <div key={f} className="aether-card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 18px" }}>
                    <CheckCircle2 size={16} style={{ color: "#7AA897", flexShrink: 0 }} />
                    <span style={{ fontSize: "15px", color: "var(--text-secondary)", fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div className="aether-card" style={{ padding: "32px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}>ROI Overview</h3>
                <p className="aether-stat-value" style={{ fontSize: "28px", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: "8px" }}>{sol.roi}</p>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", fontFamily: "var(--font-playfair)" }}>Based on client outcomes across similar deployments</p>
              </div>
              <div className="aether-card" style={{ padding: "32px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}>What&apos;s Included</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {["Full implementation support", "Data migration services", "Team training program", "12-month SLA support", "Custom integrations", "Ongoing optimization"].map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "var(--text-secondary)" }}>
                      <CheckCircle2 size={14} style={{ color: "#7AA897", flexShrink: 0 }} /> {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 0", borderTop: "1px solid var(--glass-border)", textAlign: "center" }}>
        <div className="container">
          <FadeInUp>
            <h2 style={{ fontSize: "48px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "16px" }}>
              Ready to get started?
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", marginBottom: "36px", maxWidth: "480px", margin: "0 auto 36px" }}>
              Schedule a personalized demo and see how {sol.label} transforms your operations.
            </p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg" style={{ padding: "10px 24px" }}>Book a Demo <ArrowRight size={18} /></Link>
              <Link href="/solutions" className="btn btn-lg" style={{ padding: "10px 24px" }}>View All Solutions</Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
