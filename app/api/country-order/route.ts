import type { NextRequest } from "next/server";
import { countries, contact } from "@/lib/data";

export const runtime = "nodejs";

const worker = "https://mnsa-country-refs.almanasah-g.workers.dev/issue";
const site = "https://www.q-mnsa.com";
const reject = () => new Response(null, {status:400});
export async function POST(req: NextRequest) {
  const production = process.env.VERCEL_ENV === "production";
  const origin = req.headers.get("origin");
  if (origin !== (production ? site : new URL(req.url).origin) ||
      !req.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") ||
      !Number(req.headers.get("content-length")) || Number(req.headers.get("content-length")) > 1200) return reject();
  const data = new URLSearchParams(await req.text());
  const country = countries.find(c => c.code === data.get("country"));
  if (!country) return reject();
  let message = "السلام عليكم، أرغب في الاطلاع على السير الذاتية المتاحة للاستقدام من " + country.name + ".";
  try {
    const referrer = new URL(req.headers.get("referer") || "about:blank");
    const p = referrer.searchParams;
    const key = ["gclid","wbraid","gbraid"].find(k=>p.getAll(k).length===1 && /^[a-zA-Z0-9_-]{6,512}$/.test(p.get(k)!));
    const tagged = /^google$/i.test(p.get("utm_source")||"") && /^(cpc|ppc|paidsearch|paid_search)$/i.test(p.get("utm_medium")||"");
    if (referrer.origin===origin && referrer.pathname==="/countries" && (key||tagged) &&
        data.get("measure")==="yes" && req.cookies.get("mnsa_ads_v1")?.value==="yes" && production) {
      const response = await fetch(worker, {method:"POST",cache:"no-store",redirect:"error",
        headers:{"content-type":"application/json","user-agent":"MNSA-Countries/1"},
        signal:AbortSignal.timeout(1800),
        body:JSON.stringify({country:country.code,kind:key||"utm",click:key?p.get(key):null})});
      if (response.ok) {
        const {ref} = await response.json();
        if(typeof ref==="string" && /^[1-9]\d{8}$/.test(ref)) message+="\n\nرقم الطلب: "+ref;
      }
    }
  } catch { /* Issuing a reference must never block a WhatsApp inquiry. */ }
  return new Response(null,{status:303,headers:{
    Location:"https://wa.me/"+contact.whatsapp+"?text="+encodeURIComponent(message),
    "Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"
  }});
}
