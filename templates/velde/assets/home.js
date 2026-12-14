(function(){
const D=window.VD,{$,$$}=D,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(pointer:fine)').matches,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* ---------- benefits */
$('#benL').innerHTML=D.benefits.slice(0,2).map((b,i)=>`<div class="b rv"><i class="num">0${i+1}</i><b>${b[0]}</b><p>${b[1]}</p></div>`).join('');
$('#benR').innerHTML=D.benefits.slice(2).map((b,i)=>`<div class="b rv"><i class="num">0${i+3}</i><b>${b[0]}</b><p>${b[1]}</p></div>`).join('');
const fillWords=el=>{el.innerHTML=el.textContent.split(' ').map(w=>`<span class="w2">${w}</span>`).join(' ');return $$('.w2',el)};
const sw=fillWords($('#state')),bw=fillWords($('#big'));
/* ---------- travelling jar: hero slot -> product slot */
const jar=$('#jar'),s0=$('#slot0'),s1=$('#slot1'),orbit=$('#orbit'),pills=$$('.pill',orbit);
let mx=0,my=0,tx=0,ty=0;
if(fine)$('#hero').addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)});
const page=el=>{const r=el.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}};
let A,B;const meas=()=>{A=page(s0);B=page(s1)};meas();addEventListener('resize',meas);addEventListener('load',meas);
(function loop(t){mx+=(tx-mx)*.06;my+=(ty-my)*.06;
 const span=B.y+B.h/2-innerHeight/2-(A.y+A.h/2-innerHeight/2);const k=ease(clamp(scrollY/Math.max(1,span),0,1));
 const w=A.w+(B.w-A.w)*k,x=A.x+(B.x-A.x)*k,y=A.y+(B.y-A.y)*k+(Math.sin(t/900)*6)*(1-k);
 const rot=(-6+k*6)+mx*8*(1-k);
 jar.style.width=w+'px';jar.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg) translate(${mx*-14*(1-k)}px,${my*-10*(1-k)}px)`;
 // orbiting glass pills
 const r=s0.getBoundingClientRect(),rx=Math.min(r.width*.82,innerWidth*.5-70),ry=r.width*.22,a0=t/5200;
 pills.forEach((p,i)=>{const a=a0+i*Math.PI/2,sx=Math.cos(a)*rx,sy=Math.sin(a)*ry,front=Math.sin(a)>0||innerWidth<800;p.style.transform=`translate(calc(-50% + ${sx}px),calc(-50% + ${sy}px)) scale(${front?1:.86})`;p.style.zIndex=front?6:1;p.style.filter=front?'none':'blur(.6px)'});
 orbit.style.opacity=1-clamp(scrollY/300,0,1);orbit.style.zIndex=6;
 requestAnimationFrame(loop)})(0);
/* ---------- texture smear */
const pad=$('#pad'),cv=$('#smear'),cx=cv.getContext('2d');let W2,H2,touched=false;
const fit=()=>{const r=pad.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W2=r.width;H2=r.height;cv.width=W2*d;cv.height=H2*d;cx.setTransform(d,0,0,d,0,0)};fit();addEventListener('resize',fit);
const dab=(x,y,s,a=1)=>{const g=cx.createRadialGradient(x-s*.25,y-s*.3,0,x,y,s);g.addColorStop(0,`rgba(255,255,255,${.95*a})`);g.addColorStop(.45,`rgba(250,246,240,${.85*a})`);g.addColorStop(.8,`rgba(240,232,222,${.35*a})`);g.addColorStop(1,'rgba(240,232,222,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,s,0,7);cx.fill()};
let last=null,thick=1;
const stroke=(x,y)=>{if(!last){last={x,y};thick=1;return}const dx=x-last.x,dy=y-last.y,d=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(d/3));for(let i=1;i<=n;i++){const px=last.x+dx*i/n,py=last.y+dy*i/n;thick=Math.max(.35,thick-.0025);dab(px,py,26*thick+6,.55*thick+.15)}
 // sheen line
 cx.strokeStyle=`rgba(255,255,255,${.5*thick})`;cx.lineWidth=2.5*thick;cx.lineCap='round';cx.beginPath();cx.moveTo(last.x-8,last.y-10);cx.lineTo(x-8,y-10);cx.stroke();last={x,y}};
const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
let down=false;pad.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;down=true;touched=true;$('#hint').style.opacity=0;last=null;pad.setPointerCapture(e.pointerId);stroke(...pos(e))});
pad.addEventListener('pointermove',e=>{if(down)stroke(...pos(e))});addEventListener('pointerup',()=>{down=false;last=null});
$('#clr').onclick=()=>{let a=1;(function f(){cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(0,0,W2,H2);cx.globalCompositeOperation='source-over';a-=.08;if(a>0)requestAnimationFrame(f);else cx.clearRect(0,0,W2,H2)})()};
// one demo swipe when the panel first shows
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||touched)return;o.disconnect();const t0=performance.now(),T=1600;last=null;
 (function f(t){if(touched)return;const k=Math.min(1,(t-t0)/T);const x=W2*(.18+.64*k),y=H2*(.55+.18*Math.sin(k*Math.PI*1.6));stroke(x,y);if(k<1)requestAnimationFrame(f);else last=null})(t0)},{threshold:.6}).observe(pad);
/* ---------- ritual */
const tr=$('#rtrack');
tr.innerHTML=D.steps.map((s,i)=>`<article class="rc2"><img src="${s[2]}" alt="${s[0]} step" decoding="async"><span class="st gl">Step 0${i+1}</span>${i==2?`<button class="hold gl" id="hold" aria-label="Press and hold for ten seconds"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="40" fill="none"/><circle cx="40" cy="40" r="40" fill="none" stroke="#3A3D38" stroke-width="3" stroke-linecap="round" id="hring"/></svg><span id="holdt">Hold<br>10 sec</span></button>`:''}<div class="ct"><b>${s[0]}</b><p>${s[1]}</p></div></article>`).join('')+`<article class="rc2" style="background:var(--sage);color:var(--ink);display:flex;flex-direction:column;justify-content:space-between;padding:26px"><span class="lab">That is all</span><div><div class="h2" style="max-width:10ch">Morning and night. Done.</div><p class="p" style="margin:12px 0 18px">No toner, no serum, no night cream. One jar lasts about ten weeks.</p><a class="btn" href="#order">Shop Velde One</a></div></article>`;
const rit=$('#rit'),cards=$$('.rc2',tr);
// hold-to-press timer
(()=>{const h=$('#hold'),ring=$('#hring'),lab=$('#holdt');let t0=0,raf=0;const C=251;
 const step=t=>{const k=Math.min(1,(t-t0)/10000);ring.style.strokeDashoffset=C*(1-k);lab.innerHTML=`<b class="num">${Math.ceil(10-k*10)}</b>sec`;if(k>=1){h.closest('.rc2').classList.add('done');lab.innerHTML='Done';return}raf=requestAnimationFrame(step)};
 h.addEventListener('pointerdown',e=>{e.preventDefault();h.setPointerCapture(e.pointerId);t0=performance.now();raf=requestAnimationFrame(step)});
 const up=()=>{cancelAnimationFrame(raf);if(!h.closest('.rc2').classList.contains('done')){ring.style.transition='stroke-dashoffset .4s';ring.style.strokeDashoffset=C;lab.innerHTML='Hold<br>10 sec';setTimeout(()=>ring.style.transition='',400)}};
 h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)})();
/* ---------- ingredients ring */
const I=D.ingredients,svg=$('#rsvg'),N=I.length,R1=190,R0=118,gap=.035;
const arc=(a0,a1)=>{const p=(r,a)=>[200+r*Math.cos(a),200+r*Math.sin(a)];const [x0,y0]=p(R1,a0),[x1,y1]=p(R1,a1),[x2,y2]=p(R0,a1),[x3,y3]=p(R0,a0),l=a1-a0>Math.PI?1:0;return `M${x0} ${y0}A${R1} ${R1} 0 ${l} 1 ${x1} ${y1}L${x2} ${y2}A${R0} ${R0} 0 ${l} 0 ${x3} ${y3}Z`};
svg.innerHTML=I.map((g,i)=>{const a0=-Math.PI/2+i*2*Math.PI/N+gap,a1=-Math.PI/2+(i+1)*2*Math.PI/N-gap;return `<path d="${arc(a0,a1)}" fill="${g[3]}" data-i="${i}" stroke="rgba(58,61,56,.12)"/>`}).join('');
$('#il').innerHTML=I.map((g,i)=>`<li><button data-i="${i}"><i style="background:${g[3]}"></i><b>${g[0]}</b><span>${g[1]}</span></button></li>`).join('');
const segs=$$('path',svg),lis=$$('#il li'),rc=$('.rc');let ai=-1,user=false;
const setI=i=>{if(i==ai)return;ai=i;const mid=-Math.PI/2+(i+.5)*2*Math.PI/N;segs.forEach((s,j)=>{s.style.transform=j==i?`translate(${Math.cos(mid)*12}px,${Math.sin(mid)*12}px)`:'';s.style.opacity=j==i?1:.45});lis.forEach((l,j)=>l.classList.toggle('on',j==i));rc.classList.add('sw');setTimeout(()=>{$('#rcn').textContent=I[i][0];$('#rcr').textContent=I[i][1];$('#rcd').textContent=I[i][2];rc.classList.remove('sw')},250)};
setI(0);[...segs,...$$('#il button')].forEach(b=>{b.addEventListener('click',()=>{user=true;setI(+b.dataset.i)});if(fine)b.addEventListener('pointerenter',()=>{user=true;setI(+b.dataset.i)})});
setInterval(()=>{if(!user)setI((ai+1)%N)},3200);
/* ---------- stats */
$('#pfn').innerHTML=D.stats.map(s=>`<div class="stat rv"><b><span data-count="${s[0]}">0</span>${s[1]}</b><p>${s[2]}</p></div>`).join('');
/* ---------- reviews */
const card=r=>`<article class="rcard"><span class="s">★★★★★</span><q>${r[2]}</q><div class="w"><span class="av">${r[0].split(' ').map(x=>x[0]).join('')}</span><div><b>${r[0]}</b><span>${r[1]}</span></div></div></article>`;
const h1=D.reviews.slice(0,4).map(card).join(''),h2=D.reviews.slice(4).map(card).join('');
$('#rr1 .rtr').innerHTML=h1+h1;$('#rr2 .rtr').innerHTML=h2+h2;
/* ---------- order */
let size=1,type='sub',q=1;
$('#size').innerHTML=D.sizes.map((s,i)=>`<button type="button" class="${i==size?'on':''}" data-i="${i}"><b>${s[0]}</b><span>${s[2]}</span></button>`).join('');
const price=()=>{const base=D.sizes[size][1],sub=base*(1-D.sub),now=type=='sub'?sub:base;$('#pnow').textContent=D.fmt(now);$('#pwas').textContent=D.fmt(size?D.compare:Math.round(D.compare*.7));$('#psave').textContent='Save '+Math.round((1-now/(size?D.compare:Math.round(D.compare*.7)))*100)+'%';$('#psub').textContent=D.fmt(sub);$('#ponce').textContent=D.fmt(base);$('#addp').textContent=D.fmt(now*q);$('#qv').textContent=q;return now};
$$('#size button').forEach(b=>b.onclick=()=>{size=+b.dataset.i;$$('#size button').forEach(x=>x.classList.toggle('on',x==b));price()});
$$('.pt').forEach(l=>l.querySelector('input').addEventListener('change',e=>{type=e.target.value;$$('.pt').forEach(x=>x.classList.toggle('on',x==l));price()}));
$('#qm').onclick=()=>{q=Math.max(1,q-1);price()};$('#qp').onclick=()=>{q=Math.min(9,q+1);price()};price();
$('#add').onclick=()=>{const now=price();D.add({s:D.sizes[size][0],t:type,f:$('#freq').value,p:now,q});
 // jar flies to the bag
 const src=$('.gjar').getBoundingClientRect(),dst=$('#bagb').getBoundingClientRect(),f=document.createElement('img');f.src='img/jar.webp';f.className='fly';f.style.left=src.left+src.width/2-40+'px';f.style.top=src.top+src.height/2-44+'px';document.body.append(f);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transform=`translate(${dst.left+dst.width/2-(src.left+src.width/2)}px,${dst.top+dst.height/2-(src.top+src.height/2)}px) scale(.2) rotate(30deg)`;f.style.opacity=.3}));
 setTimeout(()=>f.remove(),950);D.toast('Added to your bag','View bag',D.openBag)};
// gallery
const gm=$$('#gmain>*'),thumbs=['img/jar.webp','img/hero.webp','img/s2.webp','img/model.webp'];
$('#gth').innerHTML=thumbs.map((s,i)=>`<button type="button" class="${i?'':'on'}" aria-label="Show image ${i+1}"><img src="${s}" alt=""></button>`).join('');gm[0].classList.add('on');
$$('#gth button').forEach((b,i)=>b.onclick=()=>{$$('#gth button').forEach(x=>x.classList.toggle('on',x==b));gm.forEach((m,j)=>m.classList.toggle('on',j==i))});
const gs=$('#gstage'),gj=$('.gjar');if(fine){gs.addEventListener('pointermove',e=>{const r=gs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gj.style.transform=`perspective(800px) rotateY(${x*18}deg) rotateX(${-y*12}deg) scale(1.04)`});gs.addEventListener('pointerleave',()=>gj.style.transform='')}
/* ---------- faq, social, journal */
$('#fq').innerHTML=D.faq.map(f=>`<details class="qa"><summary>${f[0]}<i>+</i></summary><div class="fa"><div><p>${f[1]}</p></div></div></details>`).join('');D.qa($('#fq'));
const S=[['img/s2.webp','@mira.morning'],['img/hero.webp','@studio.slow'],['img/model.webp','@lena.bare'],['img/s1.webp','@just.one.jar'],['img/j1.webp','@quiet.shelf'],['img/s3.webp','@ten.seconds'],['img/about.webp','@soft.days']];
$('#srow').innerHTML=S.map(s=>`<a class="sp" href="#"><img src="${s[0]}" alt="" loading="lazy"><span>${s[1]}</span></a>`).join('');
$('#jg').innerHTML=D.posts.slice(0,3).map(p=>`<a class="jc rv" href="post.html?id=${p.id}"><img src="${p.img}" alt="" loading="lazy"><span class="chip">${p.cat}</span><b>${p.t}</b></a>`).join('');
/* ---------- scroll-driven */
const gt1=$('#gt1'),gt2=$('#gt2'),rev=$('#rev');
const onS=()=>{const vh=innerHeight;
 {const r=$('#state').getBoundingClientRect(),k=clamp((vh*.9-r.top)/(r.height+vh*.4),0,1),n=Math.round(k*sw.length);sw.forEach((w,i)=>w.classList.toggle('on',i<n))}
 {const r=$('#big').getBoundingClientRect(),k=clamp((vh*.9-r.top)/(r.height+vh*.4),0,1),n=Math.round(k*bw.length);bw.forEach((w,i)=>w.classList.toggle('on',i<n))}
 {const r=rit.getBoundingClientRect(),k=clamp(-r.top/(r.height-vh),0,1),max=tr.scrollWidth-innerWidth;tr.style.transform=`translateX(${-max*k}px)`;$('#rprog').style.transform=`scaleX(${k})`;const on=Math.min(cards.length-1,Math.round(k*(cards.length-1)));cards.forEach((c,i)=>c.classList.toggle('on',i<=on))}
 {const r=rev.getBoundingClientRect(),k=(vh-r.top)/(vh+r.height);gt1.style.transform=`translateX(${(k-.4)*-30}vw)`;gt2.style.transform=`translateX(${(k-.4)*30}vw)`}
};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();
})();
