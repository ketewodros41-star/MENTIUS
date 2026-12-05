"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { FadeInUp } from "@/components/animations";
import { solutions } from "@/lib/data";
import { AetherIcon } from "@/components/AetherIcon";

const filters = [
  { label: "All", value: "all" },
  { label: "Enterprise", value: "enterprise" },
  { label: "Healthcare", value: "healthcare" },
  { label: "Education", value: "education" },
  { label: "Logistics", value: "logistics" },
];

export default function SolutionsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filtered = activeFilter === "all" ? solutions : solutions.filter((s) => s.category === activeFilter);

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Solutions & Architectures</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Architecture
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">ARCHITECTURE LABS</div>
                  <div className="aether-meta-text">Validated System Blueprints</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Browse our purpose-built system configurations and software blueprints, designed to solve enterprise operational scaling bottlenecks.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Direct Platform Orchestration with Infinite Variable Calibration
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="/images/erp-platform.webp" alt="Enterprise Platform Architecture" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Solutions Grid */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          {/* Filters */}
          <FadeInUp style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "52px" }}>
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`aether-theme-filter-btn ${activeFilter === f.value ? "active" : ""}`}
                style={{ padding: "11px 24px", borderRadius: "100px", fontFamily: "var(--font-jakarta)", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
              >
                {f.label}
              </button>
            ))}
          </FadeInUp>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid-responsive-3"
            >
              {filtered.map((sol) => (
                <div key={sol.id}>
                  <div className="aether-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" }}>
                    <div style={{ height: "200px", position: "relative", overflow: "hidden", borderBottom: "1px solid rgba(6, 28, 21, 0.08)" }}>
                      <Image src={sol.imagePath} alt={sol.label} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px" style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "28px", display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontSize: "28px", marginBottom: "12px", display: "inline-flex", alignItems: "center" }}>
                          <AetherIcon icon={sol.icon} size={28} />
                        </div>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>{sol.label}</h3>
                        <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "16px", lineHeight: 1.6 }}>{sol.description}</p>
                        <div style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
                          {sol.impact.map((imp) => (
                            <span key={imp} style={{ fontSize: "12px", color: "#7AA897", display: "flex", alignItems: "center", gap: "4px", fontWeight: 600 }}>
                              <TrendingUp size={12} /> {imp}
                            </span>
                          ))}
                        </div>
                        <div style={{ marginBottom: "24px" }}>
                          {sol.features.slice(0, 3).map((f) => (
                            <div key={f} style={{ fontSize: "13px", color: "var(--text-muted)", padding: "6px 0", borderBottom: "1px solid rgba(6, 28, 21, 0.05)" }}>
                              {f}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "auto" }}>
                        <Link href={`/solutions/${sol.slug}`} className="btn btn-primary" style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: "14px" }}>
                          Learn More
                        </Link>
                        <Link href="/contact" className="btn" style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: "14px" }}>
                          Request Demo
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 0", borderTop: "1px solid var(--glass-border)", textAlign: "center" }}>
        <div className="container">
          <FadeInUp>
            <h2 style={{ fontSize: "48px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "16px" }}>
              Need a custom solution?
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", marginBottom: "36px", maxWidth: "520px", margin: "0 auto 36px" }}>
              Our engineering team can build tailored enterprise platforms for your specific needs.
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Discuss Requirements <ArrowRight size={18} />
            </Link>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
