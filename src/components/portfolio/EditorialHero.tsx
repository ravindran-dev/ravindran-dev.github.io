"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function EditorialHero() {
  const [copied, setCopied] = useState(false);
  const quickCommand = "curl -sSL https://raw.githubusercontent.com/ravindran-dev/localmind/main/install.sh | bash";

  const handleCopy = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(quickCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const conciseSummary =
    "CS @ Chennai Institute of Technology · Engineering sub-1 GFLOP Edge AI models, low-level Linux kernel interception, and offline agent runtimes.";

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative w-full pt-4 pb-10 sm:pt-8 sm:pb-14 text-center overflow-visible"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        {/* Pixel Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08, duration: 0.3 }}
          className="inline-flex items-center gap-2.5 px-3 sm:px-4 py-1.5 rounded-none border-2 border-[#171e19]/25 dark:border-[#ffe17c]/50 bg-white dark:bg-[#202a24] shadow-[3px_3px_0_0_var(--pixel-shadow)] mx-auto"
        >
          <span className="w-2 h-2 rounded-none bg-[#ffe17c] animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-pixel font-bold tracking-wider uppercase text-foreground">
            AVAILABLE FOR SDE &amp; SYSTEMS ROLES
          </span>
        </motion.div>

        {/* Headline: Crisp Pixel Display with solid stepped yellow pixel highlight block */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] uppercase text-foreground leading-[0.95] sm:leading-[0.92] tracking-tight break-words"
        >
          BUILDING HIGH-PERFORMANCE LOW-LEVEL{" "}
          <span className="relative inline-block px-2 sm:px-3 mx-0.5 sm:mx-1 mt-1 sm:mt-0">
            <span className="absolute inset-0 bg-[#ffe17c] border-2 border-[#171e19] shadow-[4px_4px_0_0_#171e19] dark:shadow-[4px_4px_0_0_#0a0e0b] -z-10" />
            <span className="text-[#171e19]">SYSTEMS.</span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="font-sans font-medium text-sm sm:text-base md:text-lg text-[#171e19]/75 dark:text-[#b7c6c2] max-w-2xl mx-auto leading-relaxed pt-1"
        >
          {conciseSummary}
          <span className="pixel-cursor ml-1.5" aria-hidden="true" />
        </motion.p>

        {/* Command Input & Pixel Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.45 }}
          className="pt-2 max-w-2xl mx-auto"
        >
          <div className="pixel-corners flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 p-2 rounded-none border-2 border-[#171e19]/30 dark:border-[#b7c6c2]/30 bg-white dark:bg-[#202a24] shadow-[5px_5px_0_0_var(--pixel-shadow)]">
            <div className="flex-1 w-full flex items-center gap-2.5 px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs overflow-hidden bg-[#f8f9fa] dark:bg-[#171e19] border border-[#171e19]/15 dark:border-[#b7c6c2]/15">
              <Terminal size={15} className="text-[#171e19] dark:text-[#ffe17c] shrink-0" />
              <input
                type="text"
                readOnly
                value={quickCommand}
                onClick={handleCopy}
                className="w-full bg-transparent font-mono text-xs text-[#171e19] dark:text-white outline-none select-all cursor-pointer truncate text-left font-semibold"
                title="Click to copy quick-launch command"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 p-1.5 rounded-none hover:bg-black/5 dark:hover:bg-white/10 text-[#171e19]/80 dark:text-[#b7c6c2] hover:text-[#171e19] dark:hover:text-white transition-colors"
                title="Copy Command"
              >
                {copied ? <Check size={14} className="text-[#ffe17c]" /> : <Copy size={14} />}
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 pixel-btn-primary font-pixel text-xs sm:text-sm uppercase tracking-wider font-bold shrink-0"
            >
              <span>{copied ? "COPIED" : "INITIALIZE"}</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="pt-3.5 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-mono">
            <span className="text-[#171e19]/80 dark:text-[#b7c6c2]">One-line install for local AI agent runtime</span>
            <span className="hidden sm:inline-block text-[#171e19]/30 dark:text-white/30">·</span>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#171e19] dark:text-[#ffe17c] hover:underline underline-offset-4 font-bold transition-colors"
            >
              View Full CV →
            </a>
          </div>
        </motion.div>

        {/* Pixel Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.45 }}
          className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto"
        >
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-5 rounded-none border-2 border-[#171e19]/20 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] text-left shadow-[4px_4px_0_0_var(--pixel-shadow)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#ffe17c]"
            >
              <span className="text-[9px] sm:text-[10px] font-pixel uppercase tracking-wider text-muted block">
                {stat.label}
              </span>
              <span className="font-display text-2xl sm:text-3xl text-foreground block my-1">
                {stat.value}
              </span>
              <p className="text-[11px] font-sans text-muted leading-tight">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
