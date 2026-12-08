import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), ".env.local"));
loadEnvFile(path.resolve(process.cwd(), ".env"));

const PORT = Number(process.env.MAIL_SERVER_PORT || 3001);
const GMAIL_USER = process.env.GMAIL_USER || "ravindrans.dev@gmail.com";
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD || "";

const transporter = GMAIL_APP_PASSWORD
  ? nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD,
      },
    })
  : null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    return sendJson(res, 204, {});
  }

  if (req.method !== "POST" || req.url !== "/api/contact") {
    return sendJson(res, 404, { success: false, message: "Not found" });
  }

  if (!transporter) {
    return sendJson(res, 500, {
      success: false,
      message: "Missing GMAIL_APP_PASSWORD in .env.local",
    });
  }

  let rawBody = "";
  req.on("data", (chunk) => {
    rawBody += chunk;
    if (rawBody.length > 100_000) {
      req.destroy();
    }
  });

  req.on("end", async () => {
    try {
      const { name, email, subject, message } = JSON.parse(rawBody || "{}");
      if (!email || !message) {
        return sendJson(res, 400, {
          success: false,
          message: "Email and message are required.",
        });
      }

      const senderName = (name || email).trim();
      const safeName = escapeHtml(senderName);
      const safeEmail = escapeHtml(email);
      const safeSubject = escapeHtml(subject || "Direct Portfolio Inquiry");
      const safeMessage = escapeHtml(message);

      await transporter.sendMail({
        from: `"${senderName} (${email})" <${GMAIL_USER}>`,
        to: GMAIL_USER,
        replyTo: `"${senderName}" <${email}>`,
        subject: subject
          ? `${subject} — from ${senderName}`
          : `New Portfolio Message from ${senderName}`,
        text: `From: ${senderName} <${email}>\nSubject: ${subject || "Direct Portfolio Inquiry"}\n\n${message}\n\n---\nReply directly to this email to respond to ${email}.`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px; color: #171e19;">
            <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280; margin: 0 0 8px;">Incoming Portfolio Message</p>
            <h2 style="margin: 0 0 16px; font-size: 20px;">${safeSubject}</h2>
            <div style="background: #f8f9fa; padding: 12px 16px; border-radius: 8px; margin-bottom: 16px; font-size: 13px;">
              <div><strong>From:</strong> ${safeName}</div>
              <div><strong>Reply-To:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></div>
            </div>
            <div style="font-size: 15px; line-height: 1.65; white-space: pre-wrap;">${safeMessage}</div>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0 12px;" />
            <p style="font-size: 12px; color: #6b7280; margin: 0;">Hit <strong>Reply</strong> in Gmail to respond directly to ${safeEmail}.</p>
          </div>
        `,
      });

      return sendJson(res, 200, { success: true });
    } catch (err) {
      console.error("Gmail SMTP error:", err);
      return sendJson(res, 500, {
        success: false,
        message: err?.message || "Failed to send email via Gmail SMTP.",
      });
    }
  });
});

server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    console.log(`[mail-server] Port ${PORT} already in use; reusing existing server.`);
    process.exit(0);
  }
  console.error("[mail-server] Server error:", err);
  process.exit(1);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(
    `[mail-server] Listening on http://127.0.0.1:${PORT}/api/contact (GMAIL_USER=${GMAIL_USER}, configured=${Boolean(
      GMAIL_APP_PASSWORD
    )})`
  );
});
