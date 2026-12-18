/* Juno · page behaviour. Content lives in assets/data.js */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=window.J,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
let VW=innerWidth,VH=innerHeight;

let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t):t.scrollIntoView({behavior:'smooth'})}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});

/* ---------- draggable stickers with spring wobble ---------- */
const stk=$('#stk');const pos=[[.62,.24],[.56,.36],[.22,.55],[.7,.6]],posM=[[.42,.22],[.46,.6],[.08,.66],[.5,.7]];
stk.innerHTML=D.stickers.map((s,i)=>`<div class="sticker" data-i="${i}"><i style="background:${s[1]}"><svg viewBox="0 0 24 24"><path d="${s[2]}"/></svg></i>${s[0]}</div>`).join('');
const sts=$$('.sticker').map((el,i)=>({el,x:0,y:0,r:(i%2?6:-7),vr:0,drag:false,ox:0,oy:0,ph:i*1.7}));
function placeStickers(){const m=VW<640?posM:pos;sts.forEach((s,i)=>{s.x=m[i][0]*VW;s.y=m[i][1]*VH})}
sts.forEach(s=>{const el=s.el;
 el.addEventListener('pointerdown',e=>{s.drag=true;s.ox=e.clientX-s.x;s.oy=e.clientY-s.y;s.lx=e.clientX;el.classList.add('down');el.setPointerCapture(e.pointerId);el.style.zIndex=10});
 el.addEventListener('pointermove',e=>{if(!s.drag)return;const nx=e.clientX-s.ox,ny=e.clientY-s.oy;s.vr+=(e.clientX-s.lx)*.25;s.lx=e.clientX;s.x=clamp(nx,-20,VW-80);s.y=clamp(ny,60,VH-60)});
 const up=()=>{s.drag=false;el.classList.remove('down');el.style.zIndex=''};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
function stickFrame(t){sts.forEach((s,i)=>{const target=(i%2?6:-7);s.vr+=(target-s.r)*.08;s.vr*=.86;s.r+=s.vr;const fy=s.drag||reduce?0:Math.sin(t/900+s.ph)*5;s.el.style.transform=`translate3d(${s.x.toFixed(1)}px,${(s.y+fy).toFixed(1)}px,0) rotate(${s.r.toFixed(2)}deg)`})}

/* ---------- hero parallax + latest stack ---------- */
const hero=$('.hero'),hbg=$('.hero .bg'),ht=$('#ht');
function heroFrame(){const r=hero.getBoundingClientRect();if(r.bottom<0)return;const p=clamp(-r.top/r.height);hbg.style.transform=`scale(${(1.08+p*.08).toFixed(3)}) translateY(${(p*8).toFixed(2)}%)`;ht.style.transform=`translate(-50%,calc(-50% + ${(p*-140).toFixed(1)}px))`;ht.style.opacity=(1-p*1.2).toFixed(3)}
const ls=$('#lstack');ls.innerHTML=D.work.slice(0,4).map(w=>`<img src="${w[4]}" alt="${w[0]}">`).join('');const limgs=$$('#lstack img');let lt=0;
const layL=()=>limgs.forEach((im,i)=>{const k=(i-lt+limgs.length)%limgs.length;im.style.zIndex=10-k;im.style.transform=`translateY(${-k*8}px) scale(${1-k*.06})`;im.style.opacity=k>2?0:1});layL();
if(!reduce)setInterval(()=>{lt=(lt+1)%limgs.length;layL()},2600);

/* ---------- stats ---------- */
$('#stats').innerHTML=D.stats.map((s,i)=>`<div class="scard rv" style="transform:rotate(${[-2.2,1.6,-1.2,2.4][i]}deg)"><i class="pin"></i><span class="fold"></span><b>${s[0]}</b><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');

/* ---------- projects board ---------- */
$('#board').innerHTML=D.work.map((w,i)=>`<article class="win rv" style="transform:rotate(${[-4,2.5,-2,3,-3.2,1.8][i]}deg) translateY(${[0,30,-10,20,0,30][i]}px)"><span class="clip"></span><div class="bar"><i></i><i></i><i></i></div><div class="shot"><img src="${w[4]}" alt="${w[0]} project" loading="lazy"></div><div class="meta"><h3>${w[0]}</h3><span>${w[1]}</span><span>${w[2]}</span><span>${w[3]}</span></div></article>`).join('');

/* ---------- services accordion ---------- */
$('#svc').innerHTML=D.services.map((s,i)=>`<div class="sv rv${i?'':' on'}" style="background:${s[1]}"><button type="button" aria-expanded="${!i}">${s[0]}<span class="ic" style="background:${s[2]}">+</span></button><div class="body"><div><p>${s[3]}</p><div class="tags">${s[4].map(t=>`<span>${t}</span>`).join('')}</div></div></div></div>`).join('');
$$('.sv button').forEach(b=>b.addEventListener('click',()=>{const sv=b.parentElement,o=!sv.classList.contains('on');$$('.sv').forEach(x=>{x.classList.remove('on');x.querySelector('button').setAttribute('aria-expanded','false')});if(o){sv.classList.add('on');b.setAttribute('aria-expanded','true')}}));

/* ---------- quotes ---------- */
const avc=['#E57F84','#4A7BD0','#C86BF2'];
$('#qgrid').innerHTML=D.quotes.map((q,i)=>`<figure class="qc rv" style="transform:rotate(${[-2.5,1.5,-1][i]}deg) translateY(${[0,50,-10][i]}px)"><i class="pin"></i><div class="p"><img src="img/q${i+1}.webp" alt="${q[1]}" loading="lazy"><div><b>${q[1]}</b><span>${q[0]}</span></div></div><h3>“${q[2]}”</h3><div class="st" aria-label="5 stars">★★★★★</div><div class="co">${q[4]}</div><p>${q[3]}</p><span class="peel" aria-hidden="true"></span></figure>`).join('');

/* ---------- faq notes ---------- */
$('#fnotes').innerHTML=D.faq.map((f,i)=>`<div class="fn rv" style="background:${f[2]};transform:rotate(${[-1.5,1.2,1,-1.4][i]}deg)"><button type="button" aria-expanded="false">${f[0]}<i>+</i></button><div class="a"><div>${f[1]}</div></div></div>`).join('');
$$('.fn button').forEach(b=>b.addEventListener('click',()=>{const n=b.parentElement,o=n.classList.toggle('on');b.setAttribute('aria-expanded',o)}));

$$('.rv').forEach(el=>io.observe(el));

/* ---------- dock magnification ---------- */
const dock=$('#dock'),dks=$$('.dk');
dock.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;dks.forEach(d=>{const r=d.getBoundingClientRect(),c=r.left+r.width/2,dd=Math.abs(e.clientX-c),s=1+Math.max(0,1-dd/150)*.45;d.style.transform=`scale(${s.toFixed(3)}) translateY(${(-(s-1)*14).toFixed(1)}px)`})});
dock.addEventListener('pointerleave',()=>dks.forEach(d=>d.style.transform=''));

function layout(){VW=innerWidth;VH=innerHeight;placeStickers()}
addEventListener('resize',layout);layout();
function loop(t){heroFrame();const r=hero.getBoundingClientRect();if(r.bottom>0)stickFrame(t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
