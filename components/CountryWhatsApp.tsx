"use client";

import type { MouseEvent } from "react";
import { MessageCircle } from "lucide-react";
import { readChoice } from "@/lib/clickConsent";
import type { countries } from "@/lib/data";

type Props = {
  code: typeof countries[number]["code"];
  name: string;
  href: string;
  className: string;
  eligible: boolean;
};

export default function CountryWhatsApp({code, name, href, className, eligible}:Props) {
  function record(event: MouseEvent<HTMLAnchorElement>) {
    if (!eligible || !event.isTrusted || event.defaultPrevented ||
        !/^\/countries\/?$/.test(window.location.pathname) || !["ph","et","bd"].includes(code) ||
        !event.currentTarget.href.startsWith("https://wa.me/966558811538?") || readChoice()!=="yes") return;
    try {
      const browser = window as Window & {dataLayer?: unknown[]};
      (browser.dataLayer ??= []).push({ event:"mnsa_country_whatsapp_click", country_code:code });
    } catch { /* A blocked tag must never interrupt WhatsApp navigation. */ }
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer"
       data-country={code} aria-label={`اطلب السير الذاتية من ${name} عبر واتساب`} onClick={record}>
      <MessageCircle size={18} aria-hidden="true" /> اطلب السير الذاتية
    </a>
  );
}
