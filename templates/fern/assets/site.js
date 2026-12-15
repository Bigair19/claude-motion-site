(()=>{
const D=window.FH,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),money=n=>'$'+n.toFixed(2),pad=n=>String(n).padStart(2,'0');
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I={arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',box:'<svg viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 cake:'<svg viewBox="0 0 24 24"><path d="M4 20h16v-7H4zM4 15c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0M12 13V9M12 6.5c-1 0-1.5-.8-1.5-1.6S12 3 12 3s1.5 1.1 1.5 1.9-.5 1.6-1.5 1.6"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/></svg>',
 wheat:'<svg viewBox="0 0 24 24"><path d="M12 22V9"/><path d="M12 9c-2.2-.3-3.5-2-3.5-4.5C10.7 4.8 12 6.5 12 9zM12 9c2.2-.3 3.5-2 3.5-4.5C13.3 4.8 12 6.5 12 9zM12 14c-2.2-.3-3.5-2-3.5-4.5 2.2.3 3.5 2 3.5 4.5zM12 14c2.2-.3 3.5-2 3.5-4.5-2.2.3-3.5 2-3.5 4.5zM12 19c-2.2-.3-3.5-2-3.5-4.5 2.2.3 3.5 2 3.5 4.5zM12 19c2.2-.3 3.5-2 3.5-4.5-2.2.3-3.5 2-3.5 4.5z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const LOGO=`<a class="logo" href="#top">${I.wheat}${D.name}</a>`;
const cats=['All',...new Set(D.menu.map(m=>m.cat))];

document.body.insertAdjacentHTML('afterbegin',`<header class="nav" id="nav"><div class="wrap nin">${LOGO}<nav class="links" aria-label="Main">${[['Home','#top'],['Menu','#menu'],['About','#about'],['Visit','#visit'],['Events','#events']].map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</nav><div class="nr"><button class="boxb" id="boxb" aria-label="Open your box">${I.box}<span>Your box</span><b id="bc">0</b></button><button class="burger" id="burger" aria-label="Menu"><i></i><i></i></button></div></div></header>`);

const H=[];
H.push(`<section class="hero" id="top"><canvas id="flour" aria-hidden="true"></canvas>
<span class="fbadge" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="rb" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0"/></defs><text><textPath href="#rb">WARM · FRESH · DAILY · WARM · FRESH · </textPath></text></svg>6 AM</span>
<div class="hin"><span class="batch"><i></i><span id="bl">Next batch out of the oven in</span><b id="bt">--:--</b></span>
<h1 class="h"><span>${D.hero.h1a}</span><span><em>${D.hero.h1b}</em></span></h1><p>${D.hero.sub}</p>
<div class="hbtn"><a class="btn d" href="#menu">${I.arrow}Order for pickup</a><a class="btn l" href="#events">${I.cake}Plan an event</a></div><p class="toss"><i>🥐</i> Psst — toss a pastry, or tap one to drop it in your box</p></div>
<div class="hfoot"><div class="love"><span class="av">${[['EM','#8C6239'],['JR','#5A4D46'],['SK','#A57B52'],['LD','#311E17']].map(([t,c])=>`<span style="background:${c}">${t}</span>`).join('')}</span><span><span class="st5">★★★★★</span><br>Loved by the neighbourhood</span></div>
<div class="strip"><div>${(D.strip.map(s=>`<span>${s}</span>`).join('')).repeat(2)}</div></div></div></section>`);

H.push(`<section class="sec" id="menu"><div class="wrap"><div class="st rv"><span class="chip">${I.wheat}Fresh from the counter</span><h2 class="h">Baked today. Gone tonight.</h2><p>Our daily line-up of breads, pastries and cakes, made from scratch and served until it sells out.</p></div>
<div class="filt rv" role="tablist">${cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${c}">${c}</button>`).join('')}</div>
<div class="grid">${D.menu.map((m,i)=>`<article class="card rv" data-c="${m.cat}"><div class="im"><img src="${m.img}" alt="${m.n}" loading="lazy">${m.tag?`<span class="tag">✦ ${m.tag}</span>`:''}<button class="add" data-i="${i}" aria-label="Add ${m.n} to your box">${I.plus}Add</button></div><div class="tx"><h3>${m.n}</h3><div class="pr"><b>${money(m.p)}</b><s>${money(m.o)}</s></div><div class="left">${m.left<5?'Only '+m.left+' left today':m.left+' left today'}<i style="--l:${Math.min(100,m.left*5)}%"></i></div></div></article>`).join('')}</div>
<div class="more rv"><button class="btn l" id="obox">${I.box}View your box</button></div></div></section>`);

H.push(`<section class="sec" id="about" style="padding-top:0"><div class="wrap about"><div class="aimg rv"><img src="${D.about.img}" alt="Hands kneading dough" loading="lazy"><span class="stamp"><svg viewBox="0 0 100 100"><defs><path id="ring" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0"/></defs><text><textPath href="#ring">BAKED FRESH · EVERY MORNING · </textPath></text></svg>Since<br>${D.about.stats[3][0]}</span></div>
<div class="atx rv"><span class="chip">${I.wheat}About us</span><h2 class="h">${D.about.title}</h2><p>${D.about.text}</p><div class="stats">${D.about.stats.slice(0,3).concat([['6 AM','Fresh out every day']]).map(([a,b])=>`<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div></div></section>`);

H.push(`<section class="sec visit" id="visit"><div class="wrap"><div class="st rv"><span class="chip">${I.pin}Visit the counter</span><h2 class="h">Come say hi.</h2><p>Drop by for fresh morning bakes, good coffee and walk-in pickups.</p></div>
<div class="vgrid"><div class="vc rv"><span class="ic">${I.clock}</span><h3>Opening hours</h3><p>${D.hours.label}</p><span class="open" id="open"><i></i>…</span></div>
<div class="vc rv"><span class="ic">${I.pin}</span><h3>Find us at</h3><p>${D.address}</p><p style="font-size:14px">${D.phone}</p></div>
<div class="map rv"><iframe title="Map to ${D.name}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${D.map.lat},${D.map.lng}&z=${D.map.zoom}&output=embed"></iframe><a class="dir" href="https://www.google.com/maps/dir/?api=1&destination=${D.map.lat},${D.map.lng}" target="_blank" rel="noopener">${I.arrow}Get directions</a></div></div></div></section>`);

H.push(`<section class="sec" id="events"><div class="wrap evg"><div class="evl rv"><span class="chip">${I.cake}Event inquiries</span><h2 class="h">${D.events.title}</h2><p>${D.events.text}</p><div class="evimg"><img src="${D.events.img}" alt="Pastries on a party table" loading="lazy"><div class="cap"><span>Weddings</span><span>Office breakfasts</span><span>Birthdays</span><span>Pop-ups</span></div></div></div>
<form class="ev rv" id="evf"><label class="f">Name<input required placeholder="Jane Smith"></label><label class="f">Email<input type="email" required placeholder="jane@email.com"></label>
<label class="f">Phone<input type="tel" placeholder="+1 555 000 0000"></label><label class="f">Event date<input type="date"></label>
<label class="f w">Service<select><option>Event catering</option><option>Celebration cake</option><option>Bulk order</option><option>Something else</option></select></label>
<div class="f w">Guests<div class="guests"><input type="range" min="10" max="300" step="5" value="60" id="gs" aria-label="Guest count"><b id="gv">60</b></div></div>
<div class="est"><span>Suggested order for your guests</span><b id="ge">~150 pieces</b></div>
<label class="f w">Tell us about your event<textarea placeholder="Theme, flavours, allergies, timing…"></textarea></label>
<button class="btn d">${I.arrow}Send inquiry</button><p class="fnote" id="fnote">We reply within one working day.</p></form></div></section>`);

H.push(`<section class="sec" style="padding-top:0"><div class="wrap fqg"><div class="fql rv"><span class="chip">${I.star}Common questions</span><h2 class="h">Frequently asked.</h2><p>Everything about our daily bakes, pickup and catering.</p>
<div class="mgr"><div class="who"><span class="ava">${D.manager[0].split(' ').map(x=>x[0]).join('')}</span><span><b>${D.manager[0]}</b><small>${D.manager[1]}</small></span></div><p>Still curious? Send me a note and I’ll get back to you today.</p><a class="btn d" href="mailto:${D.email}" style="height:44px">${I.arrow}Ask a question</a></div></div>
<div class="rv">${D.faq.map(([q,a],i)=>`<div class="qa${i?'':' o'}"><button aria-expanded="${!i}">${q}<i>${I.plus}</i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('')}</div></div></section>`);

const rc=q=>`<figure class="rc"><span class="s">★★★★★</span><q>${q[1]}</q><b>${q[0]}</b><small>Verified guest</small></figure>`;
H.push(`<section class="sec" style="padding-top:0"><div class="wrap"><div class="st rv"><span class="chip">${I.star}What they say</span><h2 class="h">Loved by the neighbourhood.</h2><p>Real words from the people who keep our counter busy.</p></div></div>
<div class="rev"><div class="rrow">${D.quotes.concat(D.quotes).map(rc).join('')}</div><div class="rrow b">${D.quotes.slice(3).concat(D.quotes.slice(0,3)).concat(D.quotes).map(rc).join('')}</div></div></section>`);

H.push(`<section class="sec" style="padding-top:0"><div class="wrap"><div class="st rv"><span class="chip">${I.wheat}From the kitchen</span><h2 class="h">Today’s bakes.</h2></div><div class="gal">${D.gallery.map(g=>`<a class="rv" href="${D.socials[0][1]}"><img src="${g}" alt="" loading="lazy"></a>`).join('')}</div></div></section>`);

$('#app').innerHTML=H.join('');
$('#app').insertAdjacentHTML('afterend',`<footer class="foot"><div class="wrap fg"><div><h3 class="h">Warm bread in your inbox.</h3><p style="margin-top:10px">New bakes, seasonal specials and the odd recipe. One email a week.</p><form class="nl" id="nl"><input type="email" required placeholder="you@email.com" aria-label="Email"><button>Subscribe</button></form></div>
<div class="fc"><h4>Visit</h4><p>${D.address}</p><p>${D.hours.label}</p><a href="tel:${D.phone.replace(/[^+\d]/g,'')}">${D.phone}</a></div>
<div class="fc"><h4>Follow</h4>${D.socials.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}<a href="mailto:${D.email}">${D.email}</a></div></div>
<div class="fword" aria-hidden="true">${D.name}</div><div class="wrap fb"><span>© ${new Date().getFullYear()} ${D.name} Bakery</span><span>Baked with butter and patience</span><a href="#top">Back to top ↑</a></div></footer>
<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="Your box"><div class="dh"><h3>Your box</h3><button class="x" id="dx" aria-label="Close">${I.x}</button></div><div class="items" id="items"></div>
<div class="df"><div><small style="color:var(--mut);font-weight:500">Pickup time</small><div class="pick" id="pick">${['ASAP · 15 min','In 1 hour','Tomorrow 8 AM'].map((t,i)=>`<button class="${i?'':'on'}">${t}</button>`).join('')}</div></div><div class="tot"><span>Total</span><b id="tot">$0.00</b></div><button class="btn d" id="checkout">${I.arrow}Place pickup order</button></div></aside><div class="toast" id="toast"></div>`);

/* nav + smooth anchors */
const nav=$('#nav');$('#burger').onclick=()=>document.body.classList.toggle('mopen');$$('.links a').forEach(a=>a.onclick=()=>document.body.classList.remove('mopen'));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');const t=h==='#top'?document.body:$(h);if(!t)return;e.preventDefault();scrollTo({top:h==='#top'?0:t.getBoundingClientRect().top+scrollY-70,behavior:reduce?'auto':'smooth'})});

/* live: next batch countdown + open now */
const tick=()=>{const n=new Date(),h=n.getHours()+n.getMinutes()/60+n.getSeconds()/3600,{open:o,close:c}=D.hours,isOpen=h>=o&&h<c;
 const op=$('#open');op.className='open'+(isOpen?'':' cl');op.innerHTML=`<i></i>${isOpen?`Open now · closes ${c>12?c-12+' PM':c+' AM'}`:`Closed · opens ${o} AM`}`;
 let next;if(!isOpen){next=(h<o?o:o+24)-h;$('#bl').textContent='First batch of the day in'}else{const k=Math.ceil((h-o+1e-6)/D.batchEvery);next=o+k*D.batchEvery-h;if(o+k*D.batchEvery>=c){next=o+24-h;$('#bl').textContent='Tomorrow’s first batch in'}else $('#bl').textContent='Next batch out of the oven in'}
 const s=Math.round(next*3600);$('#bt').textContent=(s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)};tick();setInterval(tick,1000);

addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach((x,i)=>{x.style.transitionDelay=(x.classList.contains('card')?(i%4)*.07:0)+'s';io.observe(x)});

/* menu filter */
$$('.filt button').forEach(b=>b.onclick=()=>{$$('.filt button').forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;$$('.card').forEach(k=>{const show=c==='All'||k.dataset.c===c;k.classList.toggle('hide',!show);if(show){k.classList.remove('v');requestAnimationFrame(()=>requestAnimationFrame(()=>k.classList.add('v')))}})});

/* box */
const box={},bc=$('#bc'),boxb=$('#boxb');
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)};
const render=()=>{const ids=Object.keys(box).filter(k=>box[k]>0);let n=0,t=0;
 $('#items').innerHTML=ids.length?ids.map(k=>{const m=D.menu[k];n+=box[k];t+=box[k]*m.p;return `<div class="it"><img src="${m.img}" alt=""><span><b>${m.n}</b><small>${money(m.p)} each</small></span><span class="qty"><button data-k="${k}" data-d="-1" aria-label="Remove one">−</button><span>${box[k]}</span><button data-k="${k}" data-d="1" aria-label="Add one">+</button></span></div>`}).join(''):`<p class="empty">Your box is empty.<br>Add something warm from the menu.</p>`;
 bc.textContent=n;$('#tot').textContent=money(t)};
const openBox=o=>document.body.classList.toggle('bopen',o);
boxb.onclick=()=>openBox(true);$('#obox').onclick=()=>openBox(true);$('#dx').onclick=()=>openBox(false);$('#scrim').onclick=()=>openBox(false);addEventListener('keydown',e=>{if(e.key==='Escape')openBox(false)});
const addItem=i=>{box[i]=(box[i]||0)+1;render();boxb.classList.remove('bump');void boxb.offsetWidth;boxb.classList.add('bump')};
$$('.add').forEach(b=>b.onclick=()=>{const i=b.dataset.i;box[i]=(box[i]||0)+1;render();b.classList.add('ok');b.innerHTML=I.check+'Added';setTimeout(()=>{b.classList.remove('ok');b.innerHTML=I.plus+'Add'},1200);boxb.classList.remove('bump');void boxb.offsetWidth;boxb.classList.add('bump');toast(`${D.menu[i].n} added to your box`)});
$('#items').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;box[b.dataset.k]=Math.max(0,box[b.dataset.k]+ +b.dataset.d);render()});
$$('#pick button').forEach(b=>b.onclick=()=>$$('#pick button').forEach(x=>x.classList.toggle('on',x===b)));
$('#checkout').onclick=()=>{if(!+bc.textContent)return toast('Add something to your box first');const when=$('#pick .on').textContent;Object.keys(box).forEach(k=>box[k]=0);render();openBox(false);toast(`Order placed · pickup ${when.split(' · ')[0].toLowerCase()} (demo)`)};
render();

/* events: guests → suggested pieces */
const gs=$('#gs');const ge=()=>{$('#gv').textContent=gs.value;$('#ge').textContent='~'+Math.round(gs.value*D.events.perGuest/5)*5+' pieces'};gs.oninput=ge;ge();
$('#evf').onsubmit=e=>{e.preventDefault();e.target.classList.add('done');$('#fnote').textContent='Thanks! We’ll be in touch within one working day.';e.target.reset();ge()};
$('#nl').onsubmit=e=>{e.preventDefault();$('button',e.target).textContent='Subscribed ✓';e.target.reset()};

/* faq */
$$('.qa button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('o');$$('.qa').forEach(x=>{x.classList.remove('o');$('button',x).setAttribute('aria-expanded',false)});if(o){q.classList.add('o');b.setAttribute('aria-expanded',true)}});
/* hero: tossable pastries — drag & throw, tap to drop into your box */
const hero=$('.hero'),P=[];
const spawn=(d,i,delay)=>{const el=document.createElement('div');el.className='pastry';const m=D.menu[d.item];el.innerHTML=`<img src="${d.img}" alt="${m.n}" draggable="false" style="animation-delay:${delay}s"><span class="lbl">${m.n.split(' ').slice(-1)[0]} · <b>${money(m.p)}</b></span>`;hero.appendChild(el);
 const o={el,d,x:0,y:0,vx:0,vy:0,r:(Math.random()-.5)*20,vr:0,w:0,h:0,held:false,ph:Math.random()*6,moved:0};
 const size=()=>{const W=hero.clientWidth;o.w=Math.max(innerWidth<760?92:120,W*d.w/100*(innerWidth<760?1.7:1));el.style.width=o.w+'px';o.h=el.offsetHeight||o.w*.8};size();
 o.x=hero.clientWidth*d.x/100;o.y=hero.clientHeight*d.y/100;if(innerWidth<760){o.x=d.x<50?-o.w*.25:hero.clientWidth-o.w*.75;o.y=hero.clientHeight*(d.y<50?.1:.62)}
 let lx,ly,lt;el.addEventListener('pointerdown',e=>{o.held=true;o.moved=0;el.setPointerCapture(e.pointerId);el.classList.add('held');lx=e.clientX;ly=e.clientY;lt=performance.now();o.vx=o.vy=0});
 el.addEventListener('pointermove',e=>{if(!o.held)return;const dx=e.clientX-lx,dy=e.clientY-ly,t=performance.now(),dt=Math.max(8,t-lt);o.x+=dx;o.y+=dy;o.vx=dx/dt*16;o.vy=dy/dt*16;o.vr=dx*.3;o.moved+=Math.abs(dx)+Math.abs(dy);lx=e.clientX;ly=e.clientY;lt=t});
 const up=e=>{if(!o.held)return;o.held=false;el.classList.remove('held');if(o.moved<6)grab(o)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 P[i]=o;return o};
const sparks=(x,y)=>{if(reduce)return;const C=['#8C6239','#E9C9A3','#311E17','#F0B8C8','#fff'];for(let k=0;k<16;k++){const s=document.createElement('i');s.className='sprk';s.style.background=C[k%5];document.body.appendChild(s);let a=Math.random()*Math.PI*2,v=3+Math.random()*5,px=x,py=y,vx=Math.cos(a)*v,vy=Math.sin(a)*v-3,r=Math.random()*360,t=0;const f=()=>{t++;vy+=.3;px+=vx;py+=vy;r+=12;s.style.transform=`translate(${px}px,${py}px) rotate(${r}deg)`;s.style.opacity=1-t/40;t<40?requestAnimationFrame(f):s.remove()};f()}};
const grab=o=>{const r=o.el.getBoundingClientRect(),b=$('#boxb').getBoundingClientRect(),i=P.indexOf(o);const fl=o.el.querySelector('img').cloneNode();fl.className='flyer';fl.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px`;document.body.appendChild(fl);o.el.remove();
 requestAnimationFrame(()=>{fl.style.transform=`translate(${b.left+b.width/2-r.left-r.width/2}px,${b.top+b.height/2-r.top-r.height/2}px) scale(.12) rotate(220deg)`;fl.style.opacity='.6'});
 setTimeout(()=>{fl.remove();addItem(o.d.item);sparks(b.left+b.width/2,b.top+b.height/2);const p=document.createElement('span');p.className='plus1';p.textContent='+1';p.style.left=b.right-26+'px';p.style.top=b.top-4+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),900);spawn(o.d,i,0)},760)};
D.pastries.forEach((d,i)=>spawn(d,i,.25+i*.12));
let hv=true;new IntersectionObserver(es=>hv=es[0].isIntersecting).observe(hero);
const phys=t=>{requestAnimationFrame(phys);if(!hv)return;const W=hero.clientWidth,Hh=hero.clientHeight-70;
 P.forEach(o=>{if(!o)return;if(!o.held){o.vx*=.95;o.vy*=.95;o.vr*=.9;o.x+=o.vx;o.y+=o.vy;o.r+=o.vr*.1;
  const mnx=-o.w*.35,mxx=W-o.w*.65,mny=70,mxy=Hh-o.h*.7;if(o.x<mnx){o.x=mnx;o.vx*=-.7}if(o.x>mxx){o.x=mxx;o.vx*=-.7}if(o.y<mny){o.y=mny;o.vy*=-.7}if(o.y>mxy){o.y=mxy;o.vy*=-.7}}
  const fy=o.held?0:Math.sin(t/900+o.ph)*7,fr=o.held?0:Math.sin(t/1300+o.ph)*4;o.el.style.transform=`translate3d(${o.x}px,${o.y+fy-scrollY*.15}px,0) rotate(${o.r+fr}deg)`})};
requestAnimationFrame(phys);
addEventListener('resize',()=>P.forEach(o=>{if(o){const W=hero.clientWidth;o.w=Math.max(innerWidth<760?92:120,W*o.d.w/100*(innerWidth<760?1.7:1));o.el.style.width=o.w+'px';o.h=o.el.offsetHeight}}));

/* hero: drifting flour that swirls around the cursor */
const cv=$('#flour'),cx=cv.getContext('2d');let fw,fh,dots=[],cmx=-999,cmy=-999;const dpr=Math.min(2,devicePixelRatio||1);
const fsz=()=>{fw=hero.clientWidth;fh=hero.clientHeight;cv.width=fw*dpr;cv.height=fh*dpr;cx.setTransform(dpr,0,0,dpr,0,0);dots=Array.from({length:Math.round(fw*fh/9000)},()=>({x:Math.random()*fw,y:Math.random()*fh,r:.6+Math.random()*1.8,s:.15+Math.random()*.35,o:.15+Math.random()*.35,dx:0,dy:0}))};fsz();addEventListener('resize',fsz);
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();cmx=e.clientX-r.left;cmy=e.clientY-r.top});hero.addEventListener('pointerleave',()=>{cmx=cmy=-999});
const fl=()=>{requestAnimationFrame(fl);if(!hv||reduce)return;cx.clearRect(0,0,fw,fh);dots.forEach(d=>{const ddx=d.x-cmx,ddy=d.y-cmy,dd=ddx*ddx+ddy*ddy;if(dd<12000){const k=(12000-dd)/12000;d.dx+=ddx/90*k;d.dy+=ddy/90*k}d.dx*=.94;d.dy*=.94;d.x+=d.dx+Math.sin(d.y/60)*.2;d.y-=d.s-d.dy;if(d.y<-5){d.y=fh+5;d.x=Math.random()*fw}if(d.x<-5)d.x=fw+5;if(d.x>fw+5)d.x=-5;cx.globalAlpha=d.o;cx.fillStyle='#C9B79F';cx.beginPath();cx.arc(d.x,d.y,d.r,0,6.283);cx.fill()})};requestAnimationFrame(fl);

})();
