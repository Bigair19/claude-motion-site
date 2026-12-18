/* Hollin · page behaviour. Products and copy live in assets/data.js */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=window.H,C=D.chairs,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
let VW=innerWidth,VH=innerHeight;const money=n=>'$'+n.toLocaleString('en-US');

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:0}):t.scrollIntoView({behavior:'smooth'})}));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(el=>io.observe(el));

/* cart */
const cart=$('#cart'),cartB=$('#cart b');let items=0;
const addCart=()=>{items++;cartB.textContent=items;cart.classList.remove('bump');void cart.offsetWidth;cart.classList.add('bump')};

/* ---------- HERO: chair swap, parallax, letters spread ---------- */
const img=$('#chairImg'),now=$('#now'),word=$('#word'),letters=$$('#word span'),hdots=$('#hdots'),hero=$('.hero');
let hi=0,htimer=0;
hdots.innerHTML=C.map((c,i)=>`<button type="button" aria-label="${c.name}"></button>`).join('');const hbtn=$$('#hdots button');
C.forEach(c=>{const p=new Image();p.src=c.img});
function showHero(i,anim=true){hi=(i+C.length)%C.length;const c=C[hi];hbtn.forEach((b,j)=>{b.classList.remove('on');if(j===hi){void b.offsetWidth;b.classList.add('on')}});
 const swap=()=>{img.src=c.img;img.alt=c.name;img.width=c.w;img.height=c.h;now.querySelector('b').textContent=c.name;now.querySelector('em').textContent=money(c.price);img.classList.remove('out');img.classList.add('in')};
 if(!anim||reduce){swap();return}img.classList.remove('in');img.classList.add('out');setTimeout(swap,520)}
function heroAuto(){clearInterval(htimer);if(!reduce)htimer=setInterval(()=>showHero(hi+1),3400)}
hbtn.forEach((b,i)=>b.addEventListener('click',()=>{showHero(i);heroAuto()}));
showHero(0,false);heroAuto();
let mx=0,my=0,tx=0,ty=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/VW-.5;ty=e.clientY/VH-.5},{passive:true});
function heroFrame(t){
 const r=hero.getBoundingClientRect();if(r.bottom<0)return;
 if(matchMedia('(pointer: coarse)').matches){tx=Math.sin(t/2600)*.25;ty=Math.cos(t/3100)*.15}
 mx+=(tx-mx)*.06;my+=(ty-my)*.06;const p=clamp(-r.top/r.height);
 const c=$('#chair');c.style.transform=`translate(calc(-50% + ${(mx*40).toFixed(1)}px),calc(-50% + ${(my*24+p*-80).toFixed(1)}px)) rotateY(${(mx*14).toFixed(2)}deg) rotateX(${(-my*8).toFixed(2)}deg) scale(${(1+p*.18).toFixed(3)})`;
 const n=letters.length;letters.forEach((l,i)=>{const o=(i-(n-1)/2);l.style.transform=`translate(${(o*p*VW*.06-mx*18).toFixed(1)}px,${(Math.abs(o)*p*40-my*10).toFixed(1)}px)`});
 word.style.opacity=(1-p*.6).toFixed(3)}

/* ---------- MANIFESTO: chairs swap with scroll ---------- */
const mani=$('#mani'),mch=$('#mchair');mch.innerHTML=C.map((c,i)=>`<img src="${c.img}" alt="${c.name}" loading="lazy"${i?'':' class="on"'}>`).join('');
const mimgs=$$('#mchair img'),mnum=$('#mnum'),mname=$('#mname');let mi=0;
function maniFrame(){const r=mani.getBoundingClientRect();if(r.bottom<0||r.top>VH)return;const p=clamp(-r.top/(r.height-VH));const k=Math.min(C.length-1,Math.floor(p*C.length));
 if(k!==mi){mimgs.forEach((m,j)=>{m.classList.toggle('on',j===k);m.classList.toggle('up',j<k)});mi=k;mnum.textContent=String(k+1).padStart(2,'0');mname.textContent=C[k].name}}

/* ---------- SEASON: draggable rail ---------- */
const track=$('#track'),rail=$('#rail');
track.innerHTML=[...C,...D.extra].map(c=>`<article class="card"><div class="pic"><span class="cat">${c.col}</span><img src="${c.img}" alt="${c.name}" loading="lazy" draggable="false"></div><div class="row"><div><h3>${c.name}</h3><p class="pr">${money(c.price)}</p></div><button class="add2" type="button" aria-label="Add ${c.name} to cart">+</button></div></article>`).join('');
$$('.add2').forEach(b=>b.addEventListener('click',addCart));
let rx=0,rv=0,drag=false,sx=0,sr=0,moved=0,maxX=0;
const rMax=()=>{maxX=Math.max(0,track.scrollWidth-rail.clientWidth+parseFloat(getComputedStyle(rail).paddingLeft)*2)};
rail.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;moved=0;sx=e.clientX;sr=rx;rv=0;rail.classList.add('down');rail.setPointerCapture(e.pointerId)});
rail.addEventListener('pointermove',e=>{if(!drag)return;const nx=clamp(sr-(e.clientX-sx),-60,maxX+60);rv=nx-rx;rx=nx;moved+=Math.abs(rv)});
const up=()=>{if(!drag)return;drag=false;rail.classList.remove('down')};rail.addEventListener('pointerup',up);rail.addEventListener('pointercancel',up);
function railFrame(){if(!drag){rx+=rv;rv*=.92;if(rx<0){rx+=(0-rx)*.15;rv=0}if(rx>maxX){rx+=(maxX-rx)*.15;rv=0}}track.style.transform=`translate3d(${(-rx).toFixed(1)}px,0,0)`}

/* ---------- WORKSHOP counters ---------- */
const stObs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;stObs.unobserve(e.target);const b=e.target,n=+b.dataset.n,t=b.dataset.t,t0=performance.now();
 const tick=x=>{const k=Math.min(1,(x-t0)/1600),ez=1-Math.pow(1-k,3);if(t){const m=Math.round(ez*400);b.textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0')}else b.textContent=Math.round(n*ez);if(k<1)requestAnimationFrame(tick)};
 if(reduce)b.textContent=t||n;else requestAnimationFrame(tick)}),{threshold:.6});
$$('.st b').forEach(b=>stObs.observe(b));

/* ---------- CONFIGURATOR ---------- */
const cimg=$('#cimg'),cinfo=$('#cinfo'),thumbs=$('#thumbs'),sw=$('#sw'),hp=[$('#hp1'),$('#hp2')];let ci=2,sIdx=0;
sw.innerHTML=D.swatches.map((s,i)=>`<button type="button" aria-label="${s[0]} leather" style="background:${['#A9592C','#6B3A22','#1E1A18'][i]}"></button>`).join('')+'<em id="swn">Cognac</em>';
const swB=$$('#sw button');
swB.forEach((b,i)=>b.addEventListener('click',()=>{sIdx=i;paintSw()}));
function paintSw(){swB.forEach((b,i)=>b.classList.toggle('on',i===sIdx));$('#swn').textContent=D.swatches[sIdx][0]+' leather';cimg.style.filter=`${D.swatches[sIdx][1]==='none'?'':D.swatches[sIdx][1]} drop-shadow(0 30px 30px rgba(60,30,10,.25))`}
function renderThumbs(){thumbs.innerHTML=C.map((c,i)=>i===ci?'':`<button type="button" data-i="${i}"><img src="${c.img}" alt="" loading="lazy">${String(i+1).padStart(2,'0')} · ${c.name.replace('The ','')}</button>`).join('');$$('#thumbs button').forEach(b=>b.addEventListener('click',()=>setC(+b.dataset.i)))}
function fill(){const c=C[ci];cimg.src=c.img;cimg.alt=c.name;$('#ccol').textContent='Collection / '+c.col;$('#cname').textContent=c.name;$('#cdes').textContent=c.des;$('#cdesc').textContent=c.desc;$('#cprice').textContent=money(c.price);$('#cnum').textContent=String(ci+1).padStart(2,'0');$('#cprog').style.top=(ci*25)+'%';
 c.spots.forEach((s,i)=>{hp[i].style.left=s[1]+'%';hp[i].style.top=s[2]+'%';hp[i].querySelector('span').textContent=s[0];hp[i].setAttribute('aria-label',s[0])});renderThumbs()}
function setC(i){ci=(i+C.length)%C.length;cimg.classList.add('sw');cinfo.classList.add('sw');setTimeout(()=>{fill();cimg.classList.remove('sw');cinfo.classList.remove('sw')},380)}
$('#prev').addEventListener('click',()=>setC(ci-1));$('#next').addEventListener('click',()=>setC(ci+1));
$('#add').addEventListener('click',addCart);$('#fav').addEventListener('click',e=>{e.currentTarget.classList.toggle('on');e.currentTarget.textContent=e.currentTarget.classList.contains('on')?'♥':'♡'});
hp.forEach(h=>h.addEventListener('click',()=>h.classList.toggle('on')));
let tsx=0;$('#cstage').addEventListener('touchstart',e=>tsx=e.touches[0].clientX,{passive:true});$('#cstage').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tsx;if(Math.abs(d)>50)setC(ci+(d<0?1:-1))});
fill();paintSw();

/* ---------- materials marquee ---------- */
const row=D.mats.map(m=>`<span>${m}</span>`).join('');$('#mats').innerHTML=row+row;

/* ---------- nav ---------- */
const nav=$('#nav');

/* ---------- loop ---------- */
function layout(){VW=innerWidth;VH=innerHeight;rMax()}
addEventListener('resize',layout);layout();
function loop(t){heroFrame(t);maniFrame();railFrame();nav.classList.toggle('solid',scrollY>40);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
