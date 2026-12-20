import type { countries } from "./data";

type CountryCode = typeof countries[number]["code"];

export function trackCountryClick(country: CountryCode) {
  // Honour a refusal saved by the previous interface until its original expiry.
  if (document.cookie.split(/;\s*/).includes("mnsa_click_v1=no")) return;

  const browser = window as Window & { dataLayer?: unknown[] };
  const queue = browser.dataLayer ??= [];
  if (!document.getElementById("mnsa-country-gtm")) {
    // Queue the consent state ahead of GTM. Never infer consent from a click.
    const consent = function (..._args: unknown[]) {
      queue.push(arguments);
    };
    consent("consent", "default", {
      ad_storage: "denied",
      analytics_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    queue.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = "mnsa-country-gtm";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-KW4422VB";
    document.head.appendChild(script);
  }
  queue.push({event:"mnsa_country_whatsapp_click", country_code:country});
}
