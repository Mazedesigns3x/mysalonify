import crypto from "node:crypto";
import {
  DEFAULT_CONTACT_EMAIL,
  PackageId,
  PaymentMode,
  START_PACKAGE_MAP,
} from "@/lib/start-config";

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateSecureReferenceCode(): string {
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += REF_ALPHABET[crypto.randomInt(0, REF_ALPHABET.length)];
  }
  return `MS-2026-${suffix}`;
}

export function getConfiguredPaymentMode(): PaymentMode {
  const raw = (process.env.NEXT_PUBLIC_PAYMENT_MODE ?? "invoice").trim().toLowerCase();
  return raw === "stripe" ? "stripe" : "invoice";
}

export function getStripeCheckoutUrlForPackage(packageId: PackageId): string | null {
  if (getConfiguredPaymentMode() !== "stripe") return null;
  const pkg = START_PACKAGE_MAP[packageId];
  const url = process.env[pkg.stripeEnvKey]?.trim();
  if (!url || !/^https:\/\//i.test(url)) return null;
  return url;
}

export interface PublicPaymentConfig {
  configuredMode: PaymentMode;
  stripeLinks: Record<PackageId, string | null>;
}

export function getPublicPaymentConfig(): PublicPaymentConfig {
  const configuredMode = getConfiguredPaymentMode();
  return {
    configuredMode,
    stripeLinks: {
      "kombi-basic": getStripeCheckoutUrlForPackage("kombi-basic"),
      "kombi-premium": getStripeCheckoutUrlForPackage("kombi-premium"),
      "kombi-vip": getStripeCheckoutUrlForPackage("kombi-vip"),
      einzelkauf: getStripeCheckoutUrlForPackage("einzelkauf"),
    },
  };
}

export function cleanInput(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

export interface NotificationResult {
  deliveryMode: "live" | "dry-run";
  webhookStatus: "sent" | "skipped" | "failed";
}

export async function dispatchNotification({
  tag,
  subject,
  text,
  replyTo,
  webhookPayload,
}: {
  tag: string;
  subject: string;
  text: string;
  replyTo?: string;
  webhookPayload: Record<string, unknown>;
}): Promise<NotificationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "MySalonify <hallo@mysalonify.de>";
  const toEmail =
    process.env.ORDER_TO_EMAIL?.trim() ||
    process.env.CONTACT_TO_EMAIL?.trim() ||
    DEFAULT_CONTACT_EMAIL;

  let deliveryMode: "live" | "dry-run" = "dry-run";

  if (!apiKey) {
    console.info(`[MySalonify ${tag}] MAIL_DRY_RUN aktiv (kein RESEND_API_KEY gesetzt):`, {
      to: toEmail,
      subject,
      reference: webhookPayload.reference ?? null,
    });
  } else {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject,
          text,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (resendRes.ok) {
        deliveryMode = "live";
      } else {
        console.error(
          `[MySalonify ${tag}] Resend antwortete mit HTTP ${resendRes.status} — Fallback auf dry-run.`
        );
      }
    } catch (err) {
      console.error(`[MySalonify ${tag}] Resend-Fehler — Fallback auf dry-run:`, err);
    }
  }

  let webhookStatus: "sent" | "skipped" | "failed" = "skipped";
  const webhookUrl = process.env.ONBOARDING_WEBHOOK_URL?.trim();
  if (webhookUrl && /^https?:\/\//i.test(webhookUrl)) {
    try {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: tag,
          timestamp: new Date().toISOString(),
          ...webhookPayload,
        }),
        signal: AbortSignal.timeout(2500),
      });
      webhookStatus = whRes.ok ? "sent" : "failed";
    } catch {
      webhookStatus = "failed";
    }
  }

  return { deliveryMode, webhookStatus };
}
