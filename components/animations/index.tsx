"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// ── FadeInUp ───────────────────────────────────────
interface FadeInUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function FadeInUp({ children, delay = 0, className, style }: FadeInUpProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (inView) {
      setAnimated(true);
    }
  }, [inView]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 1000); // 1-second fallback force show
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={animated ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── CountUp ────────────────────────────────────────
interface CountUpProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({ target, suffix = "", duration = 1800, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [counted, setCounted] = useState(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (inView) {
      setShouldAnimate(true);
    }
  }, [inView]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldAnimate(true);
    }, 1200); // 1.2-second fallback force show
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!shouldAnimate || counted) return;
    setCounted(true);
    let start = 0;
    const step = target / (duration / 16);
    const go = () => {
      start += step;
      if (start >= target) {
        if (ref.current) ref.current.textContent = target.toLocaleString() + suffix;
        return;
      }
      if (ref.current) ref.current.textContent = Math.floor(start).toLocaleString() + suffix;
      requestAnimationFrame(go);
    };
    go();
  }, [shouldAnimate, counted, target, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}

// ── WordReveal ─────────────────────────────────────
interface WordRevealProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function WordReveal({ text, className, style }: WordRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [animated, setAnimated] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    if (inView) {
      setAnimated(true);
    }
  }, [inView]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 1000); // 1-second fallback force show
    return () => clearTimeout(timer);
  }, []);

  return (
    <p ref={ref} className={className} style={{ ...style, overflow: "hidden" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", marginRight: "0.25em" }}
          initial={{ opacity: 0, y: 24 }}
          animate={animated ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.6,
            delay: i * 0.05,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

