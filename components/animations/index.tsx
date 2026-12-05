"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// Shared IntersectionObserver for all FadeInUp elements (zero per-card JS animation loops)
let sharedObserver: IntersectionObserver | null = null;
function getFadeObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "160px 0px 160px 0px", threshold: 0.01 }
    );
  }
  return sharedObserver;
}

// ── FadeInUp ───────────────────────────────────────
interface FadeInUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function FadeInUp({ children, delay = 0, className, style }: FadeInUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 160) {
      el.classList.add("is-visible");
      return;
    }

    const obs = getFadeObserver();
    if (!obs) {
      el.classList.add("is-visible");
      return;
    }
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={className ? `fade-in-up ${className}` : "fade-in-up"}
      style={delay ? { ...style, transitionDelay: `${Math.min(delay, 0.16)}s` } : style}
    >
      {children}
    </div>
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
  const inView = useInView(ref, { once: true, margin: "80px 0px 80px 0px" });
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
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p ref={ref} className={className} style={{ ...style, overflow: "hidden" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", marginRight: "0.25em" }}
          initial={{ opacity: 0, y: 14 }}
          animate={animated ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.4,
            delay: Math.min(i * 0.03, 0.25),
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

