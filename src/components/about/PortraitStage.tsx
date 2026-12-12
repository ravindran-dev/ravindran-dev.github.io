"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, MotionValue } from "framer-motion";
import { MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface PortraitStageProps {
  rotateX?: MotionValue<number>;
  rotateY?: MotionValue<number>;
  glowX?: MotionValue<number>;
  glowY?: MotionValue<number>;
  foregroundX?: MotionValue<number>;
  foregroundY?: MotionValue<number>;
}

/**
 * Frameless, background-free cinematic portrait centerpiece with multi-layer depth:
 * Layer 0: Studio radial spotlight + oversized watermark typography behind the subject
 * Layer 1: Transparent portrait cutout with silhouette drop-shadow & bottom-edge fade
 * Layer 2: Overlapping foreground identity lockup & telemetry pill with parallax depth
 */
export function PortraitStage({
  rotateX,
  rotateY,
  glowX,
  glowY,
  foregroundX,
  foregroundY,
}: PortraitStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { scale: 0.96, y: 12 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-center select-none w-[264px] h-[330px] sm:w-[360px] sm:h-[455px] lg:w-[400px] lg:h-[505px] xl:w-[435px] xl:h-[545px]"
      style={{ perspective: 1200 }}
    >
      {/* LAYER 0: Pixel Frame Accent Behind Cutout */}
      <motion.div
        style={
          prefersReducedMotion || !glowX || !glowY
            ? undefined
            : { x: glowX, y: glowY }
        }
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-6 rounded-none border-2 border-dashed border-[#ffe17c]/30 bg-[#ffe17c]/[0.04]"
      />

      {/* LAYER 0B: Oversized Architectural Typography Behind Subject's Shoulders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[20%] flex flex-col items-center justify-center overflow-visible z-0"
      >
        <span className="font-display text-[56px] sm:text-[86px] lg:text-[98px] xl:text-[108px] uppercase leading-[0.82] tracking-tight text-[#171e19]/[0.075] dark:text-white/[0.06] whitespace-nowrap">
          RAVINDRAN
        </span>
        <span className="font-pixel text-[9px] sm:text-xs uppercase tracking-[0.35em] text-[#171e19]/35 dark:text-[#ffe17c]/25 mt-2">
          SYSTEMS · EDGE AI
        </span>
      </div>

      {/* LAYER 1: Frameless Transparent Portrait Cutout */}
      <motion.div
        style={
          prefersReducedMotion || !rotateX || !rotateY
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative z-10 w-full h-full flex items-end justify-center"
      >
        <div
          className="relative w-full h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
          }}
        >
          <Image
            src="/photo.png"
            alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`}
            fill
            priority
            quality={95}
            sizes="(max-width: 640px) 300px, (max-width: 1024px) 370px, 440px"
            className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(23,30,25,0.22)] dark:drop-shadow-[0_24px_52px_rgba(0,0,0,0.72)] transition-transform duration-700 ease-out hover:scale-[1.018]"
          />
        </div>
      </motion.div>

      {/* LAYER 2: Overlapping Foreground Floating Pixel UI Elements */}
      <motion.div
        style={
          prefersReducedMotion || !foregroundX || !foregroundY
            ? undefined
            : { x: foregroundX, y: foregroundY }
        }
        className="pointer-events-none absolute inset-0 z-20"
      >
        {/* Upper-Left Floating Telemetry Tag */}
        <div className="absolute top-3 -left-2 sm:top-6 sm:-left-6 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-none bg-white dark:bg-[#202a24] border-2 border-[#171e19]/30 dark:border-[#b7c6c2]/30 shadow-[3px_3px_0_0_var(--pixel-shadow)] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-none bg-[#eab308] dark:bg-[#ffe17c] animate-pulse" />
          <span className="font-pixel text-[8px] sm:text-[9px] font-bold tracking-[0.12em] uppercase text-[#171e19] dark:text-white">
            PORTRAIT // 01
          </span>
        </div>

        {/* Upper-Right Floating Role Tag */}
        <div className="absolute top-9 -right-2 sm:top-14 sm:-right-6 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-none bg-[#171e19] dark:bg-[#ffe17c] text-white dark:text-[#171e19] border-2 border-[#171e19] dark:border-[#ffe17c] shadow-[3px_3px_0_0_var(--pixel-shadow)]">
          <span className="font-pixel text-[8px] sm:text-[9px] font-bold tracking-[0.12em] uppercase">
            SDE · AI/ML
          </span>
        </div>

        {/* Bottom Overlapping Identity Lockup */}
        <div className="absolute bottom-2 sm:bottom-5 left-1/2 -translate-x-1/2 w-[96%] flex items-end justify-between gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-none bg-white dark:bg-[#171e19] border-2 border-[#171e19]/30 dark:border-[#b7c6c2]/30 shadow-[5px_5px_0_0_var(--pixel-shadow)]">
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-3xl uppercase tracking-tight leading-none text-[#171e19] dark:text-white whitespace-nowrap">
              RAVINDRAN S<span className="text-[#d97706] dark:text-[#ffe17c]">.</span>
            </h1>
            <p className="font-mono text-[9px] sm:text-[10px] text-[#171e19]/80 dark:text-[#b7c6c2] tracking-wider uppercase mt-0.5 sm:mt-1 flex items-center gap-1 whitespace-nowrap">
              <MapPin size={10} className="text-[#d97706] dark:text-[#ffe17c] shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </p>
          </div>
          <span className="px-2 py-1 sm:px-2.5 rounded-none bg-[#ffe17c] text-[#171e19] border-2 border-[#171e19] font-pixel text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shrink-0 whitespace-nowrap">
            9.24 CGPA
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
