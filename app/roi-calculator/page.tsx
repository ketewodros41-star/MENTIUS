"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { FadeInUp, CountUp } from "@/components/animations";

const calculators = [
  {
    id: "erp",
    label: "ERP ROI",
    fields: [
      { label: "Number of Employees", name: "employees", min: 10, max: 50000, default: 500, unit: "" },
      { label: "Current Manual Process Hours / Week", name: "manualHours", min: 10, max: 2000, default: 200, unit: "hrs" },
      { label: "Average Hourly Cost", name: "hourlyRate", min: 5, max: 200, default: 25, unit: "$" },
      { label: "Annual IT/Software Spend (Current)", name: "itSpend", min: 0, max: 10000000, default: 120000, unit: "$" },
    ],
    calculate: (vals: Record<string, number>) => {
      const laborSavings = vals.manualHours * 52 * vals.hourlyRate * 0.45;
      const itReduction = vals.itSpend * 0.3;
      const productivityGain = vals.employees * 8000 * 0.12;
      return Math.round((laborSavings + itReduction + productivityGain) / 1000) * 1000;
    },
    implementationCost: 85000,
  },
  {
    id: "automation",
    label: "Automation ROI",
    fields: [
      { label: "Repetitive Tasks / Day", name: "tasks", min: 10, max: 10000, default: 500, unit: "" },
      { label: "Average Minutes per Task", name: "mins", min: 1, max: 60, default: 8, unit: "min" },
      { label: "Staff Hourly Rate", name: "rate", min: 5, max: 150, default: 20, unit: "$" },
      { label: "Error Rate (% rework)", name: "errors", min: 0, max: 50, default: 8, unit: "%" },
    ],
    calculate: (vals: Record<string, number>) => {
      const laborSavings = vals.tasks * (vals.mins / 60) * vals.rate * 250 * 0.8;
      const errorSavings = vals.tasks * (vals.errors / 100) * vals.rate * 0.5 * 250;
      return Math.round((laborSavings + errorSavings) / 1000) * 1000;
    },
    implementationCost: 45000,
  },
  {
    id: "ai",
    label: "AI ROI",
    fields: [
      { label: "Decision-making Tasks / Month", name: "decisions", min: 100, max: 100000, default: 5000, unit: "" },
      { label: "Average Decision Value ($)", name: "decisionValue", min: 10, max: 100000, default: 500, unit: "$" },
      { label: "Current Decision Accuracy (%)", name: "accuracy", min: 50, max: 100, default: 75, unit: "%" },
    ],
    calculate: (vals: Record<string, number>) => {
      const accuracyGain = (0.95 - vals.accuracy / 100);
      const annualGain = vals.decisions * 12 * vals.decisionValue * accuracyGain;
      return Math.round(annualGain / 1000) * 1000;
    },
    implementationCost: 120000,
  },
];

export default function ROICalculatorPage() {
  const [activeCalc, setActiveCalc] = useState(calculators[0].id);
  const [values, setValues] = useState<Record<string, Record<string, number>>>({});
  const [result, setResult] = useState<number | null>(null);

  const calc = calculators.find((c) => c.id === activeCalc)!;
  const currentVals = values[activeCalc] || {};
  const getVal = (name: string) => currentVals[name] ?? calc.fields.find((f) => f.name === name)?.default ?? 0;

  const calculate = () => {
    const finalVals: Record<string, number> = {};
    calc.fields.forEach((f) => { finalVals[f.name] = getVal(f.name); });
    setResult(calc.calculate(finalVals));
  };

  return (
    <div className="aether-theme">
      {/* Header */}
      <section style={{ paddingTop: "150px", paddingBottom: "60px" }}>
        <div className="container">
          <FadeInUp>
            <div className="aether-hero-meta">Investment Modeling</div>
            <h1 className="aether-display-lg" style={{ marginBottom: "28px" }}>
              Calibration
            </h1>
            
            {/* Metadata Row inspired by the Aether screenshot */}
            <div className="aether-hero-badge-row">
              {/* Left: Avatar Stack */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div className="aether-label-cap">CALIBRATION ENGINE</div>
                  <div className="aether-meta-text">Direct Output Predictor</div>
                </div>
              </div>

              {/* Center Description */}
              <p style={{ flex: 1, minWidth: "260px", fontSize: "14px", lineHeight: "1.6", margin: 0, fontFamily: "var(--font-playfair)" }}>
                Model your technology investments with calibrated variables to predict cost-reductions, error decreases, and efficiency ratios.
              </p>

              {/* Right description */}
              <div className="aether-badge-desc" style={{ fontFamily: "var(--font-jakarta)" }}>
                Estimating Long-term System ROI with Full Mathematical Consistency
              </div>
            </div>
          </FadeInUp>

          {/* Large Rounded Page Image */}
          <FadeInUp delay={0.08}>
            <div style={{ position: "relative", width: "100%", height: "480px", borderRadius: "32px", overflow: "hidden", marginTop: "40px", border: "1px solid rgba(6, 28, 21, 0.08)", boxShadow: "0 20px 40px rgba(6, 28, 21, 0.06)" }}>
              <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop" alt="Calibrated ROI modeling dashboard" fill sizes="(max-width: 768px) 100vw, 1280px" style={{ objectFit: "cover" }} priority />
            </div>
          </FadeInUp>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          {/* Calculator tabs */}
          <FadeInUp style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "48px" }}>
            {calculators.map((c) => (
              <button
                key={c.id}
                onClick={() => { setActiveCalc(c.id); setResult(null); }}
                className={`aether-theme-filter-btn ${activeCalc === c.id ? "active" : ""}`}
                style={{ padding: "11px 24px", borderRadius: "100px", fontFamily: "var(--font-jakarta)", fontSize: "14px", cursor: "pointer" }}
              >
                {c.label}
              </button>
            ))}
          </FadeInUp>

          <div className="grid-responsive-2" style={{ gap: "48px", alignItems: "start" }}>
            {/* Inputs */}
            <FadeInUp>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCalc}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="aether-card"
                  style={{ padding: "40px" }}
                >
                  <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "32px" }}>{calc.label} Calculator</h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    {calc.fields.map((field) => (
                      <div key={field.name}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                          <label className="form-label" style={{ fontWeight: 600 }}>{field.label}</label>
                          <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--text)" }}>
                            {field.unit}{Number(getVal(field.name)).toLocaleString()}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={field.min}
                          max={field.max}
                          value={getVal(field.name)}
                          onChange={(e) => setValues({ ...values, [activeCalc]: { ...currentVals, [field.name]: Number(e.target.value) } })}
                          style={{ width: "100%", accentColor: "var(--accent)" }}
                        />
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                          <span>{field.unit}{field.min.toLocaleString()}</span>
                          <span>{field.unit}{field.max.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={calculate} className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center", marginTop: "32px" }}>
                    Calculate ROI <ArrowRight size={18} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </FadeInUp>

            {/* Result */}
            <FadeInUp delay={0.1}>
              <AnimatePresence>
                {result !== null ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="aether-card"
                    style={{ padding: "40px" }}
                  >
                    <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#7AA897", marginBottom: "16px" }}>
                      Estimated Annual Savings
                    </div>
                    <div className="aether-roi-result-value" style={{ fontSize: "clamp(48px, 6vw, 72px)", fontWeight: 600, letterSpacing: "-0.04em", marginBottom: "8px" }}>
                      $<CountUp target={result} />
                    </div>
                    <div style={{ fontSize: "16px", color: "var(--text-muted)", marginBottom: "32px" }}>
                      vs. est. implementation cost of ${calc.implementationCost.toLocaleString()}
                    </div>
                    <div className="aether-roi-result-box" style={{ padding: "24px", marginBottom: "24px" }}>
                      <div style={{ fontSize: "20px", fontWeight: 600, marginBottom: "4px", color: "var(--text)" }}>
                        {(result / calc.implementationCost).toFixed(1)}x ROI
                      </div>
                      <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                        Payback in ~{Math.ceil(12 / (result / calc.implementationCost))} months
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <Link href="/contact" className="btn btn-primary" style={{ flex: 1, justifyContent: "center", padding: "10px 24px" }}>
                        Discuss Results <ArrowRight size={15} />
                      </Link>
                      <button className="btn" style={{ gap: "6px", flex: 1, justifyContent: "center", padding: "10px 24px" }}>
                        <Download size={15} /> PDF
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="aether-card" style={{ padding: "48px", textAlign: "center" }}>
                    <div style={{ fontSize: "64px", marginBottom: "20px" }}>📊</div>
                    <h3 style={{ fontSize: "22px", fontWeight: 600, marginBottom: "12px" }}>Adjust inputs and calculate</h3>
                    <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7 }}>
                      Your customized ROI estimate will appear here based on your organization&apos;s parameters.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  );
}
