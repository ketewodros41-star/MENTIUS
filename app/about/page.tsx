"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeInUp } from "@/components/animations";

const values = [
  { title: "Mission-Critical Reliability", desc: "We build systems where failure is not an option — financial infrastructure, healthcare platforms, government services." },
  { title: "Business Outcomes First", desc: "Technology is only valuable when it solves real problems. Every engagement is tied to measurable business results." },
  { title: "Long-Term Partnership", desc: "We don't deliver projects and disappear. We stay engaged, evolve the solution, and scale with your organization." },
  { title: "Engineering Excellence", desc: "Rigorous code quality, automated testing, CI/CD by default, and documentation that survives beyond the project." },
  { title: "Radical Transparency", desc: "Weekly progress reports, live dashboards, and honest conversations about timelines, risks, and trade-offs." },
  { title: "Knowledge Transfer", desc: "Every engagement ends with your team fully capable of operating and extending the system we build together." },
];

const timeline = [
  { year: "2010", title: "Founded in Addis Ababa", desc: "Mentius Solutions established as a software consultancy, focusing on custom enterprise applications for local businesses." },
  { year: "2013", title: "First Government Contract", desc: "Delivered a citizen services platform for a regional government agency, marking our entry into public sector technology." },
  { year: "2016", title: "Healthcare Expansion", desc: "Launched our hospital management system used across 15+ clinics, establishing our healthcare technology practice." },
  { year: "2018", title: "AI Practice Launched", desc: "Formed a dedicated AI & automation team, delivering our first machine learning systems for logistics and agriculture clients." },
  { year: "2020", title: "International Projects", desc: "Expanded beyond Ethiopia to work with NGOs, governments, and enterprises across East Africa and the Middle East." },
  { year: "2023", title: "Enterprise Platform Suite", desc: "Released our comprehensive ERP, CRM, and Analytics platforms — now serving 500+ enterprise clients." },
  { year: "2026", title: "AI Agent Platform", desc: "Launched Mentius AI — an autonomous agent platform enabling organizations to automate complex operational workflows." },
];

const methodology = [
  { step: "01", title: "Discovery", desc: "Deep stakeholder interviews, process mapping, and technology audit. We understand your business before writing a single line of code." },
  { step: "02", title: "Architecture", desc: "System design, technology selection, and architecture review — with your team's input at every decision point." },
  { step: "03", title: "Build", desc: "Agile development with weekly demos, automated testing, and transparent progress tracking on a live dashboard." },
  { step: "04", title: "Validate", desc: "User acceptance testing, performance benchmarking, security audit, and training before any production release." },
  { step: "05", title: "Launch & Support", desc: "Zero-downtime deployment, hypercare period, and a dedicated support team with SLA commitments." },
];

export default function AboutPage() {
  return (
    <div className="aether-theme">
      {/* Hero */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">About Mentius Solutions</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Convergence
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">VELOCITY OF RISK</div>
                  <div className="aether-meta-text">Real-time Quantitative Drift</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Our consensus-driven layers synthesize global liquidity trends and sovereign shifts to fortify capital structures autonomously.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Direct Infinite Variables with Calibrated Precision
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="/images/Img17_(1).jpg_2K_202607151400.jpeg" alt="Mentius Solutions headquarters" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: "80px 0", borderBottom: "1px solid var(--glass-border)" }}>
        <div className="container">
          <div className="grid-responsive-2" style={{ gap: "80px" }}>
            <FadeInUp>
              <span className="badge" style={{ marginBottom: "16px" }}>Mission</span>
              <h2 style={{ fontSize: "38px", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.2, marginBottom: "20px" }}>
                Technology should move organizations forward, not hold them back.
              </h2>
              <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                Mentius Solutions exists to build the technology infrastructure that enables governments to serve citizens, hospitals to save lives, universities to educate the next generation, and enterprises to operate at their full potential.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <span className="badge" style={{ marginBottom: "16px" }}>Vision</span>
              <h2 style={{ fontSize: "38px", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.2, marginBottom: "20px" }}>
                Becoming the most trusted technology partner for Africa&apos;s most important institutions.
              </h2>
              <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.8 }}>
                We envision a future where every government, hospital, university, and enterprise in Africa — and beyond — has access to world-class technology infrastructure that enables them to serve their people more effectively.
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <FadeInUp style={{ marginBottom: "50px" }}>
            <span className="badge" style={{ marginBottom: "16px" }}>Core Values</span>
            <h2 className="section-title">What guides every decision we make.</h2>
          </FadeInUp>
          <div className="grid-responsive-3">
            {values.map((v, i) => (
              <FadeInUp key={v.title} delay={i * 0.07}>
                <div className="aether-card" style={{ padding: "32px" }}>
                  <CheckCircle2 size={22} style={{ color: "#7AA897", marginBottom: "18px" }} />
                  <h3 style={{ fontSize: "19px", fontWeight: 600, marginBottom: "10px" }}>{v.title}</h3>
                  <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>{v.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          <FadeInUp style={{ marginBottom: "50px" }}>
            <span className="badge" style={{ marginBottom: "16px" }}>Our Story</span>
            <h2 className="section-title">15 years of building what matters.</h2>
          </FadeInUp>
          <div style={{ maxWidth: "760px", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "1px", background: "var(--glass-border)" }} />
            {timeline.map((item, i) => (
              <FadeInUp key={item.year} delay={i * 0.07}>
                <div style={{ position: "relative", paddingLeft: "48px", paddingBottom: "48px" }}>
                  <div style={{ position: "absolute", left: "-5px", top: "6px", width: "11px", height: "11px", borderRadius: "50%", background: "#E8F7F2", border: "2px solid #061C15" }} />
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#7AA897", marginBottom: "8px", letterSpacing: "0.08em" }}>{item.year}</div>
                  <h4 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>{item.title}</h4>
                  <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section style={{ padding: "80px 0", borderTop: "1px solid var(--glass-border)" }}>
        <div className="container">
          <FadeInUp style={{ marginBottom: "50px" }}>
            <span className="badge" style={{ marginBottom: "16px" }}>Our Methodology</span>
            <h2 className="section-title">How we deliver mission-critical technology.</h2>
          </FadeInUp>
          <div className="grid-responsive-5" style={{ gap: "12px" }}>
            {methodology.map((m, i) => (
              <FadeInUp key={m.step} delay={i * 0.08}>
                <div className="aether-card" style={{ padding: "30px 24px", height: "100%" }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#7AA897", marginBottom: "16px", letterSpacing: "0.08em" }}>{m.step}</div>
                  <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "10px" }}>{m.title}</h3>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>{m.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 0", borderTop: "1px solid var(--glass-border)", textAlign: "center" }}>
        <div className="container">
          <FadeInUp>
            <h2 style={{ fontSize: "52px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "16px" }}>
              Let&apos;s work together.
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", marginBottom: "36px", maxWidth: "480px", margin: "0 auto 36px" }}>
              Whether you need a system built from scratch or a failing one transformed — we&apos;re ready.
            </p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">Start a Conversation <ArrowRight size={18} /></Link>
              <Link href="/insights" className="btn btn-lg">Read Our Insights</Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
