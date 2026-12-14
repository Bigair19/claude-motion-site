(()=>{
const S=window.SITE,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home';const IMG=n=>`assets/img/${n}.webp`;
const AR='<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10 10 2M4 2h6v6"/></svg>';
const COR='<div class="corners"><i></i><i></i><i></i><i></i></div>';
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const toM=s=>{const[a,b]=s.split(':');return a*60+ +b},hm=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const words=(t,cls='')=>t.split(' ').map(w=>`<span class="w ${cls}"><span>${w}</span></span>`).join(' ');

/* clinic-local time and slots */
const local=()=>{const f=new Intl.DateTimeFormat('en-GB',{timeZone:S.tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>+f.find(x=>x.type===k).value;return{d:new Date(Date.UTC(g('year'),g('month')-1,g('day'))),m:(g('hour')%24)*60+g('minute')}};
const L=local();const todayH=S.hours[L.d.getUTCDay()];const open=!!(todayH&&L.m>=toM(todayH[0])&&L.m<toM(todayH[1]));
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0)/4294967295};
const D7=[...Array(7)].map((_,i)=>{const d=new Date(L.d);d.setUTCDate(d.getUTCDate()+i);return d});
const slotsFor=(d,sv,today)=>{const h=S.hours[d.getUTCDay()];if(!h)return[];const o=[];for(let m=toM(h[0]);m+sv.min<=toM(h[1]);m+=30){if(today&&m<L.m+60)continue;o.push({m,taken:hash(d.toISOString().slice(0,10)+sv.k+m)<.42})}return o};
const dayName=i=>i===0?'Today':i===1?'Tomorrow':DAYS[D7[i].getUTCDay()];
const free3=()=>{const o=[];D7.forEach((d,i)=>{if(o.length<3)slotsFor(d,S.hero.services[0],i===0).filter(x=>!x.taken).slice(0,3-o.length).forEach(x=>o.push({d:dayName(i),m:x.m}))});return o};
const team=k=>S.team.find(t=>t.img===k)||S.team[0];

/* chrome */
const NAV=[['Home','index.html'],['Treatments','treatments.html'],['About','about.html'],['Contact','contact.html']];
const cur=page==='home'?0:page==='treatments'?1:page==='about'?2:page==='contact'?3:-1;
document.body.insertAdjacentHTML('afterbegin',`<div class="veil"></div>
<header class="hdr" id="hdr"><div class="nm"><a href="index.html">${S.brand}</a><small>Dental studio · ${S.city}</small></div><div>Family dentistry<small>Children from age two</small></div><div><a href="tel:${S.phoneHref}">${S.phone}</a><small>Front desk</small></div><div>${open?'Open now':'Closed now'}<small>${todayH?'Today '+todayH.join(' – '):'Closed today'}</small></div><a href="index.html#book">Book online ↗</a></header>
<nav class="dock lg lt" id="dock"><span class="blob"></span>${NAV.map(([t,h],i)=>`<a href="${h}" class="${i===cur?'cur':''} ${i===2?'hm':''}">${t}</a>`).join('')}<a class="bk" href="index.html#book">Book a visit</a></nav>`);
const app=$('#app');

const ICON={
 probe:'<svg class="ic" viewBox="0 0 44 44"><path d="M13 13c0-5 4-6.5 7-4 2 1.6 3 1.6 5 0 3-2.5 7-1 7 4 0 6-2 9-3 11.5-1 3.2-1.4 11-3.4 11s-2-7-3.6-7-1.6 7-3.6 7S16 27.7 16 24.5C15 22 13 19 13 13Z"/><circle class="a" cx="35" cy="9" r="4"/><path class="a" d="M38 12l4 5"/></svg>',
 shade:'<svg class="ic" viewBox="0 0 44 44"><rect x="2" y="16" width="8" height="14" rx="3"/><rect x="13" y="16" width="8" height="14" rx="3"/><rect class="a" x="24" y="13" width="8" height="20" rx="3"/><rect x="35" y="16" width="8" height="14" rx="3"/></svg>',
 crown:'<svg class="ic" viewBox="0 0 44 44"><path class="a" d="M10 16c0-6 5-8 8-5 2 1.7 4 1.7 6 0 3-3 8-1 8 5Z"/><path d="M12 22h20l-2 6c-1 2-1 10-4 10s-2-6-4-6-1 6-4 6-3-8-4-10Z"/></svg>',
 implant:'<svg class="ic" viewBox="0 0 44 44"><path d="M12 10c0-5 4-6 7-4 2 1.4 4 1.4 6 0 3-2 7-1 7 4 0 4-3 6-10 6S12 14 12 10Z"/><path class="a" d="M18 18h8l-1.5 22h-5Z"/><path class="a" d="M17 24l10-2M17 29l10-2M18 34l8-2"/></svg>',
 aligner:'<svg class="ic" viewBox="0 0 44 44"><path d="M4 34C5 12 39 12 40 34"/><path class="a" d="M9 36C10 18 34 18 35 36"/></svg>',
 kid:'<svg class="ic" viewBox="0 0 44 44"><path d="M10 12c0-6 5-7.5 8.5-5 2.2 1.6 4.8 1.6 7 0C29 4.5 34 6 34 12c0 7-2.5 10.5-3.6 13.5C29.2 29 28.8 40 26.4 40S24 31 22 31s-2 9-4.4 9S14.8 29 13.6 25.5C12.5 22.5 10 19 10 12Z"/><path class="a" d="M17 18q5 4 10 0"/></svg>'
};

const R={};
R.hero=()=>`<section class="hero" id="hero"><div class="ph" id="hph"><img src="${IMG('hero')}" alt="A woman with her eyes closed, calm and smiling softly" fetchpriority="high"></div><div class="grid-l"><i></i><i></i><i></i><i></i><i></i></div>${COR}
<div class="slotz lg dk"><small>Next free times</small>${free3().map(o=>`<a href="#book">${o.d}<b>${hm(o.m)}</b></a>`).join('')}</div>
<div class="orbw" id="orbw"><span class="ring"></span><span class="ring r2"></span><span class="ring r3"></span><button class="orb lg" id="orb" aria-label="Breathe with us"><span class="ol" id="ol">Breathe in</span><span class="oc num" id="oc">4</span></button><span class="otag lg dk" id="otag">Nervous? Breathe with us · tap the circle</span></div>
<div class="htitle wrap"><small>${words('Gentle dentistry · '+S.city)}</small><h1>${words('Calm dentistry,')}<span class="ser">${words('for every smile.')}</span></h1></div>
<div class="hud r lg dk"><span class="st">★★★★★</span>${S.rating.score} · ${S.rating.count} ${S.rating.label}</div></section>`;

R.intro=()=>`<section class="sec intro"><div class="wrap"><div class="who rv">${S.brand.toUpperCase()} DENTAL<small>Family dental studio, ${S.city}</small></div>
<p class="big" id="big"><span class="q">“</span>${'We don’t rush dentistry. We listen first, explain every step, and look after your smile the way we’d want ours looked after.'.split(' ').map(w=>`<span class="x">${w}</span>`).join(' ')}</p>
<div class="igrid"><p class="rv">Whether it’s a first check-up, a broken tooth or a smile you’d like to brighten, we keep visits calm, clear and on time.</p>
<div class="mini rv"><img src="${IMG('r2')}" alt=""><div><span class="st">★★★★★</span> <b>5.0</b><p>The calmest dental visit I’ve ever had. They explained everything and never rushed me.</p><b>Sofie D., patient since 2023</b></div></div>
<div class="card rv"><div class="im"><img src="${IMG('care')}" alt=""><span class="chip2 lg dk">New patients welcome</span></div><div class="ft"><div><b>Ready for a calmer visit?</b><span>Book online in about a minute.</span></div><a class="go" href="#book" aria-label="Book">${AR}</a></div></div></div></div></section>`;

R.svc=(lab=true)=>`<section class="sec dark svc"><div class="bg" style="background-image:url(${IMG('calm')})" data-par></div><div class="wrap">${lab?`<div class="lab">Treatments<span>01</span></div>`:''}
<div class="sgrid"><div><h2 class="h2 rv">Care for every <span class="ser">kind of smile.</span></h2><p class="lead rv">From first check-ups to complete smile makeovers, with prices in writing before we start.</p><a class="ulink rv" href="treatments.html">All treatments ${AR}</a></div>
<div class="scards rv">${S.treatments.map((t,i)=>`<div class="sc">${ICON[t.svg]}<span class="n">0${i+1}</span><h3>${t.t}</h3><p>${t.d}</p><div class="m"><span>${t.min}</span><span>${t.p}</span></div></div>`).join('')}</div></div></div></section>`;

R.book=()=>`<section class="sec white" id="booksec"><div class="wrap"><div class="lab">Book online<span>02</span></div><div class="bk"><div><h2 class="h2 rv">Pick a time. <span class="ser">We do the rest.</span></h2><p class="lead rv">Real availability for the next seven days. Choose a treatment and a time, and we hold it while you confirm.</p>
<ul class="rv"><li>No account needed</li><li>Free changes up to 24 hours before</li><li>A reminder by text the day before</li></ul></div>
<div class="bstage rv"><img src="${IMG('room')}" alt="" loading="lazy">${COR}<div class="book lg lt" id="book"><div class="bh"><h3>Book a visit</h3><span><i></i>${open?'Front desk online':'Booking open 24/7'}</span></div>
<div class="blab">Treatment</div><div class="chips" id="svc">${S.hero.services.map((x,i)=>`<button class="chp ${i?'':'on'}" data-i="${i}">${x.k}</button>`).join('')}</div>
<div class="blab"><span id="mon"></span><span>Next 7 days</span></div><div class="days" id="days"></div>
<div class="blab"><span>Times</span><span id="cnt"></span></div><div class="slots" id="slots"></div><div class="sum" id="sum"></div><a class="hold" id="hold" href="contact.html">Hold this time<i>${AR}</i></a></div></div></div></div></section>`;

R.why=()=>`<section class="sec why"><div class="wrap"><h2 class="h2 rv">Why patients <span class="ser">choose ${S.brand}?</span></h2>
<div class="bento"><div class="bx rv"><span class="big num" data-c="4.9" data-d="1">0</span><p>Average rating from ${S.rating.count} ${S.rating.label}</p></div>
<div class="bx ph w2 rv"><div class="team4">${S.team.map(t=>`<img src="${IMG(t.img)}" alt="" loading="lazy">`).join('')}</div><div class="tx">Four specialists, one calm team. You see the same faces every visit.</div></div>
<div class="bx ph t2 rv"><img src="${IMG('care')}" alt="" loading="lazy"><div class="tx">Gentle, unhurried care</div></div>
<div class="bx gr rv"><span class="big">0 €<sup>*</sup></span><p>Children’s check-ups, covered for most Belgian insurance members</p></div>
<div class="bx dk rv"><svg class="dial" viewBox="0 0 230 230"><circle cx="115" cy="115" r="96" fill="none" stroke="rgba(255,255,255,.15)"/>${[...Array(12)].map((_,i)=>`<line x1="115" y1="24" x2="115" y2="${i%3?32:38}" stroke="rgba(255,255,255,.5)" transform="rotate(${i*30} 115 115)"/>`).join('')}<line class="hand" id="hand" x1="115" y1="115" x2="115" y2="44" stroke="#A8E6CB" stroke-width="2.5" stroke-linecap="round"/><circle cx="115" cy="115" r="4" fill="#A8E6CB"/></svg><span class="big">20:00</span><p>Open late every Thursday, for after-work visits</p></div>
<div class="bx w2 chat rv" id="chat"><div class="m a">Hi! I’m really nervous about dentists. Is that a problem?</div><div class="m b">Not at all. Tell us when you book and we’ll plan extra time and a quiet hour 🌿</div><div class="m a">That helps a lot, thank you.</div></div></div></div></section>`;

R.team=()=>`<section class="sec white" id="team"><div class="wrap"><div class="lab">Our team<span>03</span></div><h2 class="h2 rv" style="margin-bottom:60px">Friendly faces, <span class="ser">steady hands.</span></h2>
<div class="pgrid">${S.team.map(t=>`<div class="pc rv"><div class="im"><img src="${IMG(t.img)}" alt="${t.n}" loading="lazy">${COR}</div><div class="cap"><h3>${t.n}</h3></div><small>${t.r}</small></div>`).join('')}</div></div></section>`;

R.stories=()=>`<section class="sec"><div class="wrap"><div class="lab">Patient stories<span>04</span></div><div class="tgrid"><div class="side"><p>What patients say after their visit. Real visits, real words.</p><div class="arrows"><button id="tp" aria-label="Previous">←</button><button id="tn" aria-label="Next">→</button></div></div>
<div class="tq" id="tq">${S.reviews.map((r,i)=>`<div class="it ${i?'':'on'}"><blockquote>${r.q.split(' ').map((w,j)=>`<span class="x" style="transition-delay:${j*.025}s">${w}</span>`).join(' ')}</blockquote><div class="by"><img src="${IMG(r.img)}" alt=""><div><span class="st">★★★★★</span><br><b>${r.n}</b></div></div></div>`).join('')}</div></div></div></section>`;

R.banner=()=>`<section class="banner"><div class="bg" data-par2><img src="${IMG('calm')}" alt="" loading="lazy"></div><div class="grid-l"><i></i><i></i><i></i><i></i><i></i></div>${COR}<div class="wrap"><h2 class="rv">Dentistry that feels like <span class="ser">a deep breath.</span></h2>
<div class="row rv"><p>Quiet rooms, natural light, clear prices and people who take the time to explain. That is the whole idea.</p><a class="pillbtn lg dk" href="#book">Book your visit ${AR}</a></div></div></section>`;

R.prices=()=>`<section class="sec white" id="prices"><div class="wrap"><div class="lab">Prices<span>05</span></div><div class="pgrid2"><div><h2 class="h2 rv">Know the price <span class="ser">before you sit.</span></h2><p class="note rv" style="font-size:14px;max-width:360px;margin-top:22px">Every treatment is quoted in writing first. These are our standard prices.</p><p class="note">${S.treatNote}</p></div>
<div><div class="ptabs" id="ptabs"><i></i>${S.prices.map((g,i)=>`<button class="${i?'':'on'}" data-i="${i}">${g.g}</button>`).join('')}</div><div class="plist" id="plist"></div></div></div></div></section>`;

R.faq=()=>`<section class="sec" id="faq"><div class="wrap"><div class="lab">FAQ<span>06</span></div><div class="fq"><div><h2 class="h2 rv">Questions, <span class="ser">answered.</span></h2><div class="ask rv"><b>Didn’t find your answer?</b><p>Send us a message and we’ll reply within one working day.</p><a class="ulink" href="contact.html">Ask us a question ${AR}</a></div></div>
<div class="acc">${S.faq.map(([q,a],i)=>`<div class="it ${i?'':'open'}"><button class="q">${q}<span class="pm"></span></button><div class="a"><div><p>${a}</p></div></div></div>`).join('')}</div></div></div></section>`;

R.phero=(img,h1,ser,p)=>`<section class="phero"><div class="ph"><img src="${IMG(img)}" alt=""></div><div class="grid-l"><i></i><i></i><i></i><i></i><i></i></div>${COR}<div class="wrap"><h1 class="rv">${h1}<span class="ser">${ser}</span></h1><p class="rv">${p}</p></div></section>`;
R.tlist=()=>`<section class="sec"><div class="wrap tl"><div class="lab">All treatments<span>${String(S.treatments.length).padStart(2,'0')}</span></div>${S.treatments.map((t,i)=>`<div class="tr rv"><small>0${i+1}</small><h3>${t.t}</h3><p>${t.d}</p><span>${t.min} · ${t.p}</span></div>`).join('')}<p class="note">${S.treatNote}</p></div></section>`;
R.story=()=>`<section class="sec"><div class="wrap story"><div class="im rv"><img src="${IMG('d1')}" alt=""></div><div><div class="lab" style="margin-bottom:40px">Our story<span>01</span></div><h2 class="h2 rv">A calmer kind <span class="ser">of dental studio.</span></h2><p class="rv">We opened ${S.brand} because a dental visit should feel like a calm appointment, not an ordeal.</p><p class="rv">Small rooms, natural light, clear prices and people who take the time to explain. We try to get it right every single day.</p></div></div></section>`;
R.contact=()=>{const q=new URLSearchParams(location.search);const pre=q.get('svc')?`I’d like to hold a ${q.get('svc').toLowerCase()} on ${q.get('d')} at ${q.get('t')}.`:'';
 return `<section class="sec"><div class="wrap"><div class="lab">${pre?'Confirm your time':'Get in touch'}<span>01</span></div><div class="fq"><div class="info"><div class="rv"><b>${open?'Open now':'Closed now'}</b>${S.hoursText.map(h=>`<div>${h}</div>`).join('')}</div><div class="rv"><b>Find us</b>${S.address.map(a=>`<div>${a}</div>`).join('')}<div><a href="tel:${S.phoneHref}">${S.phone}</a></div><div><a href="mailto:${S.email}">${S.email}</a></div></div></div>
<form class="form rv" id="form" novalidate><label>Name<input name="n" autocomplete="name"></label><label>Phone<input name="p" type="tel" autocomplete="tel"></label><label class="full">Email<input name="e" type="email" autocomplete="email"></label>
<label class="full">About<span class="chips">${['Check-up','Clean','Whitening','Emergency','Children','Other'].map(o=>`<button type="button" class="chp ${q.get('svc')===o?'on':''}">${o}</button>`).join('')}</span></label>
<label class="full">Message<textarea name="m">${pre}</textarea></label><div class="full"><button class="hold" type="submit" style="max-width:260px">${pre?'Confirm booking':'Send message'}<i>${AR}</i></button></div></form></div></div></section>`};
R.nf=()=>`<section class="nf"><div class="ph"><img src="${IMG('hero')}" alt=""></div><div class="wrap"><h1>404</h1><p>This page has gone missing. Your smile hasn’t.</p><a class="pillbtn lg dk" href="index.html">Back to home ${AR}</a></div></section>`;

const P={home:()=>R.hero()+R.intro()+R.svc()+R.book()+R.why()+R.team()+R.stories()+R.banner()+R.prices()+R.faq(),
 treatments:()=>R.phero('care','Treatments, ','gently done.','Everyday care, cosmetic treatments and repairs, with prices in writing before we start.')+R.tlist()+R.svc(false)+R.prices()+R.faq(),
 about:()=>R.phero('calm','About ',''+S.brand+'.','A small team in the centre of '+S.city+' who believe good dentistry starts with feeling at ease.')+R.story()+R.why()+R.team()+R.stories(),
 contact:()=>R.phero('d2','Let’s find you ','a good time.','Book online, call the front desk, or send a message and we’ll reply within one working day.')+R.contact()+R.faq(),
 nf:()=>R.nf()};
app.innerHTML=(P[page]||P.home)();
document.body.insertAdjacentHTML('beforeend',`<footer class="foot"><div class="bg"><img src="${IMG('hero')}" alt="" loading="lazy"></div><div class="wrap"><h2>Ready for a calmer <span class="ser">dental visit?</span></h2>
<div class="ct"><a class="lg dk" href="tel:${S.phoneHref}">${S.phone}</a><a class="lg dk" href="mailto:${S.email}">${S.email}</a><a class="w" href="index.html#book">Book a visit ↗</a></div>
<div class="name">${S.brand}<span class="ser">Dental studio.</span></div><div class="bt"><span>© ${new Date().getFullYear()} ${S.brand}. ${S.address.join(', ')}</span><div class="links">${NAV.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</div></div></div></footer><div class="toast" id="toast"></div>`);

/* reveal */
const count=el=>{const to=+el.dataset.c,d=+el.dataset.d||0,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-k,4);el.textContent=(to*e).toFixed(d);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');$$('[data-c]',t).forEach(count);if(t.id==='chat'){}const h=t.querySelector('#hand');if(h)h.style.transform='rotate(240deg)';io.unobserve(t)}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv,.hero,.htitle').forEach(x=>io.observe(x));
requestAnimationFrame(()=>$('.htitle')?.classList.add('in'));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3600)};

/* liquid glass light follows pointer */
document.addEventListener('pointermove',e=>{const g=e.target.closest&&e.target.closest('.lg');if(!g)return;const r=g.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

/* dock */
const dock=$('#dock'),blob=$('.blob',dock),links=$$('a:not(.bk)',dock);
const toBlob=a=>{if(!a){blob.style.width='0';return}blob.style.left=a.offsetLeft+'px';blob.style.width=a.offsetWidth+'px'};
const curA=dock.querySelector('a.cur');toBlob(curA);document.fonts.ready.then(()=>toBlob(curA));
links.forEach(a=>a.addEventListener('mouseenter',()=>{toBlob(a);links.forEach(x=>x.classList.toggle('cur',x===a))}));
dock.addEventListener('mouseleave',()=>{toBlob(curA);links.forEach(x=>x.classList.toggle('cur',x===curA))});

/* breathing orb: 4s in, 2s hold, 6s out */
const orb=$('#orb');if(orb){const ol=$('#ol'),oc=$('#oc'),ow=$('#orbw'),tag=$('#otag');const PH=[['Breathe in',4,'in'],['Hold',2,'hold'],['Breathe out',6,'out']];let pi=0,left=4,guided=0,tm;
 const step=()=>{left--;if(left<=0){pi=(pi+1)%3;left=PH[pi][1];if(pi===0&&guided){guided--;if(!guided)tag.textContent='Feeling calmer? Book when you’re ready ↓'}}ol.textContent=PH[pi][0];oc.textContent=left;ow.dataset.ph=PH[pi][2];tm=setTimeout(step,1000)};
 ow.dataset.ph='in';tm=setTimeout(step,1000);
 orb.onclick=()=>{clearTimeout(tm);pi=0;left=4;guided=3;ol.textContent=PH[0][0];oc.textContent=4;ow.dataset.ph='in';ow.classList.add('guided');tag.textContent='Three slow breaths together';tm=setTimeout(step,1000)};}
/* intro words */
const big=$('#big'),bw=big?$$('.x',big):[];

/* booking */
const days=$('#days');if(days){let si=0,di=0,sl=null;
 const dd=()=>{$('#mon').textContent=MON[D7[di].getUTCMonth()]+' '+D7[di].getUTCFullYear();days.innerHTML=D7.map((d,i)=>{const n=slotsFor(d,S.hero.services[si],i===0).filter(x=>!x.taken).length;return `<button class="day ${i===di?'on':''} ${n?'':'closed'}" data-i="${i}"><small>${i===0?'Today':DAYS[d.getUTCDay()]}</small><b>${d.getUTCDate()}</b></button>`}).join('')};
 const ds=()=>{const sv=S.hero.services[si],list=slotsFor(D7[di],sv,di===0),fr=list.filter(x=>!x.taken);if(!fr.find(x=>x.m===sl))sl=fr[0]?.m??null;$('#cnt').textContent=fr.length+' free';
  $('#slots').innerHTML=list.length?list.slice(0,12).map((s,i)=>`<button class="slot ${s.taken?'taken':''} ${s.m===sl?'on':''}" data-m="${s.m}" style="animation-delay:${i*.03}s">${hm(s.m)}</button>`).join(''):`<span class="none">Closed this day. Try another.</span>`;sm()};
 const sm=()=>{const sv=S.hero.services[si],t=team(sv.who),d=D7[di];const when=sl==null?'Pick a time':`${di===0?'Today':DAYS[d.getUTCDay()]+' '+d.getUTCDate()+' '+MON[d.getUTCMonth()]} · ${hm(sl)}`;
  $('#sum').innerHTML=`<img src="${IMG(t.img)}" alt=""><div><b>${sv.k}</b><span>${t.n.split(' ').slice(0,2).join(' ')} · ${sv.min} min</span></div><div class="sw"><b>${when}</b><span>${sl==null?'':'until '+hm(sl+sv.min)}</span></div>`;
  $('#hold').href=sl==null?'contact.html':`contact.html?svc=${encodeURIComponent(sv.k)}&d=${encodeURIComponent(when.split(' · ')[0])}&t=${hm(sl)}`};
 $('#svc').onclick=e=>{const b=e.target.closest('button');if(!b)return;si=+b.dataset.i;$$('#svc button').forEach(x=>x.classList.toggle('on',x===b));dd();ds()};
 days.onclick=e=>{const b=e.target.closest('.day');if(!b)return;di=+b.dataset.i;dd();ds()};
 $('#slots').onclick=e=>{const b=e.target.closest('.slot');if(!b)return;sl=+b.dataset.m;$$('.slot').forEach(x=>x.classList.toggle('on',x===b));sm()};
 di=Math.max(0,D7.findIndex((d,i)=>slotsFor(d,S.hero.services[0],i===0).some(x=>!x.taken)));dd();ds();}

/* testimonials */
const tq=$('#tq');if(tq){const its=$$('.it',tq);let ti=0,tt;const go=d=>{ti=(ti+d+its.length)%its.length;its.forEach((x,i)=>x.classList.toggle('on',i===ti));clearTimeout(tt);tt=setTimeout(()=>go(1),7000)};$('#tn').onclick=()=>go(1);$('#tp').onclick=()=>go(-1);tt=setTimeout(()=>go(1),7000)}

/* prices */
const pl=$('#plist');if(pl){const tabs=$('#ptabs'),ind=$('i',tabs),bs=$$('button',tabs);let pi=0;
 const draw=()=>{pl.innerHTML=S.prices[pi].items.map(([a,b],i)=>`<div class="row" style="animation-delay:${i*.06}s"><span>${a}</span><i></i><b>${b}</b></div>`).join('')};
 const place=()=>{const b=bs[pi];ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft-4}px)`};
 bs.forEach(b=>b.onclick=()=>{pi=+b.dataset.i;bs.forEach(x=>x.classList.toggle('on',x===b));place();draw()});draw();place();document.fonts.ready.then(place);addEventListener('resize',place)}

/* faq + form */
$$('.acc .q').forEach(q=>q.onclick=()=>{const it=q.parentElement;$$('.acc .it').forEach(x=>x!==it&&x.classList.remove('open'));it.classList.toggle('open')});
$$('.form .chips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.classList.toggle('on')}));
const form=$('#form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=form.n.value.trim();if(!n){toast('Please add your name.');form.n.focus();return}
 if(!form.p.value.trim()&&!/^\S+@\S+\.\S+$/.test(form.e.value.trim())){toast('Add a phone number or a valid email.');form.p.focus();return}
 toast(`Thanks ${n.split(' ')[0]}, we’ll confirm within one working day.`);form.reset();$$('.chp.on',form).forEach(b=>b.classList.remove('on'))});

/* scroll engine */
const hdr=$('#hdr'),hph=$('#hph'),hero=$('#hero'),par=$$('[data-par]'),par2=$$('[data-par2]');let ly=0,tk=false;
const frame=()=>{tk=false;const y=scrollY,vh=innerHeight;
 const pastHero=!hero||y>vh*.7;dock.classList.toggle('on',pastHero||page!=='home'&&y>40);
 if(y>ly+4&&y>200)hdr.classList.add('hide');else if(y<ly-4)hdr.classList.remove('hide');ly=y;
 const heroH=hero?hero.offsetHeight:($('.phero')?.offsetHeight||0);hdr.classList.toggle('ink',y>heroH-60);
 if(hph&&y<vh)hph.style.transform=`translate3d(0,${y*.3}px,0) scale(${1+y/vh*.06})`;
 if(bw.length){const r=big.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const n=Math.round(p*bw.length);bw.forEach((w,i)=>w.classList.toggle('on',i<n))}}
 par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<vh)el.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)/vh)*-8}%,0)`});
 par2.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<vh)el.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)/vh)*-10}%,0)`})};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();

/* transitions */
requestAnimationFrame(()=>document.body.classList.add('ready'));
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');document.body.classList.add('ready')}});
const jump=h=>{const t=document.querySelector(h);if(t)t.scrollIntoView({behavior:'smooth',block:h==='#book'?'center':'start'})};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(!h||/^(mailto|tel|http)/.test(h))return;
 if(h.startsWith('#')){e.preventDefault();jump(h);return}const u=new URL(h,location.href);
 if(u.pathname===location.pathname&&u.search===location.search){if(u.hash){e.preventDefault();jump(u.hash)}return}
 e.preventDefault();document.body.classList.remove('ready');document.body.classList.add('leaving');setTimeout(()=>location.href=h,300)});
if(location.hash)setTimeout(()=>{const t=document.querySelector(location.hash);if(t)t.scrollIntoView({block:location.hash==='#book'?'center':'start'})},150);
})();
