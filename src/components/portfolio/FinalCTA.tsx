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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-none border-2 border-[#171e19] bg-[#ffe17c] text-[#171e19] p-6 sm:p-12 lg:p-16 my-10 sm:my-16 shadow-[8px_8px_0_0_#171e19] dark:shadow-[8px_8px_0_0_#0a0e0b]"
    >
      {/* Background Decorative Element: Massive pixel text overlay with 10% opacity */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-10">
        <span className="font-display text-[13vw] tracking-tighter uppercase whitespace-nowrap text-[#171e19]">
          SYSTEMS · AI · RUNTIMES
        </span>
      </div>

      {/* Centralized Stack */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
        <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-none border-2 border-[#171e19] bg-[#171e19] text-white text-[10px] font-pixel uppercase tracking-wider font-bold mx-auto shadow-[3px_3px_0_0_rgba(23,30,25,0.35)]">
          <span className="w-2 h-2 rounded-none bg-[#ffe17c] animate-pulse" />
          <span>OPEN FOR SDE &amp; SYSTEMS OPPORTUNITIES</span>
        </div>

        <h2 className="font-display text-3xl sm:text-6xl lg:text-8xl uppercase leading-[0.95] sm:leading-[0.9] text-[#171e19] break-words">
          LET&apos;S BUILD SOMETHING RELENTLESS.
        </h2>

        <p className="font-sans font-medium text-sm sm:text-lg text-[#171e19]/85 max-w-xl mx-auto leading-relaxed">
          Ready to deploy low-level systems, edge AI inference pipelines, and mission-critical software.
        </p>

        {/* Direct Email Connect Form */}
        {submitted ? (
          <div className="pt-2 max-w-lg mx-auto">
            <div className="p-4 rounded-none border-2 border-[#171e19] bg-[#171e19] text-white flex items-center justify-between gap-3 shadow-[4px_4px_0_0_rgba(23,30,25,0.4)]">
              <div className="flex items-center gap-2.5 text-left">
                <Check className="w-5 h-5 text-[#ffe17c] shrink-0" />
                <span className="text-xs sm:text-sm font-sans">
                  Inquiry delivered directly to <strong>{PERSONAL_INFO.email}</strong>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-pixel font-bold text-[#ffe17c] hover:underline shrink-0"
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
                className="flex-1 px-4 py-3.5 rounded-none border-2 border-[#171e19] bg-white text-[#171e19] placeholder:text-[#171e19]/50 text-sm font-mono outline-none focus:bg-[#fffdf0] transition-colors shadow-[3px_3px_0_0_rgba(23,30,25,0.3)]"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-none border-2 border-[#171e19] bg-[#171e19] hover:bg-[#272727] disabled:opacity-70 text-[#ffe17c] font-pixel text-xs uppercase tracking-wider shadow-[4px_4px_0_0_rgba(23,30,25,0.45)] transition-transform hover:translate-x-0.5 hover:translate-y-0.5 shrink-0"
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
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#171e19] bg-white px-4 py-2 rounded-none border-2 border-[#171e19]">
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

            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-[#171e19]/85">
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

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-pixel text-[#171e19]/85 font-bold uppercase">
          <span>[CIT 9.24 CGPA]</span>
          <span>[LEETCODE KNIGHT 2085]</span>
          <span>[AWS s2n-tls]</span>
        </div>
      </div>
    </motion.section>
  );
}
