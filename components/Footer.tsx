"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, ExternalLink, Mail, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Services: [
    { label: "Software Development", href: "/services#software" },
    { label: "AI & Automation", href: "/services#ai" },
    { label: "Business Systems", href: "/services#systems" },
    { label: "Cloud Infrastructure", href: "/services#cloud" },
    { label: "Cybersecurity", href: "/services#security" },
    { label: "Data & Analytics", href: "/services#data" },
  ],
  Solutions: [
    { label: "ERP Platform", href: "/solutions/erp-platform" },
    { label: "Hospital System", href: "/solutions/hospital-system" },
    { label: "School System", href: "/solutions/school-system" },
    { label: "Inventory Management", href: "/solutions/inventory-management" },
    { label: "AI Agent Platform", href: "/solutions/ai-agent-platform" },
    { label: "Analytics Platform", href: "/solutions/analytics-platform" },
  ],
  Industries: [
    { label: "Healthcare", href: "/industries#healthcare" },
    { label: "Education", href: "/industries#education" },
    { label: "Finance", href: "/industries#finance" },
    { label: "Logistics", href: "/industries#logistics" },
    { label: "Government", href: "/industries#government" },
    { label: "Hospitality", href: "/industries#hospitality" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
    { label: "ROI Calculator", href: "/roi-calculator" },
    { label: "AI Readiness", href: "/ai-readiness" },
  ],
};

export function Footer() {
  const pathname = usePathname();
  return (
    <footer
      className={pathname !== "/" ? "aether-theme" : ""}
      style={{
        borderTop: "1px solid var(--glass-border)",
        padding: "80px 0 40px",
        background: "var(--bg)",
      }}
    >
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <Link
              href="/"
              style={{
                display: "inline-block",
                fontSize: "22px",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                color: "var(--text)",
                marginBottom: "16px",
              }}
            >
              MENTIUS <span style={{ color: "var(--text-muted)" }}>SOLUTIONS</span>
            </Link>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-muted)",
                maxWidth: "300px",
                lineHeight: 1.7,
                marginBottom: "24px",
              }}
            >
              Mission-critical technology infrastructure for the world&apos;s most important organizations.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {[
                { icon: Globe, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: ExternalLink, href: "https://twitter.com", label: "Twitter" },
                { icon: Mail, href: "mailto:hello@mentiussolutions.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    border: "1px solid var(--glass-border)",
                    background: "var(--surface)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-muted)",
                    transition: "color 0.3s, background 0.3s, border-color 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--text)";
                    el.style.background = "var(--surface-hover)";
                    el.style.borderColor = "var(--glass-highlight)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--text-muted)";
                    el.style.background = "var(--surface)";
                    el.style.borderColor = "var(--glass-border)";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h5
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "20px",
                }}
              >
                {title}
              </h5>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      padding: "5px 0",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter row */}
        <div
          style={{
            padding: "32px",
            borderRadius: "16px",
            background: "var(--surface)",
            border: "1px solid var(--glass-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "48px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h4 style={{ fontSize: "18px", fontWeight: 500, marginBottom: "6px" }}>
              Stay ahead of enterprise technology
            </h4>
            <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
              Monthly insights on AI, digital transformation, and enterprise systems.
            </p>
          </div>
          <form
            style={{ display: "flex", gap: "8px", flexShrink: 0, flexWrap: "wrap" }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="form-input"
              style={{ width: "240px" }}
              suppressHydrationWarning={true}
            />
            <button type="submit" className="btn btn-primary" style={{ whiteSpace: "nowrap" }} suppressHydrationWarning={true}>
              Subscribe <ArrowUpRight size={15} />
            </button>
          </form>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
            borderTop: "1px solid var(--surface)",
            fontSize: "13px",
            color: "var(--text-muted)",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <span>© {new Date().getFullYear()} Mentius Solutions. All rights reserved.</span>
          <div style={{ display: "flex", gap: "24px" }}>
            <Link href="/privacy" style={{ transition: "color 0.3s" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ transition: "color 0.3s" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
