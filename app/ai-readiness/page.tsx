"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeInUp, CountUp } from "@/components/animations";

const questions = [
  {
    id: "data",
    question: "How would you describe your organization's data management?",
    options: [
      { label: "We collect data but it's mostly in spreadsheets or paper", value: 1 },
      { label: "We have some databases but they're not connected", value: 2 },
      { label: "We have a central data warehouse or data platform", value: 3 },
      { label: "We have real-time data pipelines and governance frameworks", value: 4 },
    ],
  },
  {
    id: "processes",
    question: "How automated are your core business processes?",
    options: [
      { label: "Most processes are manual with heavy human intervention", value: 1 },
      { label: "Some automation exists but most workflows are still manual", value: 2 },
      { label: "Key processes are automated with some intelligent routing", value: 3 },
      { label: "Most operations run autonomously with exception-only human review", value: 4 },
    ],
  },
  {
    id: "talent",
    question: "What is your organization's AI and data talent level?",
    options: [
      { label: "We have no data or AI specialists on staff", value: 1 },
      { label: "We have a few data analysts but no ML engineers", value: 2 },
      { label: "We have a data science team working on analytics", value: 3 },
      { label: "We have ML engineers deploying models in production", value: 4 },
    ],
  },
  {
    id: "culture",
    question: "How does leadership view AI and technology investment?",
    options: [
      { label: "Technology is seen as a cost, not a strategic asset", value: 1 },
      { label: "There's interest but limited budget and mandate", value: 2 },
      { label: "Leadership actively champions digital transformation", value: 3 },
      { label: "We have a dedicated AI/digital transformation strategy", value: 4 },
    ],
  },
  {
    id: "infrastructure",
    question: "What describes your current technology infrastructure?",
    options: [
      { label: "Mostly on-premise legacy systems", value: 1 },
      { label: "Mix of legacy and modern systems, not well integrated", value: 2 },
      { label: "Cloud-first with modern APIs and integrations", value: 3 },
      { label: "Cloud-native microservices with real-time data flows", value: 4 },
    ],
  },
];

const tiers = [
  { min: 0, max: 25, label: "Foundational", desc: "Your organization is in the early stages of digital readiness. Focus on data infrastructure, process documentation, and building internal capability before deploying AI.", next: "Start with a digital transformation strategy engagement." },
  { min: 26, max: 50, label: "Developing", desc: "You have the building blocks but need to integrate them. Prioritize data consolidation, process automation, and upskilling your team.", next: "AI process automation and data platform implementation are your highest-ROI next steps." },
  { min: 51, max: 75, label: "Advanced", desc: "Your organization is well-positioned to deploy production AI. You have the data, infrastructure, and talent to start delivering measurable outcomes.", next: "Begin with targeted AI pilots in your highest-value processes." },
  { min: 76, max: 100, label: "Optimized", desc: "You're operating at the frontier. Focus on scaling AI across the organization and building proprietary AI capabilities that create competitive moats.", next: "Enterprise-wide AI orchestration and autonomous operations are within reach." },
];

export default function AIReadinessPage() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const answered = Object.keys(answers).length;
  const score = answered === 0 ? 0 : Math.round((Object.values(answers).reduce((a, b) => a + b, 0) / (questions.length * 4)) * 100);
  const tier = tiers.find((t) => score >= t.min && score <= t.max) || tiers[0];

  const handleAnswer = (qId: string, value: number) => {
    const newAnswers = { ...answers, [qId]: value };
    setAnswers(newAnswers);
    if (current < questions.length - 1) {
      setTimeout(() => setCurrent(current + 1), 300);
    } else {
      setTimeout(() => setShowResult(true), 400);
    }
  };

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">AI Readiness Center</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Intelligence
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">INTELLIGENCE AUDIT</div>
                  <div className="aether-meta-text">Autonomic Readiness Index</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Determine maturity scores, identify workflow data silos, and receive customized roadmap recommendations instantly.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Aligning Infrastructure Capabilities with AI System Integration Requirements
              </div>
            </div>
          </FadeInUp>
          
          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="/images/ai-readiness.webp" alt="AI readiness visualization" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container" style={{ maxWidth: "680px" }}>
          {!showResult ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                {/* Progress */}
                <div style={{ display: "flex", gap: "8px", marginBottom: "40px" }}>
                  {questions.map((_, i) => (
                    <div key={i} style={{ flex: 1, height: "3px", borderRadius: "2px", background: i <= current ? "var(--text)" : "var(--glass-border)", transition: "background 0.3s" }} />
                  ))}
                </div>

                <div style={{ fontSize: "12px", fontWeight: 600, color: "#7AA897", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "12px" }}>
                  Question {current + 1} of {questions.length}
                </div>
                <h2 style={{ fontSize: "28px", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: "36px", lineHeight: 1.3 }}>
                  {questions[current].question}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {questions[current].options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => handleAnswer(questions[current].id, opt.value)}
                      className={`aether-sidebar-btn ${answers[questions[current].id] === opt.value ? "active" : ""}`}
                      style={{
                        padding: "20px 24px", borderRadius: "16px",
                        textAlign: "left",
                        fontFamily: "var(--font-jakarta)", fontSize: "15px",
                        fontWeight: 500,
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ textAlign: "center", marginBottom: "48px" }}>
                <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#7AA897", marginBottom: "16px" }}>
                  Your AI Readiness Score
                </div>
                <div style={{ fontSize: "clamp(72px, 10vw, 120px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1, marginBottom: "12px" }}>
                  <CountUp target={score} />
                </div>
                <div style={{ display: "inline-block", padding: "8px 24px", borderRadius: "100px", border: "1px solid rgba(6,28,21,0.1)", background: "#B1E09D", color: "#050505", fontSize: "16px", fontWeight: 600 }}>
                  {tier.label} Maturity
                </div>
              </div>

              <div className="aether-card" style={{ padding: "36px", marginBottom: "24px" }}>
                <h3 style={{ fontSize: "21px", fontWeight: 600, marginBottom: "12px" }}>Assessment Summary</h3>
                <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "24px" }}>{tier.desc}</p>
                <div className="aether-roi-result-box" style={{ padding: "20px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "#7AA897", marginBottom: "6px" }}>Recommended Next Step</div>
                  <p className="aether-stat-value" style={{ fontSize: "15px", fontWeight: 500 }}>{tier.next}</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-primary btn-lg" style={{ flex: 1, justifyContent: "center", padding: "10px 24px" }}>
                  Book AI Strategy Session <ArrowRight size={18} />
                </Link>
                <button className="btn btn-lg" style={{ padding: "10px 24px" }} onClick={() => { setAnswers({}); setCurrent(0); setShowResult(false); }}>
                  Retake Assessment
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
