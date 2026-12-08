import { PERSONAL_INFO } from "@/data/portfolioData";

export interface ContactPayload {
  name?: string;
  email: string;
  subject?: string;
  message: string;
}

/**
 * Builds a pre-filled Gmail Web Compose URL for instant browser-based delivery.
 */
export function buildGmailComposeUrl(payload: ContactPayload): string {
  const subject =
    payload.subject ||
    `Portfolio Inquiry${payload.name ? ` from ${payload.name}` : ""}`;
  const body = [
    payload.name ? `Name: ${payload.name}` : null,
    payload.email ? `Email: ${payload.email}` : null,
    "",
    payload.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_INFO.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds a pre-filled mailto: URI fallback for native email clients.
 */
export function buildMailtoUrl(payload: ContactPayload): string {
  const subject =
    payload.subject ||
    `Portfolio Inquiry${payload.name ? ` from ${payload.name}` : ""}`;
  const body = [
    payload.name ? `Name: ${payload.name}` : null,
    payload.email ? `Email: ${payload.email}` : null,
    "",
    payload.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Resolves the configured Gmail SMTP / serverless contact endpoint if available.
 */
export function getContactApiEndpoint(): string | null {
  if (process.env.NEXT_PUBLIC_CONTACT_API_URL) {
    return process.env.NEXT_PUBLIC_CONTACT_API_URL;
  }
  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    return "http://127.0.0.1:3001/api/contact";
  }
  return null;
}

/**
 * Sends a contact inquiry using:
 * 1. Custom Gmail SMTP endpoint (NEXT_PUBLIC_CONTACT_API_URL or local mail:server)
 * 2. Web3Forms / Formspree (if configured)
 * 3. FormSubmit AJAX relay fallback (5s timeout)
 */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const apiEndpoint = getContactApiEndpoint();
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const controller = new AbortController();
  const timeoutMs = apiEndpoint || web3FormsKey || formspreeId ? 10000 : 5000;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    if (apiEndpoint) {
      const res = await fetch(apiEndpoint, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: payload.name || payload.email,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send via Gmail SMTP server.");
      }
      return;
    }

    if (web3FormsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: payload.name || payload.email,
          email: payload.email,
          subject: payload.subject || `Portfolio Inquiry from ${payload.name || payload.email}`,
          message: payload.message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to deliver message.");
      }
      return;
    }

    if (formspreeId) {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: payload.name || payload.email,
          email: payload.email,
          _subject: payload.subject || `Portfolio Inquiry from ${payload.name || payload.email}`,
          message: payload.message,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to deliver message via Formspree.");
      }
      return;
    }

    const res = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: payload.name || payload.email,
        email: payload.email,
        _replyto: payload.email,
        _subject: `[Portfolio Inquiry] ${payload.subject || `New message from ${payload.name || payload.email}`}`,
        message: payload.message,
        _captcha: "false",
        _template: "table",
      }),
    });

    const data = await res.json();
    if (!res.ok || data.success === "false" || data.success === false) {
      throw new Error(data.message || "Failed to deliver message.");
    }
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error(
        "Mail server timed out. Use Send via Gmail or Open Email App below."
      );
    }
    if (err instanceof TypeError) {
      throw new Error(
        "Gmail SMTP server is not running on port 3001 (start with npm run mail:server and .env.local), or use Send via Gmail below."
      );
    }
    throw err instanceof Error
      ? err
      : new Error("Automatic relay unavailable. Use Send via Gmail or Open Email App below.");
  } finally {
    clearTimeout(timeoutId);
  }
}
