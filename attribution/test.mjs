import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";
import {createHash,randomBytes,randomUUID} from "node:crypto";
import assert from "node:assert/strict";
const read=file=>readFileSync(new URL(file,import.meta.url),"utf8");
const key=randomBytes(32).toString("hex");
const hash=createHash("sha256").update(key).digest("hex");
const source=read("worker.mjs").replace("REPLACE_WITH_RECEIVER_DIGEST",hash);
const worker=(await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"))).default;
const db=new DatabaseSync(":memory:");
db.exec(read("schema.sql"));
const env={DB:{prepare:sql=>({bind:(...args)=>({run:()=>({meta:db.prepare(sql).run(...args)})})})}};
const rows=()=>db.prepare(read("eligible.sql")).all();
async function post(path,data){
  return worker.fetch(new Request("https://test.invalid"+path,{
    method:"POST",headers:{"Content-Type":"application/json","User-Agent":"MNSA-Countries/1"},body:JSON.stringify(data)}),env);
}
async function issue(country,click,kind="gclid"){
  const r=await post("/issue",{country,click,kind});
  assert.equal(r.status,200);
  const {ref}=await r.json();
  assert.match(ref,/^[1-9]\d{8}$/);
  return ref;
}
const input=m=>post("/inbound/"+key,m);
const now=Math.floor(Date.now()/1000);
const names={ph:"الفلبين",et:"إثيوبيا",bd:"بنغلاديش"};
const message=(country,ref)=>({eventType:"message",type:"text",owner:false,whatsappMessageId:"wamid."+randomUUID(),
  timestamp:String(Math.floor(Date.now()/1000)),channelPhoneNumber:"966558811538",
  text:"السلام عليكم، أرغب في الاطلاع على السير الذاتية المتاحة للاستقدام من "+names[country]+".\n\nرقم الطلب: "+ref});
assert.equal((await post("/issue",{country:"ke",click:"000001",kind:"gclid"})).status,400);
const ph=await issue("ph","sample_001"),m=message("ph",ph);
assert.equal((await post("/inbound/"+"0".repeat(64),m)).status,404);
for(const override of [{owner:true},{owner:null},{eventType:"messageDelivered"},{type:"image"},
  {channelPhoneNumber:"966500000009"},{channelType:"TikTok"},{forwarded:true},{replyContextId:"reply"},
  {timestamp:now-3600},{timestamp:now+1000},{text:"hello"},{text:m.text+m.text},
  {text:m.text.replace("الفلبين","إثيوبيا")},{text:m.text.split("\n")[0]}]){
  assert.equal((await input({...m,...override})).status,200);
}
assert.equal(rows().length,0);
for(const event of [m,m,message("ph",ph)])assert.equal((await input(event)).status,200);
assert.equal(rows().length,1);
await input(message("et",await issue("et","sample_001")));
assert.equal(rows().length,1);
for(const code of ["bd","et"]){
 const next=message(code,await issue(code,"sample_"+code));
 await input({...next,whatsappMessageId:m.whatsappMessageId});
 assert(!rows().some(r=>r["Google Click ID"]==="sample_"+code));
 await input(next);
}
for(const kind of ["wbraid","gbraid","utm"])await input(message("ph",await issue("ph",kind==="utm"?null:"braid_sample",kind)));
assert.equal(rows().length,3);
assert(!JSON.stringify(rows()).includes(m.whatsappMessageId));
db.exec("UPDATE requests SET created_at=1");
await worker.scheduled({},env);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM requests").get().n,0);
console.log("PASS receipt verification, three countries, no reach on opens, deduplication, exclusion and expiry");
