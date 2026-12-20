// Separate, read-only deployment. No data served until explicitly provisioned.
const authDigest = "REPLACE_AFTER_APPROVAL";
const headers = {
  "Cache-Control":"private, no-store, max-age=0",
  "X-Content-Type-Options":"nosniff",
  "X-Robots-Tag":"noindex, nofollow",
  "Vary":"Authorization"
};
const reject = (status,extra={}) => new Response(null,{status,headers:{...headers,...extra}});
async function matches(header){
  if (!/^Basic [A-Za-z0-9+/]{40,260}={0,2}$/.test(header)) return false;
  const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(header));
  const actual=Array.from(new Uint8Array(hash), b=>b.toString(16).padStart(2,"0")).join("");
  let diff=0;
  for(let i=0;i<64;i++)diff|=actual.charCodeAt(i)^authDigest.charCodeAt(i);
  return diff===0;
}
export default {
  async fetch(req,env){
    const url=new URL(req.url);
    if(!/^[0-9a-f]{64}$/.test(authDigest) || !env.DB || url.protocol!=="https:" ||
      url.pathname!=="/ads/received.csv" || url.search ||
      !["GET","HEAD"].includes(req.method))return reject(404);
    if(!await matches(req.headers.get("Authorization")||""))
      return reject(401,{"WWW-Authenticate":'Basic realm="MNSA conversions"'});
    const out={...headers,"Content-Type":"text/csv; charset=utf-8"};
    if(req.method==="HEAD")return new Response(null,{headers:out});
    try {
      const {results}=await env.DB.prepare(
        "SELECT click_id,ref,received_at FROM requests WHERE kind='gclid' AND received_at IS NOT NULL AND created_at>unixepoch()-2592000 ORDER BY received_at,ref LIMIT 20001"
      ).all();
      if(results.length>20000)return reject(503);
      const rows=["Google Click ID,Conversion Name,Conversion Time,Order ID"];
      for(const r of results){
        if(!/^[a-zA-Z0-9_][a-zA-Z0-9_-]{5,511}$/.test(r.click_id)||
           !/^[1-9]\d{8}$/.test(r.ref)||!Number.isSafeInteger(r.received_at))continue;
        const time=new Date(r.received_at*1000).toISOString().slice(0,19).replace("T"," ")+"+00:00";
        rows.push([r.click_id,"MNSA WhatsApp Received",time,"mnsa-"+r.ref].join(","));
      }
      return new Response(rows.join("\r\n")+"\r\n",{headers:out});
    } catch {return reject(503)}
  }
};
