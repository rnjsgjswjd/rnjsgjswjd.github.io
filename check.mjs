// 게시 전 점검: node check.mjs
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('items.json',import.meta.url),'utf8')),err=[];
const K=['id','title','source','url','published','region','areas','added','summary','deep','answers'],A=['easy','num','apply','sql','check'];
const AREA=['특약','지역','인수','손익 모니터링','방법론'],ids=new Set(),urls=new Set();
const BAD=/내 업무|우리 회사|우리 실적|담당 범위|범위 밖|사내|내 메모|[\w.+-]+@[\w-]+\.\w+/;
for(const i of d){const e=m=>err.push(`${i.id}: ${m}`);
  for(const k of Object.keys(i))if(!K.includes(k))e('허용되지 않은 필드 '+k);
  for(const k of K)if(!(k in i))e('빠진 필드 '+k);
  if(!/^[a-z0-9-]+$/.test(i.id)||ids.has(i.id))e('id 형식 또는 중복');ids.add(i.id);
  if(!/^https:\/\//.test(i.url)||urls.has(i.url))e('url 형식 또는 중복');urls.add(i.url);
  if(!['국내','해외'].includes(i.region))e('region');if(!/^\d{4}-\d\d-\d\d$/.test(i.added))e('added');
  if(!Array.isArray(i.areas)||i.areas.some(a=>!AREA.includes(a)))e('areas');if(!i.summary)e('summary 없음');
  for(const k of A)if(!i.answers?.[k])e('answers.'+k+' 없음');for(const k of Object.keys(i.answers||{}))if(!A.includes(k))e('answers.'+k);
  const m=JSON.stringify(i).match(BAD);if(m)e('공개하면 안 되는 표현: '+m[0])}
if(err.length){console.error(err.join('\n'));process.exit(1)}console.log(`통과: ${d.length}건`);
