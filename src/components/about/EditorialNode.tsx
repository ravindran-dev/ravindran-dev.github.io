"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EditorialNodeProps {
  index: string;
  eyebrow: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  floatDuration?: number;
  floatOffset?: number;
  align?: "left" | "right";
}

/**
 * Floating translucent editorial metadata panel that orbits the central portrait.
 * Supports subtle ambient drift, scroll/mount reveal, and reduced-motion accessibility.
 */
export function EditorialNode({
  index,
  eyebrow,
  title,
  children,
  className,
  delay = 0.2,
  floatDuration = 7,
  floatOffset = 4,
  align = "left",
}: EditorialNodeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("group relative", className)}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -floatOffset, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay * 1.5,
              }
        }
        className={cn(
          "relative rounded-2xl border border-[#171e19]/15 dark:border-[#b7c6c2]/15",
          "bg-white/90 dark:bg-[#202a24]/80 backdrop-blur-md",
          "p-3.5 sm:p-5 transition-all duration-300",
          "hover:border-[#171e19]/35 dark:hover:border-[#ffe17c]/50",
          "shadow-[0_8px_26px_rgba(23,30,25,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.28)]",
          "hover:shadow-[0_14px_36px_rgba(23,30,25,0.1)] dark:hover:shadow-[0_16px_44px_rgba(0,0,0,0.45)]",
          align === "right" ? "lg:text-right" : "text-left"
        )}
      >
        {/* Top Accent Hairline on Hover */}
        <div
          className={cn(
            "pointer-events-none absolute top-0 left-5 right-5 h-px",
            "bg-gradient-to-r from-transparent via-[#eab308]/70 dark:via-[#ffe17c]/60 to-transparent",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          )}
        />

        {/* Index + Eyebrow */}
        <div
          className={cn(
            "flex items-center gap-2 mb-1.5 sm:mb-2.5",
            align === "right" ? "lg:justify-end" : "justify-start"
          )}
        >
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#171e19]/70 dark:text-[#ffe17c]/90">
            {index}
          </span>
          <span className="h-px w-4 bg-[#171e19]/25 dark:bg-[#b7c6c2]/30" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171e19]/80 dark:text-[#b7c6c2]">
            {eyebrow}
          </span>
        </div>

        {title && (
          <h2 className="font-display text-base sm:text-xl uppercase tracking-tight text-[#171e19] dark:text-white mb-1.5 sm:mb-2 leading-none">
            {title}
          </h2>
        )}

        <div className="text-xs sm:text-[13px] font-sans text-[#171e19]/85 dark:text-[#b7c6c2] leading-relaxed">
          {children}
        </div>
      </motion.div>
    </motion.article>
  );
}
