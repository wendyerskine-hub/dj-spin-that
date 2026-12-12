/* DJ Spin That · "Save my card" images.
   DJCard.make(opts) draws a 1080x1920 story card (PNG blob); DJCard.share(opts) opens the phone's share sheet
   with the image (Save Image / Instagram / TikTok), or shows it with a Download button on computers.
   opts: {mood:"home" for the night-sky "watching from home" look, kicker, headline, sub, label, lines:[string|{text,hl}], cta, url, file, text, track, allowPhoto, photo}
   allowPhoto: the popup offers "Add my photo" (drawn on the device, never uploaded) and opens before the share sheet.            */
(function(){
const W=1080,H=1920,PAD=84;
const C={bg:"#0c0a12",ink:"#ffffff",lilac:"#d9c6ff",red:"#ff2a4b",violet:"#a855f7",dim:"rgba(255,255,255,.62)"};
const F={brand:"'Black Han Sans', Geist, system-ui, sans-serif",head:"Geist, system-ui, sans-serif",mono:"'Geist Mono', ui-monospace, Menlo, monospace"};
function wrap(ctx,text,maxW){const words=String(text).split(/\s+/);const out=[];let line="";
  for(const w of words){const t=line?line+" "+w:w;if(ctx.measureText(t).width<=maxW||!line)line=t;else{out.push(line);line=w}}if(line)out.push(line);return out}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
async function fonts(){try{await Promise.all([document.fonts.load("400 120px 'Black Han Sans'"),document.fonts.load("800 50px Geist"),document.fonts.load("600 50px Geist"),document.fonts.load("400 40px Geist"),document.fonts.load("600 40px 'Geist Mono'")])}catch(e){}}
async function make(o){await fonts();const cv=document.createElement("canvas");cv.width=W;cv.height=H;const ctx=cv.getContext("2d");
  // ground: red glow top-left, violet glow bottom-right
  ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
  if(o.photo){const im=o.photo,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,sc=Math.max(W/iw,H/ih),dw=iw*sc,dh=ih*sc;
    ctx.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);
    // darken so the words stay easy to read: strong at the top (headline) and bottom (link), lighter in the middle
    const sh=ctx.createLinearGradient(0,0,0,H);sh.addColorStop(0,"rgba(12,10,18,.9)");sh.addColorStop(.42,"rgba(12,10,18,.72)");sh.addColorStop(.62,"rgba(12,10,18,.28)");sh.addColorStop(.82,"rgba(12,10,18,.55)");sh.addColorStop(1,"rgba(12,10,18,.92)");
    ctx.fillStyle=sh;ctx.fillRect(0,0,W,H)}
  let g;
  if(o.mood==="home"){ // watching from home: night sky, stars and a moon instead of the red stage glow
    if(!o.photo){g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0a0d2a");g.addColorStop(.6,"#140c2c");g.addColorStop(1,"#0c0a12");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
    g=ctx.createRadialGradient(0,0,0,0,0,1100);g.addColorStop(0,"rgba(80,110,255,.45)");g.addColorStop(1,"rgba(80,110,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
    for(let k=0;k<120;k++){const x=rnd()*W,y=rnd()*H*.8,r=rnd()*2.4+.8;ctx.fillStyle="rgba(255,255,255,"+(.3+rnd()*.6)+")";ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();if(r>2.8){ctx.fillRect(x-r*2.4,y-.6,r*4.8,1.2);ctx.fillRect(x-.6,y-r*2.4,1.2,r*4.8)}}
    const mx=W-250,my=H-770,mr=82;const mg=ctx.createRadialGradient(mx,my,mr*.6,mx,my,mr*2.4);mg.addColorStop(0,"rgba(255,236,170,.35)");mg.addColorStop(1,"rgba(255,236,170,0)");ctx.fillStyle=mg;ctx.fillRect(mx-mr*2.5,my-mr*2.5,mr*5,mr*5);
    {const dx=mr*.45,dy=-mr*.25,r2=mr*.86,d=Math.hypot(dx,dy),th=Math.atan2(dy,dx),al=Math.acos((d*d+mr*mr-r2*r2)/(2*d*mr)),cx2=mx+dx,cy2=my+dy,a1=th+al,a2=th-al,b1=Math.atan2(my+mr*Math.sin(a1)-cy2,mx+mr*Math.cos(a1)-cx2),b2=Math.atan2(my+mr*Math.sin(a2)-cy2,mx+mr*Math.cos(a2)-cx2);ctx.save();ctx.beginPath();ctx.arc(mx,my,mr,a1,a2+Math.PI*2);ctx.arc(cx2,cy2,r2,b2,b1,true);ctx.closePath();ctx.fillStyle="#ffe7a3";ctx.fill();ctx.restore()}
  }else{g=ctx.createRadialGradient(0,0,0,0,0,1100);g.addColorStop(0,"rgba(255,42,75,.55)");g.addColorStop(1,"rgba(255,42,75,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  g=ctx.createRadialGradient(W,H,0,W,H,1200);g.addColorStop(0,"rgba(168,85,247,.6)");g.addColorStop(1,"rgba(168,85,247,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // vinyl, bottom right
  const vx=W-60,vy=H-330,vr=330;ctx.save();ctx.beginPath();ctx.arc(vx,vy,vr,0,Math.PI*2);ctx.fillStyle="#08070c";ctx.fill();
  for(let r=vr-8;r>vr*.38;r-=9){ctx.beginPath();ctx.arc(vx,vy,r,0,Math.PI*2);ctx.strokeStyle=r%18<9?"#1b1626":"#120f1a";ctx.lineWidth=3;ctx.stroke()}
  ctx.beginPath();ctx.moveTo(vx,vy);ctx.arc(vx,vy,vr*.36,-Math.PI/2,Math.PI/2);ctx.fillStyle=C.red;ctx.fill();
  ctx.beginPath();ctx.moveTo(vx,vy);ctx.arc(vx,vy,vr*.36,Math.PI/2,Math.PI*1.5);ctx.fillStyle=C.violet;ctx.fill();
  ctx.beginPath();ctx.arc(vx,vy,12,0,Math.PI*2);ctx.fillStyle="#08070c";ctx.fill();ctx.restore();
  // logo top right
  ctx.textBaseline="alphabetic";ctx.textAlign="right";ctx.font=`400 64px ${F.brand}`;ctx.fillStyle=C.red;ctx.fillText("DJ SPIN",W-PAD,PAD+70);ctx.fillStyle=C.violet;ctx.fillText("THAT",W-PAD,PAD+136);
  ctx.textAlign="left";let y=PAD+60;
  // kicker
  if(o.kicker){ctx.font=`600 34px ${F.mono}`;ctx.fillStyle=C.lilac;for(const l of wrap(ctx,o.kicker.toUpperCase(),W-PAD*2-300)){ctx.fillText(l,PAD,y);y+=46}}
  y=Math.max(y,PAD+220);
  // headline: shrink until it fits in 3 lines
  const maxW=W-PAD*2;let size=o.headMax||150,lines;
  do{ctx.font=`400 ${size}px ${F.brand}`;lines=[].concat(...String(o.headline||"").split("\n").map(p=>wrap(ctx,p,maxW)));size-=6}while((lines.length>3||lines.some(l=>ctx.measureText(l).width>maxW))&&size>60);
  size+=6;ctx.fillStyle=C.ink;for(const l of lines){y+=size*.98;ctx.fillText(l,PAD,y)}
  y+=30;
  if(o.sub){ctx.font=`400 40px ${F.head}`;ctx.fillStyle=C.lilac;for(const l of wrap(ctx,o.sub,maxW)){y+=50;ctx.fillText(l,PAD,y)}}
  // list
  const items=(o.lines||[]).map(x=>typeof x==="string"?{text:x}:x);
  if(items.length){y+=56;if(o.label){ctx.font=`600 30px ${F.mono}`;ctx.fillStyle=C.dim;ctx.fillText(o.label.toUpperCase(),PAD,y);y+=20}
    // long lists (a whole remix) go in two columns and stop above the record
    const cols=items.length>12?2:1,per=Math.ceil(items.length/cols),colW=cols===2?(maxW-40)/2:maxW-40;
    const room=(cols===2?H-700:H-420)-y;let ls=Math.min(62,Math.floor(room/per/1.32));ls=Math.max(ls,24);const lh=Math.round(ls*1.32);
    const y0=y;items.forEach((it,k)=>{const c=Math.floor(k/per),x=PAD+c*(colW+40);const yy=y0+(k%per+1)*lh;
      ctx.font=`${it.hl?800:600} ${ls}px ${F.head}`;let t=it.text;while(ctx.measureText(t).width>colW-(it.hl?24:0)&&t.length>4)t=t.slice(0,-2);if(t!==it.text)t=t.trim()+"…";
      if(it.hl){const w=ctx.measureText(t).width;rr(ctx,x-12,yy-lh*.82,w+24,lh*.92,lh*.3);ctx.fillStyle="rgba(255,42,75,.85)";ctx.fill()}
      ctx.fillStyle=C.ink;ctx.fillText(t,x,yy-lh*.22)});
    y=y0+per*lh}
  // footer
  const fy=H-PAD-40;ctx.font=`600 40px ${F.head}`;ctx.fillStyle=C.ink;ctx.fillText(o.cta||"Make yours 👇",PAD,fy-110);
  const url=(o.url||"djspinthat.net").replace(/^https?:\/\//,"").replace(/\.html$/,"");ctx.font=`600 44px ${F.mono}`;const uw=ctx.measureText(url).width;
  rr(ctx,PAD,fy-74,uw+64,96,48);ctx.fillStyle="rgba(0,0,0,.55)";ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=C.violet;ctx.stroke();ctx.fillStyle=C.ink;ctx.fillText(url,PAD+32,fy-10);
  ctx.font=`400 26px ${F.head}`;ctx.fillStyle=C.dim;ctx.fillText("Fan-made · not affiliated with BTS, HYBE or BIGHIT MUSIC",PAD,H-48);
  return await new Promise(r=>cv.toBlob(r,"image/png"))}

const TOUCH=()=>matchMedia("(hover:none) and (pointer:coarse)").matches;
const fileOf=(blob,o)=>new File([blob],(o.file||"dj-spin-that-card")+".png",{type:"image/png"});
function loadPhoto(f){return new Promise((res,rej)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=u})}
function modal(blob,o){let m=document.getElementById("djcard-modal");
  if(!m){m=document.createElement("div");m.id="djcard-modal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label","Your card");
    m.innerHTML=`<style>#djcard-modal{position:fixed;inset:0;z-index:9999;background:rgba(6,4,10,.88);display:grid;place-items:center;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:max(16px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}#djcard-modal[hidden]{display:none}#djcard-modal .box{display:grid;gap:12px;justify-items:center;max-width:min(440px,100%);margin:auto}#djcard-modal img{max-height:var(--djcH,60vh);max-width:100%;border-radius:18px;box-shadow:0 10px 40px #000}#djcard-modal .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}#djcard-modal a,#djcard-modal button,#djcard-modal label.pick{font:700 17px Geist,system-ui,sans-serif;text-transform:none;letter-spacing:0;border-radius:999px;padding:12px 22px;min-height:48px;cursor:pointer;text-decoration:none;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;display:inline-flex;align-items:center;gap:8px}#djcard-modal .go{background:linear-gradient(90deg,#ff2a4b,#a855f7);border:0}#djcard-modal label.pick span{font:inherit;text-transform:none;letter-spacing:0;color:#fff}#djcard-modal label.pick{border-color:rgba(255,209,102,.7);background:rgba(255,209,102,.14)}#djcard-modal label.pick:focus-within,#djcard-modal a:focus-visible,#djcard-modal button:focus-visible{outline:3px solid #fff;outline-offset:2px}#djcard-modal input[type=file]{position:absolute;width:1px;height:1px;opacity:0}#djcard-modal p{margin:0;color:#e6dcff;font:16px/1.4 Geist,system-ui,sans-serif;text-align:center}#djcard-modal p.note{font-size:15px;color:#c9b8ec}#djcard-modal [hidden]{display:none!important}</style><div class="box"><img alt=""><div class="row ph"><label class="pick"><input type="file" accept="image/*"><span>📷 Add my photo</span></label><button type="button" class="rm" hidden>Remove photo</button></div><div class="row"><button type="button" class="go sh">Share / Save</button><a class="go dl" download="dj-spin-that-card.png">Download image</a><button type="button" class="cl">Close</button></div><p class="note ph">Your photo stays on your device. It's never uploaded.</p><p class="hint"></p></div>`;
    document.body.appendChild(m);
    m.addEventListener("click",async e=>{if(e.target===m||e.target.closest(".cl")){m.hidden=true;return}
      if(e.target.closest(".rm")){m._o.photo=null;await redraw(m);return}
      if(e.target.closest(".sh")){const f=fileOf(m._blob,m._o);try{await navigator.share({files:[f],text:m._o.text||"",title:"DJ Spin That"})}catch(err){}}});
    m.querySelector("input[type=file]").addEventListener("change",async e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f)return;
      const t=m.querySelector("label.pick span");t.textContent="Adding your photo…";
      try{m._o.photo=await loadPhoto(f);await redraw(m);track(m._o,"photo")}catch(err){t.textContent="That photo didn't open. Try another"; return}});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")m.hidden=true})}
  m._o=o;show(m,blob);m.hidden=false;m.scrollTop=0;m.querySelector(o.allowPhoto?"label.pick input":".cl").focus()}
async function redraw(m){show(m,await make(m._o))}
function show(m,blob){const o=m._o;if(m._u)URL.revokeObjectURL(m._u);const u=URL.createObjectURL(blob);m._u=u;m._blob=blob;
  const img=m.querySelector("img"),a=m.querySelector("a.dl"),sh=m.querySelector(".sh");img.src=u;img.alt=o.headline||"Your card";a.href=u;a.download=(o.file||"dj-spin-that-card")+".png";
  const canShare=TOUCH()&&navigator.canShare&&navigator.canShare({files:[fileOf(blob,o)]});sh.hidden=!canShare;a.hidden=!!canShare;
  m.querySelectorAll(".ph").forEach(x=>x.hidden=!o.allowPhoto);m.querySelector(".rm").hidden=!o.photo;
  m.querySelector("label.pick span").textContent=o.photo?"📷 Change photo":"📷 Add my photo";
  m.querySelector(".hint").textContent=canShare?"Tap Share / Save, then Save Image, or post it to your Story with a link sticker.":"On a phone: press and hold the picture, then Save to Photos. Post it to your Story with a link sticker.";
  const z=parseFloat(getComputedStyle(document.documentElement).zoom)||1,vh=(window.visualViewport?visualViewport.height:innerHeight)/z;
  m.style.setProperty("--djcH",Math.max(200,Math.round(vh-(o.allowPhoto?190:150)))+"px")}
function track(o,extra){try{if(typeof window.goatcounter!=="undefined"&&goatcounter.count)goatcounter.count({path:"card/"+(o.track||"card")+(extra?"/"+extra:""),event:true})}catch(e){}}

async function share(o,btn){const old=btn&&btn.textContent;if(btn){btn.disabled=true;btn.textContent="Making your card…"}
  try{const blob=await make(o);track(o);
    // cards that can take a photo always open the card first, so fans can add one before sharing
    if(!o.allowPhoto&&TOUCH()){const file=fileOf(blob,o);if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text:o.text||"",title:"DJ Spin That"});return}catch(e){if(e&&e.name==="AbortError")return}}}
    modal(blob,o)}
  finally{if(btn){btn.disabled=false;btn.textContent=old}}}
window.DJCard={make,share};
})();
