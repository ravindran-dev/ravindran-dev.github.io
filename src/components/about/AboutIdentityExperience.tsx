"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { PortraitStage } from "./PortraitStage";
import { EditorialNode } from "./EditorialNode";
import { SpatialConnectors } from "./SpatialConnectors";

const EXPERTISE_TAGS = [
  "C / C++",
  "Rust",
  "Python",
  "TypeScript",
  "Linux / eBPF",
  "PyTorch & TensorRT",
  "Computer Vision",
  "Systems Programming",
];

const CURRENT_INTERESTS = [
  { label: "Computer Vision", detail: "Sub-1 GFLOP anchor-free detection" },
  { label: "Edge AI", detail: "TensorRT INT8 & TFLite quantization" },
  { label: "Systems Engineering", detail: "Aya eBPF, evdev & Rust sandboxing" },
  { label: "Developer Tools", detail: "LocalMind, Archon & Keynix" },
];

const SELECTED_MILESTONES = [
  { metric: "2085", label: "LeetCode Knight (Top 1.5%)" },
  { metric: "AWS", label: "s2n-tls Open Source Contributor" },
  { metric: "3x", label: "Hackathon Winner (Ti Forge, ServiceNow, AI)" },
  { metric: "2605", label: "ICPC 2025 Preliminary Global Rank" },
];

/**
 * Cinematic spatial About page centered on the user's real portrait (/photo.png),
 * with 6 asymmetric floating editorial nodes orbiting the centerpiece on desktop
 * and an intentional vertical editorial flow on tablet and mobile.
 */
export function AboutIdentityExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const foregroundX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const foregroundY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  /* Reusable node content blocks so desktop, tablet, and mobile share 100% authentic data */
  const identityNode = (
    <EditorialNode
      index="01"
      eyebrow="IDENTITY // CHENNAI"
      title="AI/ML & Systems"
      delay={0.15}
      floatDuration={7.5}
      floatOffset={4}
    >
      <p>
        Computer Science undergraduate at{" "}
        <span className="font-semibold text-foreground">
          Chennai Institute of Technology
        </span>{" "}
        specializing in AI/ML, Edge inference, and low-level Linux runtimes.
      </p>
      <div className="mt-2.5 pt-2 border-t border-[#171e19]/15 dark:border-[#b7c6c2]/15 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-[#171e19]/75 dark:text-[#b7c6c2]/85">
        <span>13.0827° N, 80.2707° E</span>
        <span className="text-[#d97706] dark:text-[#ffe17c]">•</span>
        <span>{PERSONAL_INFO.education.period}</span>
      </div>
    </EditorialNode>
  );

  const expertiseNode = (
    <EditorialNode
      index="02"
      eyebrow="CORE STACK"
      title="Technical Expertise"
      delay={0.25}
      floatDuration={8.2}
      floatOffset={3.5}
    >
      <div className="flex flex-wrap gap-1.5 pt-0.5">
        {EXPERTISE_TAGS.map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-1 rounded-lg border border-[#171e19]/12 dark:border-[#b7c6c2]/20 bg-[#f8f9fa] dark:bg-[#171e19]/80 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-[#ffe17c]"
          >
            {skill}
          </span>
        ))}
      </div>
    </EditorialNode>
  );

  const philosophyNode = (
    <EditorialNode
      index="03"
      eyebrow="PHILOSOPHY"
      title="Hardware to Application"
      delay={0.35}
      floatDuration={7.8}
      floatOffset={4}
    >
      <p className="italic text-[#171e19]/85 dark:text-[#e2ece9]">
        &ldquo;Building practical software by exploring systems from the hardware boundary to the application layer.&rdquo;
      </p>
      <p className="mt-2 text-[11px] text-[#171e19]/65 dark:text-[#b7c6c2]/80">
        Deterministic latency, strict compute budgets, and local-first execution without cloud assumptions.
      </p>
    </EditorialNode>
  );

  const interestsNode = (
    <EditorialNode
      index="04"
      eyebrow="CURRENT FOCUS"
      title="Engineering Interests"
      delay={0.2}
      floatDuration={7.2}
      floatOffset={4}
      align="right"
    >
      <ul className="space-y-2">
        {CURRENT_INTERESTS.map((item) => (
          <li key={item.label} className="leading-snug">
            <span className="font-semibold text-foreground block">
              {item.label}
            </span>
            <span className="text-[11px] text-[#171e19]/65 dark:text-[#b7c6c2]/80">
              {item.detail}
            </span>
          </li>
        ))}
      </ul>
    </EditorialNode>
  );

  const achievementsNode = (
    <EditorialNode
      index="05"
      eyebrow="MILESTONES"
      title="Selected Recognition"
      delay={0.3}
      floatDuration={8.5}
      floatOffset={3.5}
      align="right"
    >
      <ul className="space-y-2">
        {SELECTED_MILESTONES.map((item) => (
          <li
            key={item.label}
            className="flex items-baseline justify-between lg:flex-row-reverse gap-3 border-b last:border-b-0 border-[#171e19]/10 dark:border-[#b7c6c2]/10 pb-1.5 last:pb-0"
          >
            <span className="font-display text-base text-[#171e19] dark:text-[#ffe17c] tracking-wide shrink-0">
              {item.metric}
            </span>
            <span className="text-[11px] text-[#171e19]/80 dark:text-[#b7c6c2]">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </EditorialNode>
  );

  const linksNode = (
    <EditorialNode
      index="06"
      eyebrow="CHANNELS"
      title="Connect & Code"
      delay={0.4}
      floatDuration={7.6}
      floatOffset={4}
      align="right"
    >
      <div className="flex flex-wrap lg:justify-end gap-1.5 sm:gap-2 pt-0.5">
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-lg border border-[#171e19]/15 dark:border-[#b7c6c2]/20 bg-[#f8f9fa] dark:bg-[#171e19]/80 hover:border-[#171e19]/40 dark:hover:border-[#ffe17c] text-[#171e19] dark:text-white font-mono text-[11px] font-semibold transition-colors"
        >
          <Github size={12} className="text-[#171e19] dark:text-[#ffe17c]" />
          <span>GitHub</span>
          <ArrowUpRight size={11} className="opacity-65" />
        </a>
        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-lg border border-[#171e19]/15 dark:border-[#b7c6c2]/20 bg-[#f8f9fa] dark:bg-[#171e19]/80 hover:border-[#171e19]/40 dark:hover:border-[#ffe17c] text-[#171e19] dark:text-white font-mono text-[11px] font-semibold transition-colors"
        >
          <Linkedin size={12} className="text-[#171e19] dark:text-[#ffe17c]" />
          <span>LinkedIn</span>
          <ArrowUpRight size={11} className="opacity-65" />
        </a>
        <a
          href={PERSONAL_INFO.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-lg border border-[#171e19]/15 dark:border-[#b7c6c2]/20 bg-[#f8f9fa] dark:bg-[#171e19]/80 hover:border-[#171e19]/40 dark:hover:border-[#ffe17c] text-[#171e19] dark:text-white font-mono text-[11px] font-semibold transition-colors"
        >
          <Code2 size={12} className="text-[#171e19] dark:text-[#ffe17c]" />
          <span>LeetCode</span>
          <ArrowUpRight size={11} className="opacity-65" />
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-lg bg-[#ffe17c] hover:bg-[#f5d45d] border border-[#171e19]/15 dark:border-transparent text-[#171e19] font-mono text-[11px] font-bold transition-colors"
        >
          <Mail size={12} />
          <span>Contact</span>
        </Link>
      </div>
      <p className="mt-2 font-mono text-[10px] text-[#171e19]/75 dark:text-[#b7c6c2]/80 truncate">
        {PERSONAL_INFO.email}
      </p>
    </EditorialNode>
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-white dark:bg-[#171e19] text-foreground"
    >
      {/* Subtle 40px Grid + Film Grain Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Ambient Top & Center Studio Radial Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,225,124,0.12)_0%,transparent_65%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,225,124,0.08)_0%,transparent_65%)] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-10 pb-12 sm:pb-20">
        {/* Minimal Editorial Top Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { y: -6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between gap-2 pb-4 sm:pb-8"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 rounded-full border border-[#171e19]/15 dark:border-[#b7c6c2]/20 bg-white/90 dark:bg-[#202a24]/85 backdrop-blur-md text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#171e19] dark:text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-[#eab308] dark:bg-[#ffe17c] animate-pulse" />
            <span className="sm:hidden">ABOUT // DOSSIER</span>
            <span className="hidden sm:inline">ABOUT // PERSONAL DOSSIER</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-[#171e19]/15 dark:border-[#b7c6c2]/20 bg-white/90 dark:bg-[#202a24]/85 hover:border-[#171e19]/40 dark:hover:border-[#ffe17c] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#171e19] dark:text-white transition-colors"
            >
              <FileText size={11} className="text-[#171e19] dark:text-[#ffe17c]" />
              <span>Resume PDF</span>
            </a>
            <a
              href={PERSONAL_INFO.terminalPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#171e19]/15 dark:border-[#ffe17c]/30 bg-white/90 dark:bg-[#202a24]/85 hover:border-[#171e19]/40 dark:hover:border-[#ffe17c] font-mono text-[10px] font-bold uppercase tracking-wider text-[#171e19] dark:text-[#ffe17c] transition-colors"
            >
              <Terminal size={12} className="text-[#171e19] dark:text-[#ffe17c]" />
              <span>CLI Edition</span>
            </a>
          </div>
        </motion.div>

        {/* DESKTOP SPATIAL COMPOSITION (lg+): Central Portrait Orbited by 6 Asymmetric Editorial Nodes */}
        <div className="hidden lg:block relative min-h-[650px] py-4">
          <SpatialConnectors />

          <div className="relative z-10 grid grid-cols-[minmax(250px,310px)_1fr_minmax(250px,310px)] xl:grid-cols-[320px_1fr_320px] items-center gap-6 xl:gap-10">
            {/* LEFT ORBIT COLUMN */}
            <div className="space-y-8 xl:space-y-10 relative z-20">
              <div className="-translate-y-3 translate-x-2">{identityNode}</div>
              <div className="translate-x-4">{expertiseNode}</div>
              <div className="translate-y-3 translate-x-2">{philosophyNode}</div>
            </div>

            {/* CENTER FOCAL POINT: FRAMELESS LAYERED PORTRAIT */}
            <div className="flex flex-col items-center justify-center py-2 relative z-10">
              <PortraitStage
                rotateX={rotateX}
                rotateY={rotateY}
                glowX={glowX}
                glowY={glowY}
                foregroundX={foregroundX}
                foregroundY={foregroundY}
              />
            </div>

            {/* RIGHT ORBIT COLUMN */}
            <div className="space-y-8 xl:space-y-10 relative z-20">
              <div className="-translate-y-3 -translate-x-2">{interestsNode}</div>
              <div className="-translate-x-4">{achievementsNode}</div>
              <div className="translate-y-3 -translate-x-2">{linksNode}</div>
            </div>
          </div>
        </div>

        {/* TABLET & MOBILE COMPOSITION (< lg): Portrait First, Followed by Editorial Sequence */}
        <div className="lg:hidden space-y-6 sm:space-y-9">
          {/* Portrait as First Major Visual Element */}
          <div className="flex justify-center pt-1 pb-1">
            <PortraitStage />
          </div>

          {/* 2-Column Editorial Grid on Tablet (md), Compact Vertical Stack on Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
            {identityNode}
            {interestsNode}
            {expertiseNode}
            {achievementsNode}
            {philosophyNode}
            {linksNode}
          </div>
        </div>

        {/* Minimal Editorial Colophon & Next Route Bar */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-[#171e19]/15 dark:border-[#b7c6c2]/15 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5 text-[11px] sm:text-xs font-mono text-[#171e19]/75 dark:text-[#b7c6c2]">
            <Cpu size={14} className="text-[#171e19] dark:text-[#ffe17c] shrink-0" />
            <span>
              Built products: LocalMind · Archon · Keynix · MicroDet · Machine Guard
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#171e19]/15 dark:border-[#b7c6c2]/20 hover:border-[#ffe17c] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
            >
              <span>Projects</span>
            </Link>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ffe17c] hover:bg-[#f5d45d] text-[#171e19] text-xs font-mono font-bold uppercase tracking-wider shadow-xs transition-transform hover:scale-[1.02]"
            >
              <span>Experience</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
