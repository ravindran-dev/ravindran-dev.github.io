import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  badge,
  title,
  description,
  linkText,
  linkHref,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b-2 border-border",
        align === "center" && "md:items-center text-center mx-auto",
        className
      )}
    >
      <div className={cn("space-y-1.5", align === "center" && "max-w-2xl mx-auto")}>
        {badge && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none border-2 border-[#171e19]/25 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] shadow-[2px_2px_0_0_var(--pixel-shadow)] text-[10px] font-pixel font-bold tracking-widest uppercase">
            <span className="w-2 h-2 bg-[#ffe17c] animate-pulse" />
            <span>{badge}</span>
          </div>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase leading-[0.95] text-foreground mt-2">
          {title}
        </h2>
        {description && (
          <p className="text-xs sm:text-sm text-muted max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {linkText && linkHref && (
        <Link
          href={linkHref}
          className="inline-flex items-center gap-1.5 text-xs font-pixel uppercase text-foreground hover:text-[#ffe17c] hover:underline transition-colors shrink-0 group"
        >
          {linkText}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
