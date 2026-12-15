"use client";

import { track } from "@vercel/analytics";

/** Sends a click event to Vercel Analytics. It does nothing if the script is blocked. */
export function trackEvent(name: string, data?: Record<string, string>) {
  try {
    track(name, data);
  } catch {
    // Analytics is optional. Never break the UI because of it.
  }
}
