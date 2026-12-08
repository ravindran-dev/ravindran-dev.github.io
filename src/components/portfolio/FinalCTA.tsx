"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  buildGmailComposeUrl,
  getContactApiEndpoint,
  sendContactMessage,
} from "@/lib/contactDelivery";

export function FinalCTA() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setError(null);

    const hasDirectBackend =
      Boolean(getContactApiEndpoint()) ||
      Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) ||
      Boolean(process.env.NEXT_PUBLIC_FORMSPREE_ID);

    if (!hasDirectBackend) {
      const gmailUrl = buildGmailComposeUrl({
        email,
        subject: `Portfolio Inquiry from ${email}`,
        message: `Hi Ravindran,\n\nI saw your portfolio and would like to connect.\n\nMy Email: ${email}`,
      });
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      setSubmitted(true);
      return;
    }

    setLoading(true);
    try {
      await sendContactMessage({
        email,
        subject: `Portfolio Quick Connect from ${email}`,
        message: `Quick connect request submitted from the home page by ${email}.`,
      });
      setSubmitted(true);
      setEmail("");
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Relay timed out — open Gmail or the contact form below."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-[#ffe17c] text-[#171e19] p-6 sm:p-12 lg:p-16 my-10 sm:my-16 shadow-2xl"
    >
      {/* Background Decorative Element: Massive 'Anton' text overlay with 10% opacity */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-10">
        <span className="font-display text-[14vw] tracking-tighter uppercase whitespace-nowrap text-[#171e19]">
          SYSTEMS · AI · RUNTIMES
        </span>
      </div>

      {/* Centralized Stack */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
        <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#171e19] text-white text-[10px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest font-bold mx-auto">
          <span className="w-2 h-2 rounded-full bg-[#ffe17c] animate-pulse" />
          <span>OPEN FOR SDE &amp; SYSTEMS OPPORTUNITIES</span>
        </div>

        <h2 className="font-display text-3xl sm:text-6xl lg:text-8xl uppercase leading-[0.95] sm:leading-[0.9] text-[#171e19] break-words">
          LET&apos;S BUILD SOMETHING RELENTLESS.
        </h2>

        <p className="font-sans font-medium text-sm sm:text-xl text-[#171e19]/85 max-w-xl mx-auto leading-relaxed">
          Ready to deploy low-level systems, edge AI inference pipelines, and mission-critical software.
        </p>

        {/* Direct Email Connect Form */}
        {submitted ? (
          <div className="pt-2 max-w-lg mx-auto">
            <div className="p-4 rounded-2xl bg-[#171e19] text-white flex items-center justify-between gap-3 shadow-xl">
              <div className="flex items-center gap-2.5 text-left">
                <Check className="w-5 h-5 text-[#ffe17c] shrink-0" />
                <span className="text-xs sm:text-sm font-sans">
                  Inquiry delivered directly to <strong>{PERSONAL_INFO.email}</strong>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-mono font-bold text-[#ffe17c] hover:underline shrink-0"
              >
                Send another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-2 max-w-lg mx-auto space-y-2.5">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to connect..."
                required
                className="flex-1 px-5 py-3.5 rounded-xl border-2 border-[#171e19]/25 bg-white/95 text-[#171e19] placeholder:text-[#171e19]/50 text-sm font-sans outline-none focus:border-[#171e19] transition-colors shadow-inner"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#171e19] hover:bg-black disabled:opacity-70 text-white font-display text-base uppercase tracking-wider shadow-xl transition-all duration-300 hover:scale-105 shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <span>GET IN TOUCH</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#171e19] bg-white/85 px-4 py-2 rounded-xl border border-[#171e19]/20">
                <span>{error}</span>
                <a
                  href={buildGmailComposeUrl({
                    email,
                    subject: "Portfolio Inquiry",
                    message: `Hi Ravindran,\n\nI would like to connect.\n\nMy Email: ${email}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-2"
                >
                  Open Gmail →
                </a>
                <Link
                  href={`/contact${email ? `?email=${encodeURIComponent(email)}` : ""}`}
                  className="font-bold underline underline-offset-2"
                >
                  Open Contact Form →
                </Link>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-[#171e19]/80">
              <Link
                href={`/contact${email ? `?email=${encodeURIComponent(email)}` : ""}`}
                className="inline-flex items-center gap-1 font-bold hover:underline underline-offset-4"
              >
                <Mail size={12} />
                <span>Or send a full message on /contact</span>
              </Link>
            </div>
          </form>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-[#171e19]/80 font-bold uppercase">
          <span>• CIT (9.24 CGPA)</span>
          <span>• LeetCode Knight (2085)</span>
          <span>• Amazon AWS s2n-tls</span>
        </div>
      </div>
    </motion.section>
  );
}
