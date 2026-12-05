"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Briefcase, MapPin, Clock } from "lucide-react";
import { FadeInUp } from "@/components/animations";
import { AetherIcon } from "@/components/AetherIcon";

const benefits = [
  { icon: "🌍", title: "Global Impact", desc: "Build technology used by governments, hospitals, and millions of people across Africa and beyond." },
  { icon: "🎓", title: "Learning Budget", desc: "Annual budget for courses, conferences, certifications, and professional development." },
  { icon: "🏠", title: "Remote-Flexible", desc: "Work from anywhere, with optional office access in Addis Ababa. Results matter, not presence." },
  { icon: "🏥", title: "Health Coverage", desc: "Comprehensive health insurance for you and your dependents." },
  { icon: "📈", title: "Equity Program", desc: "Meaningful ownership stake for senior team members who help build the company." },
  { icon: "🤝", title: "Mentorship", desc: "Structured mentorship from senior engineers and industry experts." },
];

const positions = [
  { title: "Senior Full-Stack Engineer", dept: "Engineering", location: "Remote / Addis Ababa", type: "Full-time" },
  { title: "Machine Learning Engineer", dept: "AI Platform", location: "Remote", type: "Full-time" },
  { title: "DevOps & Cloud Engineer", dept: "Infrastructure", location: "Remote / Addis Ababa", type: "Full-time" },
  { title: "Product Designer (UX/UI)", dept: "Design", location: "Remote", type: "Full-time" },
  { title: "Enterprise Solutions Architect", dept: "Consulting", location: "Addis Ababa", type: "Full-time" },
  { title: "Technical Project Manager", dept: "Delivery", location: "Remote / Addis Ababa", type: "Full-time" },
  { title: "Data Engineer", dept: "Data Platform", location: "Remote", type: "Full-time" },
  { title: "Cybersecurity Analyst", dept: "Security", location: "Addis Ababa", type: "Full-time" },
];

const process = [
  { step: "01", title: "Application Review", desc: "We review every application within 5 business days." },
  { step: "02", title: "Intro Call", desc: "30-minute conversation to understand your background and goals." },
  { step: "03", title: "Technical Assessment", desc: "A realistic, take-home challenge relevant to your role." },
  { step: "04", title: "Team Interviews", desc: "Meet your future colleagues and discuss how you work." },
  { step: "05", title: "Offer", desc: "We move fast. Decisions within 48 hours of final interview." },
];

export default function CareersPage() {
  return (
    <div className="aether-theme">
      {/* Hero */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Careers at Mentius Solutions</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Manifesto
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">HUMAN CAPITAL</div>
                  <div className="aether-meta-text">Decentralized, High-output Teams</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                We assemble elite engineering teams to deploy mission-critical systems and build software that shapes tomorrow's public sector and enterprise landscape.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Aligning Human Intelligence with Direct Quantitative Outcomes
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="/images/careers-culture.webp" alt="Mentius Solutions team culture" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Benefits */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <FadeInUp style={{ marginBottom: "50px" }}>
            <span className="badge" style={{ marginBottom: "16px" }}>Why Mentius Solutions</span>
            <h2 className="section-title">A place where your work moves institutions.</h2>
          </FadeInUp>
          <div className="grid-responsive-3">
            {benefits.map((b, i) => (
              <FadeInUp key={b.title} delay={i * 0.07}>
                <div className="aether-card" style={{ padding: "32px" }}>
                  <div style={{ fontSize: "36px", marginBottom: "16px", display: "inline-flex", alignItems: "center" }}>
                    <AetherIcon icon={b.icon} size={36} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "10px" }}>{b.title}</h3>
                  <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>{b.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          <FadeInUp style={{ marginBottom: "50px" }}>
            <span className="badge" style={{ marginBottom: "16px" }}>Hiring Process</span>
            <h2 className="section-title">Simple, respectful, fast.</h2>
          </FadeInUp>
          <div className="grid-responsive-5" style={{ gap: "12px" }}>
            {process.map((p, i) => (
              <FadeInUp key={p.step} delay={i * 0.07}>
                <div className="aether-card" style={{ padding: "30px 24px", height: "100%" }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#7AA897", marginBottom: "14px", letterSpacing: "0.08em" }}>{p.step}</div>
                  <h3 style={{ fontSize: "17px", fontWeight: 600, marginBottom: "8px" }}>{p.title}</h3>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          <FadeInUp style={{ marginBottom: "40px" }}>
            <span className="badge" style={{ marginBottom: "16px" }}>Open Positions</span>
            <h2 className="section-title">Join us today.</h2>
          </FadeInUp>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {positions.map((pos, i) => (
              <FadeInUp key={pos.title} delay={i * 0.05}>
                <div className="aether-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 32px", flexWrap: "wrap", gap: "16px" }}>
                  <div>
                    <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>{pos.title}</h3>
                    <div style={{ display: "flex", gap: "20px", fontSize: "13px", color: "var(--text-muted)", flexWrap: "wrap" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "5px" }}><Briefcase size={12} style={{ color: "#7AA897" }} /> {pos.dept}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "5px" }}><MapPin size={12} style={{ color: "#7AA897" }} /> {pos.location}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "5px" }}><Clock size={12} style={{ color: "#7AA897" }} /> {pos.type}</span>
                    </div>
                  </div>
                  <Link href="/contact" className="btn btn-primary" style={{ flexShrink: 0, padding: "10px 24px" }}>
                    Apply <ArrowRight size={15} />
                  </Link>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
