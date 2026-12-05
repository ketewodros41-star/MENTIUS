import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User } from "lucide-react";
import { insights } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const ins = insights.find((i) => i.slug === slug);
  if (!ins) return {};
  return { title: ins.title, description: ins.excerpt };
}

const articleContent: Record<string, string[]> = {
  "why-most-ai-initiatives-fail": [
    "Enterprise AI initiatives fail at an alarming rate. According to Gartner, 85% of AI projects fail to deliver expected business value, and a significant portion never reach production at all. After working with dozens of organizations on AI initiatives, we've identified consistent patterns that explain these failures — and a framework to avoid them.",
    "The most common failure mode is what we call 'technology-first thinking' — starting with the AI solution in mind before understanding the business problem. Organizations invest in machine learning capabilities, hire data scientists, and build infrastructure before defining what success looks like.",
    "A second critical failure point is data readiness. AI models are only as good as the data they learn from. Most organizations dramatically overestimate the quality and accessibility of their data. We've worked with enterprises that believed they had clean, structured data, only to discover during the first sprint that their data lived in 23 separate systems with no standardized formats.",
    "The third failure mode is organizational alignment. AI initiatives require changes to how people work. Without executive sponsorship and change management investment, even technically successful AI systems fail to be adopted. The technology works; the organization doesn't adapt.",
    "A successful AI initiative starts with a clear business problem worth solving, measurable success criteria defined before any model training begins, a data audit conducted in the first two weeks, and a change management plan developed alongside the technical roadmap.",
    "Organizations that succeed with AI treat it as a business transformation initiative that happens to involve technology — not a technology project that happens to affect the business. This mental model shift changes everything about how the initiative is scoped, resourced, and governed.",
  ],
  "enterprise-guide-cloud-migration": [
    "Cloud migration is one of the most complex and consequential technology initiatives an enterprise can undertake. When executed well, it reduces infrastructure costs by 30-40%, dramatically improves system reliability, and unlocks capabilities that are impossible on legacy infrastructure. When executed poorly, it can cause extended downtime, data loss, and security incidents.",
    "The first principle of successful cloud migration is: not everything should be in the cloud. A thoughtful migration starts with a portfolio analysis that segments your applications into categories — cloud-native candidates, lift-and-shift candidates, applications to be retired, and applications to remain on-premise.",
    "The technical architecture must be decided before a single workload moves. Multi-cloud vs. single cloud, landing zone design, network topology, identity and access management, and security controls — these decisions create dependencies that cascade through every subsequent choice.",
    "Start with non-critical workloads to build organizational muscle before moving business-critical systems. This lets your team learn cloud operations, develop runbooks, and identify organizational gaps without the pressure of potential business impact.",
    "Finally, treat cloud migration as an ongoing program rather than a one-time project. The initial migration is just the beginning. Optimization, cost management, and architectural evolution require sustained attention for years after the initial lift.",
  ],
};

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const ins = insights.find((i) => i.slug === slug);
  if (!ins) notFound();
  const related = insights.filter((i) => i.id !== ins.id).slice(0, 3);
  const content = articleContent[slug] || [ins.excerpt, ins.excerpt, ins.excerpt];

  return (
    <div className="aether-theme">
      {/* Reading progress indicator */}
      <div id="reading-progress" style={{ position: "fixed", top: 0, left: 0, height: "2.5px", background: "#7AA897", zIndex: 9999, width: "0%", transition: "width 0.1s linear" }} />

      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <Link href="/insights" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#7AA897", fontWeight: 600, marginBottom: "32px", transition: "color 0.3s" }}>
            <ArrowLeft size={16} /> Back to Insights
          </Link>
          
          <div className="aether-hero-meta">{ins.category} perspective</div>
          <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
            Perspective
          </h1>
          
          {/* Metadata Row inspired by the Aether screenshot */}
          <div className="aether-hero-badge-row">
            {/* Left: Avatar Stack */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div>
                <div className="aether-label-cap">RESEARCH HUB</div>
                <div className="aether-meta-text">By {ins.author}</div>
              </div>
            </div>

            {/* Center Description */}
            <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
              {ins.excerpt}
            </p>

            {/* Right description */}
            <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
              Estimated Read Time: {ins.readTime} with High-fidelity Insights
            </div>
          </div>

          {/* Dynamic Article Title Sub-heading */}
          <h2 style={{ fontSize: "clamp(26px, 4.5vw, 46px)", fontWeight: 500, fontFamily: "var(--font-playfair)", color: "var(--text)", fontStyle: "italic", marginTop: "48px", marginBottom: "24px", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
            {ins.title}
          </h2>

          {/* Featured Image */}
          <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "24px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
            <Image src={ins.imagePath || "/images/insight-ai-strategy.jpg"} alt={ins.title} fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
          </div>
        </div>
      </section>

      {/* Article body */}
      <article className="article-body" style={{ padding: "60px 0 80px" }}>
        <div className="container" style={{ maxWidth: "720px" }}>
          {content.map((para, i) => (
            <p key={i} style={{ fontSize: "17px", lineHeight: 1.8, color: i === 0 ? "var(--text-secondary)" : "var(--text-muted)", marginBottom: "28px", fontFamily: "var(--font-playfair)" }}>
              {para}
            </p>
          ))}

          <div style={{ margin: "48px 0", padding: "32px 40px", borderLeft: "4px solid var(--text)", background: "var(--surface)", borderRadius: "0 16px 16px 0", border: "1px solid var(--glass-border)" }}>
            <p style={{ fontSize: "20px", fontWeight: 500, color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, fontFamily: "var(--font-playfair)", fontStyle: "italic" }}>
              &ldquo;Technology becomes valuable when it solves real problems. AI should improve operations, not complicate them.&rdquo;
            </p>
          </div>
        </div>
      </article>

      {/* Related articles */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          <h2 style={{ fontSize: "36px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "40px" }}>Related Insights</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {related.map((r) => (
              <Link key={r.id} href={`/insights/${r.slug}`} className="aether-card" style={{ display: "block", padding: "28px" }}>
                <span className="badge" style={{ marginBottom: "12px" }}>{r.category}</span>
                <h4 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "8px", lineHeight: 1.35 }}>{r.title}</h4>
                <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{r.readTime} read</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var article = document.querySelector('.article-body');
              var bar = document.getElementById('reading-progress');
              if (!article || !bar) return;
              var ticking = false;
              window.addEventListener('scroll', function() {
                if (ticking) return;
                ticking = true;
                requestAnimationFrame(function() {
                  var rect = article.getBoundingClientRect();
                  var pct = Math.min(100, Math.max(0, (-rect.top / (rect.height - window.innerHeight)) * 100));
                  bar.style.width = pct + '%';
                  ticking = false;
                });
              }, { passive: true });
            })();
          `,
        }}
      />
    </div>
  );
}
