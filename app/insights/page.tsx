"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeInUp } from "@/components/animations";
import { insights } from "@/lib/data";

const categories = ["All", "AI Strategy", "Digital Transformation", "Cybersecurity", "ERP", "Cloud"];

export default function InsightsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = insights.filter((ins) => {
    const matchesQuery = ins.title.toLowerCase().includes(query.toLowerCase()) || ins.excerpt.toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === "All" || ins.category === category;
    return matchesQuery && matchesCat;
  });

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Research & Analysis</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Perspective
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">RESEARCH GROUP</div>
                  <div className="aether-meta-text">Autonomic Quantitative Analysis</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Read monthly briefs and white papers on AI agent design, process automation, security frameworks, and enterprise scaling parameters.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Publishing Calibrated System Frameworks and Technology Manifestos
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="/images/insight-ai-strategy.jpg" alt="Mentius Solutions insights" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="aether-sticky-filter-bar" style={{ padding: "32px 0", position: "sticky", top: "70px", zIndex: 100 }}>
        <div className="container">
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <input
              type="search"
              placeholder="Search insights..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="form-input"
              style={{ flex: "1", minWidth: "240px", maxWidth: "380px", border: "1px solid rgba(6,28,21,0.12)", background: "rgba(255,255,255,0.45)", borderRadius: "10px" }}
              suppressHydrationWarning={true}
            />
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`aether-theme-filter-btn ${category === cat ? "active" : ""}`}
                  style={{ padding: "9px 18px", borderRadius: "100px", fontFamily: "var(--font-jakarta)", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)", fontFamily: "var(--font-playfair)" }}>
              No insights found matching your search.
            </div>
          ) : (
            <div className="grid-responsive-3">
              {filtered.map((ins, i) => (
                <div key={ins.id} style={i === 0 ? { gridColumn: "1 / -1" } : {}}>
                  <Link
                    href={`/insights/${ins.slug}`}
                    className={i === 0 ? "case-card-featured-grid aether-card" : "aether-card"}
                    style={{
                      overflow: "hidden",
                      display: i === 0 ? undefined : "flex",
                      flexDirection: "column",
                      height: "100%",
                      borderRadius: "24px"
                    }}
                  >
                    <div style={{ 
                      height: i === 0 ? "360px" : "200px", 
                      position: "relative", 
                      overflow: "hidden", 
                      borderBottom: i === 0 ? undefined : "1px solid rgba(6, 28, 21, 0.08)",
                      borderRight: i === 0 ? "1px solid rgba(6, 28, 21, 0.08)" : undefined 
                    }}>
                      <Image src={ins.imagePath || "/images/insight-ai-strategy.jpg"} alt={ins.title} fill sizes={i === 0 ? "(max-width: 768px) 100vw, 640px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"} style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: i === 0 ? "40px" : "28px", display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
                      <div>
                        <span className="badge" style={{ marginBottom: "12px" }}>{ins.category}</span>
                        <h3 style={{ fontSize: i === 0 ? "26px" : "20px", fontWeight: 600, marginBottom: "12px", lineHeight: 1.35 }}>{ins.title}</h3>
                        <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "20px", lineHeight: 1.6 }}>{ins.excerpt}</p>
                      </div>
                      <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "var(--text-muted)", alignItems: "center", marginTop: "auto" }}>
                        <span>{ins.readTime} read</span>
                        <span>·</span>
                        <span style={{ fontWeight: 500, color: "var(--text-secondary)" }}>{ins.author}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container" style={{ maxWidth: "680px", textAlign: "center" }}>
          <FadeInUp>
            <span className="badge" style={{ marginBottom: "16px" }}>Newsletter</span>
            <h2 style={{ fontSize: "44px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "16px" }}>
              Stay ahead of enterprise technology
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", marginBottom: "36px" }}>
              Monthly insights on AI, digital transformation, and enterprise systems. No spam.
            </p>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="email" placeholder="your@email.com" className="form-input" style={{ flex: 1, maxWidth: "320px", borderRadius: "10px" }} />
              <button type="submit" className="btn btn-primary">
                Subscribe <ArrowRight size={15} />
              </button>
            </form>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
