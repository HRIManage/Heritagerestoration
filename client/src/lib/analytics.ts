/**
 * Analytics & ad-conversion helpers (GA4 + Google Ads + Meta Pixel).
 *
 * ──────────────────────────────────────────────────────────────────────────
 * SETUP — no code change needed. Set these as environment variables in Vercel
 * (Project → Settings → Environment Variables), then redeploy:
 *
 *   VITE_GA4_ID                → GA4 Measurement ID            (G-XXXXXXXXXX)
 *   VITE_GOOGLE_ADS_ID         → Google Ads tag ID             (AW-XXXXXXXXX)
 *   VITE_GOOGLE_ADS_LEAD_LABEL → Google Ads "lead" conversion label
 *   VITE_META_PIXEL_ID         → Meta (Facebook) Pixel ID      (numeric)
 *
 * Until an ID is provided, NOTHING is loaded or sent for that vendor — the site
 * stays clean and no bogus requests fire. Every loader and tracker checks
 * `*Configured()` first. The string constants below are only fallbacks for
 * local/manual use; prefer the env vars.
 * ──────────────────────────────────────────────────────────────────────────
 */

const env = import.meta.env as Record<string, string | undefined>;

export const GA4_ID = env.VITE_GA4_ID || "G-XXXXXXXXXX";
export const GOOGLE_ADS_ID = env.VITE_GOOGLE_ADS_ID || "AW-XXXXXXXXX";
export const GOOGLE_ADS_LEAD_LABEL =
  env.VITE_GOOGLE_ADS_LEAD_LABEL || "XXXXXXXXXXXXXXXXX";
export const META_PIXEL_ID = env.VITE_META_PIXEL_ID || "XXXXXXXXXXXXXXX";

/**
 * Google Ads "calls from a website" conversion (dynamic number replacement).
 *
 * This swaps the displayed phone number and `tel:` links for a Google
 * forwarding number for eligible Google Ads visitors, so Ads can attribute the
 * resulting phone calls. It is NOT an on-site conversion *event* — Google counts
 * the forwarded call server-side — so it does not duplicate the form / phone
 * conversions already imported into Google Ads from GA4.
 *
 * Unlike the GA4 / Meta IDs above, this conversion ID is public (it ships in the
 * client bundle regardless) and is hardcoded so number-forwarding works in
 * production on deploy without an extra Vercel env var. An env var still wins if
 * provided. It attaches to the SAME gtag instance as GA4 — no second tag, no
 * second dataLayer.
 */
export const GOOGLE_ADS_CALL_CONVERSION =
  env.VITE_GOOGLE_ADS_CALL_CONVERSION || "AW-818381631/ep02CM323skdEL-GnoYD";
export const GOOGLE_ADS_PHONE_NUMBER =
  env.VITE_GOOGLE_ADS_PHONE_NUMBER || "(360) 456-1886";

const isPlaceholder = (v: string) => !v || v.includes("XXXX");

export const gaConfigured = () => !isPlaceholder(GA4_ID);
export const adsConfigured = () =>
  !isPlaceholder(GOOGLE_ADS_ID) && !isPlaceholder(GOOGLE_ADS_LEAD_LABEL);
export const pixelConfigured = () => !isPlaceholder(META_PIXEL_ID);
/** The Google Ads call-conversion is set iff it looks like "AW-123/Label". */
export const callConversionConfigured = () =>
  /^AW-[0-9]+\/[\w-]+$/.test(GOOGLE_ADS_CALL_CONVERSION);
/** Ads account id (e.g. "AW-818381631") derived from the call-conversion. */
const adsAccountId = () => GOOGLE_ADS_CALL_CONVERSION.split("/")[0];

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Fire a generic event to GA4 (no-op until configured). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (gaConfigured() && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

/**
 * Fire a "lead" conversion across GA4, Google Ads, and Meta Pixel.
 * Call on successful contact-form submit (see ThankYou.tsx).
 */
export function trackLead(context: string = "contact_form") {
  trackEvent("generate_lead", { method: context });

  if (adsConfigured() && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}`,
    });
  }

  if (pixelConfigured() && typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_name: context });
  }
}

/**
 * Fire a phone-call intent event. Wired automatically to every `tel:` link on
 * the site by the delegated click listener in initAnalytics(); `location`
 * defaults to the current page path but a link may override it with a
 * `data-call-location` attribute.
 */
export function trackCallClick(location: string = "unknown") {
  trackEvent("phone_call_click", { location });
  if (pixelConfigured() && typeof window.fbq === "function") {
    window.fbq("track", "Contact", { method: "phone", location });
  }
}

/**
 * Lead de-duplication across the redirect to /thank-you.
 *
 * The thank-you page is a normal, shareable URL, so firing the conversion on
 * every mount would also count direct visits and browser refreshes as leads.
 * Instead, a form sets a one-shot flag on successful submit (markLeadPending),
 * and the thank-you page consumes it exactly once (consumeLeadConversion):
 *   - genuine submit → flag present → fires once, then clears the flag
 *   - refresh of /thank-you → flag already cleared → does not fire
 *   - direct / shared visit to /thank-you → no flag → does not fire
 */
const LEAD_PENDING_KEY = "hr_lead_pending";

/** Call right before redirecting to /thank-you after a successful submit. */
export function markLeadPending() {
  try {
    sessionStorage.setItem(LEAD_PENDING_KEY, "1");
  } catch {
    /* sessionStorage unavailable (private mode / SSR) — ignore */
  }
}

/** On the thank-you page: fire the lead once iff a submit set the flag. */
export function consumeLeadConversion(context: string = "contact_form") {
  try {
    if (sessionStorage.getItem(LEAD_PENDING_KEY) !== "1") return false;
    sessionStorage.removeItem(LEAD_PENDING_KEY);
  } catch {
    return false;
  }
  trackLead(context);
  return true;
}

function loadScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Attach one delegated listener that reports clicks on any `tel:` link. */
function wireTelClickTracking() {
  if (typeof document === "undefined") return;
  document.addEventListener(
    "click",
    e => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.(
        'a[href^="tel:"]'
      ) as HTMLAnchorElement | null;
      if (!link) return;
      trackCallClick(link.dataset.callLocation || window.location.pathname);
    },
    { capture: true }
  );
}

/**
 * Injects GA4 / Google Ads / Meta Pixel scripts — but ONLY for IDs that have
 * been configured. Safe to call once on app startup. No-ops entirely while no
 * IDs are set, so nothing loads on a fresh clone.
 */
export function initAnalytics() {
  if (typeof window === "undefined") return;

  // ── Google (GA4 + Ads share one gtag instance) ──────────────────────────
  if (gaConfigured() || adsConfigured() || callConversionConfigured()) {
    window.dataLayer = window.dataLayer || [];
    // IMPORTANT: gtag.js only treats dataLayer entries that are the native
    // `arguments` object as commands. Pushing a plain array (e.g. a rest-param
    // `...args`) is silently ignored, so the tag loads but no hits are ever
    // sent. Use a classic function that pushes `arguments`.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());

    const primaryId = gaConfigured()
      ? GA4_ID
      : adsConfigured()
        ? GOOGLE_ADS_ID
        : adsAccountId();
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${primaryId}`);
    // Page views for this SPA are handled by GA4 Enhanced Measurement, which
    // detects wouter's history.pushState navigation on its own — no manual
    // page_view calls needed. Keep Enhanced Measurement's "Page views" on.
    if (gaConfigured()) window.gtag("config", GA4_ID);
    if (adsConfigured()) window.gtag("config", GOOGLE_ADS_ID);

    // Google Ads "calls from a website" — dynamic phone-number replacement.
    // Config commands only (no conversion event fired here), so this adds no
    // duplicate conversion. gtag installs a MutationObserver that keeps swapping
    // numbers across wouter's client-side navigation, on mobile and desktop.
    if (callConversionConfigured()) {
      // Registering the Ads account turns on the conversion linker, which
      // stores the gclid in the _gcl_aw first-party cookie so Google Ads
      // attribution survives the client-side redirect to /thank-you.
      window.gtag("config", adsAccountId());
      window.gtag("config", GOOGLE_ADS_CALL_CONVERSION, {
        phone_conversion_number: GOOGLE_ADS_PHONE_NUMBER,
      });
    }
  }

  // ── Meta (Facebook) Pixel ───────────────────────────────────────────────
  if (pixelConfigured() && !window.fbq) {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const w = window as any;
    const fbq: any = function (...args: unknown[]) {
      fbq.callMethod ? fbq.callMethod.apply(fbq, args) : fbq.queue.push(args);
    };
    if (!w._fbq) w._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    w.fbq = fbq;
    /* eslint-enable @typescript-eslint/no-explicit-any */

    loadScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
  }

  if (gaConfigured() || pixelConfigured()) wireTelClickTracking();
}
