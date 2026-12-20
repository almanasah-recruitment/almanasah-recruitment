import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://almnsa-recruitment.example"),
  title: {
    default: "شركة المنصة | استقدام عمالة منزلية باحترافية",
    template: "%s | شركة المنصة"
  },
  description:
    "شركة المنصة تقدم خدمات الاستقدام ونقل الخدمات والتأجير الشهري باحترافية وموثوقية داخل المملكة العربية السعودية.",
  keywords: ["استقدام", "عمالة منزلية", "نقل خدمات", "مساند", "شركة المنصة"],
  icons: {
    icon: [
      { url: "/logo-almnsa.png", type: "image/png" }
    ],
    shortcut: "/logo-almnsa.png",
    apple: "/logo-almnsa.png"
  },
  openGraph: {
    title: "شركة المنصة للاستقدام",
    description: "تجربة استقدام راقية وواضحة من الاختيار حتى الوصول.",
    locale: "ar_SA",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Keep review clicks out of the live advertising accounts.
  const container = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID ?? "";
  const loadContainer = process.env.VERCEL_ENV === "production" && /^GTM-[A-Z0-9]+$/.test(container);
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        {loadContainer && <Script id="google-tag-manager" strategy="beforeInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${container}');
          `}
        </Script>}
      </head>
      <body>
        {loadContainer && <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${container}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>}
        {children}
      </body>
    </html>
  );
}
