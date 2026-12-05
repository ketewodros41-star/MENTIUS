"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, Code2, Cpu, Building2, Cloud, Shield, BarChart3, LayoutDashboard, Users, Package, Hospital, GraduationCap, Truck, Lightbulb, BookOpen, ChevronRight } from "lucide-react";

const searchItems = [
  { icon: Code2, label: "Software Development", sub: "Service", href: "/services#software" },
  { icon: Cpu, label: "AI & Automation", sub: "Service", href: "/services#ai" },
  { icon: Building2, label: "Business Systems", sub: "Service", href: "/services#systems" },
  { icon: Cloud, label: "Cloud & Infrastructure", sub: "Service", href: "/services#cloud" },
  { icon: Shield, label: "Cybersecurity", sub: "Service", href: "/services#security" },
  { icon: BarChart3, label: "Data & Analytics", sub: "Service", href: "/services#data" },
  { icon: LayoutDashboard, label: "ERP Platform", sub: "Solution", href: "/solutions/erp-platform" },
  { icon: Users, label: "CRM System", sub: "Solution", href: "/solutions/crm-system" },
  { icon: Package, label: "Inventory Management", sub: "Solution", href: "/solutions/inventory-management" },
  { icon: Hospital, label: "Hospital System", sub: "Solution", href: "/solutions/hospital-system" },
  { icon: GraduationCap, label: "School System", sub: "Solution", href: "/solutions/school-system" },
  { icon: Truck, label: "Fleet Management", sub: "Solution", href: "/solutions/fleet-management" },
  { icon: Building2, label: "Healthcare Industry", sub: "Industry", href: "/industries#healthcare" },
  { icon: Building2, label: "Education Industry", sub: "Industry", href: "/industries#education" },
  { icon: Building2, label: "Finance Industry", sub: "Industry", href: "/industries#finance" },
  { icon: Building2, label: "Government Industry", sub: "Industry", href: "/industries#government" },
  { icon: Lightbulb, label: "Why Most AI Initiatives Fail", sub: "Insight", href: "/insights/why-most-ai-initiatives-fail" },
  { icon: Lightbulb, label: "Enterprise Cloud Migration Guide", sub: "Insight", href: "/insights/enterprise-guide-cloud-migration" },
  { icon: BookOpen, label: "About Mentius Solutions", sub: "Company", href: "/about" },
  { icon: BookOpen, label: "Book a Consultation", sub: "Contact", href: "/contact" },
  { icon: BookOpen, label: "ROI Calculator", sub: "Tool", href: "/roi-calculator" },
  { icon: BookOpen, label: "AI Readiness Assessment", sub: "Tool", href: "/ai-readiness" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.trim()
    ? searchItems.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.sub.toLowerCase().includes(query.toLowerCase())
      )
    : searchItems.slice(0, 8);

  const handleOpen = useCallback(() => {
    setOpen(true);
    setQuery("");
    setActiveIdx(0);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        open ? handleClose() : handleOpen();
      }
      if (e.key === "Escape" && open) handleClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, handleOpen, handleClose]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && filtered[activeIdx]) {
        window.location.href = filtered[activeIdx].href;
        handleClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, activeIdx, handleClose]);

  useEffect(() => setActiveIdx(0), [query]);

  return (
    <>
      {/* Trigger hint — small persistent element */}
      <button
        onClick={handleOpen}
        aria-label="Open command palette"
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 800,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 18px",
          background: "rgba(10,10,10,0.9)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "100px",
          color: "rgba(255,255,255,0.5)",
          fontSize: "13px",
          cursor: "pointer",
          transition: "all 0.25s",
          fontFamily: "var(--font)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.9)";
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.25)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)";
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
        }}
      >
        <Search size={14} />
        <span>Search</span>
        <span
          style={{
            padding: "2px 6px",
            background: "rgba(255,255,255,0.08)",
            borderRadius: "4px",
            fontSize: "11px",
            letterSpacing: "0.02em",
          }}
        >
          ⌘K
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
          >
            <motion.div
              className="cmd-panel"
              initial={{ opacity: 0, scale: 0.96, y: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -16 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ position: "relative" }}>
                <Search
                  size={18}
                  style={{
                    position: "absolute", left: "20px", top: "50%",
                    transform: "translateY(-50%)", color: "var(--text-muted)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  ref={inputRef}
                  className="cmd-input"
                  style={{ paddingLeft: "52px" }}
                  placeholder="Search services, solutions, industries..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button
                  onClick={handleClose}
                  style={{
                    position: "absolute", right: "16px", top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none",
                    color: "var(--text-muted)", cursor: "pointer",
                    padding: "4px",
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="cmd-results">
                {filtered.length === 0 ? (
                  <div style={{ padding: "32px", textAlign: "center", color: "var(--text-muted)", fontSize: "14px" }}>
                    No results found for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  filtered.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href + i}
                        href={item.href}
                        className={`cmd-item ${i === activeIdx ? "active" : ""}`}
                        onClick={handleClose}
                        onMouseEnter={() => setActiveIdx(i)}
                      >
                        <div className="cmd-item-icon">
                          <Icon size={16} />
                        </div>
                        <div className="cmd-item-text">
                          <div className="cmd-item-title">{item.label}</div>
                          <div className="cmd-item-sub">{item.sub}</div>
                        </div>
                        <ArrowRight size={14} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                      </Link>
                    );
                  })
                )}
              </div>

              <div className="cmd-footer">
                <span><span className="cmd-key">↑↓</span> Navigate</span>
                <span><span className="cmd-key">↵</span> Open</span>
                <span><span className="cmd-key">Esc</span> Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
