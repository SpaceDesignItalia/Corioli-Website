import type { PostHog } from "posthog-js";
import { hasAnalyticsConsent } from "@/lib/cookie-consent";

// posthog-js pesa circa 60 KB compressi: si scarica solo con il consenso
// statistiche, non a ogni visita (30/11/2026). Prima del consenso le chiamate
// si perdono, come quando la libreria era caricata ma non inizializzata.
let client: PostHog | null = null;
let initialized = false;
let loading = false;
let bootstrapped = false;

export async function initPostHog(): Promise<void> {
  if (typeof window === "undefined" || initialized || loading) return;
  if (!hasAnalyticsConsent()) return;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (!token) return;

  loading = true;
  let posthog: PostHog;
  try {
    posthog = (await import("posthog-js")).default;
  } catch {
    return; // rete assente: riprova al prossimo evento di consenso
  } finally {
    loading = false;
  }
  // Il consenso può essere stato ritirato mentre la libreria si scaricava.
  if (!hasAnalyticsConsent()) return;

  posthog.init(token, {
    api_host: "/ingest",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-01-30",
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
  });
  client = posthog;
  initialized = true;
}

export function shutdownPostHog(): void {
  if (typeof window === "undefined" || !initialized || !client) return;
  client.opt_out_capturing();
  client.reset();
  client = null;
  initialized = false;
}

function syncPostHogWithConsent(): void {
  if (hasAnalyticsConsent()) {
    void initPostHog();
  } else {
    shutdownPostHog();
  }
}

export function bootstrapPostHog(): void {
  if (typeof window === "undefined" || bootstrapped) return;
  bootstrapped = true;

  syncPostHogWithConsent();

  window.addEventListener("CookiebotOnConsentReady", syncPostHogWithConsent);
  window.addEventListener("CookiebotOnAccept", syncPostHogWithConsent);
  window.addEventListener("CookiebotOnDecline", syncPostHogWithConsent);
}

// Le sole chiamate di posthog-js usate dalle pagine: importare questo invece
// di "posthog-js" tiene la libreria fuori dal JavaScript iniziale.
export const posthog = {
  capture(event: string, properties?: Record<string, unknown>): void {
    client?.capture(event, properties);
  },
  identify(distinctId: string, properties?: Record<string, unknown>): void {
    client?.identify(distinctId, properties);
  },
  captureException(error: unknown): void {
    client?.captureException(error);
  },
};
