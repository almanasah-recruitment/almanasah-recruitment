// Run against a local production build: node --test tests/country-messages.test.mjs
import {test} from "node:test";
import assert from "node:assert/strict";

const origin = "http://127.0.0.1:" + (process.env.PORT || 3000);
const countries = {ph:"الفلبين",et:"إثيوبيا",bd:"بنغلاديش"};
async function links(path) {
  const response = await fetch(origin+path, {redirect:"error"});
  assert.equal(response.status,200);
  const html = await response.text();
  if (html.includes('action="/api/country-order"')) {
    assert.match(path,/^\/countries\?(gclid=|wbraid=|gbraid=|utm_source=google&utm_medium=cpc)/);
    const forms = Array.from(html.matchAll(/<form [^>]*action="\/api\/country-order"[^>]*>(.*?)<\/form>/gs), ([,body])=>body);
    assert.equal(forms.length,3);
    for(const [index,body] of forms.entries()){
      const code=Object.keys(countries)[index];
      assert.ok(body.includes('value="'+code+'"')&&body.includes('data-country="'+code+'"'));
      assert.ok(body.includes('name="measure"')&&body.includes('value="yes"'));
      assert.ok(body.includes('طلب دون قياس الإعلان'));
    }
  }
  const parsed = Array.from(html.matchAll(/<a\b[^>]*href="(https:\/\/wa\.me\/[^"]+)"[^>]*>/g),
    ([tag,href]) => ({code:tag.match(/data-country="(\w+)"/)?.[1],url:new URL(href.replaceAll("&amp;","&"))}));
  if(html.includes('action="/api/country-order"')){
    const forms=Array.from(html.matchAll(/<form [^>]*action="\/api\/country-order"[^>]*>(.*?)<\/form>/gs), ([,body])=>body);
    for (const form of forms) {
      const code=form.match(/data-country="(\w+)"/)[1];
      const found=parsed.find(a=>form.includes('href="'+a.url.href+'"'));
      assert.ok(found);
      found.code=code;
    }
  }
  return parsed;
}

test("only Google ad landings use the three natural WhatsApp messages", async () => {
  const organic = await links("/countries");
  const general = list => list.filter(x=>!x.code).map(x=>x.url.href);
  assert.ok(general(organic).length);
  for(const path of ["/countries?utm_source=google&utm_medium=cpc",
    "/countries?gclid=local_sample","/countries?wbraid=local_sample","/countries?gbraid=local_sample"]) {
    const all = await links(path);
    assert.deepEqual(general(all),general(organic));
    const cards = all.filter(x=>x.code);
    assert.deepEqual(cards.map(x=>x.code),Object.keys(countries));
    for(const {code,url} of cards) {
      assert.equal(url.pathname,"/966558811538");
      assert.deepEqual(Array.from(url.searchParams),[["text",
        `السلام عليكم، أرغب في الاطلاع على السير الذاتية المتاحة للاستقدام من ${countries[code]}.`]]);
    }
  }
});

test("direct, other sources, home page and invalid parameters keep the original message", async () => {
  for(const path of ["/countries","/?gclid=local_sample","/?utm_source=google&utm_medium=cpc",
    "/countries?utm_source=google&utm_medium=organic","/countries?utm_source=other&utm_medium=cpc",
    "/countries?gclid=","/countries?gclid=local_sample&gclid=invalid","/countries?gclid=%3Cinvalid%3E"]) {
    const cards=(await links(path)).filter(x=>x.code);
    assert.deepEqual(cards.map(x=>x.code),Object.keys(countries));
    for(const {code,url} of cards) assert.equal(url.searchParams.get("text"),
      `مرحبًا، أريد طلب استقدام\nالجنسية: ${countries[code]}`);
  }
});
