"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Delicate architectural SVG hairline connectors linking the central portrait
 * to the 6 surrounding editorial nodes on desktop viewports.
 */
export function SpatialConnectors() {
  const prefersReducedMotion = useReducedMotion();

  const paths = [
    // Top-left to portrait upper-left
    "M 275 115 L 355 115 L 405 175",
    // Middle-left to portrait center-left
    "M 265 320 L 385 320",
    // Bottom-left to portrait lower-left
    "M 275 535 L 355 535 L 405 475",
    // Top-right to portrait upper-right
    "M 925 115 L 845 115 L 795 175",
    // Middle-right to portrait center-right
    "M 935 320 L 815 320",
    // Bottom-right to portrait lower-right
    "M 925 535 L 845 535 L 795 475",
  ];

  const endpoints = [
    { cx: 405, cy: 175 },
    { cx: 385, cy: 320 },
    { cx: 405, cy: 475 },
    { cx: 795, cy: 175 },
    { cx: 815, cy: 320 },
    { cx: 795, cy: 475 },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 650"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full z-0"
    >
      {/* Crisp Pixel Bounding Box Around Center */}
      <motion.rect
        x="365"
        y="90"
        width="470"
        height="470"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        className="text-[#171e19]/15 dark:text-[#b7c6c2]/20"
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {paths.map((d, idx) => (
        <motion.path
          key={idx}
          d={d}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
          className="text-[#171e19]/25 dark:text-[#b7c6c2]/30"
          initial={false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.2 + idx * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}

      {endpoints.map((pt, idx) => (
        <motion.rect
          key={idx}
          x={pt.cx - 3.5}
          y={pt.cy - 3.5}
          width="7"
          height="7"
          className="fill-[#eab308] dark:fill-[#ffe17c] stroke-[#171e19]/40 dark:stroke-none"
          strokeWidth="1"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + idx * 0.05, duration: 0.3 }}
        />
      ))}
    </svg>
  );
}
