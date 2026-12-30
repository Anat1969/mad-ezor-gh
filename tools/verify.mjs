// בדיקת התוצרים: מבנה, שרשרת, ומקור לכל עובדה. עם --online גם אימות מילולי של כל ציטוט מול הדף עצמו.
// הרצה: node tools/verify.mjs [--online] [--cache <תיקייה עם קובצי JSON שמורים>]
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),arg=process.argv.slice(2),online=arg.includes('--online'),ci=arg.indexOf('--cache'),cache=ci>=0?arg[ci+1]:null;
const ctx={LEVEL:{},encodeURIComponent};vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'/data.js','utf8')+';globalThis.X={WORKS,SOURCES}',ctx);
const {WORKS,SOURCES}=ctx.X,bad=[],ok=m=>console.log('תקין:',m),need=(c,m)=>{if(!c)bad.push(m)};
const kinds=['ktava','maamar','masa','yetzira'];
for(const k of kinds)need(WORKS.filter(w=>w.k===k).length>=3,`פחות משלושה תוצרים מסוג ${k}`);
need(new Set(WORKS.map(w=>w.id)).size===WORKS.length,'מזהה כפול');
for(const w of WORKS){need(kinds.includes(w.k),`${w.id}: סוג לא מוכר`);need(w.title&&w.ask,`${w.id}: חסרה כותרת או שאלה`);
 if(w.from)need(WORKS.some(x=>x.id===w.from),`${w.id}: התפתח מתוצר שלא קיים (${w.from})`);
 if(w.k==='maamar')need([1,2,3].includes(w.sure),`${w.id}: מאמר בלי מד ודאות`);
 if(w.k==='yetzira')need(w.body.some(b=>b[0]==='imag')&&w.body.some(b=>b[0]==='fact'),`${w.id}: יצירה בלי בסיס או בלי דמיון מסומן`);
 for(const [l,t,s] of w.body){if(l==='fact')need(s&&SOURCES[s],`${w.id}: עובדה בלי מקור: ${String(t).slice(0,40)}`);if(s)need(SOURCES[s],`${w.id}: מקור לא קיים (${s})`)}}
const up=w=>{const a=[];while(w){a.push(w.k);w=WORKS.find(x=>x.id===w.from)}return a.join('>')};
need(WORKS.some(w=>up(w)==='yetzira>masa>maamar>ktava'),'אין שרשרת מלאה: כתבה, מאמר, מסה, יצירה');
const used=new Set(WORKS.flatMap(w=>w.body.map(b=>b[2]).filter(Boolean)));
ok(`${WORKS.length} תוצרים, ${used.size} מקורות בשימוש`);
if(online||cache){const norm=s=>s.replace(/\s+/g,' ');const sleep=ms=>new Promise(r=>setTimeout(r,ms));let n=0;
 for(const [id,s] of Object.entries(SOURCES)){if(!s.p)continue;let text=null;
  if(cache){try{text=Object.values(JSON.parse(fs.readFileSync(path.join(cache,s.p+'.json'),'utf8')).query.pages)[0].extract}catch{}}
  for(let i=0;text==null&&online&&i<6;i++){try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&titles='+encodeURIComponent(s.p),{headers:{'User-Agent':'source-check/1.0'}});if(r.ok)text=Object.values((await r.json()).query.pages)[0].extract;else await sleep(12000)}catch{await sleep(12000)}}
  if(text==null){bad.push(`${id}: הדף לא נטען`);continue}text=norm(text);
  for(const q of s.q){if(text.includes(norm(q)))n++;else bad.push(`${id}: הציטוט לא נמצא בדף: "${q}"`)}if(online)await sleep(4000)}
 ok(`${n} ציטוטים נמצאו מילה במילה בדפי המקור`)}
if(bad.length){console.error('נכשל:\n'+bad.join('\n'));process.exit(1)}console.log('הכול עבר.');
