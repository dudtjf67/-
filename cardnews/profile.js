// 사용법: FONT_DIR=<글꼴 폴더> node cardnews/profile.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const F=path.resolve(process.env.FONT_DIR||'fonts'),O=path.join(__dirname,'프로필');
const NAME='띠랭킹 | 띠별 운세 순위',BIO=['🏆 띠·별자리·MBTI 운세 순위','💰 재물운 💘 연애운 🍀 귀인운','📌 저장해두고 친구 띠도 확인!','👇 몇 띠인지 댓글로 알려주세요','※ 재미로 보는 콘텐츠입니다'];
const len=[...BIO.join('\n')].length;if(len>150)throw Error('소개글 150자 초과 '+len);console.log('소개글',len+'자');
const H=[['재물운','💰','#3a2600','#ffd23f'],['연애운','💘','#3d0522','#ff6fa8'],['귀인운','🍀','#00332b','#5ef0c0'],['MBTI','🧠','#04263f','#4fc3ff'],['풍수','🏠','#0f2e08','#8fe35a']];
const css=`<meta charset=utf8><link rel=stylesheet href="file://${F}/black-han-sans/index.css"><style>@font-face{font-family:P;font-weight:500;src:url(file://${F}/Pretendard-Medium.woff2)}@font-face{font-family:P;font-weight:800;src:url(file://${F}/Pretendard-ExtraBold.woff2)}*{box-sizing:border-box;margin:0}body{font-family:P,'Noto Color Emoji';font-weight:500}.e{font-family:'Noto Color Emoji'}</style>`;
const animals=[...'🐭🐮🐯🐰🐲🐍🐴🐑🐵🐔🐶🐷'];
const pic=`${css}<body style="width:1080px;height:1080px;position:relative;background:radial-gradient(circle,#6b1010,#1a0305 72%)">
<div style="position:absolute;inset:190px;border-radius:50%;border:14px solid #ffd23f"></div>
${animals.map((a,i)=>{const t=(i*30-90)*Math.PI/180;return `<div class=e style="position:absolute;font-size:100px;line-height:1;transform:translate(-50%,-50%);left:${540+438*Math.cos(t)}px;top:${540+438*Math.sin(t)}px">${a}</div>`}).join('')}
<div class=e style="position:absolute;top:222px;width:100%;text-align:center;font-size:150px;line-height:1.1">👑</div>
<div style="position:absolute;top:352px;width:100%;text-align:center;font:800 400px/1.15 P;color:#ffd23f">띠</div>`;
const hl=h=>`${css}<body style="width:1080px;height:1920px;display:grid;place-items:center;background:radial-gradient(circle,${h[2]},#08080b 85%)"><div style="width:660px;height:660px;border-radius:50%;border:16px solid ${h[3]};display:grid;place-items:center"><span class=e style="font-size:340px;line-height:1">${h[1]}</span></div>`;
const u=f=>'file://'+encodeURI(f);
const mock=()=>{const cards=fs.readdirSync(path.join(__dirname,'피드_4x5')).sort().slice(0,9);return `${css}<body style="width:1080px;background:#fff;color:#111;padding:44px 0 0">
<div style="padding:0 40px"><div style="font-weight:800;font-size:44px;margin-bottom:30px">프로필 미리보기 (예시)</div>
<div style="display:flex;gap:44px;align-items:center"><img src="${u(path.join(O,'프로필사진.png'))}" style="width:240px;border-radius:50%"><div style="font-weight:800;font-size:38px">${NAME}</div></div>
<div style="font-size:35px;line-height:1.45;margin-top:26px">${BIO.join('<br>')}</div>
<div style="display:flex;justify-content:space-between;margin:36px 0">${H.map(h=>`<div style="text-align:center;font-size:30px"><div style="width:160px;height:160px;border-radius:50%;background:url('${u(path.join(O,'하이라이트_'+h[0]+'.png'))}') center/190px auto;margin-bottom:10px"></div>${h[0]}</div>`).join('')}</div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px">${cards.map(c=>`<img src="${u(path.join(__dirname,'피드_4x5',c))}" style="width:100%;aspect-ratio:3/4;object-fit:cover">`).join('')}</div>`};
(async()=>{const b=await chromium.launch(),p=await b.newPage();fs.mkdirSync(O,{recursive:true});
const shot=async(h,n,w,ht,full)=>{const f=path.join(F,'_p.html');fs.writeFileSync(f,'<!doctype html>'+h);await p.setViewportSize({width:w,height:ht});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(O,n+'.png'),fullPage:!!full})};
await shot(pic,'프로필사진',1080,1080);for(const h of H)await shot(hl(h),'하이라이트_'+h[0],1080,1920);await shot(mock(),'미리보기',1080,800,true);await b.close()})();
