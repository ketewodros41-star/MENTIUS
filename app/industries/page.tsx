"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Stethoscope, GraduationCap, Wheat, Landmark, Truck, Building2, Bed } from "lucide-react";
import { FadeInUp } from "@/components/animations";
import { industries } from "@/lib/data";

const industryCardMeta: Record<string, { gradient: string; time: string; Icon: typeof Stethoscope }> = {
  healthcare: { gradient: "linear-gradient(135deg, rgba(76,101,63,0.4), rgba(76,101,63,0.1))", time: "08:00", Icon: Stethoscope },
  education: { gradient: "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(96,165,250,0.1))", time: "09:15", Icon: GraduationCap },
  agriculture: { gradient: "linear-gradient(135deg, rgba(168,85,247,0.3), rgba(192,132,252,0.1))", time: "10:30", Icon: Wheat },
  finance: { gradient: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(129,140,248,0.1))", time: "11:45", Icon: Landmark },
  logistics: { gradient: "linear-gradient(135deg, rgba(37,99,235,0.3), rgba(59,130,246,0.1))", time: "13:00", Icon: Truck },
  government: { gradient: "linear-gradient(135deg, rgba(147,51,234,0.3), rgba(168,85,247,0.1))", time: "14:30", Icon: Building2 },
  hospitality: { gradient: "linear-gradient(135deg, rgba(79,70,229,0.3), rgba(99,102,241,0.1))", time: "16:00", Icon: Bed },
};

function IndustriesContent() {
  const searchParams = useSearchParams();
  const tabsRef = useRef<HTMLElement>(null);
  const tabClickRef = useRef(false);

  const [active, setActive] = useState(industries[0].id);
  const activeInd = industries.find((i) => i.id === active)!;

  useEffect(() => {
    const syncFromUrl = () => {
      if (tabClickRef.current) {
        tabClickRef.current = false;
        return;
      }
      const urlTab = searchParams.get("tab");
      const hashTab = window.location.hash.replace("#", "");
      const targetTab = (urlTab && industries.some((i) => i.id === urlTab))
        ? urlTab
        : (hashTab && industries.some((i) => i.id === hashTab) ? hashTab : null);

      if (targetTab) {
        setActive(targetTab);
        setTimeout(() => {
          tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, [searchParams]);

  const handleTabClick = (id: string) => {
    tabClickRef.current = true;
    setActive(id);
    const params = new URLSearchParams(window.location.search);
    params.set("tab", id);
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
    if (tabsRef.current) {
      const top = tabsRef.current.getBoundingClientRect().top;
      if (top < 70 || top > 240) {
        tabsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Industries Served</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Ecosystem
            </h1>
            <div className="aether-hero-badge-row">
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">ECOSYSTEM MAP</div>
                  <div className="aether-meta-text">Domain Expertise Directory</div>
                </div>
              </div>
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                We engineer customized platforms that align with the regulatory compliance and operational requirements of each specific sector.
              </p>
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Delivering High-fidelity Domain System Implementations
              </div>
            </div>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&h=900&fit=crop" alt="Industries Ecosystem" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Industry Navigation - Glassmorphic */}
      <section ref={tabsRef} id="industry-tabs" style={{ background: "transparent", padding: "24px 0 32px", scrollMarginTop: "90px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "12px 2.5rem", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
          <div style={{ display: "flex", gap: "48px", minWidth: "max-content", alignItems: "center" }}>
            {industries.map((ind) => {
              const meta = industryCardMeta[ind.id];
              const isActive = active === ind.id;
              const IconComp = meta.Icon;
              return (
                <button
                  key={ind.id}
                  id={ind.id}
                  onClick={() => handleTabClick(ind.id)}
                  className={`glass-industry-card ${isActive ? "active" : ""}`}
                  style={{ background: meta.gradient }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                    <div className="card-icon-wrapper">
                      <IconComp size={18} color="currentColor" />
                    </div>
                    <span className="card-time">{meta.time}</span>
                  </div>
                  <span className="card-label">{ind.label}</span>
                  {isActive && (
                    <div className="card-active-indicator" style={{ position: "absolute", inset: 0, borderRadius: "12px", pointerEvents: "none" }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry Detail */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid-responsive-2"
            style={{ gap: "48px", alignItems: "start" }}
          >
            <div>
              <div style={{ borderRadius: "24px", overflow: "hidden", border: "1px solid rgba(6, 28, 21, 0.08)", marginBottom: "32px", position: "relative", height: "340px", boxShadow: "0 10px 20px rgba(6, 28, 21, 0.04)" }}>
                <Image src={activeInd.imagePath} alt={activeInd.label} fill sizes="(max-width: 768px) 100vw, 600px" style={{ objectFit: "cover" }} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px" }}>Expected Outcomes</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {activeInd.outcomes.map((o) => (
                  <div key={o} className="aether-card" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 20px" }}>
                    <CheckCircle2 size={16} style={{ color: "#7AA897", flexShrink: 0 }} />
                    <span style={{ fontSize: "14px", color: "var(--text-secondary)", fontWeight: 500 }}>{o}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="badge" style={{ marginBottom: "16px" }}>{activeInd.label}</span>
              <h2 style={{ fontSize: "38px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "24px", lineHeight: 1.2 }}>
                Industry challenges we solve
              </h2>

              <div style={{ marginBottom: "32px" }}>
                <h4 style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7AA897", marginBottom: "14px" }}>Pain Points</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {activeInd.challenges.map((c) => (
                    <div key={c} style={{ fontSize: "14px", color: "var(--text-secondary)", padding: "10px 0", borderBottom: "1px solid rgba(6, 28, 21, 0.05)" }}>
                      {c}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: "32px" }}>
                <h4 style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7AA897", marginBottom: "14px" }}>Our Solutions</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {activeInd.solutions.map((s) => (
                    <div key={s} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "var(--text-secondary)" }}>
                      <CheckCircle2 size={15} style={{ color: "#7AA897", flexShrink: 0 }} /> {s}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: "36px" }}>
                <h4 style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7AA897", marginBottom: "14px" }}>Technology Stack</h4>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {activeInd.techStack.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <Link href="/contact" className="btn btn-primary" style={{ padding: "10px 24px" }}>
                  Discuss Your {activeInd.label} Project <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default function IndustriesPage() {
  return (
    <Suspense fallback={<div className="aether-theme" style={{ paddingTop: "150px", paddingBottom: "60px" }}><div className="container"><div style={{ height: "20px", width: "180px", background: "rgba(6,28,21,0.06)", borderRadius: "8px", marginBottom: "16px" }} /><div style={{ height: "48px", width: "320px", background: "rgba(6,28,21,0.06)", borderRadius: "12px", marginBottom: "40px" }} /><div style={{ height: "480px", width: "100%", background: "rgba(6,28,21,0.04)", borderRadius: "32px" }} /></div></div>}>
      <IndustriesContent />
    </Suspense>
  );
}
