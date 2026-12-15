(()=>{
const D=window.LB,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0'),gbp=n=>'£'+n;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I={menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',arr:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};
const P=D.products;

/* static noise painter — small canvas, scaled up by CSS */
const noise=(cv,a=1)=>{const x=cv.getContext('2d'),w=cv.width,h=cv.height,id=x.createImageData(w,h),d=id.data;for(let i=0;i<d.length;i+=4){const v=Math.random()*255|0;d[i]=v;d[i+1]=v;d[i+2]=v;d[i+3]=255*a}x.putImageData(id,0,0);x.fillStyle='rgba(255,255,255,.08)';const y=(performance.now()/6)%h;x.fillRect(0,y,w,6)};
const mkC=(w=96,h=120)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

/* chrome */
document.body.insertAdjacentHTML('afterbegin',`<header class="nav"><button class="pill d" id="mbtn">${I.menu}Channels</button><a class="logo" href="#top">${D.brand}</a><div class="nr"><a class="pill o shopb" href="#shop">Shop the drop</a><button class="pill r bag" id="bagb">Bag (<b id="bc">0</b>)</button></div></header>
<div class="chm" id="chm"><div class="ls"><button class="pill d close" id="mclose" style="background:#2a2a31">✕ Close</button>${[['Shop the drop','#shop'],['The story','#story'],['Drop roll','#roll'],['Size & fit','#size'],['Countdown','#countdown'],['Questions','#faq']].map(([t,h],i)=>`<a class="ln x" href="${h}"><span>CH ${pad(i+1)}</span>${t}</a>`).join('')}</div><div class="tv2"><canvas id="mcv" width="160" height="120"></canvas></div></div>`);

const H=[];
const shapes=[
 {w:9,x:6,y:14,r:-12,svg:'<svg viewBox="0 0 100 160"><path d="M50 8c28 0 30 24 10 34S20 64 40 82s46 8 36 34-46 30-46 30" stroke="#2340E0" stroke-width="22" fill="none"/><circle cx="62" cy="44" r="3" fill="#fff" stroke="none"/><circle cx="34" cy="96" r="3" fill="#fff" stroke="none"/></svg>'},
 {w:9,x:4,y:44,r:0,svg:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" stroke="#F0472C" stroke-width="22" fill="none"/><circle cx="50" cy="50" r="34" stroke="#fff" stroke-width="4" stroke-dasharray="3 12" fill="none"/></svg>'},
 {w:13,x:8,y:64,r:8,svg:'<svg viewBox="0 0 120 120"><path d="M70 4L18 66h34l-16 50 64-70H62z" fill="#FFD23F" stroke="#111114" stroke-width="3"/></svg>'},
 {w:13,x:18,y:82,r:0,svg:'<svg viewBox="0 0 160 60"><path d="M6 46L30 12l24 34 24-34 24 34 24-34 24 34" stroke="#F2B6C8" stroke-width="16" fill="none"/></svg>'},
 {w:10,x:84,y:10,r:14,svg:'<svg viewBox="0 0 110 100"><path d="M8 92L56 8l46 84z" fill="#8FE3C6" stroke="#111114" stroke-width="3"/><circle cx="50" cy="66" r="4" fill="#111114"/><circle cx="66" cy="54" r="3" fill="#F0472C"/><circle cx="40" cy="48" r="3" fill="#2340E0"/></svg>'},
 {w:8,x:82,y:32,r:0,svg:'<svg viewBox="0 0 100 100"><path d="M50 6l9 33 35 11-35 11-9 33-9-33L6 50l35-11z" fill="#C8C9D0" stroke="#111114" stroke-width="3"/></svg>'},
 {w:6,x:66,y:78,r:0,svg:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#D9F05A" stroke="#111114" stroke-width="3"/><path d="M14 34c22 10 22 30 0 40M86 34c-22 10-22 30 0 40" stroke="#fff" stroke-width="5"/></svg>'},
 {w:11,x:86,y:64,r:-20,svg:'<svg viewBox="0 0 120 120"><path d="M20 60a40 40 0 1 1 80 0" stroke="#F2B6C8" stroke-width="26" fill="none"/><circle cx="40" cy="38" r="4" fill="#2340E0"/><circle cx="72" cy="30" r="4" fill="#F0472C"/><circle cx="90" cy="52" r="4" fill="#111114"/></svg>'}];
H.push(`<section class="hero" id="top"><span class="hint">↯ Grab the shapes · Change the channel</span>
${shapes.map((s,i)=>`<span class="shape" data-i="${i}" style="width:${s.w}vw">${s.svg}</span>`).join('')}
<div class="htop"><span class="m">${D.est}</span><span class="m">${D.capsule} · Court &amp; track</span></div>
<div class="hword"><span class="x" aria-hidden="true">${[...D.hero.a].map(c=>`<span>${c}</span>`).join('')}</span>
<div class="tv"><span class="stk">FRI<br>10:00</span><div class="scr" id="hscr"><img id="himg" src="${P[0].img}" alt="${P[0].n}"><div class="scan"></div><div class="osd t m"><span id="hch">CH ${P[0].ch} ▶ PLAY</span><span>REC ●</span></div><div class="osd b m"><span id="hname">${P[0].n}</span><span id="hp">${gbp(P[0].p)}</span></div></div></div>
<span class="x" aria-hidden="true">${[...D.hero.b].map(c=>`<span>${c}</span>`).join('')}</span></div>
<h1 style="position:absolute;width:1px;height:1px;overflow:hidden">${D.brand} ${D.capsule}: ${D.hero.sub}</h1>
<div class="hl"><p>${D.hero.sub} <b>Drops ${D.dropLabel}.</b></p></div>
<div class="chbar" role="tablist" aria-label="Channels"><span class="m">CH</span>${P.map((p,i)=>`<button class="${i?'':'on'}" data-i="${i}" aria-label="Channel ${i+1}: ${p.n}">${i+1}</button>`).join('')}</div>
<div class="hr"><a class="ulink" href="#countdown">Set a reminder</a><a class="btn y" href="#shop">Shop the drop ${I.arr.replace('<svg','<svg style="width:16px"')}</a></div></section>`);

const tk=P.map((p,i)=>`<span class="m"><i style="background:${['#FFD23F','#8FE3C6','#F0472C','#F2B6C8','#2340E0','#fff'][i]}"></i>CH ${p.ch} ▶ ${p.n} ${gbp(p.p)}</span>`).join('');
const words=['Rewind','Rally','Re-wear','Since 1984','Court & track'].map((w,i)=>`<span class="x ${i%2?'':'o'}">${w}</span>`).join('');
H.push(`<section class="tick" aria-hidden="true"><div class="trow s">${tk}${tk}</div><div class="trow b">${words}${words}</div></section>`);

const S=D.story;
H.push(`<section class="story" id="story"><svg class="court" viewBox="0 0 800 420"><path d="M160 60h480l150 340H10z"/><path d="M220 60L110 400M580 60l110 340M190 140h420M120 300h560M400 140v160"/><path class="net" d="M80 218h640"/></svg>
<div class="wrap"><div class="year x rv">${S.year}</div><div class="sgrid"><div class="rv"><div class="lines x" id="lines">${S.lines.map(l=>`<span><i>${l}</i></span>`).join('')}</div><p class="tail">${S.tail}</p></div>
<figure class="pola rv"><img src="${S.img}" alt="Clay tennis court" loading="lazy"><figcaption class="m">${S.cap}</figcaption></figure></div>
<div class="stats">${S.stats.map(([n,t])=>`<div class="stat rv"><b class="x cnt" data-n="${n}">${n}</b><span class="m">${t}</span></div>`).join('')}</div></div></section>`);

const DC=D.decade,pos=[[6,12,-8],[78,8,7],[4,62,5],[80,58,-6],[40,80,3]];
H.push(`<section class="dec" id="decade">${DC.shots.map((s,i)=>`<figure class="snap" data-i="${i}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--r:${pos[i][2]}deg;transform:rotate(${pos[i][2]}deg)"><img src="${s[0]}" alt="" loading="lazy"><figcaption class="m">${s[1]}</figcaption></figure>`).join('')}
<div class="c"><span class="tag m">${DC.kicker}</span><h2 class="x">${DC.title.join('<br>')}</h2><p>${DC.text}</p></div></section>`);

H.push(`<section class="shop" id="shop"><div class="wrap"><div class="sh rv"><div><span class="m" style="color:var(--red)">${D.capsule} · ${P.length} channels · One run</span><h2 class="x" style="margin-top:12px">The whole drop,<br>on every channel</h2></div><p>Each set tunes itself in as you scroll. Every piece is made once, in one run of 3,000, and never restocked.</p></div>
<div class="pgrid">${P.map((p,i)=>`<article class="card rv"><div class="tvf"><span class="stk">${gbp(p.p)}</span><div class="scr"><img src="${p.img}" alt="${p.n}" loading="lazy"><canvas width="90" height="112"></canvas><div class="scan"></div><div class="osd t"><span class="m">CH ${p.ch}</span><span class="m">▶ PLAY</span></div></div></div>
<div class="ci"><div><h3 class="x">${p.n}</h3><div class="m">${p.type}</div><div class="dots">${p.c.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div><button class="addb" data-i="${i}" aria-label="Add ${p.n} to bag">${I.plus}</button></div></article>`).join('')}</div></div></section>`);

H.push(`<section class="roll" id="roll"><div class="rstick"><div class="rhead m"><span>The drop roll <b id="rn" style="color:var(--yel)">01</b> / ${pad(D.roll.length)}</span><span>Scroll to roll ↓</span></div>
<div class="rlist"><ul id="rul">${D.roll.map((n,i)=>`<li class="${i?'':'on'}">${n}</li>`).join('')}</ul></div>
<div><div class="rtv"><div class="scr"><img id="rimg" src="${P[0].img}" alt=""><canvas width="90" height="112"></canvas><div class="scan"></div><div class="osd t m"><span id="rch">CH 01</span><span id="rpr">${gbp(P[0].p)}</span></div></div></div>
<div class="rmeta"><p id="rd" style="max-width:34ch;font-size:15px">${P[0].d}</p><button class="btn y" id="radd">Add · <span id="rp2">${gbp(P[0].p)}</span></button></div></div></div></section>`);

H.push(`<section class="wrap size" id="size"><div class="rv"><span class="m" style="color:var(--red)">Size and fit</span><h2 class="x" style="margin-top:12px">Cut like 1984.<br>Sized like now.</h2><p class="lead">The originals ran small and boxy. We kept the boxy and fixed the small. Tap a row to mark your size — it stays marked while you shop.</p><div class="perks">${D.perks.map(p=>`<span>${p}</span>`).join('')}</div></div>
<div class="rv"><div class="stabs"><div class="seg" id="stab"><button class="on" data-k="tops">Tops</button><button data-k="bottoms">Bottoms</button></div><div class="seg" id="sunit"><button class="on" data-u="cm">CM</button><button data-u="in">IN</button></div></div><table><thead id="sth"></thead><tbody id="stb"></tbody></table><p class="mine" id="mine">Tap a row to save your size</p></div></section>`);

H.push(`<section class="cd" id="countdown"><div class="wrap"><span class="m">Drop 01 · ${D.dropLabel}</span><h2 class="x">Friday. Ten o’clock.<br>Tape’s loaded.</h2>
<div class="clock">${['Days','Hrs','Min','Sec'].map((u,i)=>`${i?'<span class="colon">:</span>':''}<div class="unit"><div class="digs"><span class="dg"><span>0</span></span><span class="dg"><span>0</span></span></div><span class="m">${u}</span></div>`).join('')}</div>
<form class="remind" id="rem"><input type="email" required placeholder="you@email.com" aria-label="Email"><button class="btn y">Remind me</button></form><p class="fine">One email, ten minutes before. Then we forget your address.</p></div></section>`);

H.push(`<section class="wrap faq" id="faq"><div class="rv"><span class="m" style="color:var(--red)">Questions</span><h2 class="x" style="margin-top:12px">Before you<br>press play</h2></div><div class="rv">${D.faq.map(([q,a],i)=>`<div class="q${i?'':' o'}"><button aria-expanded="${!i}"><span class="m">CH ${pad(i+1)}</span><span class="sx">${q}</span><i>+</i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('')}</div></section>`);

$('#app').innerHTML=H.join('');
$('#app').insertAdjacentHTML('afterend',`<footer class="foot"><div class="wrap fg"><div><h3 class="x">Join the rally club.</h3><p style="margin-top:10px;max-width:36ch">First look at every drop and free repairs for life. No spam, just tape.</p></div><div><span class="m">Channels</span>${[['Shop','#shop'],['Story','#story'],['Size & fit','#size'],['FAQ','#faq']].map(([t,h])=>`<a class="l" href="${h}">${t}</a>`).join('')}</div><div><span class="m">Follow</span>${D.socials.map(([t,h])=>`<a class="l" href="${h}">${t}</a>`).join('')}<a class="l" href="mailto:${D.email}">${D.email}</a></div></div>
<div class="fword" aria-hidden="true">${D.brand}</div><div class="wrap fb m"><span>© ${new Date().getFullYear()} ${D.brand}</span><span>Made once. Worn forever.</span><a href="#top">Rewind ↑</a></div></footer>
<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="Bag"><div class="dh"><h3 class="x">Your bag</h3><button class="dx" id="dx" aria-label="Close">✕</button></div><div class="items" id="items"></div><div class="df"><div class="tot"><span class="m">Total</span><b id="tot">£0</b></div><button class="btn y" id="chk">Checkout</button></div></aside><div class="toast" id="toast"></div>`);

/* menu */
document.body.classList.remove('mopen');
$('#mbtn').onclick=()=>document.body.classList.add('mopen');$('#mclose').onclick=()=>document.body.classList.remove('mopen');
$$('#chm a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('mopen')));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');const t=h==='#top'?document.body:$(h);if(!t)return;e.preventDefault();scrollTo({top:h==='#top'?0:t.getBoundingClientRect().top+scrollY,behavior:reduce?'auto':'smooth'})});

/* hero TV: channel switching with real static */
const hscr=$('#hscr'),hcv=mkC(96,120);hscr.insertBefore(hcv,hscr.querySelector('.scan'));let hi=0,tuning=0,auto;
const setCh=i=>{if(i===hi&&!tuning)return;hi=i;hscr.classList.add('tune');tuning=performance.now();$$('.chbar button').forEach((b,k)=>b.classList.toggle('on',k===i));
 setTimeout(()=>{const p=P[i];$('#himg').src=p.img;$('#himg').alt=p.n;$('#hch').textContent=`CH ${p.ch} ▶ PLAY`;$('#hname').textContent=p.n;$('#hp').textContent=gbp(p.p)},220);setTimeout(()=>{hscr.classList.remove('tune');tuning=0},460)};
$$('.chbar button').forEach(b=>b.onclick=()=>{setCh(+b.dataset.i);clearInterval(auto);auto=setInterval(()=>setCh((hi+1)%P.length),4500)});
auto=setInterval(()=>setCh((hi+1)%P.length),4500);
P.forEach(p=>{const im=new Image();im.src=p.img});

/* draggable, tossable things (hero shapes + decade snaps) */
const tossers=[];
const toss=(el,box,x0,y0,r0)=>{const o={el,box,x:x0,y:y0,vx:0,vy:0,r:r0,vr:0,held:false,ph:Math.random()*6};
 let lx,ly;el.addEventListener('pointerdown',e=>{o.held=true;el.setPointerCapture(e.pointerId);el.classList.add('held');lx=e.clientX;ly=e.clientY;o.vx=o.vy=0;el.style.zIndex=20});
 el.addEventListener('pointermove',e=>{if(!o.held)return;const dx=e.clientX-lx,dy=e.clientY-ly;o.x+=dx;o.y+=dy;o.vx=dx;o.vy=dy;o.vr=dx*.4;lx=e.clientX;ly=e.clientY});
 const up=()=>{if(!o.held)return;o.held=false;el.classList.remove('held')};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.style.left='0';el.style.top='0';tossers.push(o);return o};
const hero=$('.hero');
$$('.shape').forEach(el=>{const s=shapes[el.dataset.i];toss(el,hero,hero.clientWidth*s.x/100,hero.clientHeight*s.y/100,s.r)});
const dec=$('.dec');$$('.snap').forEach(el=>{const p=pos[el.dataset.i];toss(el,dec,dec.clientWidth*p[0]/100,dec.clientHeight*p[1]/100,p[2])});
const vis=new Map();const vo=new IntersectionObserver(es=>es.forEach(e=>vis.set(e.target,e.isIntersecting)));vo.observe(hero);vo.observe(dec);
const phys=t=>{requestAnimationFrame(phys);tossers.forEach(o=>{if(!vis.get(o.box))return;const W=o.box.clientWidth,Hh=o.box.clientHeight,w=o.el.offsetWidth,h=o.el.offsetHeight;
 if(!o.held){o.vx*=.94;o.vy*=.94;o.vr*=.9;o.x+=o.vx;o.y+=o.vy;o.r+=o.vr*.08;if(o.x<-w*.3){o.x=-w*.3;o.vx*=-.7}if(o.x>W-w*.7){o.x=W-w*.7;o.vx*=-.7}if(o.y<60){o.y=60;o.vy*=-.7}if(o.y>Hh-h*.6){o.y=Hh-h*.6;o.vy*=-.7}}
 const f=o.held||reduce?0:Math.sin(t/1100+o.ph)*6;o.el.style.transform=`translate3d(${o.x}px,${o.y+f}px,0) rotate(${o.r+(o.held?0:Math.sin(t/1500+o.ph)*3)}deg)`});
 if(tuning||document.body.classList.contains('mopen'))noise(tuning?hcv:$('#mcv'));if(rtune)noise(rcv);
 if(cardsOn)cvs.forEach((c,i)=>{if(cvis[i]&&(t|0)%2===0)noise(c,.9)})};

/* product cards: static until you tune in */
const cvs=$$('.card canvas'),cvis=cvs.map(()=>false);let cardsOn=true;
const co=new IntersectionObserver(es=>es.forEach(e=>{const i=cvs.indexOf(e.target);cvis[i]=e.isIntersecting;const card=e.target.closest('.card');if(e.isIntersecting&&!card.classList.contains('tuned'))setTimeout(()=>card.classList.add('tuned'),550+(i%3)*220)}),{rootMargin:'0px 0px -15% 0px'});cvs.forEach(c=>co.observe(c));

/* reveal + count-up */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('v');io.unobserve(el);
 $$('.cnt',el.parentElement===el?el:el).forEach(n=>{});if(el.classList.contains('stat')){const b=$('.cnt',el),raw=b.dataset.n,num=+raw.replace(/,/g,''),t0=performance.now(),f=t=>{const k=cl((t-t0)/1400),q=1-Math.pow(1-k,3);b.textContent=Math.round(num*q).toLocaleString('en-GB');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
 if(el.querySelector('#lines'))$('#lines').classList.add('v')}),{rootMargin:'0px 0px -10% 0px'});$$('.rv').forEach(x=>io.observe(x));

/* drop roll: scroll-pinned list + tv */
const roll=$('#roll'),lis=$$('#rul li'),rcv=mkC(96,120),rscr=$('.rtv .scr');rscr.querySelector('canvas').replaceWith(rcv);rcv.style.opacity=0;let ri=-1,rtune=false;
const setRoll=i=>{if(i===ri)return;ri=i;lis.forEach((l,k)=>l.classList.toggle('on',k===i));const li=lis[i];$('#rul').style.setProperty('--ry',-(li.offsetTop+li.offsetHeight/2)+'px');$('#rn').textContent=pad(i+1);
 const p=P[i%P.length];rtune=true;rcv.style.opacity=1;setTimeout(()=>{$('#rimg').src=p.img;$('#rch').textContent='CH '+pad(i+1);$('#rpr').textContent=gbp(p.p);$('#rp2').textContent=gbp(p.p);$('#rd').textContent=i<P.length?p.d:`${D.roll[i]} — part of the full Rally run. Shown here in the ${p.n} colourway.`},180);setTimeout(()=>{rtune=false;rcv.style.opacity=0},380)};
$('#radd').onclick=()=>add(ri%P.length);

/* bag */
const bag={},render=()=>{let n=0,t=0;const ks=Object.keys(bag).filter(k=>bag[k]>0);$('#items').innerHTML=ks.length?ks.map(k=>{const p=P[k];n+=bag[k];t+=bag[k]*p.p;return `<div class="it"><img src="${p.img}" alt=""><span><b>${p.n}</b><span class="m" style="color:#68656d">${gbp(p.p)}${size?` · Size ${size}`:''}</span></span><span class="qty"><button data-k="${k}" data-d="-1">−</button><span class="m">${bag[k]}</span><button data-k="${k}" data-d="1">+</button></span></div>`}).join(''):'<p class="empty m">Your bag is empty.<br>Change the channel and add something.</p>';$('#bc').textContent=n;$('#tot').textContent='£'+t};
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)};
const add=i=>{bag[i]=(bag[i]||0)+1;render();const b=$('#bagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');toast(`${P[i].n} added to bag`)};
$$('.addb').forEach(b=>b.onclick=()=>{add(+b.dataset.i);b.classList.add('ok');b.innerHTML=I.check;setTimeout(()=>{b.classList.remove('ok');b.innerHTML=I.plus},1200)});
$('#items').onclick=e=>{const b=e.target.closest('button[data-k]');if(!b)return;bag[b.dataset.k]=Math.max(0,bag[b.dataset.k]+ +b.dataset.d);render()};
const ob=o=>document.body.classList.toggle('bopen',o);$('#bagb').onclick=()=>ob(true);$('#dx').onclick=()=>ob(false);$('#scrim').onclick=()=>ob(false);addEventListener('keydown',e=>{if(e.key==='Escape'){ob(false);document.body.classList.remove('mopen')}});
$('#chk').onclick=()=>{if(!+$('#bc').textContent)return toast('Your bag is empty');Object.keys(bag).forEach(k=>bag[k]=0);render();ob(false);toast('Order placed (demo) — see you on court')};

/* size chart: tabs, cm/in, remembered size */
let tab='tops',unit='cm',size=null;try{size=localStorage.getItem('lobb-size')}catch(e){}
const drawSize=()=>{const T=D.sizes[tab];$('#sth').innerHTML=`<tr><th>Size</th>${T.cols.map(c=>`<th>${c}${c==='Fits UK'?'':` (${unit})`}</th>`).join('')}</tr>`;
 $('#stb').innerHTML=T.rows.map(r=>`<tr class="${r[0]===size?'on':''}" data-s="${r[0]}">${r.map((v,j)=>`<td>${typeof v==='number'&&unit==='in'?(v/2.54).toFixed(1):v}</td>`).join('')}</tr>`).join('');$('#mine').textContent=size?`Your size: ${size} · saved while you shop`:'Tap a row to save your size'};
$('#stb').onclick=e=>{const r=e.target.closest('tr');if(!r)return;size=r.dataset.s;try{localStorage.setItem('lobb-size',size)}catch(e){}drawSize();render()};
$$('#stab button').forEach(b=>b.onclick=()=>{tab=b.dataset.k;$$('#stab button').forEach(x=>x.classList.toggle('on',x===b));drawSize()});
$$('#sunit button').forEach(b=>b.onclick=()=>{unit=b.dataset.u;$$('#sunit button').forEach(x=>x.classList.toggle('on',x===b));drawSize()});drawSize();render();

/* countdown with flip digits */
const dgs=$$('.dg');let last='';const target=new Date(D.drop).getTime();
const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].map(n=>pad(Math.min(99,n))).join('');
 [...v].forEach((c,i)=>{if(last[i]!==c){const d=dgs[i];d.innerHTML=`<span>${c}</span>`;d.classList.remove('flip');void d.offsetWidth;d.classList.add('flip')}});last=v};tick();setInterval(tick,1000);
$('#rem').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Reminder set — one email, ten minutes before')};

/* faq */
$$('.q button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('o');$$('.q').forEach(x=>{x.classList.remove('o');$('button',x).setAttribute('aria-expanded',false)});if(o){q.classList.add('o');b.setAttribute('aria-expanded',true)}});

/* scroll: roll index */
const fr=()=>{const r=roll.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight));setRoll(Math.min(D.roll.length-1,Math.floor(p*D.roll.length)))};
addEventListener('scroll',fr,{passive:true});addEventListener('resize',fr);fr();
requestAnimationFrame(phys);
})();
