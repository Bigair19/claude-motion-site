/* Bimble · page behaviour. Copy and numbers come from assets/data.js */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=window.B,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
let VW=innerWidth,VH=innerHeight,coarse=matchMedia('(pointer: coarse)').matches;

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();closeSheet();lenis?lenis.scrollTo(t,{offset:a.getAttribute('href')==='#top'?0:-20}):t.scrollIntoView({behavior:'smooth'})}));

/* mobile menu */
const menu=$('#menu'),sheet=$('#sheet');
function closeSheet(){sheet.classList.remove('open');menu.setAttribute('aria-expanded','false');sheet.setAttribute('aria-hidden','true')}
menu.addEventListener('click',()=>{const o=!sheet.classList.contains('open');sheet.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);sheet.setAttribute('aria-hidden',!o)});

/* reveal on view */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(el=>io.observe(el));

/* ---------- HERO: face, eyes, zoom ---------- */
const hero=$('.hero'),face=$('#face'),eyes=$('#eyes'),eyeEls=$$('#eyes .eye'),halos=$$('#eyes .halo'),hcopy=$('#hcopy'),dim=$('#dim'),reveal=$('#reveal');
// split the reveal headline into characters, words kept whole
const words=reveal.textContent.trim().split(' ');reveal.textContent='';const chars=[];
words.forEach((w,i)=>{const ws=document.createElement('span');ws.className='w';ws.setAttribute('aria-hidden','true');[...w].forEach(ch=>{const c=document.createElement('span');c.className='c';c.textContent=ch;ws.appendChild(c);chars.push(c)});reveal.appendChild(ws);if(i<words.length-1)reveal.appendChild(document.createTextNode(' '))});
let base={cx:0,cy:0,w:1,h:1};
const measure=()=>{const t=face.style.transform,te=eyes.style.transform;face.style.transform='none';eyes.style.transform='translate(-50%,-50%)';const r=face.querySelector('.screen').getBoundingClientRect(),st=hero.getBoundingClientRect();base={cx:r.left+r.width/2,cy:r.top-st.top+r.height/2,w:r.width,h:r.height};const e0=eyeEls[0].getBoundingClientRect(),e1=eyeEls[1].getBoundingClientRect();base.ew=e1.right-e0.left;face.style.transform=t;eyes.style.transform=te};
let look={x:0,y:0,tx:0,ty:0},blink=0,nextBlink=performance.now()+2200,nextWander=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||(!e.clientX&&!e.clientY))return;const r=face.getBoundingClientRect();look.tx=clamp((e.clientX-(r.left+r.width/2))/(VW*.5),-1,1);look.ty=clamp((e.clientY-(r.top+r.height/2))/(VH*.5),-1,1)},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{look.tx=0;look.ty=0});
$('.hcopy h1').addEventListener('pointerenter',()=>eyes.classList.add('happy'));
$('.hcopy h1').addEventListener('pointerleave',()=>eyes.classList.remove('happy'));
face.addEventListener('click',()=>{eyes.classList.add('happy');setTimeout(()=>eyes.classList.remove('happy'),1200)});
let heroP=0,lastRC=-1;
function heroFrame(now){
 const r=hero.getBoundingClientRect(),span=hero.offsetHeight-VH;heroP=clamp(-r.top/span);
 if(r.bottom<0)return;
 const p=heroP,a=ss(0,.52,p);
 const S=Math.max(VW/base.w,VH/base.h)*1.12,sc=1+(S-1)*a,dy=(VH/2-base.cy)*a;
 face.style.transform=`translate3d(0,${dy.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;dim.style.opacity=ss(.18,.5,p).toFixed(3);face.style.setProperty('--fo',(1-ss(.14,.42,p)).toFixed(3));face.style.setProperty('--so',(1-ss(.3,.5,p)).toFixed(3));
 const f=1-ss(0,.14,p);hcopy.style.opacity=f;hcopy.style.transform=`translateY(${(-40*(1-f)).toFixed(1)}px)`;
 hcopy.style.visibility=f<.01?'hidden':'visible';
 // eyes turn into soft light
 const h=ss(.34,.6,p);
 eyeEls.forEach(e=>e.style.borderColor=`rgba(255,255,255,${(1-h).toFixed(3)})`);halos.forEach(x=>x.style.opacity=h.toFixed(3));
 // headline
 const rc=ss(.5,.9,p);reveal.style.visibility=p>.44?'visible':'hidden';reveal.style.opacity=ss(.44,.52,p)*(1-ss(.96,1,p));
 if(Math.abs(rc-lastRC)>.002){lastRC=rc;const n=chars.length,k=rc*(n+10);chars.forEach((c,i)=>c.style.opacity=(.12+.88*clamp((k-i)/10)).toFixed(3))}
 // eye motion: follow pointer, wander on touch, blink
 if(coarse&&now>nextWander){look.tx=(Math.random()*2-1)*.8;look.ty=(Math.random()*2-1)*.5;nextWander=now+1400+Math.random()*1800}
 look.x+=(look.tx-look.x)*.1;look.y+=(look.ty-look.y)*.1;
 if(now>nextBlink){blink=now;nextBlink=now+2400+Math.random()*3200;if(Math.random()<.25)nextBlink=now+260}
 const bt=(now-blink)/150,by=bt<1?1-.9*Math.sin(bt*Math.PI):1;
 const lk=1-a,ek=Math.min(1,VW*.8/(base.ew*sc));eyes.style.transform=`translate(calc(-50% + ${(look.x*14*lk).toFixed(2)}%),calc(-50% + ${(look.y*12*lk).toFixed(2)}%)) scale(${ek.toFixed(4)})`;
 eyeEls.forEach(e=>e.style.transform=`scaleY(${(h>.5?1:by).toFixed(3)})`);
}

/* ---------- ROBOT hotspots + specs ---------- */
const shot=$('#shot'),tip=$('#tip'),hs=$$('.hs');let hsIdx=-1,hsUser=false,hsTimer=0;
function showHS(k){hsIdx=k;hs.forEach((b,i)=>b.classList.toggle('on',i===k));if(k<0){tip.classList.remove('on');return}
 const d=D.hotspots[k];tip.querySelector('b').textContent=d.t;tip.querySelector('span').textContent=d.d;
 if(VW>760){const b=hs[k],sr=shot.getBoundingClientRect(),br=b.getBoundingClientRect();let x=br.left-sr.left+34,y=br.top-sr.top-10;if(x+320>sr.width)x=br.left-sr.left-330;y=clamp(y,12,sr.height-150);tip.style.left=x+'px';tip.style.top=y+'px'}
 tip.classList.add('on')}
hs.forEach((b,i)=>{b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hsUser=true;showHS(i)}});b.addEventListener('click',()=>{hsUser=true;showHS(hsIdx===i&&coarse?-1:i)})});
shot.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hsUser=false;showHS(-1)}});
new IntersectionObserver(([e])=>{clearInterval(hsTimer);if(e.isIntersecting&&!reduce)hsTimer=setInterval(()=>{if(!hsUser)showHS((hsIdx+1)%hs.length)},3400)},{threshold:.4}).observe(shot);
$('#specs').innerHTML=D.specs.map(s=>`<div class="spec rv"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');$$('#specs .rv').forEach(el=>io.observe(el));

/* ---------- STREET parallax + live distance ---------- */
const pan=$('#pan'),panImg=$('.pan-img'),clock=$('#clock');let metres=0,panVis=false,lastT=performance.now();
new IntersectionObserver(([e])=>panVis=e.isIntersecting).observe(pan);
function panFrame(now){const dt=Math.min(.1,(now-lastT)/1000);lastT=now;if(!panVis)return;const r=pan.getBoundingClientRect(),t=clamp((VH-r.top)/(VH+r.height));panImg.style.transform=`translate3d(0,${((t-.5)*-14).toFixed(2)}%,0)`;metres+=dt*2.6;clock.textContent=`Live · ${metres.toFixed(0)} m travelled`}

/* ---------- LIVE MAP ---------- */
const cv=$('#mapc'),ctx=cv.getContext('2d');let MW=0,MH=0,cols=8,rows=4,cell=100,pad=0,ox=0,oy=0,kitchens=[],homes=[],bots=[],pulses=[],mapVis=false,lastM=0,dpr=1;
let deliveries=1284,co2=312;const k1=$('#k1'),k3=$('#k3');
function mapLayout(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,coarse?1.5:2);MW=r.width;MH=r.height;cv.width=Math.round(MW*dpr);cv.height=Math.round(MH*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 cols=MW<600?5:9;cell=(MW-40)/cols;rows=Math.max(3,Math.floor((MH-40)/cell));ox=(MW-cols*cell)/2;oy=(MH-rows*cell)/2;
 const pts=[];for(let x=0;x<=cols;x++)for(let y=0;y<=rows;y++)pts.push([x,y]);
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;pts.sort(()=>rnd()-.5);
 const nk=MW<600?3:5,nh=MW<600?9:16;kitchens=pts.slice(0,nk).map(p=>({x:p[0],y:p[1],glow:0}));homes=pts.slice(nk,nk+nh).map(p=>({x:p[0],y:p[1]}));
 const nb=MW<600?4:7;bots=[];for(let i=0;i<nb;i++){const h=homes[i%homes.length];bots.push({x:h.x,y:h.y,path:[],state:'idle',wait:Math.random()*1.5,k:null,h:null,trail:[]})}}
const P=(gx,gy)=>[ox+gx*cell,oy+gy*cell];
function route(b,tx,ty){b.path=[[tx,b.y],[tx,ty]];if(Math.random()<.5)b.path=[[b.x,ty],[tx,ty]]}
function stepBot(b,dt){
 if(b.state==='idle'){b.wait-=dt;if(b.wait<=0){b.k=kitchens[Math.floor(Math.random()*kitchens.length)];b.h=homes[Math.floor(Math.random()*homes.length)];b.k.glow=1;route(b,b.k.x,b.k.y);b.state='toK'}return}
 if(b.state==='load'){b.wait-=dt;if(b.wait<=0){route(b,b.h.x,b.h.y);b.state='toH'}return}
 const speed=1.15*dt;let left=speed;
 while(left>0&&b.path.length){const [tx,ty]=b.path[0],dx=tx-b.x,dy=ty-b.y,d=Math.abs(dx)+Math.abs(dy);if(d<=left){b.x=tx;b.y=ty;left-=d;b.path.shift()}else{b.x+=Math.sign(dx)*Math.min(Math.abs(dx),left);b.y+=Math.sign(dy)*Math.min(Math.abs(dy),dx?0:left);left=0}}
 const [px,py]=P(b.x,b.y);b.trail.push([px,py]);if(b.trail.length>26)b.trail.shift();
 if(!b.path.length){if(b.state==='toK'){b.state='load';b.wait=.9}else if(b.state==='toH'){b.state='idle';b.wait=.6+Math.random()*1.6;pulses.push({x:b.x,y:b.y,t:0});deliveries++;co2+=.24;k1.textContent=deliveries.toLocaleString('en-US');k3.textContent=Math.round(co2)+' kg'}}}
function drawMap(now){
 const dt=Math.min(.05,(now-(lastM||now))/1000);lastM=now;
 ctx.fillStyle='#1B1A17';ctx.fillRect(0,0,MW,MH);
 // blocks
 const g=cell*.16;ctx.fillStyle='#23211D';
 for(let x=0;x<cols;x++)for(let y=0;y<rows;y++){const [a,b]=P(x,y);ctx.beginPath();ctx.roundRect(a+g,b+g,cell-2*g,cell-2*g,cell*.12);ctx.fill()}
 // streets
 ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=cols;x++){const [a]=P(x,0);ctx.moveTo(a,oy);ctx.lineTo(a,oy+rows*cell)}for(let y=0;y<=rows;y++){const [,b]=P(0,y);ctx.moveTo(ox,b);ctx.lineTo(ox+cols*cell,b)}ctx.stroke();
 // homes
 ctx.fillStyle='#F3E9DC';homes.forEach(h=>{const [a,b]=P(h.x,h.y);ctx.beginPath();ctx.arc(a,b,3.2,0,7);ctx.fill()});
 // kitchens
 kitchens.forEach(k=>{const [a,b]=P(k.x,k.y);k.glow=Math.max(0,k.glow-dt*.5);if(k.glow>0){ctx.fillStyle=`rgba(240,110,42,${(k.glow*.25).toFixed(3)})`;ctx.beginPath();ctx.arc(a,b,14+10*(1-k.glow),0,7);ctx.fill()}ctx.fillStyle='#F06E2A';ctx.beginPath();ctx.roundRect(a-6,b-6,12,12,3);ctx.fill()});
 // pulses
 pulses=pulses.filter(p=>{p.t+=dt;const [a,b]=P(p.x,p.y),k=p.t/1.1;if(k>=1)return false;ctx.strokeStyle=`rgba(124,242,155,${(1-k).toFixed(3)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(a,b,4+k*22,0,7);ctx.stroke();return true});
 // bots
 bots.forEach(b=>{stepBot(b,dt);if(b.trail.length>1){ctx.lineCap='round';for(let i=1;i<b.trail.length;i++){ctx.strokeStyle=`rgba(255,178,122,${(i/b.trail.length*.55).toFixed(3)})`;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(...b.trail[i-1]);ctx.lineTo(...b.trail[i]);ctx.stroke()}}
  const [a,c]=P(b.x,b.y);ctx.shadowColor='rgba(255,255,255,.6)';ctx.shadowBlur=10;ctx.fillStyle='#FBF8F3';ctx.beginPath();ctx.roundRect(a-7,c-6,14,12,3.5);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#F06E2A';ctx.beginPath();ctx.roundRect(a-7,c-6,14,4,[3.5,3.5,0,0]);ctx.fill()});
}
new IntersectionObserver(([e])=>{mapVis=e.isIntersecting;lastM=0},{rootMargin:'100px'}).observe(cv);

/* ---------- VALUES ---------- */
const vlist=$('#vlist'),vpic=$('#vpic');
vlist.innerHTML=D.values.map((v,i)=>`<div class="vitem${i?'':' on'}" data-i="${i}"><h3>${v.t}</h3><p>${v.d}</p><img src="${v.img}" alt="" loading="lazy"></div>`).join('');
vpic.innerHTML=D.values.map((v,i)=>`<img src="${v.img}" alt="${v.t}" loading="lazy"${i?'':' class="on"'}>`).join('');
const vitems=$$('.vitem'),vimgs=$$('#vpic img');
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;vitems.forEach((x,j)=>x.classList.toggle('on',j===i));vimgs.forEach((x,j)=>x.classList.toggle('on',j===i))}}),{rootMargin:'-45% 0px -45% 0px'});vitems.forEach(v=>vio.observe(v));
const rail=$('.rail'),rfill=$('#rfill');
function railFrame(){const r=rail.getBoundingClientRect();if(r.bottom<0||r.top>VH)return;const t=clamp((VH*.5-r.top)/r.height);rfill.style.height=(t*100).toFixed(2)+'%'}

/* ---------- HOW ---------- */
const arts=[
 `<div class="pad" aria-hidden="true" style="gap:8px"><b class="f" style="width:auto;padding:0 12px;font-size:13px;border-radius:99px">Deliver by Bimble</b></div>`,
 `<div class="pad" aria-hidden="true"><b style="width:auto;padding:0 10px;font-size:13px;color:#F06E2A">Hot 62°</b><b style="width:auto;padding:0 10px;font-size:13px;color:#3B7BD9">Cold 4°</b></div>`,
 `<div class="mini" aria-hidden="true"><span class="road"></span><span class="bt"></span></div>`,
 `<div class="pad" id="pad" aria-hidden="true"><b></b><b></b><b></b><b></b></div>`];
$('#steps').innerHTML=D.steps.map((s,i)=>`<div class="step rv" style="transition-delay:${i*.08}s">${arts[i]}<span class="n">${s.n}</span><h3>${s.t}</h3><p>${s.d}</p></div>`).join('');
$$('#steps .rv').forEach(el=>io.observe(el));
const mini=$('.mini');const setMini=()=>mini&&mini.style.setProperty('--d',(mini.offsetWidth-40)+'px');
const padB=$$('#pad b'),code='4821';let pi=0;
if(!reduce)setInterval(()=>{pi=(pi+1)%7;padB.forEach((b,i)=>{b.textContent=i<pi&&pi<5?code[i]:pi>=5?code[i]:'';b.classList.toggle('f',pi>=5)})},520);else padB.forEach((b,i)=>b.textContent=code[i]);

/* ---------- IMPACT ---------- */
const big=$('#big'),bars=$('#bars');
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();const to=+big.dataset.to,t0=performance.now();const tick=n=>{const k=Math.min(1,(n-t0)/1600);big.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick)};reduce?big.textContent=to:requestAnimationFrame(tick)},{threshold:.5}).observe(big);
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){bars.classList.add('in');o.disconnect()}},{threshold:.4}).observe(bars);

/* ---------- PARTNERS + PRESS ---------- */
const row=D.partners.map(n=>`<span>${n}</span>`).join('');$('#marq').innerHTML=`<div class="mtrack">${row}${row}</div>`;
$('#quotes').innerHTML=D.quotes.map((q,i)=>`<figure class="qc rv" style="transition-delay:${i*.08}s"><p>“${q.q}”</p><span>${q.s}</span></figure>`).join('');$$('#quotes .rv').forEach(el=>io.observe(el));

/* ---------- nav active ---------- */
const navA=$$('.links a');const secs=navA.map(a=>document.querySelector(a.getAttribute('href')));
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);navA.forEach((a,j)=>a.classList.toggle('on',j===i))}}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>s&&nio.observe(s));

/* ---------- loop + resize ---------- */
function layout(){VW=innerWidth;VH=innerHeight;coarse=matchMedia('(pointer: coarse)').matches;measure();mapLayout();setMini()}
let rw=0;addEventListener('resize',()=>{clearTimeout(rw);rw=setTimeout(layout,120)});
layout();
function loop(now){heroFrame(now);panFrame(now);railFrame();if(mapVis)drawMap(now);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
