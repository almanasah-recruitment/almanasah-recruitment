// The deployer substitutes a SHA-256 digest only. The private callback URL stays in WATI.
const callbackDigest = "REPLACE_WITH_RECEIVER_DIGEST";
const countries = {ph:"الفلبين",et:"إثيوبيا",bd:"بنغلاديش"};
const now = () => Math.floor(Date.now()/1000);
const retention = 30*86400;
const headers = {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const empty = (status=200) => new Response(null,{status,headers});
const digest = async s => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",
  new TextEncoder().encode(s))), b=>b.toString(16).padStart(2,"0")).join("");

async function readJson(req,limit) {
  if(!req.body || Number(req.headers.get("content-length"))>limit) return null;
  const reader=req.body.getReader(), decoder=new TextDecoder();
  let size=0, text="";
  while(true) {
    const {done,value}=await reader.read();
    if(done) break;
    size+=value.byteLength;
    if(size>limit){await reader.cancel();return null;}
    text+=decoder.decode(value,{stream:true});
  }
  try{return JSON.parse(text+decoder.decode());} catch{return null;}
}

async function issue(db,{country,kind,click}) {
  if(!Object.hasOwn(countries,country)||typeof country!=="string"||
    !["gclid","gbraid","wbraid","utm"].includes(kind)||
    (kind==="utm" ? click!==null : typeof click!=="string"||!/^[a-zA-Z0-9_-]{6,512}$/.test(click)))
    return empty(400);
  for(let attempt=0;attempt<5;attempt++){
    const ref=String(100000000+crypto.getRandomValues(new Uint32Array(1))[0]%900000000);
    const result=await db.prepare("INSERT OR IGNORE INTO requests(ref,country,kind,click_id,created_at) VALUES(?,?,?,?,?)")
      .bind(ref,country,kind,click,now()).run();
    if(result.meta.changes===1) return Response.json({ref},{headers});
  }
  return empty(503);
}

async function receive(db,m) {
  if(m.eventType!=="message" || m.owner!==false || m.type!=="text" ||
    m.forwarded || m.frequentlyForwarded || m.replyContextId ||
    (m.channelType && String(m.channelType).toLowerCase()!=="whatsapp") ||
    String(m.channelPhoneNumber).replace(/^\+/,"")!=="966558811538" ||
    typeof m.whatsappMessageId!=="string" || !/^wamid\.[^\s]{6,512}$/.test(m.whatsappMessageId) ||
    typeof m.text!=="string" || m.text.length>220) return empty();
  const match=/^السلام عليكم، أرغب في الاطلاع على السير الذاتية المتاحة للاستقدام من (الفلبين|إثيوبيا|بنغلاديش)\.\r?\n\r?\nرقم الطلب: ([1-9]\d{8})$/u.exec(m.text.trim());
  if(!match) return empty();
  const code=Object.keys(countries).find(k=>countries[k]===match[1]);
  const ts=String(m.timestamp);
  const when=/^\d{10}$/.test(ts)?Number(ts):/^\d{13}$/.test(ts)?Math.floor(Number(ts)/1000):NaN;
  if(!Number.isInteger(when)||when>now()+60||when<now()-retention) return empty();
  // Atomic first receipt. Unique indexes cover retries and other requests from a single GCLID.
  await db.prepare("UPDATE OR IGNORE requests SET received_at=?, event_hash=? WHERE ref=? AND country=? AND received_at IS NULL AND created_at<=? AND created_at>?")
    .bind(when,await digest(m.whatsappMessageId),match[2],code,when,now()-retention).run();
  return empty();
}

export default {
  async fetch(req,env){
    const {pathname}=new URL(req.url);
    if(pathname==="/health" && req.method==="GET"){
      try{
        await env.DB.prepare("SELECT ref FROM requests LIMIT 0").all();
        return empty(204);
      }catch{return empty(503);}
    }
    if(req.method!=="POST")return empty(404);
    const register=pathname==="/issue";
    if(register && (req.headers.get("origin")||req.headers.get("user-agent")!=="MNSA-Countries/1"))return empty(403);
    if(!register && (!/^\/inbound\/[a-f0-9]{64}$/.test(pathname)||
       await digest(pathname.slice(9))!==callbackDigest))return empty(404);
    if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return empty(415);
    try{
      const data=await readJson(req,register?1200:98304);
      if(!data||typeof data!=="object")return empty(register?400:200);
      return register?await issue(env.DB,data):await receive(env.DB,data);
    }catch{return empty(503);}
  },
  async scheduled(event,env){
    await env.DB.prepare("DELETE FROM requests WHERE created_at<=?").bind(now()-retention).run();
  }
};
