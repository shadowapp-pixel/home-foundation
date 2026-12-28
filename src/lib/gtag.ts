// Google Ads (Ad Grants) tag for Monarch Housing Partners.
export const GOOGLE_ADS_ID = "AW-18634484236";

// Google Analytics 4 measurement ID for monarchhp.org.
export const GA_MEASUREMENT_ID = "G-QLC8277D66";

// Conversion action: "Submit lead form"
const LEAD_FORM_CONVERSION = `${GOOGLE_ADS_ID}/GZYPCMTXg80dEIzUzrVF`;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Report a lead-form conversion. Call only after a real submission succeeds.
export function trackLeadFormConversion() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", {
    send_to: LEAD_FORM_CONVERSION,
    value: 1.0,
    currency: "USD",
  });
}
