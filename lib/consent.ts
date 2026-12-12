/**
 * Consent policy: visitors in the EEA, UK and Switzerland are asked first (Consent Mode v2
 * defaults to denied there). Everyone else is tracked without a prompt (defaults to granted).
 * Shared by the inline consent script, the geo route and the banner.
 */
export const CONSENT_REGIONS = [
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // EEA outside the EU, UK, Switzerland
  "IS", "LI", "NO", "GB", "CH",
] as const;

/** localStorage key holding the reader's choice: "granted" | "denied". */
export const CONSENT_KEY = "gl-consent";
/** Fired on window when the reader makes or loads a choice; the ad-block notice waits for it. */
export const CONSENT_EVENT = "gl:consent-settled";
/** Fired on window to reopen the banner (footer "Cookie settings"). */
export const CONSENT_OPEN_EVENT = "gl:consent-open";

export const needsConsent = (country: string | null | undefined) => !!country && (CONSENT_REGIONS as readonly string[]).includes(country.toUpperCase());

const ALL = ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"] as const;
export const consentState = (v: "granted" | "denied") => Object.fromEntries(ALL.map((k) => [k, v])) as Record<(typeof ALL)[number], typeof v>;

/**
 * Runs before any Google tag. Granted worldwide, denied in CONSENT_REGIONS until the reader
 * answers (the region-specific default wins there), then replays a stored choice.
 */
export const CONSENT_DEFAULTS_SCRIPT = [
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
  `gtag('consent','default',${JSON.stringify(consentState("granted"))});`,
  `gtag('consent','default',${JSON.stringify({ ...consentState("denied"), wait_for_update: 500, region: CONSENT_REGIONS })});`,
  `try{var c=localStorage.getItem(${JSON.stringify(CONSENT_KEY)});if(c==='granted')gtag('consent','update',${JSON.stringify(consentState("granted"))});else if(c==='denied')gtag('consent','update',${JSON.stringify(consentState("denied"))});}catch(e){}`,
].join("");
