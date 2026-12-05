"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2, Cpu, Building2, Cloud, Shield, BarChart3, Lightbulb,
  LayoutDashboard, Users, Package, Hospital, GraduationCap, Truck,
  Stethoscope, BookOpen, Wheat, Landmark, X, Menu, Sun, Moon,
  ChevronDown
} from "lucide-react";

const navLinks = [
  { label: "Services", key: "services" },
  { label: "Solutions", key: "solutions" },
  { label: "Industries", key: "industries" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

const megaMenus = {
  services: {
    items: [
      { icon: Code2, label: "Software Development", desc: "Custom enterprise applications and platform engineering", href: "/services#software" },
      { icon: Cpu, label: "AI & Automation", desc: "Machine learning, AI agents, and intelligent automation", href: "/services#ai" },
      { icon: Building2, label: "Business Systems", desc: "ERP, CRM, HRM, and integrated enterprise platforms", href: "/services#systems" },
      { icon: Cloud, label: "Cloud & Infrastructure", desc: "Cloud migration, DevOps, and infrastructure automation", href: "/services#cloud" },
      { icon: Shield, label: "Cybersecurity", desc: "Security architecture, compliance, and threat detection", href: "/services#security" },
      { icon: BarChart3, label: "Data & Analytics", desc: "Data engineering, BI dashboards, predictive analytics", href: "/services#data" },
    ],
    featured: { label: "Digital Transformation Consulting", tag: "Featured Service", href: "/services" },
  },
  solutions: {
    items: [
      { icon: LayoutDashboard, label: "ERP Platform", desc: "End-to-end enterprise resource planning", href: "/solutions/erp-platform" },
      { icon: Users, label: "CRM System", desc: "Customer relationship management", href: "/solutions/crm-system" },
      { icon: Package, label: "Inventory Management", desc: "Real-time stock & warehouse control", href: "/solutions/inventory-management" },
      { icon: Hospital, label: "Hospital System", desc: "Complete healthcare management", href: "/solutions/hospital-system" },
      { icon: GraduationCap, label: "School System", desc: "Education administration platform", href: "/solutions/school-system" },
      { icon: Truck, label: "Fleet Management", desc: "Logistics & vehicle tracking", href: "/solutions/fleet-management" },
    ],
    featured: { label: "AI Agent Platform v2.0", tag: "New", href: "/solutions/ai-agent-platform" },
  },
  industries: {
    items: [
      { icon: Stethoscope, label: "Healthcare", desc: "HIPAA-compliant systems, EHR, clinical workflows", href: "/industries?tab=healthcare" },
      { icon: GraduationCap, label: "Education", desc: "SIS, LMS, assessment platforms", href: "/industries?tab=education" },
      { icon: Wheat, label: "Agriculture", desc: "IoT, supply chain, predictive analytics", href: "/industries?tab=agriculture" },
      { icon: Landmark, label: "Finance", desc: "Regulatory tech, transaction systems", href: "/industries?tab=finance" },
      { icon: Truck, label: "Logistics", desc: "Tracking, WMS, route optimization", href: "/industries?tab=logistics" },
      { icon: Building2, label: "Government", desc: "Citizen services, secure infrastructure", href: "/industries?tab=government" },
    ],
    featured: { label: "Hospitality & Hotel Management", tag: "Featured Industry", href: "/industries?tab=hospitality" },
  },
};

type MenuKey = keyof typeof megaMenus;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("negad-theme");
    if (stored === "light") setTheme("light");

    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("negad-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("negad-theme", "dark");
    }
  }, [theme]);

  const isDarkHeroPage = pathname === "/";
  const isBgDark = isDarkHeroPage && (theme === "dark" || !scrolled);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setActiveMenu(null);
      setMobileOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (mobileOpen) document.body.classList.add("mobile-nav-open");
    else document.body.classList.remove("mobile-nav-open");
    return () => document.body.classList.remove("mobile-nav-open");
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={pathname !== "/" ? "aether-theme" : ""}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1010,
          padding: scrolled ? "10px 0" : "18px 0",
          background: scrolled ? "var(--nav-bg)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid var(--nav-border)" : "none",
          transition: "padding 0.4s ease, background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease",
        }}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              fontSize: "clamp(18px, 4.5vw, 22px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              whiteSpace: "nowrap",
              color: isBgDark ? "#ffffff" : "var(--text)",
              transition: "color 0.3s",
            }}
          >
            MENTIUS <span style={{ color: isBgDark ? "rgba(255, 255, 255, 0.55)" : "var(--text-muted)", transition: "color 0.3s" }}>SOLUTIONS</span>
          </Link>

          {/* Center nav — desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isMega = "key" in link;
              const isActive = isMega && activeMenu === link.key;
              const linkColor = isActive
                ? (isBgDark ? "#ffffff" : "var(--text)")
                : (isBgDark ? "rgba(255, 255, 255, 0.75)" : "var(--text-secondary)");
              
              const hoverBg = isBgDark ? "rgba(255, 255, 255, 0.08)" : "var(--surface-hover)";
              const activeBg = isBgDark ? "rgba(255, 255, 255, 0.12)" : "var(--surface)";

              return isMega ? (
                <button
                  key={link.key}
                  onClick={() => setActiveMenu(activeMenu === link.key ? null : link.key as MenuKey)}
                  onMouseEnter={() => setActiveMenu(link.key as MenuKey)}
                  style={{
                    position: "relative",
                    padding: "8px 14px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: linkColor,
                    borderRadius: "6px",
                    background: isActive ? activeBg : "transparent",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font)",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "color 0.25s, background 0.25s",
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = isBgDark ? "#ffffff" : "var(--text)";
                      e.currentTarget.style.background = hoverBg;
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = linkColor;
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  {link.label}
                  <ChevronDown
                    size={13}
                    style={{
                      transform: isActive ? "rotate(180deg)" : "none",
                      transition: "transform 0.3s",
                      color: isBgDark ? "rgba(255, 255, 255, 0.5)" : "var(--text-muted)",
                    }}
                  />
                </button>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  onMouseEnter={() => setActiveMenu(null)}
                  style={{
                    padding: "8px 14px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: linkColor,
                    borderRadius: "6px",
                    background: "transparent",
                    display: "inline-block",
                    transition: "color 0.25s, background 0.25s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = isBgDark ? "#ffffff" : "var(--text)";
                    e.currentTarget.style.background = hoverBg;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = linkColor;
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right — desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{
                width: "36px", height: "36px",
                borderRadius: "8px",
                border: "1px solid transparent",
                background: "transparent",
                color: isBgDark ? "rgba(255, 255, 255, 0.6)" : "var(--text-muted)",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "color 0.3s, background 0.3s, border-color 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = isBgDark ? "#ffffff" : "var(--text)";
                e.currentTarget.style.background = isBgDark ? "rgba(255, 255, 255, 0.08)" : "var(--surface)";
                e.currentTarget.style.borderColor = isBgDark ? "rgba(255, 255, 255, 0.15)" : "var(--glass-border)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isBgDark ? "rgba(255, 255, 255, 0.6)" : "var(--text-muted)";
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              {mounted ? (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />) : <div style={{ width: 16, height: 16 }} />}
            </button>
            <Link href="/contact" className="btn btn-primary" style={{ padding: "10px 22px", fontSize: "14px" }}>
              Book Consultation
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="flex md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            style={{
              background: "none", border: "none",
              color: mobileOpen ? "var(--text)" : (isBgDark ? "#ffffff" : "var(--text)"), cursor: "pointer",
              padding: "8px",
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mega Menu Panel */}
        <AnimatePresence>
          {activeMenu && megaMenus[activeMenu] && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "900px",
                maxWidth: "calc(100vw - 96px)",
                marginTop: "8px",
                zIndex: 1010,
              }}
              onMouseEnter={() => setActiveMenu(activeMenu)}
            >
              <motion.div
                key={activeMenu}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: "100%",
                  background: "var(--menu-bg)",
                  backdropFilter: "blur(40px)",
                  border: "1px solid var(--nav-border)",
                  boxShadow: "0 20px 40px var(--menu-shadow)",
                  borderRadius: "16px",
                  padding: "32px",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginBottom: "20px" }}>
                  {megaMenus[activeMenu].items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        scroll={!item.href.startsWith("/industries")}
                        onClick={() => setActiveMenu(null)}
                        style={{
                          display: "flex", alignItems: "flex-start", gap: "14px",
                          padding: "14px 16px", borderRadius: "10px",
                          transition: "background 0.2s",
                          color: "var(--text)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "var(--menu-hover-bg)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                        }}
                      >
                        <div style={{
                          flexShrink: 0, width: "40px", height: "40px",
                          borderRadius: "8px",
                          background: "var(--menu-icon-bg)",
                          border: "1px solid var(--menu-icon-border)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <Icon size={18} style={{ color: "var(--menu-icon-color)" }} />
                        </div>
                        <div>
                          <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "3px", color: "var(--menu-title)" }}>{item.label}</div>
                          <div style={{ fontSize: "13px", color: "var(--menu-desc)", lineHeight: 1.5 }}>{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
                {/* Featured row */}
                <Link
                  href={megaMenus[activeMenu].featured.href}
                  scroll={!megaMenus[activeMenu].featured.href.startsWith("/industries")}
                  onClick={() => setActiveMenu(null)}
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "18px 20px", borderRadius: "10px",
                    background: "var(--menu-featured-bg)",
                    border: "1px solid var(--menu-featured-border)",
                    transition: "background 0.2s",
                    color: "var(--text)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--menu-featured-hover-bg)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--menu-featured-bg)";
                  }}
                >
                  <div>
                    <div style={{ fontSize: "12px", color: "var(--menu-tag-color)", marginBottom: "4px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      {megaMenus[activeMenu].featured.tag}
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: 500, color: "var(--menu-title)" }}>
                      {megaMenus[activeMenu].featured.label}
                    </div>
                  </div>
                  <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--menu-view-all)" }}>View all →</span>
                </Link>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile nav overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={pathname !== "/" ? "aether-theme" : ""}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed", inset: 0,
              background: "var(--bg)",
              backdropFilter: "blur(32px)",
              zIndex: 1005,
              padding: "90px 32px 32px",
              display: "flex", flexDirection: "column", gap: "8px",
              overflowY: "auto",
            }}
          >
            {navLinks.map((link) =>
              "href" in link ? (
                <Link
                  key={link.href}
                  href={link.href!}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: "20px", fontWeight: 500, padding: "16px 20px",
                    borderRadius: "10px", color: "var(--text)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.key}
                  href={`/${link.key}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: "20px", fontWeight: 500, padding: "16px 20px",
                    borderRadius: "10px", color: "var(--text)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
              <button onClick={toggleTheme} className="btn" style={{ width: "100%", justifyContent: "center" }}>
                {theme === "dark" ? <><Sun size={16} /> Light Mode</> : <><Moon size={16} /> Dark Mode</>}
              </button>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary btn-lg"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
