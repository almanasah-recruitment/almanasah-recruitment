import {test} from 'node:test';
import assert from 'node:assert/strict';
const origin="http://127.0.0.1:"+(process.env.PORT||3000);
const names={ph:'الفلبين',et:'إثيوبيا',bd:'بنغلاديش'};
test('Three direct country links with no message tracking or reference',async()=>{
  for(const path of ["/countries","/countries?utm_source=google&utm_medium=cpc","/countries?gclid=local_sample","/countries?gbraid=local_sample","/countries?wbraid=local_sample","/","/?gclid=local_sample"]){
    const response=await fetch(origin+path);
    assert.equal(response.status,200);
    const html=await response.text();
    assert.doesNotMatch(html,/country-order|رقم الطلب|طلب دون قياس الإعلان|mnsa-country-refs|WATI/);
    assert.match(html,/<footer[^>]*>.*جميع الحقوق محفوظة.*<\/footer>/s);
    assert.doesNotMatch(html,/id="privacy"|id="ad-notice"|mnsa-choice|الخصوصية وقياس الإعلانات|السماح بالقياس|بدون قياس|هل تسمح بقياس/);
    const cards=[...html.matchAll(/<article\b[^>]*>(.*?)<\/article>/gs)].filter(m=>m[1].includes('data-country='));
    assert.equal(cards.length,3);
    for(const [i,code] of Object.keys(names).entries()){
      const body=cards[i][1];
      assert.equal((body.match(/<(?:a|button)\b/g)||[]).length,1);
      assert.ok(body.includes('data-country="'+code+'"'));
      const u=new URL(body.match(/href="([^"]+)"/)[1]);
      assert.equal(u.origin+u.pathname,'https://wa.me/966558811538');
      assert.deepEqual([...u.searchParams],[['text',`السلام عليكم، أرغب في الاطلاع على السير الذاتية المتاحة للاستقدام من ${names[code]}.`]]);
    }
  }
});
