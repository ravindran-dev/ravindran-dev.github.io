import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({
  children,
  className,
  hoverable = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-none border-2 border-[#171e19]/25 dark:border-[#b7c6c2]/25 bg-white dark:bg-[#202a24] p-6 text-foreground shadow-[4px_4px_0_0_rgba(23,30,25,0.85)] dark:shadow-[4px_4px_0_0_#0a0e0b] transition-all duration-150 ease-brutalist",
        hoverable &&
          "hover:border-[#ffe17c] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_rgba(23,30,25,0.9)] dark:hover:shadow-[6px_6px_0_0_#0a0e0b]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
