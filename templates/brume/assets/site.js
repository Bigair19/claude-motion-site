/* Brume · page behaviour. Products and copy live in assets/data.js */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=window.B,P=D.products,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
let VW=innerWidth,VH=innerHeight,coarse=matchMedia('(pointer: coarse)').matches;

let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.085,wheelMultiplier:.9,smoothWheel:true,syncTouch:false});const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-20}):t.scrollIntoView({behavior:'smooth'})}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});

/* bag */
const bag=$('#bag'),bagB=$('#bag b');let n=0;
const add=()=>{n++;bagB.textContent=n;bag.classList.remove('bump');void bag.offsetWidth;bag.classList.add('bump')};
document.addEventListener('click',e=>{if(e.target.closest('[data-add]'))add()});

/* ---------- HERO: card deck + mist ---------- */
const deck=$('#deck'),dp=[P[0],P[1],P[2],P[3]];
deck.innerHTML=dp.map((p,i)=>`<div class="dc" data-i="${i}" role="img" aria-label="${p.name}"><img src="${p.img}" alt="" draggable="false"></div>`).join('');
const cards=$$('.dc');let top=0,dmx=0,dmy=0,tmx=0,tmy=0;
function layDeck(){cards.forEach((c,i)=>{const k=(i-top+cards.length)%cards.length;const rot=[-4,7,-11,14][k],x=[0,34,-40,70][k],y=[0,-8,10,-4][k];c.style.zIndex=10-k;c.style.opacity=k>2?0:1;c.style.filter=k?`brightness(${1-k*.05})`:'none';c.dataset.k=k;c.dataset.base=`translate(${x}%,${y}%) rotate(${rot}deg) scale(${1-k*.08})`})}
layDeck();let dt=0;const cycle=()=>{top=(top+1)%cards.length;layDeck()};
cards.forEach(c=>c.addEventListener('click',()=>{cycle();clearInterval(dt);dt=reduce?0:setInterval(cycle,3200)}));
dt=reduce?0:setInterval(cycle,3200);
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tmx=e.clientX/VW-.5;tmy=e.clientY/VH-.5;mist.px=e.clientX;mist.py=e.clientY},{passive:true});

const mc=$('#mist'),mx=mc.getContext('2d');const mist={px:-999,py:-999,blobs:[]};
function mistLayout(){const s=.25;mc.width=Math.round(VW*s);mc.height=Math.round(VH*s);mist.s=s;mist.blobs=Array.from({length:coarse?7:11},(_,i)=>({x:Math.random()*mc.width,y:mc.height*(.25+Math.random()*.7),r:mc.width*(.12+Math.random()*.16),vx:(Math.random()*.6+.2)*(i%2?1:-1),ph:Math.random()*6}))}
function mistFrame(t){const W=mc.width,H=mc.height;mx.clearRect(0,0,W,H);const px=mist.px*mist.s,py=mist.py*mist.s;
 mist.blobs.forEach(b=>{b.x+=b.vx*.12;if(b.x<-b.r)b.x=W+b.r;if(b.x>W+b.r)b.x=-b.r;let x=b.x,y=b.y+Math.sin(t/3000+b.ph)*6;const dx=x-px,dy=y-py,d=Math.hypot(dx,dy);if(d<b.r*1.2){const f=(1-d/(b.r*1.2))*14;x+=dx/d*f;y+=dy/d*f}
  const g=mx.createRadialGradient(x,y,0,x,y,b.r);g.addColorStop(0,'rgba(236,231,222,.55)');g.addColorStop(1,'rgba(236,231,222,0)');mx.fillStyle=g;mx.beginPath();mx.arc(x,y,b.r,0,7);mx.fill()})}
const hero=$('.hero');let heroVis=true;new IntersectionObserver(([e])=>heroVis=e.isIntersecting).observe(hero);
function heroFrame(t){if(!heroVis)return;if(coarse){tmx=Math.sin(t/2400)*.2;tmy=Math.cos(t/3000)*.12}dmx+=(tmx-dmx)*.07;dmy+=(tmy-dmy)*.07;
 const sc=clamp(scrollY/VH);deck.style.transform=`translate(-50%,calc(-44% + ${(sc*-120).toFixed(1)}px)) rotateY(${(dmx*18).toFixed(2)}deg) rotateX(${(-dmy*12).toFixed(2)}deg)`;
 cards.forEach(c=>c.style.transform=c.dataset.base+` translateZ(${(10-+c.dataset.k*10)}px)`);
 if(!reduce)mistFrame(t)}

/* ---------- growing image ---------- */
const grow=$('#grow'),gf=$('#gframe'),gimg=$('#gframe img');
function growFrame(){const r=grow.getBoundingClientRect();if(r.bottom<0||r.top>VH)return;const p=clamp(-r.top/(r.height-VH));const e=1-Math.pow(1-p,2);const mob=VW<640;
 const iy=(mob?20:18)*(1-e),ix=(mob?8:22)*(1-e),rr=28*(1-e);gf.style.clipPath=`inset(${iy.toFixed(2)}% ${ix.toFixed(2)}% ${iy.toFixed(2)}% ${ix.toFixed(2)}% round ${rr.toFixed(1)}px)`;gimg.style.transform=`scale(${(1.25-.25*e).toFixed(4)})`}

/* ---------- words reveal ---------- */
const wp=$('#words');const wl=wp.textContent.split(' ');wp.innerHTML=wl.map(w=>`<span class="w">${w}</span>`).join(' ');const ws=$$('#words .w');
function wordsFrame(){const r=wp.getBoundingClientRect();if(r.bottom<-100||r.top>VH)return;const p=clamp((VH*.85-r.top)/(r.height+VH*.35));const k=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<k))}
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);const b=e.target,to=+b.dataset.n,suf=b.dataset.s||'',t0=performance.now();const tick=x=>{const k=Math.min(1,(x-t0)/1500);b.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(tick)};if(reduce)b.textContent=to+suf;else requestAnimationFrame(tick)}),{threshold:.6});
$$('.stats b').forEach(b=>so.observe(b));

/* ---------- accordion ---------- */
$('#acc').innerHTML=D.acc.map((a,i)=>`<button type="button" aria-expanded="${!i}"${i?'':' class="on"'}><span>0${i+1}</span><b>${a[0]}</b><i>+</i></button><div class="ans${i?'':' on'}"><div>${a[1]}</div></div>`).join('');
$$('#acc button').forEach(b=>b.addEventListener('click',()=>{const o=!b.classList.contains('on');$$('#acc button').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-expanded','false');x.nextElementSibling.classList.remove('on')});if(o){b.classList.add('on');b.setAttribute('aria-expanded','true');b.nextElementSibling.classList.add('on')}}));

/* ---------- formulas table + cursor peek ---------- */
const tbl=$('#tbl'),peek=$('#peek'),pimg=$('#peek img');
tbl.insertAdjacentHTML('beforeend',P.map((p,i)=>`<div class="tr" data-i="${i}"><span class="n">${p.n}</span><span class="nm">${p.name}</span><span class="t">${p.type}</span><span class="s">${p.size}</span><span class="p">$${p.price}</span></div>`).join(''));
let px=0,py=0,qx=0,qy=0,peekOn=false;
$$('.tr').forEach(r=>{r.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;pimg.src=P[+r.dataset.i].img;peek.classList.add('on');peekOn=true});r.addEventListener('pointerleave',()=>{peek.classList.remove('on');peekOn=false});r.addEventListener('click',add)});
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY},{passive:true});
function peekFrame(){if(!peekOn&&!peek.classList.contains('on'))return;qx+=(px-qx)*.18;qy+=(py-qy)*.18;peek.style.left=(qx+24)+'px';peek.style.top=(qy-110)+'px'}

/* ---------- bestsellers with filter ---------- */
const cats=['All',...new Set(P.map(p=>p.cat))];
$('#tabs').innerHTML=cats.map((c,i)=>`<button type="button"${i?'':' class="on"'}>${c}</button>`).join('');
$('#grid').innerHTML=P.slice(0,4).concat(P.slice(4)).map(p=>`<article class="pc rv" data-c="${p.cat}"><div class="im"><img src="${p.img}" alt="${p.name}" loading="lazy"><button class="qa" type="button" data-add>Quick add · $${p.price}</button></div><div class="row"><h3>${p.name}</h3><span class="pr">$${p.price}</span></div><p class="sub">No. ${p.n} · ${p.cat}</p></article>`).join('');
const pcs=$$('.pc');const showCat=c=>{let shown=0;pcs.forEach(p=>{const on=(c==='All'?shown<4:p.dataset.c===c);p.classList.toggle('hide',!on);if(on)shown++})};showCat('All');
$$('#tabs button').forEach(b=>b.addEventListener('click',()=>{$$('#tabs button').forEach(x=>x.classList.toggle('on',x===b));showCat(b.textContent)}));

/* ---------- ritual steps with timers ---------- */
$('#steps').innerHTML=D.steps.map(s=>{const [m,sec]=s[2].split(':').map(Number);return `<div class="step rv" style="--d:${m*60+sec}s"><div class="im"><img src="${s[4]}" alt="${s[1]}" loading="lazy"></div><div class="tx"><span>${s[0]}</span><em>${s[2]}</em><h3>${s[1]}<i>.</i></h3><p>${s[3]}</p><span class="bar"><i></i></span></div></div>`}).join('');
const stO=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('run',e.isIntersecting)}),{threshold:.5});$$('.step').forEach(s=>stO.observe(s));

/* ---------- reviews ---------- */
const rv=D.reviews.map(r=>`<div class="rc"><span class="stars" aria-hidden="true">★★★★★</span><p>“${r[0]}”</p><span>${r[1]}</span></div>`).join('');$('#rtrack').innerHTML=rv+rv;

/* ---------- journal ---------- */
$('#jgrid').innerHTML=D.journal.map(j=>`<a class="jc rv" href="#journal"><div class="im"><img src="${j[2]}" alt="" loading="lazy"></div><span>${j[0]}</span><h3>${j[1]}</h3></a>`).join('');
$$('.rv').forEach(el=>io.observe(el));

/* ---------- nav active ---------- */
const navA=$$('.links a');const secs=navA.map(a=>document.querySelector(a.getAttribute('href')));
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);navA.forEach((a,j)=>a.classList.toggle('on',j===i))}}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>s&&nio.observe(s));

function layout(){VW=innerWidth;VH=innerHeight;coarse=matchMedia('(pointer: coarse)').matches;mistLayout()}
addEventListener('resize',layout);layout();
function loop(t){heroFrame(t);growFrame();wordsFrame();peekFrame();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
