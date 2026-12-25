// 사용법: FONT_DIR=<글꼴 폴더> node cardnews/render.js
// FONT_DIR 에는 Pretendard-*.woff2 와 black-han-sans/index.css 가 있어야 합니다.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const cards=require('./cards.js'),F=path.resolve(process.env.FONT_DIR||'fonts');
const face=(w,n)=>`@font-face{font-family:P;font-weight:${w};src:url(file://${F}/Pretendard-${n}.woff2)}`;
const html=c=>`<!doctype html><meta charset=utf8><link rel=stylesheet href="file://${F}/black-han-sans/index.css"><style>
${face(600,'SemiBold')}${face(800,'ExtraBold')}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;font-family:P,'Noto Color Emoji';color:#fff;background:radial-gradient(circle at 50% 24%,${c.bg},#08080b 72%)}
#s{position:absolute;top:285px;left:0;width:1080px;height:1350px;padding:26px 44px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
.t{font-weight:800;font-size:46px;line-height:1.2}.h{font-family:'Black Han Sans','Noto Color Emoji';font-size:112px;line-height:1.12;white-space:nowrap}.h b{font-weight:400;color:${c.c}}
.l{width:100%;background:#fffaf0;color:#17161a;border-radius:30px;padding:10px;border:6px solid ${c.c}}
.r{display:flex;align-items:center;height:79px;padding:0 16px;border-radius:16px;white-space:nowrap}.r+.r{border-top:1px solid #e8dfcf}
.r.k{background:color-mix(in srgb,${c.c} 38%,#fffaf0)}
.n{width:88px;font-weight:800;font-size:38px}.k .n{color:#c4141c}.e{width:62px;font-size:44px;font-family:'Noto Color Emoji'}
.m{font-weight:800;font-size:40px;width:${c.id.startsWith('10')?290:c.id.startsWith('08')?214:180}px}.d{flex:1;font-weight:600;font-size:${c.id.startsWith('10')?35:39}px;letter-spacing:-.02em;line-height:1.15}.d small{display:block;font-size:22px;color:#6d6560;letter-spacing:0}
.c{font-weight:800;font-size:40px;color:${c.c}}</style><div id=s><div style="text-align:center"><div class=t>${c.top}</div><div class=h><b>${c.a}</b> ${c.b}</div></div>
<div class=l>${c.rows.map((r,i)=>`<div class="r ${i<3?'k':''}"><div class=n>${i+1}위</div><div class=e>${r[0]}</div><div class=m>${r[1]}</div><div class=d>${r[2]?`<small>${r[2]}</small>`:''}${r[3]}</div></div>`).join('')}</div><div class=c>${c.cta}</div></div>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
for(const d of ['릴스_9x16','피드_4x5'])fs.mkdirSync(path.join(__dirname,d),{recursive:true});
for(const c of cards){const f=path.join(F,'_t.html');fs.writeFileSync(f,html(c));await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
const bad=await p.evaluate(()=>{const o=[...document.querySelectorAll('.d,.m,.n,.r')].filter(e=>e.scrollWidth>e.clientWidth).map(e=>e.textContent);const h=document.querySelector('.h');if(h.offsetWidth>1000)o.push('제목 '+h.offsetWidth);const s=document.querySelector('#s');if(s.scrollHeight>1350)o.push('높이 '+s.scrollHeight);return o});
if(c.rows.length!==12||new Set(c.rows.map(r=>r[1])).size!==12)bad.push('12개 아님');console.log(c.id,bad.length?bad:'OK');
await p.screenshot({path:path.join(__dirname,'릴스_9x16',c.id+'.png')});
await p.screenshot({path:path.join(__dirname,'피드_4x5',c.id+'.png'),clip:{x:0,y:285,width:1080,height:1350}});}
await b.close()})();
