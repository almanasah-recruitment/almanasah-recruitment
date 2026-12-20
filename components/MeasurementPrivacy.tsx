"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { ShieldCheck } from "lucide-react";

import { key, readChoice, type Choice } from "@/lib/clickConsent";

export default function MeasurementPrivacy({ countryPage, production }: { countryPage:boolean; production:boolean }) {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [inView, setInView] = useState(false);
  const area = useRef<HTMLElement>(null);
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(()=>{
    const refresh=()=>{setChoice(readChoice());setReady(true)};
    refresh();
    window.addEventListener("pageshow",refresh);
    window.addEventListener("focus",refresh);
    const observer = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(([entry])=>setInView(entry.isIntersecting));
    if (area.current) observer?.observe(area.current);
    return ()=>{observer?.disconnect();window.removeEventListener("pageshow",refresh);window.removeEventListener("focus",refresh)};
  },[]);

  function choose(value: "yes"|"no") {
    try {
      document.cookie=key+"="+value+"; Max-Age=2592000; Path=/; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");
    } catch { /* Never require cookies to contact the office */ }
    const saved=readChoice();
    setBlocked(saved!==value);
    setChoice(saved);
    if(choice==="yes" && saved==="no") window.location.reload();
  }

  const control=(value:"yes"|"no",label:string)=>(
    <button type="button" aria-pressed={choice===value} onClick={()=>choose(value)}
      className={`min-h-11 rounded-full border px-5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${choice===value?"border-gold-200 bg-gold-200 text-ink-950":"border-white/40 text-white hover:border-gold-200 hover:text-gold-100"}`}>
      {label}
    </button>
  );
  const prompt = ready && countryPage && !choice && !inView && !blocked;
  return (
    <section id="privacy" data-visible={inView} ref={area} aria-labelledby="privacy-title"
      className="mt-9 scroll-mt-32 border-t border-white/15 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 id="privacy-title" className="flex items-center gap-2 font-bold text-white">
            <ShieldCheck size={20} className="text-gold-200" aria-hidden="true" /> الخصوصية وقياس الإعلانات
          </h3>
          <p id="ad-notice" className="mt-2 text-sm leading-7 text-white/80">
            بإذنك نقيس الضغط على «اطلب السير الذاتية» في صفحة دول الاستقدام عبر Google Ads. يمكنك التواصل معنا في كل الأحوال.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="تفضيل قياس الإعلانات">
          {control("yes","السماح بالقياس")}{control("no","بدون قياس")}
        </div>
      </div>
      <p role="status" className="mt-2 text-sm text-gold-100">{blocked ? "تعذّر حفظ اختيارك في هذا المتصفح." :
        choice==="yes" ? "قياس الإعلانات مفعّل. يمكنك إيقافه للطلبات القادمة." : "قياس الإعلانات متوقف."}</p>
      <details ref={details} className="mt-3 max-w-4xl text-sm leading-7 text-white/80">
        <summary className="cursor-pointer py-2 font-bold text-gold-100">كيف نقيس الإعلانات؟</summary>
        <p>عند السماح، نستخدم وسم Google وملفات تعريف الارتباط لربط الضغط على أحد أزرار الفلبين وإثيوبيا وبنغلاديش بالتفاعل مع الإعلان. يقتصر قياس التحويل على الضغط في صفحة دول الاستقدام.</p>
        <p className="mt-2">نشارك حدث الضغط ومعرّفات الإعلان مع Google لقياس الأداء وتحسين الحملات. لا نرسل رقم جوالك أو نص محادثتك، ولا نتحقق من إرسال الرسالة.</p>
        <p className="mt-2">نحفظ اختيارك في هذا المتصفح لمدة ٣٠ يومًا. يمكنك تغييره هنا في أي وقت للزيارات والضغطات المقبلة، أو التواصل معنا عبر بيانات الاتصال أعلاه.</p>
        <a href="https://policies.google.com/technologies/partner-sites?hl=ar" className="text-gold-100 underline" target="_blank" rel="noopener noreferrer">كيف تستخدم Google البيانات؟</a>
      </details>
      {prompt && (
        <aside aria-label="اختيار قياس الإعلان" className="mnsa-choice fixed inset-x-0 bottom-0 z-[65] border-t border-white/20 bg-ink-950 px-3 pt-2 text-center text-white shadow-xl"
          style={{paddingBottom:"max(.5rem, env(safe-area-inset-bottom))"}}>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <p className="text-xs leading-6 md:text-sm">هل تسمح بقياس الضغطات عبر Google Ads؟{" "}
              <a href="#privacy" onClick={()=>{if(details.current)details.current.open=true}} className="text-gold-100 underline underline-offset-4">الخصوصية</a>
            </p>
            <div className="flex gap-2">{control("yes","أسمح")}{control("no","بدون قياس")}</div>
          </div>
        </aside>
      )}
      {choice==="yes" && production && (
        <Script id="google-tag-manager" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
          window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
          var tag=document.createElement('script');tag.async=true;
          tag.src='https://www.googletagmanager.com/gtm.js?id=GTM-KW4422VB';
          document.head.appendChild(tag);
        `}</Script>
      )}
    </section>
  );
}
