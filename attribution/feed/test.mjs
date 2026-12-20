import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";
import {createHash,randomBytes} from "node:crypto";
import assert from "node:assert/strict";
import locked from "./reader.mjs";
const read=file=>readFileSync(new URL(file,import.meta.url),"utf8");
const key=randomBytes(32).toString("hex");
const auth="Basic "+Buffer.from("test:"+key).toString("base64");
const hash=createHash("sha256").update(auth).digest("hex");
const source=read("reader.mjs").replace("REPLACE_AFTER_APPROVAL",hash);
const app=(await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"))).default;
const db=new DatabaseSync(":memory:");
db.exec(read("../schema.sql"));
const env={DB:{prepare:sql=>({all:()=>({results:db.prepare(sql).all()})})}};
const get=(authorization=auth,worker=app)=>worker.fetch(new Request("https://test.invalid/ads/received.csv",{headers:{authorization}}),env);
assert.equal((await get(auth,locked)).status,404);
assert.equal((await get("")).status,401);
assert.equal((await get(auth.slice(0,-4)+"AAAA")).status,401);
const now=Math.floor(Date.now()/1000);
for(const [i,kind,id,age,received] of [
 [1,"gclid","demo_valid",0,now],[2,"gclid","demo_no_message",0,null],
 [3,"gclid","demo_expired",2592001,now-1],[4,"utm",null,0,now],
 [5,"gbraid","demo_braid",0,now],[6,"wbraid","demo_braid",0,now],
 [7,"gclid","injected,field",0,now]
])db.prepare("INSERT INTO requests (ref,country,kind,click_id,created_at,received_at) VALUES(?,?,?,?,?,?)")
.run(String(100000000+i),"ph",kind,id,now-age,received);
const r=await get(),csv=await r.text();
assert.equal(r.status,200);
assert.equal(csv,await (await get()).text());
assert.equal(csv.trim().split("\n").length,2);
assert.match(csv,/demo_valid,MNSA WhatsApp Received,.*\+00:00,mnsa-100000001/);
assert.match(r.headers.get("cache-control"),/no-store/);
console.log("PASS disabled by default, authentication, correct fields, no unconfirmed, expired, malformed or unmatched records");
