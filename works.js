// ספריית התוצרים: גיליון A4 לכל תוצר, הורדה של אחד או של הכול כמסמך אחד
const KIND={ktava:['כתבה','מספרת','תחקיר'],maamar:['מאמר','מכריע','ניתוח'],masa:['מסה','שואלת','חקירה רעיונית'],yetzira:['יצירה','ממציאה','דמיון מבוסס'],area:['גיליון אזור','מודד','מדידה']};
const SURE=['','לא מוכרע','סביר','מבוסס'];
const plain=s=>String(s).replace(/==|\*\*/g,'');
const byId=id=>allWorks().find(w=>w.id===id);
const kids=id=>WORKS.filter(w=>w.from===id);
// גיליון שהמנוע בונה מהמקום שנטען, בלי בינה: כל מספר נמדד עכשיו מהמפה הפתוחה
function areaWork(d){if(!d||d.demo)return null;const c=d.cells,rs=d.tests.map(([,t])=>spear(t.map(o=>o.b),t.map(o=>o.g))),[v,k]=verdict(rs),at=i=>`שורה ${Math.floor(i/N)+1} מצפון, עמודה ${i%N+1} ממערב`,top=f=>c.reduce((m,o,i)=>f(o)>f(c[m])?i:m,0),gi=top(o=>o.g),bi=top(o=>o.b),xi=top(o=>Math.min(o.b/(d.b||1),o.g/(d.g||1)));
 return{id:'area',k:'area',min:1,title:`${d.name}: ==${f1(d.b)}% בנוי, ${f1(d.g)}% ירוק==`,body:[
 ['h','המדידה'],
 ['fact',`בריבוע של ${d.km} על ${d.km} ק״מ סביב ${d.name}: **${f1(d.b)}%** מהשטח בנוי, **${f1(d.g)}%** ירוק, ויש **${f1(d.r)}** ק״מ רחוב לקמ״ר.`,'live'],
 ['fact',`${share(d.nog)}.`,'live'],
 ['fact',`התא הירוק ביותר: ${at(gi)}, ${f1(c[gi].g)}% ירוק. התא הבנוי ביותר: ${at(bi)}, ${f1(c[bi].b)}% בנוי.`,'live'],
 ...(d.t!=null?[['fact',`החום בצהריים, בממוצע של 14 הימים האחרונים: ${f1(d.t)} מעלות.`,'live']]:[]),
 ...(d.part?[['wrong','השרת החזיר נתונים חלקיים. המספרים נמוכים מהאמת.']]:[]),
 ['h','הקשר'],
 ['interp',`${rel('b','g',rs[0])}. ${v}.`],
 ['interp','בינוי וירוק מתחרים על אותה קרקע, ולכן קשר הפוך ביניהם צפוי מראש. מעניין דווקא התא שחורג ממנו.'],
 ['q',k===2?'הקשר מחזיק.\nעכשיו צריך רחוב.':k===1?'סימן לבדיקה,\nלא בסיס להחלטה.':'הקשר שייך לרשת,\nלא לשכונה.'],
 ['h','לאן יוצאים'],
 ['hyp',`התא שיש בו גם הרבה בינוי וגם הרבה ירוק: ${at(xi)}. בודקים בסיור: מה מאפשר שם את שניהם יחד.`]],
 ask:'מה יש בתא הזה, שהמפה לא יודעת לספר?',when:d.at}}
const allWorks=()=>{const a=areaWork(S);return a?[...WORKS,a]:WORKS};
function sheet(w){const K=KIND[w.k],src=[],lv=new Set(),n=id=>{let i=src.indexOf(id);if(i<0)i=src.push(id)-1;return i+1},f=w.from&&byId(w.from),i=WORKS.indexOf(w);
 const body=w.body.map(([l,t,s])=>{if(l==='h')return`<h4>${rich(t)}</h4>`;if(l==='q')return`<p class="q">${rich(t)}</p>`;if(l)lv.add(l);const h=sent(t);return`<div class="bl ${l||''}">${s?h.replace(/<\/span><\/div>$/,`<sup>${n(s)}</sup></span></div>`):h}</div>`}).join('');
 return`<section class="sheet k-${w.k}" data-id="${w.id}"><div class="strip"><b>${K[0]}</b><span>${K[2]}</span><span>${w.min===1?'דקת קריאה':w.min+' דקות קריאה'}</span>${f?`<span>התפתח מ${KIND[f.k][0]}: ${esc(plain(f.title))}</span>`:''}${w.when?`<span>נמדד ב-${esc(w.when)}</span>`:''}<i class="num">${i<0?'':String(i+1).padStart(2,'0')+' / '+WORKS.length}</i></div>
 <h1>${rich(w.title)}</h1><div class="body">${body}${w.sure?`<div class="sure" role="img" aria-label="מד ודאות: ${SURE[w.sure]}"><b>מד ודאות</b>${[1,2,3].map(x=>`<i class="${x<=w.sure?'on':''}"></i>`).join('')}<span>${SURE[w.sure]}</span></div>`:''}</div>
 <div class="foot"><p class="ask"><b>השאלה שנשארת:</b> ${rich(w.ask)}</p><p class="lg">${[...lv].map(l=>`<span class="tag ${l}">${LEVEL[l]}</span>`).join('')}</p>${src.length?`<div class="src">${src.map((id,i)=>`<p>${i+1}. ${esc(SOURCES[id].t)}. <span dir="ltr">${esc(decodeURI(SOURCES[id].u).replace(/^https?:\/\//,''))}</span></p>`).join('')}</div>`:''}<p class="sig"><span>מד אזור</span><span dir="ltr">mad-ezor-gh.vercel.app</span><span>ענת שטיבלמן</span></p></div></section>`}
function toc(){return`<section class="sheet toc"><div class="strip"><b>מד אזור</b><span>כל התוצרים במסמך אחד</span><i class="num">${new Date().toLocaleDateString('he-IL')}</i></div><h1>ארבע דרכים לחשוב על <mark>אותה מפה</mark></h1><div class="body"><p class="bl">כתבה מספרת. מאמר מכריע. מסה שואלת. יצירה ממציאה.</p>${['ktava','maamar','masa','yetzira'].map(k=>`<h4>${KIND[k][0]}: ${KIND[k][2]}</h4>${WORKS.filter(w=>w.k===k).map(w=>`<p class="ti"><i class="num">${String(WORKS.indexOf(w)+1).padStart(2,'0')}</i>${esc(plain(w.title))}</p>`).join('')}`).join('')}<h4>שרשרת אחת, ארבעה מנגנונים</h4><p class="bl">${chain().map(w=>`<b>${KIND[w.k][0]}</b> ${esc(plain(w.title))}`).join('<br>')}</p></div><div class="foot"><p class="lg">${['fact','interp','hyp','imag'].map(l=>`<span class="tag ${l}">${LEVEL[l]}</span>`).join('')}</p><p class="sig"><span>מד אזור</span><span dir="ltr">mad-ezor-gh.vercel.app</span><span>ענת שטיבלמן</span></p></div></section>`}
const chain=()=>{const a=[];let w=WORKS.find(x=>x.k==='yetzira'&&byId(x.from)?.from&&byId(byId(x.from).from)?.from);while(w){a.unshift(w);w=w.from&&byId(w.from)}return a};
// הגוף קטן עד שהוא נכנס למסגרת. הגיליון אף פעם לא נחתך
function fit(el){const b=$('.body',el);let fs=30;const over=()=>b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1;el.style.setProperty('--fs',fs+'px');while(over()&&fs>9.5){fs-=.5;el.style.setProperty('--fs',fs+'px')}return fs}
function library(m,cur){const list=allWorks(),w=list.find(x=>x.id===cur)||list[0],next=kids(w.id),area=list.find(x=>x.k==='area');
 m.innerHTML=`<div class="lib"><aside class="noprint"><div class="lead"><h1>${WORKS.length} תוצרים, <mark>מסמך אחד</mark></h1><p class="mute">כל תוצר הוא גיליון A4. מורידים אחד, או את כולם יחד.</p></div>
 <div class="row dl"><button class="go" data-a="pdfAll">הורדת הכול (PDF)</button><button data-a="docAll">הכול לעריכה (Word)</button><button data-a="pdfOne" data-id="${w.id}">הגיליון הזה (PDF)</button><button onclick="print()">הדפסה</button></div>
 <nav class="idx" aria-label="רשימת התוצרים">${['ktava','maamar','masa','yetzira'].map(k=>`<div><h3>${KIND[k][0]} <span class="mute">${KIND[k][1]}</span></h3>${WORKS.filter(x=>x.k===k).map(x=>`<a href="#/works/${x.id}" ${x===w?'aria-current="true"':''}>${esc(plain(x.title))}</a>`).join('')}</div>`).join('')}
 <div><h3>מהאזור שלך <span class="mute">נבנה בלחיצה</span></h3>${area?`<a href="#/works/area" ${w===area?'aria-current="true"':''}>${esc(plain(area.title))}</a>`:`<a href="#/area">בוחרים מקום, והגיליון שלו נבנה כאן לבד</a>`}</div></nav>
 ${next.length||w.from?`<div class="row">${w.from?`<a class="btn" href="#/works/${w.from}">התפתח מ${KIND[byId(w.from).k][0]}</a>`:''}${next.map(x=>`<a class="btn" href="#/works/${x.id}">להמשיך ל${KIND[x.k][0]}</a>`).join('')}</div>`:''}</aside>
 <div class="stage"><div class="zoom">${sheet(w)}</div></div></div>`;
 const s=$('.sheet',m),z=$('.zoom',m),st=$('.stage',m),size=()=>{const k=Math.min(1,st.clientWidth/794,innerWidth>820?(innerHeight-96)/1123:1);z.style.zoom=k};size();fit(s);(document.fonts?.ready||Promise.resolve()).then(()=>s.isConnected&&fit(s));onresize=()=>s.isConnected&&size()}
const need2=src=>new Promise((ok,no)=>{if($(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
let making=false;
async function pdf(list,name,withToc){if(making)return;making=true;const box=document.createElement('div');box.className='offstage';document.body.append(box);
 try{toast('מכינה את המסמך');await Promise.all([need2('./vendor/html2canvas.min.js'),need2('./vendor/jspdf.umd.min.js')]);await document.fonts?.ready;const doc=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),pages=[...(withToc?[toc()]:[]),...list.map(sheet)];
  for(let i=0;i<pages.length;i++){box.innerHTML=pages[i];const el=box.firstElementChild;fit(el);toast(`עמוד ${i+1} מתוך ${pages.length}`);const c=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',logging:false});if(i)doc.addPage();doc.addImage(c.toDataURL('image/jpeg',.9),'JPEG',0,0,210,297)}
  doc.save(name);toast(pages.length>1?`המסמך ירד: ${pages.length} עמודים`:'הגיליון ירד')}catch(e){console.error(e);toast('ההורדה לא הצליחה. אפשר להשתמש בכפתור הדפסה, ולשמור כ-PDF.')}finally{box.remove();making=false}}
// קובץ Word אחד לעריכה: טקסט חי, מימין לשמאל, עמוד לכל תוצר
function wordDoc(list){const st=s=>rich(s).replace(/<mark>/g,'<span style="background:#FFE45C">').replace(/<\/mark>/g,'</span>'),one=w=>{const src=[],n=id=>{let i=src.indexOf(id);if(i<0)i=src.push(id)-1;return i+1},f=w.from&&byId(w.from);
  return`<p class="k">${KIND[w.k][0]} · ${KIND[w.k][2]}${f?` · התפתח מ${KIND[f.k][0]}: ${esc(plain(f.title))}`:''}</p><h1>${st(w.title)}</h1>${w.body.map(([l,t,s])=>l==='h'?`<h2>${st(t)}</h2>`:l==='q'?`<p class="q">${st(t).replace(/\n/g,'<br>')}</p>`:`<p>${l?`<span class="l ${l}">[${LEVEL[l]}]</span> `:''}${st(t).split(/(?<=\.)\s+/).join('<br>')}${s?`<sup>${n(s)}</sup>`:''}</p>`).join('')}${w.sure?`<p><b>מד ודאות:</b> ${SURE[w.sure]}</p>`:''}<p><b>השאלה שנשארת:</b> ${st(w.ask)}</p>${src.length?`<p class="s">מקורות:<br>${src.map((id,i)=>`${i+1}. ${esc(SOURCES[id].t)}. <a href="${esc(SOURCES[id].u)}">${esc(decodeURI(SOURCES[id].u))}</a>`).join('<br>')}</p>`:''}`};
 return`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="he" dir="rtl"><head><meta charset="utf-8"><title>מד אזור: כל התוצרים</title><style>@page{size:A4;margin:2cm}body{direction:rtl;text-align:right;font-family:Arial,sans-serif;font-size:12pt;line-height:1.5}h1{font-size:22pt;font-weight:normal;margin:0 0 10pt}h2{font-size:11pt;margin:12pt 0 2pt;color:#5F6268}p{margin:0 0 7pt}.k,.s{color:#5F6268;font-size:9.5pt}.q{font-family:"Times New Roman",serif;font-size:15pt;margin:10pt 0}.l{font-size:9pt;font-weight:bold}.fact{color:#1E6B45}.interp{color:#9A5B00}.hyp{color:#5F6268}.imag{color:#5B3A8C}.wrong{color:#A32020}.br{page-break-before:always}</style></head><body dir="rtl"><p class="k">מד אזור · ${new Date().toLocaleDateString('he-IL')} · ענת שטיבלמן</p><h1>מד אזור: ${list.length} תוצרים במסמך אחד</h1><p>כתבה מספרת. מאמר מכריע. מסה שואלת. יצירה ממציאה.</p>${list.map((w,i)=>`<p>${i+1}. ${KIND[w.k][0]}: ${esc(plain(w.title))}</p>`).join('')}${list.map(w=>`<br clear="all" class="br" style="page-break-before:always">${one(w)}`).join('')}</body></html>`}
const WA=({pdfAll(){pdf(allWorks(),'mad-ezor-works.pdf',true)},pdfOne(d){const w=byId(d.id);pdf([w],`mad-ezor-${w.id}.pdf`)},docAll(){download('mad-ezor-works.doc','\uFEFF'+wordDoc(allWorks()),'application/msword');toast('קובץ Word ירד, ואפשר לערוך אותו')}});
