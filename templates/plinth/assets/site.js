/* Plinth · page behaviour. Content comes from data.js, the hero is assets/ascii.js */
(()=>{
const P=window.P,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const once=(el,fn,t=.3)=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();fn()}},{threshold:t});io.observe(el)};
const vis=(el,fn,t=0)=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting)),{threshold:t});io.observe(el)};

/* hero carousel */
window.AsciiEffect&&window.AsciiEffect($('#asc'),{variant:'flow',imageSrc:'img/goddess.webp',alt:'Marble statue of a goddess drawn in moving ASCII characters',flowSpeed:.22,flowStrength:12,mouseRadius:150,mouseStrength:22,fit:'contain',scale:innerWidth<700?1.25:1.9,contrast:1.35,colors:['#6b6b73','#f4f4f5']});

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!RM){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const sheet=$('#sheet'),burger=$('#burger');const closeSheet=()=>{sheet.classList.remove('on');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>{const o=!sheet.classList.contains('on');sheet.classList.toggle('on',o);burger.setAttribute('aria-expanded',o)};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const t=$(id);if(!t)return;e.preventDefault();closeSheet();lenis?lenis.scrollTo(t,{offset:id==='#top'?0:-90,duration:1.4}):t.scrollIntoView({behavior:'smooth'})}));
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
const watch=()=>$$('.rv:not(.in)').forEach(el=>rio.observe(el));
const mail=$('#mail');mail.firstChild.textContent=P.email+' ';mail.href='mailto:'+P.email;

/* stats count up */
const srow=$('#srow');srow.innerHTML=P.stats.map(s=>`<div class="st"><b><span data-n="${s[0]}">0</span><sup>${s[1]}</sup></b><span>${s[2]}</span></div>`).join('');
const count=(el,to,dur=1500)=>{const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
once(srow,()=>$$('[data-n]',srow).forEach(s=>count(s,+s.dataset.n)));

/* services */
$('#svcs').innerHTML=P.services.map((s,i)=>`<article class="sc rv${i?' d'+i:''}"><span class="n">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p><div class="art ${s[2]}">${'<i></i>'.repeat(s[2]==='s3'?5:2)}</div></article>`).join('');

/* industries: hover or tap swaps the cover and the numbers */
const il=$('#ilist'),im1=$('#iimg'),im2=$('#iimg2'),imet=$('#imet');let ii=-1,front=im1;
il.innerHTML=P.industries.map((d,i)=>`<li><button data-i="${i}">${d.n}</button></li>`).join('');P.industries.forEach(d=>{const x=new Image();x.src=d.img});
const setInd=i=>{if(i===ii)return;ii=i;$$('button',il).forEach((b,j)=>b.classList.toggle('on',j===i));const d=P.industries[i];
 const back=front===im1?im2:im1;back.src=d.img;back.alt=d.n+' packaging';back.classList.remove('b','out');front.classList.add('out');const f=front;setTimeout(()=>{f.classList.remove('out');f.classList.add('b')},700);front=back;
 imet.innerHTML=d.m.map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')};
im1.src=P.industries[0].img;setInd(0);
il.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b)setInd(+b.dataset.i)});il.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setInd(+b.dataset.i)});
let indAuto=setInterval(()=>{if(!document.hidden&&indOn)setInd((ii+1)%P.industries.length)},3200),indOn=false;vis($('#work'),v=>indOn=v);il.addEventListener('pointerenter',()=>clearInterval(indAuto),{once:true});

/* results */
$('#rcards').innerHTML=P.results.map((r,i)=>`<article class="rc rv${r.tag?' hot':''}${i?' d'+i:''}">${r.tag?`<span class="hot-t">${r.tag}</span>`:''}<h3>${r.t}</h3><div class="bars">${[30,42,38,55,64,78,100].map((h,j)=>`<i style="height:${h}%;transition-delay:${j*.06}s"></i>`).join('')}</div><b><span data-n="${r.n}">0</span><em>${r.u}</em></b><p>${r.d}</p></article>`).join('');
$$('.rc').forEach(c=>once(c,()=>{c.classList.add('in');count($('[data-n]',c),+$('[data-n]',c).dataset.n)}));
/* logos marquee */
const lg=$('#logos');lg.innerHTML=(P.logos.map(n=>`<span class="lg">${n}</span>`).join('')).repeat(2);let lx=0,lgOn=false;vis(lg.parentElement,v=>lgOn=v);

/* approach: stacking cards */
$('#stack').innerHTML=P.approach.map(a=>`<article class="ap"><span class="no">${a[0]}</span><div><span class="tg">${a[2]}</span><h3>${a[1]}</h3><p>${a[3]}</p><a href="#services">Our services</a></div></article>`).join('');
const aps=$$('.ap');

/* awards with a preview that follows the cursor */
const aw=$('#awards');aw.innerHTML=`<div class="tr th" role="row"><span>Year</span><span>Recognition</span><span>Platform</span><span>Project</span></div>`+P.awards.map((a,i)=>`<div class="tr" role="row" data-i="${i}"><span>${a[0]}</span><span class="rec">${a[1]}</span><span class="plat">${a[2]}</span><span class="proj">${a[3]}</span></div>`).join('');
const ap=$('#apeek'),apimg=$('#apimg');let px=0,py=0,tpx=0,tpy=0,pOn=false;
aw.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=e.target.closest('.tr:not(.th)');tpx=e.clientX;tpy=e.clientY;if(r){const s=P.awards[+r.dataset.i][4];if(apimg.getAttribute('src')!==s)apimg.src=s;if(!pOn){pOn=true;px=tpx;py=tpy;ap.classList.add('on')}}else if(pOn){pOn=false;ap.classList.remove('on')}});
aw.addEventListener('pointerleave',()=>{pOn=false;ap.classList.remove('on')});

/* reviews slider */
const sl=$('#sl'),spos=$('#spos');let ri=0;
sl.innerHTML=P.reviews.map((r,i)=>`<figure class="rq${i?'':' on'}"><blockquote>${r[2]}</blockquote><figcaption><img src="${r[3]}" alt="${r[0]}" loading="lazy"><span><b>${r[0]}</b>${r[1]}</span></figcaption></figure>`).join('');
const rqs=$$('.rq',sl);const pad=n=>String(n).padStart(2,'0');
const goR=d=>{const o=rqs[ri];o.classList.remove('on');o.classList.add('out');setTimeout(()=>o.classList.remove('out'),800);ri=(ri+d+rqs.length)%rqs.length;rqs[ri].classList.add('on');spos.textContent=`${pad(ri+1)} / ${pad(rqs.length)}`;rAuto=performance.now()};
$('#snext').onclick=()=>goR(1);$('#sprev').onclick=()=>goR(-1);let rAuto=performance.now(),revOn=false;vis($('#slider'),v=>revOn=v);
spos.textContent=`01 / ${pad(rqs.length)}`;
let sx0=null;sl.addEventListener('pointerdown',e=>sx0=e.clientX);sl.addEventListener('pointerup',e=>{if(sx0!==null&&Math.abs(e.clientX-sx0)>40)goR(e.clientX<sx0?1:-1);sx0=null});

watch();

/* one loop: nav, active link, marquee, stacking, previews, review timer */
const nav=$('#nav'),links=$$('.links a'),secs=links.map(a=>$(a.getAttribute('href')));let sy=-1,lastY=0,navH=false;
const loop=t=>{requestAnimationFrame(loop);
 if(scrollY!==sy){const y=scrollY;sy=y;if(y>lastY+6&&y>innerHeight*.6&&!navH){nav.classList.add('hid');navH=true;closeSheet()}else if(y<lastY-6&&navH){nav.classList.remove('hid');navH=false}lastY=y;
  let a=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)a=i});links.forEach((l,i)=>l.classList.toggle('on',i===a));
  aps.forEach((c,i)=>{const n=aps[i+1];if(!n){c.style.transform='';return}const r=n.getBoundingClientRect(),cr=c.getBoundingClientRect(),k=clamp(1-(r.top-cr.top)/cr.height,0,1);c.style.transform=k>0?`scale(${(1-k*.05).toFixed(3)})`:'';c.style.filter=k>0?`brightness(${(1-k*.12).toFixed(3)})`:''})}
 if(lgOn){lx-=.5;const half=lg.scrollWidth/2;if(half&&lx<=-half)lx+=half;lg.style.transform=`translate3d(${lx.toFixed(1)}px,0,0)`}
 if(pOn){px+=(tpx-px)*.18;py+=(tpy-py)*.18;ap.style.transform=`translate3d(${(px+30).toFixed(1)}px,${(py-150).toFixed(1)}px,0) rotate(${clamp((tpx-px)*.05,-8,8).toFixed(2)}deg)`}
 if(revOn&&t-rAuto>6000)goR(1)};
requestAnimationFrame(loop);
})();
