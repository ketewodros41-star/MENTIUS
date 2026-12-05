"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { FadeInUp } from "@/components/animations";

const steps = [
  {
    num: 1, title: "Company Information",
    fields: [
      { label: "Company Name", name: "company", type: "text", placeholder: "Acme Corporation" },
      { label: "Industry", name: "industry", type: "select", options: ["Healthcare", "Education", "Finance", "Logistics", "Government", "Agriculture", "Hospitality", "Other"] },
      { label: "Organization Size", name: "size", type: "select", options: ["1–50 employees", "51–200 employees", "201–1,000 employees", "1,000+ employees"] },
      { label: "Your Name", name: "name", type: "text", placeholder: "Dr. Sarah Hassan" },
      { label: "Your Title", name: "title", type: "text", placeholder: "Chief Technology Officer" },
      { label: "Email", name: "email", type: "email", placeholder: "sarah@acme.com" },
    ],
  },
  {
    num: 2, title: "Project Details",
    fields: [
      { label: "What are you looking to build?", name: "project", type: "textarea", placeholder: "Describe the system or solution you need..." },
      { label: "Project Type", name: "type", type: "select", options: ["Custom Software", "ERP / Business System", "AI / Automation", "Cloud Migration", "Cybersecurity", "Data & Analytics", "Digital Transformation", "Other"] },
    ],
  },
  {
    num: 3, title: "Budget Range",
    fields: [
      { label: "Estimated Budget", name: "budget", type: "select", options: ["Under $25,000", "$25,000–$100,000", "$100,000–$500,000", "$500,000–$2M", "$2M+", "Open to discussion"] },
    ],
  },
  {
    num: 4, title: "Timeline",
    fields: [
      { label: "When do you need to start?", name: "start", type: "select", options: ["Immediately", "Within 1 month", "1–3 months", "3–6 months", "Flexible"] },
      { label: "Target completion", name: "deadline", type: "select", options: ["3 months", "6 months", "12 months", "18+ months", "Ongoing"] },
    ],
  },
  {
    num: 5, title: "Goals & Success Criteria",
    fields: [
      { label: "What does success look like?", name: "goals", type: "textarea", placeholder: "Describe the outcomes and metrics that will define success for this project..." },
      { label: "Any specific requirements or constraints?", name: "constraints", type: "textarea", placeholder: "Compliance requirements, integration needs, existing systems..." },
    ],
  },
];

export default function ContactPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) setStep(step + 1);
    else setSubmitted(true);
  };

  const update = (name: string, value: string) => setForm({ ...form, [name]: value });

  if (submitted) {
    return (
      <div className="aether-theme" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <section style={{ padding: "120px 24px" }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="aether-card"
            style={{ textAlign: "center", maxWidth: "560px", padding: "48px" }}
          >
            <div style={{ fontSize: "64px", marginBottom: "24px", color: "#7AA897" }}>✓</div>
            <h2 style={{ fontSize: "42px", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "16px" }}>
              We&apos;ll be in touch.
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", marginBottom: "36px", lineHeight: 1.7, fontFamily: "var(--font-playfair)" }}>
              Thank you, {form.name || "there"}. A member of our team will review your inquiry and respond within 24 hours with next steps.
            </p>
            <Link href="/" className="btn btn-primary btn-lg">
              Return to Homepage
            </Link>
          </motion.div>
        </section>
      </div>
    );
  }

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Contact Consulting</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Integration
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">INTEGRATION PIPELINE</div>
                  <div className="aether-meta-text">Fast-tracked Access Flows</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Start your authentication pipeline or schedule a comprehensive process map analysis with our principal systems architects.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Calibrate Timelines, Resources and Budgets with Absolute Precision
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&h=900&fit=crop" alt="Integrations and consulting pipeline" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Funnel */}
      <section style={{ padding: "80px 0" }}>
        <div className="container" style={{ maxWidth: "720px" }}>
          {/* Progress */}
          <FadeInUp>
            <div style={{ display: "flex", gap: "8px", marginBottom: "52px", justifyContent: "center" }}>
              {steps.map((s, i) => (
                <div key={s.num} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px", fontWeight: 600,
                    background: i < step ? "#061C15" : i === step ? "#B1E09D" : "transparent",
                    color: i < step ? "#FFFFFF" : i === step ? "#050505" : "var(--text-muted)",
                    border: `1px solid ${i <= step ? "#061C15" : "var(--glass-border)"}`,
                    transition: "all 0.3s",
                  }}>
                    {i < step ? <CheckCircle2 size={16} /> : s.num}
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{ width: "clamp(8px, 4vw, 32px)", height: "1px", background: i < step ? "#061C15" : "var(--glass-border)", transition: "background 0.3s" }} />
                  )}
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Step form */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="aether-card" style={{ padding: "40px" }}>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#7AA897", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
                  Step {steps[step].num} of {steps.length}
                </div>
                <h2 style={{ fontSize: "32px", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: "8px" }}>
                  {steps[step].title}
                </h2>
                <p style={{ color: "var(--text-muted)", marginBottom: "36px", fontSize: "14px" }}>Fill in the details below to continue.</p>

                <form onSubmit={handleNext} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {steps[step].fields.map((field) => (
                    <div className="form-field" key={field.name}>
                      <label className="form-label" style={{ fontWeight: 600 }}>{field.label}</label>
                      {field.type === "textarea" ? (
                        <textarea
                          className="form-input"
                          rows={4}
                          placeholder={field.placeholder}
                          value={form[field.name] || ""}
                          onChange={(e) => update(field.name, e.target.value)}
                          style={{ resize: "none", border: "1px solid rgba(6,28,21,0.12)", background: "rgba(255,255,255,0.4)", borderRadius: "10px" }}
                          suppressHydrationWarning={true}
                        />
                      ) : field.type === "select" ? (
                        <select
                          className="form-input"
                          value={form[field.name] || ""}
                          onChange={(e) => update(field.name, e.target.value)}
                          required
                          style={{ border: "1px solid rgba(6,28,21,0.12)", background: "rgba(255,255,255,0.4)", borderRadius: "10px" }}
                          suppressHydrationWarning={true}
                        >
                          <option value="">Select an option</option>
                          {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          className="form-input"
                          placeholder={field.placeholder}
                          value={form[field.name] || ""}
                          onChange={(e) => update(field.name, e.target.value)}
                          required
                          style={{ border: "1px solid rgba(6,28,21,0.12)", background: "rgba(255,255,255,0.4)", borderRadius: "10px" }}
                          suppressHydrationWarning={true}
                        />
                      )}
                    </div>
                  ))}

                  <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", marginTop: "16px" }}>
                    {step > 0 && (
                      <button
                        type="button"
                        className="btn"
                        onClick={() => setStep(step - 1)}
                        style={{ flex: 1 }}
                        suppressHydrationWarning={true}
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ flex: 1, justifyContent: "center" }}
                      suppressHydrationWarning={true}
                    >
                      {step < steps.length - 1 ? (
                        <>Continue <ChevronRight size={16} /></>
                      ) : (
                        <>Submit Inquiry <ArrowRight size={16} /></>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
