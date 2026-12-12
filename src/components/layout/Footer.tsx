import React from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Github, Linkedin, Mail, ArrowUpRight, Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-[#171e19]/20 dark:border-[#b7c6c2]/20 bg-surface-muted/50 dark:bg-[#171e19] py-12 text-muted text-sm">
      <div className="w-full max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
        {/* Terminal Portfolio Promo Banner in Footer */}
        <div className="p-4 sm:p-5 rounded-none border-2 border-[#171e19]/25 dark:border-[#ffe17c]/40 bg-[#ffe17c]/10 dark:bg-[#202a24] shadow-[4px_4px_0_0_var(--pixel-shadow)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-none border-2 border-[#171e19]/25 dark:border-[#ffe17c]/40 bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c] flex items-center justify-center shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-foreground font-heading">
                Prefer an interactive CLI &amp; Matrix shell?
              </p>
              <p className="text-xs text-muted">
                Explore the Linux Terminal edition built with Arch Linux aesthetics.
              </p>
            </div>
          </div>
          <a
            href={PERSONAL_INFO.terminalPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 pixel-btn-primary text-xs font-pixel font-bold shrink-0"
          >
            <span>Launch Linux Terminal</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Summary */}
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start font-pixel text-lg tracking-normal text-foreground">
              <span className="w-2.5 h-2.5 bg-[#ffe17c] border border-[#171e19] mr-2 inline-block" />
              <span>RAVINDRAN S</span>
              <span className="text-[#ffe17c]">.</span>
              <span className="text-xs font-mono text-muted font-normal ml-2">
                {PERSONAL_INFO.title}
              </span>
            </div>
            <p className="text-xs font-sans text-muted max-w-sm">
              Focused on high-performance low-level systems, local AI agent runtimes, and developer toolchains.
            </p>
          </div>

          {/* Page Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] font-pixel uppercase">
            <Link href="/" className="hover:text-[#ffe17c] transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-[#ffe17c] transition-colors">
              About
            </Link>
            <Link href="/experience" className="hover:text-[#ffe17c] transition-colors">
              Experience
            </Link>
            <Link href="/projects" className="hover:text-[#ffe17c] transition-colors">
              Projects
            </Link>
            <Link href="/products" className="hover:text-[#ffe17c] transition-colors">
              Products
            </Link>
            <Link href="/skills" className="hover:text-[#ffe17c] transition-colors">
              Skills
            </Link>
            <Link href="/achievements" className="hover:text-[#ffe17c] transition-colors">
              Achievements
            </Link>
            <Link href="/contact" className="hover:text-[#ffe17c] transition-colors">
              Contact
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none border-2 border-border bg-surface hover:border-[#ffe17c] hover:text-foreground transition-colors shadow-[2px_2px_0_0_var(--pixel-shadow)]"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-none border-2 border-border bg-surface hover:border-[#ffe17c] hover:text-foreground transition-colors shadow-[2px_2px_0_0_var(--pixel-shadow)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-none border-2 border-border bg-surface hover:border-[#ffe17c] hover:text-foreground transition-colors shadow-[2px_2px_0_0_var(--pixel-shadow)]"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t-2 border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted text-center sm:text-left">
          <p>© 2026 Ravindran S. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Built with Next.js, React, TypeScript &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
