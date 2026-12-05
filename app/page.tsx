"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, CheckCircle2, TrendingUp, Code2, Cpu, Building2, Cloud, Shield, BarChart3, BookOpen, Clock, Briefcase, Sparkles } from "lucide-react";
import { FadeInUp, CountUp, WordReveal } from "@/components/animations";
import { services, solutions, industries, caseStudies, testimonials, insights } from "@/lib/data";
import { AetherIcon } from "@/components/AetherIcon";

// ── SECTION: HERO ──────────────────────────────────────────────
function HeroSection() {
  const [currentLine, setCurrentLine] = useState(0);
  const capabilities = [
    { label: "Custom Software", badge: "Enterprise" },
    { label: "AI Systems", badge: "Intelligent" },
    { label: "ERP Platforms", badge: "Integrated" },
    { label: "Mobile Apps", badge: "Cross-platform" },
    { label: "Cloud Systems", badge: "Scalable" },
    { label: "Data Platforms", badge: "Analytics" },
    { label: "Digital Transformation", badge: "Strategic" },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentLine((p) => (p + 1) % capabilities.length);
    }, 2000);
    return () => clearInterval(id);
  }, [capabilities.length]);

  return (
    <section className="hero-section">
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
        <Image
          src="/images/warehouse-sunset-v1.webp"
          alt="Enterprise technology infrastructure"
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
          priority
          quality={85}
        />
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0.9) 92%, var(--bg) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="hero-grid">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="section-label" style={{ marginBottom: "28px" }}>
              Enterprise Technology Partner
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(52px, 6.5vw, 96px)",
              fontWeight: 500,
              letterSpacing: "-0.045em",
              lineHeight: 1.03,
              marginBottom: "28px",
              color: "#fff",
            }}
          >
            Building systems that move organizations{" "}
            <em style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "#FBBF24" }}>
              forward.
            </em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{ fontSize: "19px", color: "rgba(255,255,255,0.65)", marginBottom: "36px", maxWidth: "560px", lineHeight: 1.7 }}
          >
            Mission-critical technology infrastructure for governments, enterprises, universities, hospitals, and NGOs worldwide.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "52px" }}
          >
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start a Conversation <ArrowRight size={17} />
            </Link>
            <Link href="/solutions" className="btn btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.2)" }}>
              Explore Solutions
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            style={{ display: "flex", gap: "36px", flexWrap: "wrap" }}
          >
            {[
              { num: "500+", label: "Projects Delivered" },
              { num: "12", label: "Industries Served" },
              { num: "24/7", label: "Support" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div style={{ fontSize: "28px", fontWeight: 500, color: "#fff", marginBottom: "4px", letterSpacing: "-0.03em" }}>
                  {num}
                </div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em" }}>
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — glass strategy card */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass hero-strategy-card"
          style={{ padding: "32px", animationDuration: "6s" }}
        >
          <div style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>
            What We Build
          </div>
          {capabilities.map((cap, i) => (
            <div
              key={cap.label}
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 16px",
                margin: "2px -16px",
                borderRadius: "8px",
              }}
            >
              {/* Sliding Highlight Pill */}
              {i === currentLine && (
                <motion.div
                  layoutId="hero-active-pill"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "8px",
                    background: "rgba(255, 255, 255, 0.08)",
                    borderLeft: "3px solid #ffffff",
                    zIndex: 0,
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              
              <span
                style={{
                  position: "relative",
                  zIndex: 1,
                  fontSize: "15px",
                  color: "#ffffff",
                  fontWeight: i === currentLine ? 500 : 400,
                  opacity: i === currentLine ? 1 : 0.75,
                  transition: "opacity 0.3s, font-weight 0.3s",
                }}
              >
                {cap.label}
              </span>
              <span
                className="badge"
                style={{
                  position: "relative",
                  zIndex: 1,
                  fontSize: "11px",
                  color: i === currentLine ? "#ffffff" : "rgba(255, 255, 255, 0.7)",
                  background: "rgba(255, 255, 255, 0.08)",
                  borderColor: "rgba(255, 255, 255, 0.12)",
                  opacity: i === currentLine ? 1 : 0.8,
                  transition: "color 0.3s, opacity 0.3s",
                }}
              >
                {cap.badge}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── SECTION: TRUST BAR ─────────────────────────────────────────
function TrustBar() {
  const stats = [
    { target: 500, suffix: "+", label: "Projects Delivered" },
    { target: 12, suffix: "+", label: "Industries Served" },
    { target: 15, suffix: "+", label: "Years Experience" },
    { target: 98, suffix: "%", label: "Client Satisfaction" },
    { target: 24, suffix: "/7", label: "Support Availability" },
  ];
  return (
    <section style={{ borderTop: "1px solid var(--glass-border)", borderBottom: "1px solid var(--glass-border)", padding: "72px 0" }}>
      <div className="container">
        <div className="grid-responsive-5">
          {stats.map((stat, i) => (
            <FadeInUp key={stat.label} delay={i * 0.08} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 500, letterSpacing: "-0.03em", marginBottom: "8px", color: "var(--text)" }}>
                <CountUp target={stat.target} suffix={stat.suffix} />
              </div>
              <div style={{ fontSize: "13px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                {stat.label}
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── SECTION: CAPABILITIES MAP ──────────────────────────────────
const serviceIcons: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  software: Code2,
  ai: Cpu,
  systems: Building2,
  cloud: Cloud,
  security: Shield,
  data: BarChart3,
  consulting: BookOpen,
};

// Unique inline SVG blueprint-style graphic overlays for each card (inspired by the Aura graphics)
function SoftwareGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="software-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(14, 165, 233, 0.18)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#software-grid)" />
      <circle cx="80%" cy="20%" r="90" fill="none" stroke="rgba(14, 165, 233, 0.25)" strokeWidth="1" />
      <circle cx="80%" cy="20%" r="50" fill="none" stroke="rgba(14, 165, 233, 0.12)" strokeWidth="1" />
      <path d="M-50 150 C 50 50, 150 250, 400 150" fill="none" stroke="rgba(14, 165, 233, 0.35)" strokeWidth="1.5" />
      <path d="M-50 180 C 70 80, 120 280, 400 180" fill="none" stroke="rgba(14, 165, 233, 0.15)" strokeWidth="1" />
    </svg>
  );
}

function AiGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="purple-glow" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="rgba(168, 85, 247, 0.25)" />
          <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#purple-glow)" />
      <circle cx="50%" cy="40%" r="130" fill="none" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1" />
      <circle cx="50%" cy="40%" r="80" fill="none" stroke="rgba(168, 85, 247, 0.25)" strokeWidth="1.5" strokeDasharray="5,5" />
      <path d="M 0 160 Q 90 60, 180 160 T 360 160" fill="none" stroke="rgba(168, 85, 247, 0.35)" strokeWidth="2" />
    </svg>
  );
}

function SystemsGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="systems-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="rgba(255, 255, 255, 0.15)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#systems-dots)" />
      <line x1="30" y1="0" x2="30" y2="100%" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
      <line x1="80" y1="0" x2="80" y2="100%" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
      <line x1="0" y1="120" x2="100%" y2="120" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
    </svg>
  );
}

function CloudGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <path d="M-20 80 Q 50 30, 130 80 T 280 80 T 420 80" fill="none" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1.5" />
      <path d="M-20 100 Q 60 50, 150 100 T 320 100 T 440 100" fill="none" stroke="rgba(6, 182, 212, 0.15)" strokeWidth="1" />
      <circle cx="30%" cy="30%" r="3.5" fill="rgba(6, 182, 212, 0.4)" />
    </svg>
  );
}

function SecurityGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="165,30 265,70 265,190 165,250 65,190 65,70" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1.5" />
      <line x1="165" y1="30" x2="165" y2="250" stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1" />
    </svg>
  );
}

function DataGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 200 L 50 150 L 100 170 L 150 120 L 200 140 L 250 90 L 300 110 L 350 50" fill="none" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="2" />
      <path d="M 0 200 L 50 150 L 100 170 L 150 120 L 200 140 L 250 90 L 300 110 L 350 50 L 350 280 L 0 280 Z" fill="url(#data-gradient)" opacity="0.06" />
      <defs>
        <linearGradient id="data-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(245, 158, 11, 0.4)" />
          <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="150" r="3" fill="var(--accent)" />
      <circle cx="150" cy="120" r="3" fill="var(--accent)" />
    </svg>
  );
}

function ConsultingGraphic() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="85%" cy="75%" r="160" fill="none" stroke="rgba(239, 68, 68, 0.18)" strokeWidth="1" />
      <circle cx="35%" cy="35%" r="55" fill="none" stroke="rgba(239, 68, 68, 0.12)" strokeWidth="1" />
    </svg>
  );
}

const serviceGraphics: Record<string, React.ComponentType> = {
  software: SoftwareGraphic,
  ai: AiGraphic,
  systems: SystemsGraphic,
  cloud: CloudGraphic,
  security: SecurityGraphic,
  data: DataGraphic,
  consulting: ConsultingGraphic,
};

// Clean, high-impact display metadata mapping for the cards with cache-busted image paths
const cardMetadata: Record<string, { tagline: string; cleanTitle: string; image: string }> = {
  software: { tagline: "SYSTEM ARCHITECTURE", cleanTitle: "Modernizing legacy systems", image: "/images/globe-3d-software-v3.webp" },
  ai: { tagline: "INTELLIGENT SYSTEMS", cleanTitle: "Practical AI solutions", image: "/images/brain-3d-ai-v3.webp" },
  systems: { tagline: "ENTERPRISE ENGINE", cleanTitle: "Unified corporate platforms", image: "/images/geometry-3d-systems-v3.webp" },
  cloud: { tagline: "MISSION CRITICAL", cleanTitle: "Scalable cloud networks", image: "/images/cubes-3d-cloud-v3.webp" },
  security: { tagline: "ZERO TRUST", cleanTitle: "Compliance & active defense", image: "/images/shield-3d-security-v3.webp" },
  data: { tagline: "INTELLIGENCE LAYER", cleanTitle: "Real-time intelligence", image: "/images/magnifier-3d-data-v3.webp" },
  consulting: { tagline: "STRATEGIC ROADMAP", cleanTitle: "Outcome-driven design", image: "/images/target-3d-consulting-v3.webp" },
};

// Colors for the ambient glow spillover that cast realistic light onto the card face (matching asset highlights)
const themeGlows: Record<string, string> = {
  software: "rgba(14, 165, 233, 0.42)",
  ai: "rgba(168, 85, 247, 0.45)",
  systems: "rgba(251, 191, 36, 0.38)",
  cloud: "rgba(6, 182, 212, 0.42)",
  security: "rgba(16, 185, 129, 0.42)",
  data: "rgba(245, 158, 11, 0.42)",
  consulting: "rgba(239, 68, 68, 0.45)",
};

function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + 7) % 7);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % 7);
  };

  return (
    <section className="aura-section">
      <div className="container">
        {/* Aura-inspired Prominent Heading */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="section-label" style={{ marginBottom: "16px", display: "inline-block" }}>Capabilities Map</span>
          <h2 className="aura-title">
            Fluid, Scalable And Secure <br className="hidden-mobile" />
            <em>Systems For Enterprise.</em>
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
            Mission-critical technology capabilities mapped to business outcomes. Interactive deck — click or swipe cards to navigate.
          </p>
        </div>

        {/* 3D Fanned Card Stack */}
        <div className="aura-deck-wrapper">
          {services.map((svc, i) => {
            const Graphic = serviceGraphics[svc.id] || SoftwareGraphic;
            const meta = cardMetadata[svc.id] || { tagline: "CAPABILITY", cleanTitle: svc.label, image: "" };
            
            // Mathematics to spread cards symmetrically around the activeIndex
            let diff = i - activeIndex;
            if (diff > 3) diff -= 7;
            if (diff < -3) diff += 7;

            const isActive = i === activeIndex;
            const isHovered = i === hoveredIndex;

            // Tight overlapping spreads to mimic the exact Aura screenshot look
            const xOffset = isMobile ? diff * 22 : diff * 110;
            // If hovered, raise card up extra and set zIndex to maximum
            const yOffset = Math.abs(diff) * (isMobile ? 12 : 24) + (isActive ? -16 : 0) + (isHovered ? -35 : 0);
            const rotation = isHovered ? 0 : diff * (isMobile ? 3 : 8);
            
            // Scaled up when active, further scaled up on hover
            let scaleFactor = isActive ? 1.05 : 0.94;
            if (isHovered) {
              scaleFactor = isActive ? 1.15 : 1.04;
            }

            // Bring hovered card to absolute top layer
            const zIndexVal = isHovered ? 99 : (10 - Math.abs(diff));
            // Keep cards solid and opaque at all times to match reference style
            const opacityVal = 1.0;

            return (
              <motion.div
                key={svc.id}
                className="aura-card-shell"
                style={{
                  zIndex: zIndexVal,
                  pointerEvents: "auto", // Ensure every card is hoverable and clickable
                }}
                animate={{
                  x: xOffset,
                  y: yOffset,
                  rotate: rotation,
                  scale: scaleFactor,
                  opacity: opacityVal,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                }}
                onClick={() => setActiveIndex(i)}
                onMouseEnter={() => !isMobile && setHoveredIndex(i)}
                onMouseLeave={() => !isMobile && setHoveredIndex(null)}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, info) => {
                  if (info.offset.x > 80) {
                    handlePrev();
                  } else if (info.offset.x < -80) {
                    handleNext();
                  }
                }}
              >
                <div className={`aura-card card-theme-${svc.id}`}>
                  {/* Custom Graphic Overlays */}
                  <Graphic />

                  {/* High-fidelity layout with tagline at top, large title, 3D Image, gesture node at bottom */}
                  <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", zIndex: 2, position: "relative" }}>
                    
                    {/* Tagline & Clean Title */}
                    <div>
                      <span style={{ 
                        fontSize: "11px", 
                        fontWeight: 600, 
                        letterSpacing: "0.15em", 
                        textTransform: "uppercase", 
                        color: (isActive || isHovered) ? "rgba(255, 255, 255, 0.65)" : "rgba(255, 255, 255, 0.4)",
                        display: "block",
                        marginBottom: "12px",
                        transition: "color 0.3s"
                      }}>
                        {meta.tagline}
                      </span>
                      <h3 style={{ 
                        fontSize: "clamp(22px, 3.2vw, 27px)", 
                        fontWeight: 500, 
                        lineHeight: "1.15", 
                        letterSpacing: "-0.03em",
                        color: "#fff",
                        maxWidth: "92%"
                      }}>
                        {meta.cleanTitle}
                      </h3>
                    </div>

                    {/* Premium 3D Render Image Asset — Fitted, screen blended, and masked to fade box boundaries */}
                    {meta.image && (
                      <div className="aura-3d-wrapper">
                        {/* Soft ambient lighting glow spillover casting light onto the card face */}
                        <div style={{
                          position: "absolute",
                          width: "320px",
                          height: "320px",
                          borderRadius: "50%",
                          background: `radial-gradient(circle, ${themeGlows[svc.id] || "rgba(255,255,255,0.05)"} 0%, rgba(0,0,0,0) 70%)`,
                          zIndex: 1,
                          pointerEvents: "none",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          opacity: (isActive || isHovered) ? 0.95 : 0.6,
                          transition: "opacity 0.4s ease",
                        }} />
                        
                        <Image 
                          src={meta.image} 
                          alt={meta.cleanTitle} 
                          width={220}
                          height={190}
                          className="aura-3d-image"
                          quality={85}
                        />
                      </div>
                    )}

                    {/* Bottom Area: Gesture circle symbol and category label */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ 
                        width: "28px", 
                        height: "28px", 
                        borderRadius: "50%", 
                        border: "2px solid rgba(255, 255, 255, 0.25)", 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "center" 
                      }}>
                        <div style={{ 
                          width: "8px", 
                          height: "8px", 
                          borderRadius: "50%", 
                          background: (isActive || isHovered) ? "#FBBF24" : "rgba(255, 255, 255, 0.25)",
                          transition: "background 0.3s"
                        }} />
                      </div>
                      <span style={{ 
                        fontSize: "11px", 
                        color: "rgba(255, 255, 255, 0.4)", 
                        fontWeight: 500,
                        letterSpacing: "0.02em"
                      }}>
                        {svc.label}
                      </span>
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Carousel controls */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "24px", marginTop: "32px" }}>
          <button 
            onClick={handlePrev}
            style={{ 
              width: "48px", 
              height: "48px", 
              borderRadius: "50%", 
              background: "rgba(255, 255, 255, 0.05)", 
              border: "1px solid rgba(255, 255, 255, 0.1)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
              transition: "background 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"}
          >
            <ChevronLeft size={20} />
          </button>
          
          {/* Indicators dots */}
          <div style={{ display: "flex", gap: "8px" }}>
            {services.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: idx === activeIndex ? "#FBBF24" : "rgba(255, 255, 255, 0.2)",
                  border: "none",
                  cursor: "pointer",
                  transition: "background 0.3s, transform 0.3s",
                  transform: idx === activeIndex ? "scale(1.2)" : "scale(1)"
                }}
              />
            ))}
          </div>

          <button 
            onClick={handleNext}
            style={{ 
              width: "48px", 
              height: "48px", 
              borderRadius: "50%", 
              background: "rgba(255, 255, 255, 0.05)", 
              border: "1px solid rgba(255, 255, 255, 0.1)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
              transition: "background 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ── SECTION: SOLUTIONS CAROUSEL ────────────────────────────────
function SolutionsCarousel() {
  const [pos, setPos] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardWidth = isMobile ? 290 : 396;
  const gap = 24;
  const step = cardWidth + gap;
  const visibleCards = isMobile ? 1 : 3;
  const maxPos = Math.max(0, (solutions.length - visibleCards) * step);

  useEffect(() => {
    setPos((p) => Math.min(p, maxPos));
  }, [maxPos]);

  return (
    <section className="solutions-section" style={{ paddingTop: "var(--section-spacing)", paddingBottom: "var(--section-spacing)", overflow: "hidden", borderTop: "1px solid var(--glass-border)" }}>
      <div className="container" style={{ marginBottom: "40px" }}>
        <FadeInUp>
          <span className="section-label">Solutions</span>
          <h2 className="section-title">Enterprise platforms built for scale.</h2>
        </FadeInUp>
      </div>

      <div className="carousel-wrapper" style={{ overflow: "hidden" }}>
        <motion.div
          className="solutions-carousel-container"
          style={{ gap: `${gap}px` }}
          drag="x"
          dragConstraints={{ left: -maxPos, right: 0 }}
          dragElastic={0.2}
          animate={{ x: -pos }}
          onDragEnd={(event, info) => {
            const dragOffset = info.offset.x;
            const dragVelocity = info.velocity.x;
            let newPos = pos;
            if (dragVelocity < -200) {
              newPos = pos + step;
            } else if (dragVelocity > 200) {
              newPos = pos - step;
            } else {
              newPos = Math.round((pos - dragOffset) / step) * step;
            }
            setPos(Math.min(maxPos, Math.max(0, newPos)));
          }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
        >
          {solutions.map((sol) => (
            <div
              key={sol.id}
              className="carousel-responsive-card"
              style={{ position: "relative", height: "460px", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "end" }}
            >
              {/* Background Image Container with Hover zoom */}
              <div className="card-bg-image-wrapper" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
                <Image
                  src={sol.imagePath}
                  alt={sol.label}
                  fill
                  sizes="(max-width: 768px) 300px, 420px"
                  className="card-bg-image"
                  style={{ objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
                {/* Gradient Overlay */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(9, 10, 12, 0.4) 35%, rgba(9, 10, 12, 0.8) 65%, rgba(9, 10, 12, 0.98) 100%)",
                }} />
              </div>

              {/* Text Content Overlay */}
              <div className="card-text-overlay" style={{ padding: "32px", zIndex: 2, position: "relative" }}>
                <span className="badge" style={{ 
                  marginBottom: "14px", 
                  background: "rgba(255, 255, 255, 0.12)", 
                  borderColor: "rgba(255, 255, 255, 0.18)", 
                  color: "#ffffff" 
                }}>{sol.category}</span>
                
                <h3 style={{ 
                  fontSize: "23px", 
                  fontWeight: 500, 
                  marginBottom: "10px", 
                  color: "#ffffff",
                  letterSpacing: "-0.02em"
                }}>{sol.label}</h3>
                
                <p style={{ 
                  fontSize: "14px", 
                  color: "rgba(255, 255, 255, 0.7)", 
                  marginBottom: "20px", 
                  lineHeight: 1.6,
                  fontFamily: "var(--font-jakarta)"
                }}>{sol.description}</p>
                
                <div style={{ display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
                  {sol.impact.map((imp) => (
                    <span key={imp} style={{ 
                      fontSize: "13px", 
                      color: "rgba(255, 255, 255, 0.85)", 
                      display: "inline-flex", 
                      alignItems: "center", 
                      gap: "4px",
                      fontWeight: 500 
                    }}>
                      <TrendingUp size={13} style={{ color: "#B1E09D" }} /> {imp}
                    </span>
                  ))}
                </div>
                
                <Link
                  href={`/solutions/${sol.slug}`}
                  style={{ 
                    fontSize: "14px", 
                    fontWeight: 600, 
                    color: "#B1E09D", 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "6px"
                  }}
                  className="explore-link"
                >
                  Explore solution <ArrowRight size={14} style={{ transition: "transform 0.3s" }} />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="container carousel-buttons-wrapper" style={{ marginTop: "32px", display: "flex", gap: "12px", justifyContent: "flex-end" }}>
        <button
          onClick={() => setPos(Math.max(0, pos - step))}
          disabled={pos <= 0}
          suppressHydrationWarning={true}
          style={{
            width: "48px", height: "48px", borderRadius: "50%",
            border: "1px solid var(--glass-border)", background: "transparent",
            color: "var(--text)", cursor: pos <= 0 ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            opacity: pos <= 0 ? 0.3 : 1,
            transition: "background 0.3s, opacity 0.3s",
          }}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setPos(Math.min(maxPos, pos + step))}
          disabled={pos >= maxPos}
          suppressHydrationWarning={true}
          style={{
            width: "48px", height: "48px", borderRadius: "50%",
            border: "1px solid var(--glass-border)", background: "transparent",
            color: "var(--text)", cursor: pos >= maxPos ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            opacity: pos >= maxPos ? 0.3 : 1,
            transition: "background 0.3s, opacity 0.3s",
          }}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}

// ── SECTION: INDUSTRIES ────────────────────────────────────────
function IndustriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  return (
    <section style={{ padding: "var(--section-spacing) 0", borderTop: "1px solid var(--glass-border)" }}>
      <div className="container" style={{ marginBottom: "48px" }}>
        <FadeInUp>
          <span className="section-label">Industries</span>
          <h2 className="section-title">Deep expertise across critical sectors.</h2>
        </FadeInUp>
      </div>
      <div
        ref={scrollRef}
        style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none", paddingBottom: "32px", cursor: isDragging ? "grabbing" : "grab" }}
        onMouseDown={(e) => { setIsDragging(true); setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0)); setScrollLeft(scrollRef.current?.scrollLeft || 0); }}
        onMouseLeave={() => setIsDragging(false)}
        onMouseUp={() => setIsDragging(false)}
        onMouseMove={(e) => { if (!isDragging || !scrollRef.current) return; e.preventDefault(); const x = e.pageX - (scrollRef.current.offsetLeft || 0); scrollRef.current.scrollLeft = scrollLeft - (x - startX) * 1.5; }}
      >
        <div className="carousel-responsive-container" style={{ gap: "24px" }}>
          {industries.map((ind) => (
            <div
              key={ind.id}
              className="carousel-responsive-card-ind"
              style={{ position: "relative", height: "440px", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "end" }}
            >
              <Link href={`/industries#${ind.id}`} style={{ display: "block", height: "100%" }}>
                {/* Background Image with Hover zoom */}
                <div className="card-bg-image-wrapper" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
                  <Image
                    src={ind.imagePath}
                    alt={ind.label}
                    fill
                    sizes="(max-width: 768px) 300px, 400px"
                    className="card-bg-image"
                    style={{ objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
                  />
                  {/* Gradient Overlay */}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(9, 10, 12, 0.4) 35%, rgba(9, 10, 12, 0.8) 65%, rgba(9, 10, 12, 0.98) 100%)",
                  }} />
                </div>

                {/* Text Content Overlay */}
                <div className="card-text-overlay" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px", zIndex: 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                    <div style={{ fontSize: "26px", display: "inline-flex", alignItems: "center" }}>
                      <AetherIcon icon={ind.icon} size={26} />
                    </div>
                    <h3 style={{ fontSize: "23px", fontWeight: 500, color: "#ffffff", letterSpacing: "-0.02em" }}>{ind.label}</h3>
                  </div>
                  
                  <p style={{ 
                    fontSize: "14px", 
                    color: "rgba(255, 255, 255, 0.7)", 
                    marginBottom: "20px", 
                    lineHeight: 1.6,
                    fontFamily: "var(--font-jakarta)"
                  }}>
                    {ind.challenges[0]}
                  </p>
                  
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {ind.tags.map((tag) => (
                      <span key={tag} style={{ 
                        padding: "5px 12px", 
                        borderRadius: "100px", 
                        background: "rgba(255, 255, 255, 0.12)", 
                        border: "1px solid rgba(255, 255, 255, 0.18)", 
                        fontSize: "12px", 
                        color: "rgba(255, 255, 255, 0.85)" 
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── SECTION: CASE STUDIES ──────────────────────────────────────
function CaseStudiesSection() {
  return (
    <section style={{ padding: "var(--section-spacing) 0", borderTop: "1px solid var(--glass-border)" }}>
      <div className="container">
        <FadeInUp style={{ marginBottom: "64px" }}>
          <span className="section-label">Case Studies</span>
          <h2 className="section-title">Proven results across industries.</h2>
        </FadeInUp>
        <div className="grid-responsive-2">
          {caseStudies.map((cs, i) => (
            <FadeInUp key={cs.id} delay={i * 0.08} style={cs.featured ? { gridColumn: "1 / -1" } : {}}>
              <div
                className="carousel-responsive-card"
                style={{ position: "relative", height: "460px", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "end", width: "100%" }}
              >
                {/* Background Image Container with Hover zoom */}
                <div className="card-bg-image-wrapper" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
                  <Image
                    src={cs.imagePath}
                    alt={cs.title}
                    fill
                    sizes={cs.featured ? "(max-width: 768px) 100vw, 1344px" : "(max-width: 768px) 100vw, 50vw"}
                    className="card-bg-image"
                    style={{ objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
                  />
                  {/* Gradient Overlay */}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(9, 10, 12, 0.4) 35%, rgba(9, 10, 12, 0.8) 65%, rgba(9, 10, 12, 0.98) 100%)",
                  }} />
                </div>

                {/* Text Content Overlay */}
                <div className="card-text-overlay" style={{ padding: "36px", zIndex: 2, position: "relative" }}>
                  <span className="badge" style={{ 
                    marginBottom: "14px", 
                    background: "rgba(255, 255, 255, 0.12)", 
                    borderColor: "rgba(255, 255, 255, 0.18)", 
                    color: "#ffffff" 
                  }}>{cs.badge}</span>
                  
                  <h3 style={{ 
                    fontSize: "23px", 
                    fontWeight: 500, 
                    marginBottom: "10px", 
                    color: "#ffffff",
                    letterSpacing: "-0.02em"
                  }}>{cs.title}</h3>
                  
                  <p style={{ 
                    fontSize: "14px", 
                    color: "rgba(255, 255, 255, 0.7)", 
                    marginBottom: "20px", 
                    lineHeight: 1.6,
                    fontFamily: "var(--font-jakarta)"
                  }}>{cs.description}</p>
                  
                  {cs.technology && (
                    <div style={{ fontSize: "13px", marginBottom: "20px", display: "flex", gap: "6px", alignItems: "center" }}>
                      <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>Tech:</span>
                      <span style={{ color: "#B1E09D", fontWeight: 600 }}>{cs.technology}</span>
                    </div>
                  )}

                  <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <div style={{ fontSize: "28px", fontWeight: 500, color: "#ffffff", letterSpacing: "-0.03em" }}>{m.value}</div>
                        <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.5)" }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── SECTION: ASSESSMENT ────────────────────────────────────────
function AssessmentSection() {
  const [form, setForm] = useState({ industry: "", size: "", challenge: "", current: "" });
  const [result, setResult] = useState<{ score: number; label: string; recs: string } | null>(null);
  const industries_map: Record<string, string> = {
    healthcare: "HIPAA-compliant patient management, EHR integration, clinical workflow automation",
    education: "Student information systems, LMS platforms, assessment analytics",
    agriculture: "Supply chain tracking, IoT sensor integration, predictive analytics",
    finance: "Regulatory compliance systems, transaction processing, risk management",
    logistics: "Real-time tracking, warehouse management, route optimization",
    government: "Citizen portals, document management, secure data exchange",
    hospitality: "Property management, reservation systems, guest experience platforms",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    const vals = Object.values(form);
    vals.forEach((v) => {
      if (v === "enterprise" || v === "integrated") score += 25;
      else if (v === "mid" || v === "modern") score += 15;
      else score += 10;
    });
    score = Math.min(100, Math.max(20, score + Math.floor(Math.random() * 20)));
    let label = "Beginning";
    if (score >= 80) label = "Optimized";
    else if (score >= 60) label = "Advanced";
    else if (score >= 40) label = "Developing";
    else if (score >= 25) label = "Emerging";
    setResult({ score, label, recs: industries_map[form.industry] || "Custom enterprise software, AI automation, cloud migration, data analytics" });
  };

  return (
    <section style={{ padding: "120px 0", borderTop: "1px solid var(--glass-border)", borderBottom: "1px solid var(--glass-border)" }}>
      <div className="container">
        <div className="grid-responsive-2" style={{ gap: "80px", alignItems: "start" }}>
          <FadeInUp>
            <span className="section-label">Assessment</span>
            <h2 className="section-title" style={{ fontSize: "clamp(32px, 3.5vw, 48px)" }}>
              Digital Transformation Readiness Assessment
            </h2>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", marginTop: "16px", lineHeight: 1.7 }}>
              Answer a few questions and receive a personalized technology readiness score, recommended roadmap, and suggested services.
            </p>
            <div style={{ marginTop: "36px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {["Technology readiness score", "Recommended roadmap", "Industry-specific services", "Consultation pathway"].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: "var(--text-secondary)" }}>
                  <CheckCircle2 size={16} style={{ color: "var(--text)", flexShrink: 0 }} />
                  {item}
                </div>
              ))}
            </div>
          </FadeInUp>

          <FadeInUp delay={0.15}>
            {!result ? (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[
                  { label: "Industry", key: "industry", options: [["", "Select your industry"], ["healthcare", "Healthcare"], ["education", "Education"], ["agriculture", "Agriculture"], ["finance", "Finance"], ["logistics", "Logistics"], ["government", "Government"], ["hospitality", "Hospitality"]] },
                  { label: "Organization Size", key: "size", options: [["", "Select size"], ["small", "1–100 employees"], ["mid", "100–1,000 employees"], ["enterprise", "1,000+ employees"]] },
                  { label: "Primary Challenge", key: "challenge", options: [["", "Select primary challenge"], ["digital", "Digital transformation"], ["efficiency", "Operational efficiency"], ["growth", "Scalability & growth"], ["compliance", "Compliance & security"], ["data", "Data management"]] },
                  { label: "Current Systems", key: "current", options: [["", "Select current state"], ["manual", "Manual / Paper-based"], ["legacy", "Legacy systems"], ["modern", "Modern but fragmented"], ["integrated", "Fully integrated"]] },
                ].map(({ label, key, options }) => (
                  <div className="form-field" key={key}>
                    <label className="form-label">{label}</label>
                    <select
                      className="form-input"
                      required
                      suppressHydrationWarning={true}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    >
                      {options.map(([val, txt]) => (
                        <option key={val} value={val}>{txt}</option>
                      ))}
                    </select>
                  </div>
                ))}
                <button type="submit" className="btn btn-primary btn-lg" suppressHydrationWarning={true} style={{ justifyContent: "center" }}>
                  Calculate Readiness Score
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ padding: "40px", borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--glass-border)" }}
              >
                <h3 style={{ fontSize: "20px", fontWeight: 500, marginBottom: "24px" }}>Your Readiness Score</h3>
                <div style={{ width: "120px", height: "120px", borderRadius: "50%", border: "3px solid var(--glass-highlight)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "42px", fontWeight: 500, marginBottom: "20px" }}>
                  <CountUp target={result.score} />
                </div>
                <p style={{ marginBottom: "4px", fontSize: "14px" }}>
                  Maturity Level: <strong>{result.label}</strong>
                </p>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", marginTop: "16px", marginBottom: "6px" }}>
                  <strong style={{ color: "var(--text)" }}>Recommended Focus Areas:</strong>
                </p>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7 }}>{result.recs}</p>
                <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                  <Link href="/contact" className="btn btn-primary">Discuss Your Results</Link>
                  <button className="btn" suppressHydrationWarning={true} onClick={() => setResult(null)}>Retake</button>
                </div>
              </motion.div>
            )}
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

// ── SECTION: TESTIMONIALS ──────────────────────────────────────
function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ padding: "var(--section-spacing) 0", textAlign: "center" }}>
      <div className="container" style={{ maxWidth: "900px" }}>
        <span className="section-label">What Clients Say</span>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.45, color: "var(--text)", marginBottom: "40px" }}>
              &ldquo;{testimonials[current].quote}&rdquo;
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--surface)", border: "1px solid var(--glass-border)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>
                👤
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 500, fontSize: "15px" }}>{testimonials[current].name}</div>
                <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{testimonials[current].title}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "40px" }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              suppressHydrationWarning={true}
              style={{
                width: "8px", height: "8px", borderRadius: "50%",
                background: i === current ? "var(--text)" : "transparent",
                border: `1px solid ${i === current ? "var(--text)" : "var(--text-muted)"}`,
                cursor: "pointer", padding: 0,
                transition: "background 0.3s, border-color 0.3s",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── SECTION: INSIGHTS ──────────────────────────────────────────
function InsightsPreviewSection() {
  const featured = insights[0];
  const side = insights.slice(1, 4);
  return (
    <section style={{ padding: "var(--section-spacing) 0", borderTop: "1px solid var(--glass-border)" }}>
      <div className="container">
        <FadeInUp style={{ marginBottom: "56px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <span className="section-label">Insights</span>
            <h2 className="section-title">Thought leadership for the enterprise.</h2>
          </div>
          <Link href="/insights" className="btn" style={{ flexShrink: 0 }}>
            All Insights <ArrowUpRight size={16} />
          </Link>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="insights-grid">
            {/* Featured */}
            <Link 
              href={`/insights/${featured.slug}`} 
              className="carousel-responsive-card"
              style={{ display: "flex", flexDirection: "column", justifyContent: "end", borderRadius: "20px", overflow: "hidden", position: "relative", height: "100%", minHeight: "520px", width: "100%" }}
            >
              {/* Background Image Container with Hover zoom */}
              <div className="card-bg-image-wrapper" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
                <Image
                  src={featured.imagePath}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 66vw"
                  className="card-bg-image"
                  style={{ objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
                {/* Gradient Overlay */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(9, 10, 12, 0.4) 35%, rgba(9, 10, 12, 0.8) 65%, rgba(9, 10, 12, 0.98) 100%)",
                }} />
              </div>

              {/* Text Content Overlay */}
              <div className="card-text-overlay" style={{ padding: "36px", zIndex: 2, position: "relative" }}>
                <span className="badge" style={{ 
                  marginBottom: "14px", 
                  background: "rgba(255, 255, 255, 0.12)", 
                  borderColor: "rgba(255, 255, 255, 0.18)", 
                  color: "#ffffff" 
                }}>{featured.category}</span>
                
                <h3 style={{ 
                  fontSize: "26px", 
                  fontWeight: 500, 
                  marginBottom: "12px", 
                  color: "#ffffff",
                  lineHeight: 1.35,
                  letterSpacing: "-0.02em"
                }}>{featured.title}</h3>
                
                <p style={{ 
                  fontSize: "15px", 
                  color: "rgba(255, 255, 255, 0.7)", 
                  marginBottom: "20px", 
                  lineHeight: 1.7,
                  fontFamily: "var(--font-jakarta)"
                }}>{featured.excerpt}</p>
                
                <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "rgba(255, 255, 255, 0.5)", alignItems: "center" }}>
                  <span>{featured.readTime} read</span>
                  <span>·</span>
                  <span>{featured.author}</span>
                </div>
              </div>
            </Link>

            {/* Side cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {side.map((item) => (
                <Link 
                  key={item.id} 
                  href={`/insights/${item.slug}`} 
                  className="carousel-responsive-card"
                  style={{ display: "flex", flexDirection: "column", justifyContent: "center", borderRadius: "16px", overflow: "hidden", position: "relative", height: "160px", width: "100%" }}
                >
                  {/* Background Image Container with Hover zoom */}
                  <div className="card-bg-image-wrapper" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
                    <Image
                      src={item.imagePath || "/images/insight-ai-strategy.jpg"}
                      alt={item.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 440px"
                      className="card-bg-image"
                      style={{ objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
                    />
                    {/* Gradient Overlay (Horizontal so text on left is perfectly readable) */}
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(90deg, rgba(9, 10, 12, 0.95) 0%, rgba(9, 10, 12, 0.75) 45%, rgba(9, 10, 12, 0.2) 100%)",
                    }} />
                  </div>

                  {/* Text Content Overlay */}
                  <div className="card-text-overlay" style={{ padding: "24px 32px", zIndex: 2, position: "relative", maxWidth: "85%" }}>
                    <span className="badge" style={{ 
                      marginBottom: "8px", 
                      background: "rgba(255, 255, 255, 0.12)", 
                      borderColor: "rgba(255, 255, 255, 0.18)", 
                      color: "#ffffff" 
                    }}>{item.category}</span>
                    
                    <h4 style={{ 
                      fontSize: "17px", 
                      fontWeight: 500, 
                      marginBottom: "6px", 
                      color: "#ffffff",
                      lineHeight: 1.35,
                      letterSpacing: "-0.01em"
                    }}>{item.title}</h4>
                    
                    <div style={{ fontSize: "13px", color: "rgba(255, 255, 255, 0.5)" }}>{item.readTime} read</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

// ── SECTION: FINAL CTA ─────────────────────────────────────────
function FinalCTA() {
  return (
    <section style={{ padding: "160px 0", textAlign: "center", borderTop: "1px solid var(--glass-border)" }}>
      <div className="container">
        <FadeInUp>
          <h2 className="statement" style={{ marginBottom: "24px" }}>
            Ready to build what&apos;s next?
          </h2>
          <p style={{ fontSize: "18px", color: "var(--text-secondary)", marginBottom: "48px", maxWidth: "580px", margin: "0 auto 48px" }}>
            Let&apos;s discuss how Mentius Solutions can help your organization achieve its technology objectives.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Book a Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-lg">
              Submit an RFP
            </Link>
            <a href="mailto:hello@mentiussolutions.com" className="btn btn-ghost btn-lg">
              Send an Inquiry
            </a>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

// ── PAGE ────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <CapabilitiesSection />
      <div className="aether-theme">
        <SolutionsCarousel />
        <IndustriesSection />
        <CaseStudiesSection />
        <AssessmentSection />
        <TestimonialsSection />
        <InsightsPreviewSection />
        <FinalCTA />
      </div>
    </>
  );
}
