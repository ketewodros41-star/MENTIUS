"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeInUp } from "@/components/animations";
import { services } from "@/lib/data";
import { AetherIcon } from "@/components/AetherIcon";

export default function ServicesPage() {
  const [active, setActive] = useState(services[0].id);
  const explorerRef = useRef<HTMLElement>(null);
  const activeSvc = services.find((s) => s.id === active)!;

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && services.some((s) => s.id === hash)) {
        setActive(hash);
        setTimeout(() => {
          explorerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const handleSelectService = (id: string) => {
    setActive(id);
    window.history.replaceState(null, "", `${window.location.pathname}#${id}`);
  };

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Services & Capabilities</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Platform
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">PLATFORM STACK</div>
                  <div className="aether-meta-text">Autonomic Service Layers</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Our systems engineering and architecture patterns deliver cloud-native, microservices-driven integrations with full data security compliance.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Quantifying Engineering Delivery with Calibrated Timelines
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="/images/Img25_(1).jpg_2K_202607151451.jpeg" alt="Platform operations analytics" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Service Explorer */}
      <section ref={explorerRef} id="services-explorer" style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)", scrollMarginTop: "90px" }}>
        <div className="container">
          <div className="services-layout-grid" style={{ alignItems: "start" }}>
            {/* Sidebar */}
            <div className="services-sidebar-wrapper">
              <div className="services-sidebar-list" style={{ gap: "6px" }}>
                {services.map((svc) => (
                  <button
                    key={svc.id}
                    onClick={() => handleSelectService(svc.id)}
                    className={`aether-sidebar-btn ${active === svc.id ? "active" : ""}`}
                    style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 18px", borderRadius: "100px", fontSize: "15px", fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-jakarta)", textAlign: "left", width: "100%" }}
                  >
                    <span style={{ fontSize: "20px", display: "inline-flex", alignItems: "center" }}>
                      <AetherIcon icon={svc.icon} size={20} />
                    </span>
                    {svc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 style={{ fontSize: "42px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "12px" }}>
                  {activeSvc.headline}
                </h2>
                <p style={{ fontSize: "17px", color: "var(--text-muted)", marginBottom: "40px", maxWidth: "600px", lineHeight: 1.7 }}>
                  {activeSvc.description}
                </p>

                {/* Benefits */}
                <div className="grid-responsive-2" style={{ gap: "16px", marginBottom: "40px" }}>
                  {activeSvc.benefits.map((b) => (
                    <div key={b.title} className="aether-card" style={{ padding: "24px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                        <CheckCircle2 size={16} style={{ color: "#7AA897", flexShrink: 0 }} />
                        <h4 style={{ fontSize: "15px", fontWeight: 600 }}>{b.title}</h4>
                      </div>
                      <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>{b.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Meta info */}
                <div className="grid-responsive-2" style={{ gap: "24px", marginBottom: "40px" }}>
                  {[
                    { label: "Deliverables", value: activeSvc.deliverables },
                    { label: "Industries Served", value: activeSvc.industries },
                    { label: "Typical Timeline", value: activeSvc.timeline },
                    { label: "Recent Case Study", value: activeSvc.caseStudy },
                  ].map(({ label, value }) => (
                    <div key={label} className="aether-card" style={{ padding: "20px" }}>
                      <div style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7AA897", marginBottom: "8px" }}>{label}</div>
                      <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{value}</p>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <Link href="/contact" className="btn btn-primary" style={{ padding: "10px 24px" }}>
                    Start a Project <ArrowRight size={16} />
                  </Link>
                  <Link href="/contact" className="btn" style={{ padding: "10px 24px" }}>Request Assessment</Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
