"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  getContactApiEndpoint,
  sendContactMessage,
} from "@/lib/contactDelivery";
import { PageWrapper } from "@/components/ui/PageWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import {
  Mail,
  Phone,
  ArrowUpRight,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  ArrowRight,
  ExternalLink,
  Terminal,
  Loader2,
  AlertCircle,
} from "lucide-react";

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefillEmail = params.get("email");
    if (prefillEmail) {
      setFormData((prev) => ({ ...prev, email: prefillEmail }));
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const mailtoFallbackHref = buildMailtoUrl(formData);
  const gmailFallbackHref = buildGmailComposeUrl(formData);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const hasDirectBackend =
      Boolean(getContactApiEndpoint()) ||
      Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) ||
      Boolean(process.env.NEXT_PUBLIC_FORMSPREE_ID);

    if (!hasDirectBackend) {
      window.open(gmailFallbackHref, "_blank", "noopener,noreferrer");
      setSuccess(true);
      return;
    }

    setLoading(true);
    try {
      await sendContactMessage(formData);
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err: unknown) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send message automatically. Send via Gmail or your email app below."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-10 sm:py-16 space-y-12">
      {/* Header */}
      <SectionHeader
        badge="Direct Inquiry"
        title="Get in Touch"
        description="Whether you have an SDE role opportunity, systems research inquiry, or want to collaborate on high-impact projects, send a direct message below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Column: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-foreground font-heading">
              Direct Contact
            </h3>
            <p className="text-xs sm:text-sm text-muted">
              I monitor my inbox actively and typically respond within 24 hours.
            </p>
          </div>

          <div className="space-y-3">
            {/* Email Card */}
            <Card className="p-4 flex items-center justify-between gap-3 hover:border-[#ffe17c]/50 transition-all">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-muted uppercase block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-xs sm:text-sm font-mono font-medium text-foreground hover:text-[#ffe17c] transition-colors truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-xl border border-border hover:bg-surface-muted text-muted hover:text-foreground transition-colors shrink-0"
                aria-label="Copy Email Address"
                title="Copy Email"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </Card>

            {/* Phone Card */}
            {PERSONAL_INFO.phone && (
              <Card className="p-4 flex items-center justify-between gap-3 hover:border-[#ffe17c]/50 transition-all">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-muted uppercase block">
                      Phone Number
                    </span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                      className="text-xs sm:text-sm font-mono font-medium text-foreground hover:text-[#ffe17c] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                  className="p-2 rounded-xl border border-border hover:bg-surface-muted text-muted hover:text-foreground transition-colors shrink-0"
                  aria-label="Call Direct"
                  title="Direct Call"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Card>
            )}

            {/* Location Card */}
            <Card className="p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-muted text-muted flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-muted uppercase block">
                  Location &amp; Mobility
                </span>
                <p className="text-xs sm:text-sm font-medium text-foreground">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </Card>

            {/* Linux Terminal Edition Card */}
            <a
              href={PERSONAL_INFO.terminalPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-xl border border-[#171e19]/15 dark:border-[#ffe17c]/30 bg-surface-muted hover:border-[#ffe17c] hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c] flex items-center justify-center shrink-0">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#171e19] dark:text-[#ffe17c] uppercase font-bold block">
                      Retro Shell
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-foreground font-heading">
                      Linux Terminal Portfolio
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#171e19] dark:text-[#ffe17c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-xs text-muted mt-2">
                Experience an interactive Arch Linux style CLI terminal interface with custom shell commands.
              </p>
            </a>
          </div>

          {/* Social Profiles */}
          <div className="pt-4 border-t border-border/60 space-y-2">
            <span className="text-xs font-mono text-muted uppercase tracking-wider block">
              Professional Profiles
            </span>
            <div className="flex flex-col gap-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border bg-card hover:bg-surface-muted flex items-center justify-between text-xs sm:text-sm font-medium text-foreground transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-blue-600" />
                  <span>linkedin.com/in/ravindran-s-982702327</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-foreground" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border bg-card hover:bg-surface-muted flex items-center justify-between text-xs sm:text-sm font-medium text-foreground transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-4 h-4" />
                  <span>github.com/ravindran-dev</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: In-Web Contact Form */}
        <div className="lg:col-span-7">
          <Card className="p-5 sm:p-8">
            <div className="mb-6 space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-foreground font-heading">
                  Direct In-Web Message
                </h3>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c] font-bold border border-[#ffe17c]/40">
                  Direct Delivery
                </span>
              </div>
              <p className="text-xs text-muted">
                Delivered straight to my primary inbox ({PERSONAL_INFO.email}).
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 flex flex-col gap-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={gmailFallbackHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ffe17c] hover:bg-[#f5d45d] text-[#171e19] font-mono text-[11px] font-bold"
                  >
                    <span>Send via Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-surface text-foreground hover:border-[#ffe17c] font-mono text-[11px] font-bold"
                  >
                    <span>Open Email App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {success ? (
              <div className="p-8 rounded-2xl bg-[#ffe17c]/10 dark:bg-[#202a24] border border-[#ffe17c]/30 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#ffe17c]/20 text-[#171e19] dark:text-[#ffe17c] mx-auto flex items-center justify-center shadow-xs">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-foreground font-heading">
                  Ready in Google Gmail!
                </h4>
                <p className="text-xs sm:text-sm text-muted max-w-sm mx-auto leading-relaxed">
                  Your message to <strong>{PERSONAL_INFO.email}</strong> has been opened in Gmail. Click Send in the Gmail tab to deliver it.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={gmailFallbackHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ffe17c] hover:bg-[#f5d45d] text-[#171e19] text-xs font-bold"
                  >
                    <span>Open Gmail Again</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="text-xs font-bold text-[#171e19] dark:text-[#ffe17c] hover:underline"
                  >
                    Edit or send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-muted block text-xs">
                      Your Name <span className="text-[#d97706] dark:text-[#ffe17c]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Alex Smith"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-1 focus:ring-[#ffe17c] focus:border-[#ffe17c] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-muted block text-xs">
                      Your Email <span className="text-[#d97706] dark:text-[#ffe17c]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-1 focus:ring-[#ffe17c] focus:border-[#ffe17c] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-muted block text-xs">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="SDE Opportunity / Technical Inquiry"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-1 focus:ring-[#ffe17c] focus:border-[#ffe17c] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-muted block text-xs">
                    Message <span className="text-[#d97706] dark:text-[#ffe17c]">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Hi Ravindran, I came across your portfolio and would like to discuss..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-1 focus:ring-[#ffe17c] focus:border-[#ffe17c] transition-all resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3.5 rounded-xl bg-[#ffe17c] hover:bg-[#f5d45d] disabled:opacity-60 text-[#171e19] text-xs sm:text-sm font-bold shadow-xs transition-transform hover:scale-[1.01] flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Direct Message</span>
                      </>
                    )}
                  </button>
                  <a
                    href={gmailFallbackHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-xl border border-border bg-surface hover:border-[#ffe17c] text-foreground text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <span>Send via Gmail</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </form>
            )}
          </Card>
        </div>
      </div>

      {/* Back to Home CTA */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Link
          href="/achievements"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-surface-muted"
        >
          <span>← Achievements &amp; Accolades</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#171e19] bg-[#ffe17c] hover:bg-[#f5d45d] px-5 py-2.5 rounded-xl shadow-xs transition-transform hover:scale-105"
        >
          <span>Return to Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </PageWrapper>
  );
}
