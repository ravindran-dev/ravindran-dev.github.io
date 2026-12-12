"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  Github,
  Linkedin,
  FileText,
  ArrowUpRight,
  Terminal,
  Menu,
  X,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Products", href: "/products" },
  { label: "Skills", href: "/skills" },
  { label: "Achievements", href: "/achievements" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-150 border-b-2",
        scrolled
          ? "bg-white/95 dark:bg-[#171e19]/95 backdrop-blur-md border-[#171e19]/25 dark:border-[#b7c6c2]/25 shadow-[0_4px_0_0_var(--pixel-shadow)]"
          : "bg-white dark:bg-[#171e19] border-[#171e19]/20 dark:border-[#b7c6c2]/20"
      )}
    >
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto h-20 px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-3">
        {/* Pixel Brand Logo: [■] RAVINDRAN S. [SDE] */}
        <Link
          href="/"
          className="group flex items-center font-pixel text-base sm:text-xl lg:text-2xl uppercase tracking-tight text-foreground transition-transform hover:translate-x-0.5 shrink-0"
        >
          <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[#ffe17c] border-2 border-[#171e19] dark:border-[#ffe17c] mr-2.5 shrink-0 inline-block shadow-[2px_2px_0_0_var(--pixel-shadow)]" />
          <span>RAVINDRAN S</span><span className="text-[#ffe17c] leading-none">.</span>
          <span className="inline-flex items-center justify-center h-5 sm:h-6 px-2 rounded-none border-2 border-[#171e19]/25 dark:border-[#ffe17c]/50 bg-[#ffe17c]/15 text-[9px] sm:text-[10px] font-pixel font-bold text-[#171e19] dark:text-[#ffe17c] uppercase tracking-wider ml-2 shadow-[2px_2px_0_0_var(--pixel-shadow)]">
            SDE
          </span>
        </Link>

        {/* Center Nav Links with Crisp Pixel Hover / Active Indicators */}
        <nav
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden lg:flex items-center gap-1 p-1 rounded-none border-2 border-[#171e19]/20 dark:border-[#b7c6c2]/25 bg-[#f8f9fa] dark:bg-[#202a24] shadow-[3px_3px_0_0_var(--pixel-shadow)]"
          aria-label="Primary Navigation"
        >
          <LayoutGroup id="navbar-links-indicator">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const isHovered = hoveredHref === item.href;

              return (
                <motion.div
                  key={item.href}
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 1 }}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={cn(
                      "relative px-3.5 py-2 text-[11px] xl:text-xs font-pixel uppercase tracking-wide transition-colors duration-100 rounded-none select-none shrink-0 flex items-center gap-1.5",
                      isActive
                        ? "text-[#171e19] dark:text-[#ffe17c] font-bold"
                        : "text-[#171e19]/80 dark:text-[#b7c6c2] hover:text-[#171e19] dark:hover:text-white"
                    )}
                  >
                    {/* Pixel Hover Block */}
                    {isHovered && !isActive && (
                      <motion.div
                        layoutId="navbar-hover-bubble"
                        transition={{ duration: 0.12 }}
                        className="absolute inset-0 rounded-none bg-[#171e19]/10 dark:bg-white/10 -z-10"
                      />
                    )}

                    {/* Active Pixel Box */}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active-bubble"
                        transition={{ duration: 0.15 }}
                        className="absolute inset-0 rounded-none bg-white dark:bg-[#171e19] border-2 border-[#171e19] dark:border-[#ffe17c] shadow-[2px_2px_0_0_var(--pixel-shadow)] -z-10"
                      />
                    )}

                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-dot"
                        className="relative z-10 w-1.5 h-1.5 rounded-none bg-[#ffe17c] shrink-0"
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </LayoutGroup>
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* CLI Mode Badge */}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ y: 1 }}
            href={PERSONAL_INFO.terminalPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Interactive Linux Shell Edition"
            className="hidden xl:inline-flex items-center gap-2 px-3 py-2 text-[11px] font-pixel rounded-none border-2 border-[#171e19]/25 dark:border-[#ffe17c]/40 bg-white dark:bg-[#202a24] hover:border-[#ffe17c] hover:bg-[#ffe17c]/10 text-foreground dark:text-[#ffe17c] shadow-[3px_3px_0_0_var(--pixel-shadow)] font-bold transition-colors"
          >
            <span className="w-2 h-2 rounded-none bg-[#ffe17c] animate-pulse" />
            <Terminal size={14} className="text-[#171e19] dark:text-[#ffe17c]" />
            <span className="font-bold text-[10px] tracking-wider uppercase">CLI</span>
          </motion.a>

          {/* GitHub Symbol */}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ y: 1 }}
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub Profile"
            className="hidden md:inline-flex w-10 h-10 rounded-none border-2 border-[#171e19]/25 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] hover:border-[#ffe17c] hover:bg-[#ffe17c]/10 text-foreground hover:text-[#171e19] dark:hover:text-[#ffe17c] items-center justify-center transition-colors shadow-[3px_3px_0_0_var(--pixel-shadow)]"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </motion.a>

          {/* Resume Symbol */}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ y: 1 }}
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Download Resume (PDF)"
            className="hidden sm:inline-flex w-10 h-10 rounded-none border-2 border-[#171e19]/25 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] hover:border-[#ffe17c] hover:bg-[#ffe17c]/10 text-foreground hover:text-[#171e19] dark:hover:text-[#ffe17c] items-center justify-center transition-colors shadow-[3px_3px_0_0_var(--pixel-shadow)]"
            aria-label="Resume PDF"
          >
            <FileText size={18} />
          </motion.a>

          {/* LinkedIn Symbol */}
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ y: 1 }}
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn Profile"
            className="hidden sm:inline-flex w-10 h-10 rounded-none border-2 border-[#171e19]/25 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] hover:border-[#ffe17c] hover:bg-[#ffe17c]/10 text-foreground hover:text-[#171e19] dark:hover:text-[#ffe17c] items-center justify-center transition-colors shadow-[3px_3px_0_0_var(--pixel-shadow)]"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </motion.a>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Yellow Primary Pixel Button: RESUME ↗ */}
          <motion.a
            whileTap={{ scale: 0.97 }}
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 pixel-btn-primary font-pixel text-xs sm:text-sm uppercase tracking-wider font-bold shrink-0 group"
          >
            <span>RESUME</span>
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>

          {/* Mobile Menu Toggle Button */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-none border-2 border-[#171e19]/25 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] text-foreground hover:border-[#ffe17c] flex items-center justify-center shadow-[3px_3px_0_0_var(--pixel-shadow)] shrink-0"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t-2 border-border bg-white dark:bg-[#171e19] px-4 py-5 space-y-4 shadow-[0_6px_0_0_var(--pixel-shadow)] max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            {/* Terminal promo box */}
            <motion.a
              whileTap={{ scale: 0.98 }}
              href={PERSONAL_INFO.terminalPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-none border-2 border-[#171e19]/25 dark:border-[#ffe17c]/40 bg-surface-muted text-foreground transition-all hover:border-[#ffe17c] shadow-[3px_3px_0_0_var(--pixel-shadow)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-none border border-[#ffe17c]/50 bg-[#ffe17c]/20 flex items-center justify-center">
                  <Terminal size={17} className="text-[#171e19] dark:text-[#ffe17c]" />
                </div>
                <div>
                  <span className="font-display text-base uppercase tracking-wide block">Linux Terminal Edition</span>
                  <span className="text-[11px] font-mono text-muted">Interactive Arch Shell</span>
                </div>
              </div>
              <span className="text-[10px] font-pixel font-bold px-2.5 py-1 rounded-none border border-[#ffe17c]/50 bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c]">
                CLI →
              </span>
            </motion.a>

            {/* Mobile Nav Links */}
            <nav className="grid grid-cols-2 gap-2.5 pt-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02, duration: 0.15 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-none text-xs font-pixel uppercase tracking-wide transition-all select-none border-2",
                        isActive
                          ? "bg-[#ffe17c] text-[#171e19] border-[#171e19] shadow-[3px_3px_0_0_var(--pixel-shadow)] font-bold"
                          : "bg-surface-muted text-[#171e19] dark:text-[#b7c6c2] hover:text-[#171e19] dark:hover:text-white border-border hover:border-[#ffe17c] hover:bg-surface"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-none bg-[#171e19]" />}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Actions Row */}
            <div className="pt-3 border-t-2 border-border flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-none border-2 border-border text-foreground hover:border-[#ffe17c] hover:bg-[#ffe17c]/10 flex items-center justify-center transition-colors shadow-[2px_2px_0_0_var(--pixel-shadow)]"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-none border-2 border-border text-foreground hover:border-[#ffe17c] hover:bg-[#ffe17c]/10 flex items-center justify-center transition-colors shadow-[2px_2px_0_0_var(--pixel-shadow)]"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 pixel-btn-primary font-pixel text-xs uppercase tracking-wider font-bold"
              >
                <span>RESUME</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
