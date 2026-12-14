(()=>{
const S=window.SITE,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home';const IMG=n=>`assets/img/${n}.webp`;
const BTN=(t,h,c='')=>`<a class="btn ${c}" href="${h}"><span>${t}</span><span>${t}</span></a>`;
const MARK='<svg viewBox="0 0 28 28"><rect width="28" height="28" rx="4" fill="#FF4500"/><path d="M8 7v14M8 14l9-7M11.5 11.5 20 21" stroke="#fff" stroke-width="2.6" stroke-linecap="square" fill="none"/></svg>';
const SIG='M8 70C20 40 38 8 52 12c14 4-6 60-2 66 6 8 26-58 40-54 10 3-4 40 6 42 9 2 16-30 28-28 10 2-2 26 8 26 10 0 14-20 26-18 9 2 4 18 14 16 12-2 18-14 32-16 18-3 40 6 60 2 30-6 70-16 120-30';
const lines=(arr)=>arr.map(x=>`<span class="ln"><span>${x}</span></span>`).join('');
const eur=n=>'€'+n.toLocaleString('en-US');
const nowV=()=>new Intl.DateTimeFormat('en-GB',{timeZone:S.tz,month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());

document.body.insertAdjacentHTML('afterbegin',`<div class="veil"></div><header class="hdr" id="hdr"><a class="logo" href="index.html">${MARK}${S.brand.toUpperCase()}®</a><span class="tag">Conversion-first design & dev studio</span>
<nav>${S.nav.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</nav>${BTN('Start a project','contact.html')}<button class="mb" id="mb" aria-label="Menu"><i></i><i></i></button></header>
<div class="sheet">${S.nav.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}<a href="contact.html" style="color:var(--o)">Start a project</a></div>`);
const app=$('#app');

const R={};
R.hero=()=>`<section class="hero" id="hero">
<div class="lay a"><div class="ph"><img src="${IMG('hero')}" alt=""></div><div class="wf"><div class="bar"><b>Korva Studio</b><span>Home</span><span>About Us</span><span>Services</span><span>Portfolio</span><span>Blog</span><span>Contact Us</span></div>
<div class="ban"><h2>Welcome To Our Website!! We Are The Best Agency</h2><p>Lorem ipsum dolor sit amet, we offer many services for all your needs. Click below to learn more about what we do.</p><i>LEARN MORE</i><i>CONTACT</i></div>
<div class="pop"><b>WAIT!!</b>Sign up for our newsletter and get 10% off your next website!</div><div class="dots"><i></i><i></i><i></i><i></i></div>
<div class="ck">We use cookies to improve your experience on our website. By browsing you agree.<span>Accept</span></div></div></div>
<div class="lay b grain"><div class="ph"><img src="${IMG('hero')}" alt="Portrait in low light"></div><div class="bk"><div class="word">${S.brand.toUpperCase()}<sup>®</sup><small>Studio</small></div>
<svg class="sig" viewBox="0 0 520 110"><path d="${SIG}"/></svg>
<div class="blead"><b>${S.hero.lead.split(' ').slice(0,9).join(' ')}</b> <span>${S.hero.lead.split(' ').slice(9).join(' ')}</span></div>
<div class="who"><img src="${IMG(S.ceo.img)}" alt=""><div>${S.ceo.n}<small>${S.ceo.r}</small></div></div>
<div class="disc">${S.hero.disciplines.map((d,i)=>`${i?'<i>/</i>':''}<span>${d}</span>`).join('')}</div></div></div>
<span class="vtag a">Version A · generic</span><span class="vtag b">Version B · ${S.brand}</span>
<div class="split" id="split"><button class="knob" id="knob" aria-label="Drag to compare versions">A ⟷ B</button></div>
<span class="drag">Drag to compare · version A vs version B</span>
<div class="meters">${S.hero.metrics.map((m,i)=>`<div><small>${m.k}</small><b><span class="num" data-m="${i}">0</span><em data-e="${i}"></em></b></div>`).join('')}
<div><small>Slots for ${S.slots.month}</small><b style="font-size:13px">${S.slots.left} left</b><div class="slots">${[...Array(S.slots.of)].map((_,i)=>`<i class="${i<S.slots.of-S.slots.left?'f':''}"></i>`).join('')}</div></div>
<div><small>Local time · ${S.city}</small><b class="num" id="clk" style="font-size:18px">${nowV()}</b><small style="margin:6px 0 0">Launched ${S.hero.launched}+ projects</small></div></div></section>`;

R.strat=()=>`<section class="strat orange" id="about"><div class="tx rv"><p>${S.strategy.text.replace(/^(\S+ \S+ \S+ \S+ \S+ \S+ \S+ \S+)/,'<b>$1</b>')}</p></div>
<div class="im rv"><img src="${IMG('strat')}" alt="" data-par></div><h2 class="H lns">${lines(S.strategy.title)}</h2>
<div class="st rv"><b class="num" data-c="12" data-s="+">0</b><span>${S.strategy.stat[1]}</span></div><a class="lk" href="about.html">About us ↗</a></section>`;

R.build=()=>`<section class="build"><h2 class="H lns">${lines(S.build.title)}</h2><p class="rv">${S.build.sub}</p><div class="row"><a href="#work">↓ See the work</a><span>${S.est}–${String(new Date().getFullYear()).slice(2)}©</span><a class="reel" href="work.html"><i></i>Showreel</a></div></section>`;

R.work=()=>`<section class="stack" id="work">${S.work.map((w,i)=>`<article class="proj" data-i="${i}"><div class="bgw" style="background-image:url(${IMG(w.img)})"></div><div class="big">${w.n}</div>
<div class="top"><span>(0${i+1})</span><span>Portfolio</span></div><a class="card" href="work.html"><img src="${IMG(w.img)}" alt="${w.n} website" loading="lazy"></a>
<div class="meta"><span>${w.n}</span><span>${w.t.join('<br>')}</span><span>${w.y}</span></div><span class="veil2"></span></article>`).join('')}</section>`;

R.why=()=>`<section class="why"><div class="sm rv">Why us?</div><div><h2 class="H lns">${lines(['Built on','reputation.'])}</h2>
<div class="cards">${S.why.map((w,i)=>`<div class="wc rv ${i?'k':''}"><span class="tick">${[...Array(10)].map((_,j)=>`<i class="${j<(i?8:9)?'on':''}"></i>`).join('')}</span><p>${w.t}</p><b><span class="num" data-c="${w.n}" data-d="${w.d}">0</span><sup>${w.s}</sup></b>${i?BTN(w.cta,'contact.html'):`<a class="lk" href="#stories">${w.cta} ↗</a>`}</div>`).join('')}</div></div></section>`;

R.svc=()=>`<section class="svc white" id="services"><div class="intro"><div class="sm">Services</div><p class="rv">${S.servicesIntro}</p></div>
<div>${S.services.map((s,i)=>`<div class="sv ${i?'':'open'}"><button class="hd"><small>0${i+1}</small><h3>${s.t}</h3><span class="pr"><small>Price from</small>${eur(s.p)}</span><span class="pm"></span></button><div class="bd"><div><div class="in"><p>${s.a}</p><p>${s.b}</p></div></div></div></div>`).join('')}</div></section>`;

R.how=()=>`<section class="how dark grain"><div class="sm" style="margin-bottom:40px">How we do it</div><div class="st3">${S.how.stats.map(s=>`<div class="rv"><b><span class="num" data-c="${s.n}" data-d="${s.d}">0</span><sup>${s.s}</sup></b><p>${s.t}</p></div>`).join('')}</div>
<div class="lw"><h2 class="H lns" style="font-size:clamp(48px,6vw,96px)">${lines(S.how.title.split(/(?<=here|with|worth) /))}</h2><div class="rv"><p>${S.how.text}</p><div class="person"><img src="${IMG(S.how.who.img)}" alt=""><div>${S.how.who.n}<small>${S.how.who.r}, ${S.brand}®</small></div></div></div></div></section>`;

R.faq=()=>`<section class="faq"><div><div class="sm" style="margin-bottom:20px">FAQ</div><h2 class="H lns">${lines(['Before we','get started.'])}</h2></div><div>${S.faq.map(([q,a],i)=>`<div class="fi ${i?'':'open'}"><button class="q"><small>0${i+1}</small>${q}<span class="x">+</span></button><div class="a"><div><p>${a}</p></div></div></div>`).join('')}${BTN('Ask a question','contact.html','k')}</div></section>`;

R.quote=()=>`<section class="quote dark grain" id="quote"><div class="grid"><div class="sm" style="align-self:start;color:var(--muw)">How we think</div><div><div class="pf"><img src="${IMG(S.ceo.img)}" alt="${S.ceo.n}"><div class="person"><div>${S.ceo.n}<small>${S.ceo.r}, ${S.brand}®</small></div></div><svg class="sig2" viewBox="0 0 520 110"><path d="${SIG}"/></svg></div>
<blockquote id="qt">“${S.quote.split(' ').map(w=>`<span class="x">${w}</span>`).join(' ')}”</blockquote><p class="foot2">Our team treats simplicity as a discipline, not a shortcut.</p></div></div></section>`;

R.price=()=>{const P=S.pricing;return `<section class="price" id="pricing"><h2 class="H lns">${lines(['Pricing.'])}</h2><div class="wrapx"><div class="ptab" id="ptab">
<div class="h">Plan</div>${P.plans.map((p,i)=>`<div class="h c ${p.hot?'hot':''}" data-c="${i}"><b>${p.t}${p.hot?'<span class="badge">Popular</span>':''}</b><span>${p.d}</span></div>`).join('')}
<div class="fl">Price</div>${P.plans.map((p,i)=>`<div class="c ${p.hot?'hot':''}" data-c="${i}"><span class="pp">${eur(p.p)}<small>/ project</small></span></div>`).join('')}
${P.rows.map(r=>`<div class="fl">${r[0]}</div>${r.slice(1).map((v,i)=>`<div class="c ${P.plans[i].hot?'hot':''} ${v==='✓'?'y':''}" data-c="${i}">${v}</div>`).join('')}`).join('')}
<div class="cta"></div>${P.plans.map((p,i)=>`<div class="c cta ${p.hot?'hot':''}" data-c="${i}">${BTN('Get started','contact.html',p.hot?'':'k')}</div>`).join('')}</div></div></section>`};

R.stories=()=>`<section class="stories white" id="stories"><h2 class="H lns">${lines(['What our','clients say.'])}</h2><div class="grid"><div class="side"><div class="sm" style="margin-bottom:14px">Client stories</div><p>We let the results speak. Sometimes the people behind them have something to add.</p><div class="sctl"><button id="sp" aria-label="Previous">←</button><button id="sn" aria-label="Next">→</button><span class="num" id="sc">01 / 0${S.stories.length}</span></div></div>
<div class="sq" id="sq">${S.stories.map((s,i)=>`<div class="it ${i?'':'on'}"><img src="${IMG(s.img)}" alt="${s.n}" loading="lazy"><div><q>${s.q}</q><div class="n">${s.n}<small>${s.r}</small></div></div></div>`).join('')}</div></div></section>`;

R.news=()=>`<section class="news" id="news"><h2 class="H lns">${lines(['News and','updates.'])}</h2><div class="nl">${S.news.map((n,i)=>`<a class="nr rv" href="#news" data-i="${i}"><h3>${n.t}</h3><small>${n.d}</small><span class="ar">↗</span></a>`).join('')}</div></section>`;

R.contact=()=>`<section class="contact dark grain" id="contact"><h2 class="H lns">${lines(['Start a','project.'])}</h2><div class="grid"><div class="info rv"><div><small>Email</small><a href="mailto:${S.email}">${S.email}</a></div><div><small>Phone</small><a href="tel:${S.phoneHref}">${S.phone}</a></div><div><small>Studio</small>${S.city}, Austria · ${nowV()}</div><div><small>Availability</small>${S.slots.left} slots left for ${S.slots.month}</div></div>
<form class="form rv" id="form" novalidate><label>Name<input name="n" autocomplete="name"></label><label>Email<input name="e" type="email" autocomplete="email"></label>
<label class="full">I need<span class="opts" data-g="n">${S.needs.map(x=>`<button type="button">${x}</button>`).join('')}</span></label><label class="full">Budget<span class="opts" data-one="1">${S.budgets.map(x=>`<button type="button">${x}</button>`).join('')}</span></label>
<label class="full">Tell us about the project<textarea name="m"></textarea></label><div class="full"><button class="btn" type="submit"><span>Send brief</span><span>Send brief</span></button></div></form></div>
<div class="ft"><div><small>Pages</small>${S.nav.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</div><div><small>Social</small><a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a><a href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a><a href="https://x.com" target="_blank" rel="noopener">X</a></div><div><small>Legal</small><a href="#">Terms</a><a href="#">Privacy</a></div><div><small>Est.</small>${S.est} · Version ${S.version}</div></div>
<div class="giant">${S.brand.toUpperCase()}<sup>®</sup></div><div class="cprt"><span>© ${new Date().getFullYear()} ${S.brand} Studio</span><a href="#hero">Back to top ↑</a></div></section>`;

R.phero=(h,p,cls='')=>`<section class="phero ${cls}"><h1 class="H lns">${lines(h)}</h1><p class="rv">${p}</p></section>`;
R.wgrid=()=>`<section class="wgrid">${S.work.map((w,i)=>`<a class="wg rv" href="#"><div class="im"><img src="${IMG(w.img)}" alt="${w.n}" loading="lazy"></div><div class="m"><span>(0${i+1}) ${w.t.join(' / ')}</span><span>${w.y}</span></div><h3>${w.n}</h3><p>${w.d}</p></a>`).join('')}</section>`;
R.team=()=>`<section><div class="pad sm" style="margin-bottom:20px">The team</div><div class="team">${[[S.ceo.n,'CEO & Strategy',S.ceo.img],[S.how.who.n,'Head of Growth',S.how.who.img],['Theo Brandt','Lead Developer','p3'],['Lina Hofer','Design Director','c3']].map(([n,r,im])=>`<div class="tm rv"><img src="${IMG(im)}" alt="${n}" loading="lazy"><b>${n}</b><small>${r}</small></div>`).join('')}</div></section>`;
R.nf=()=>`<section class="nf dark"><b>4<span>0</span>4</b><p>This page didn’t convert. Let’s get you back.</p>${BTN('Back to home','index.html')}</section>`;

const P={home:()=>R.hero()+R.strat()+R.build()+R.work()+R.why()+R.svc()+R.how()+R.faq()+R.quote()+R.price()+R.stories()+R.news()+R.contact(),
 work:()=>R.phero(['Selected','work.'],'Every project here started with a problem worth solving.')+R.wgrid()+R.stories()+R.contact(),
 about:()=>R.phero(['Strategy','before','pixels.'],S.strategy.text,'orange')+R.how()+R.team()+R.svc()+R.quote()+R.contact(),
 contact:()=>R.phero(['Let’s talk.'],'Tell us where you are and where you want to be. We reply within one working day.')+R.contact()+R.faq(),
 nf:()=>R.nf()};
app.innerHTML=(P[page]||P.home)();
document.body.insertAdjacentHTML('beforeend','<div class="toast" id="toast"></div><div class="npeek" id="npeek">'+S.news.map(n=>`<img src="${IMG(n.img)}" alt="">`).join('')+'</div>');

/* menu */
$('#mb').onclick=()=>document.body.classList.toggle('mopen');$$('.sheet a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('mopen')));

/* reveal + counters */
const count=el=>{const to=+el.dataset.c,d=+el.dataset.d||0,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-k,4);el.textContent=(to*e).toFixed(d);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');$$('[data-c]',t).forEach(x=>!isNaN(+x.dataset.c)&&x.matches('.num')&&count(x));if(t.matches('.num[data-c]'))count(t);io.unobserve(t)}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv,.lns,.hero,.quote').forEach(x=>io.observe(x));requestAnimationFrame(()=>$('.hero')?.classList.add('in'));

/* ---------- A/B split ---------- */
const hero=$('#hero');
if(hero){const M=S.hero.metrics;let x=.82,tx=.5,drag=false,user=false,run=false;
 const draw=()=>{hero.style.setProperty('--x',(x*100).toFixed(2)+'%');const b=1-x;M.forEach((m,i)=>{const v=m.a+(m.b-m.a)*b;$(`[data-m="${i}"]`).textContent=v.toFixed(m.d)+m.s;const ch=(m.b-m.a)/m.a*100*b;const e=$(`[data-e="${i}"]`);e.textContent=(ch>=0?'+':'')+ch.toFixed(0)+'%';e.classList.toggle('neg',m.b<m.a)})};
 const loop=()=>{x+=(tx-x)*.12;draw();if(Math.abs(tx-x)>.0005)requestAnimationFrame(loop);else{x=tx;draw();run=false}};
 const go=v=>{tx=Math.min(.97,Math.max(.03,v));if(!run){run=true;requestAnimationFrame(loop)}};
 const pos=e=>{const r=hero.getBoundingClientRect();return (e.clientX-r.left)/r.width};
 const knob=$('#knob');knob.addEventListener('pointerdown',e=>{drag=true;user=true;knob.setPointerCapture(e.pointerId)});
 knob.addEventListener('pointermove',e=>{if(drag)go(pos(e))});knob.addEventListener('pointerup',()=>drag=false);knob.addEventListener('pointercancel',()=>drag=false);
 hero.addEventListener('click',e=>{if(e.target.closest('a,button'))return;user=true;go(pos(e))});
 knob.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){user=true;go(tx-.05)}if(e.key==='ArrowRight'){user=true;go(tx+.05)}});
 draw();setTimeout(()=>go(.36),900);
 let ph=0;setInterval(()=>{if(user||document.hidden||scrollY>innerHeight)return;ph++;go([.36,.62,.3,.55][ph%4])},3800);
 setInterval(()=>{const c=$('#clk');if(c)c.textContent=nowV()},15000);}

/* accordions */
$$('.sv .hd').forEach(b=>b.onclick=()=>{const r=b.parentElement;$$('.sv').forEach(x=>x!==r&&x.classList.remove('open'));r.classList.toggle('open')});
$$('.fi .q').forEach(b=>b.onclick=()=>{const r=b.parentElement;$$('.fi').forEach(x=>x!==r&&x.classList.remove('open'));r.classList.toggle('open')});

/* pricing column highlight */
const pt=$('#ptab');if(pt){pt.addEventListener('pointerover',e=>{const c=e.target.closest('[data-c]');$$('[data-c]',pt).forEach(x=>x.classList.toggle('hl',!!c&&x.dataset.c===c.dataset.c&&!x.classList.contains('hot')))});pt.addEventListener('pointerleave',()=>$$('.hl',pt).forEach(x=>x.classList.remove('hl')))}

/* stories */
const sq=$('#sq');if(sq){const its=$$('.it',sq);let i=0,t;const go=d=>{i=(i+d+its.length)%its.length;its.forEach((x,j)=>x.classList.toggle('on',j===i));$('#sc').textContent=`0${i+1} / 0${its.length}`;clearTimeout(t);t=setTimeout(()=>go(1),7000)};$('#sn').onclick=()=>go(1);$('#sp').onclick=()=>go(-1);t=setTimeout(()=>go(1),7000)}

/* news hover peek */
const pk=$('#npeek');if(pk&&matchMedia('(hover:hover) and (min-width:901px)').matches){let px=0,py=0,tx=0,ty=0,run=false;const ims=$$('img',pk);
 const mv=()=>{px+=(tx-px)*.15;py+=(ty-py)*.15;pk.style.transform=`translate3d(${px}px,${py}px,0) rotate(${(tx-px)*.03}deg)`;if(Math.abs(tx-px)+Math.abs(ty-py)>.4)requestAnimationFrame(mv);else run=false};
 $$('.nr').forEach(r=>{r.addEventListener('pointerenter',()=>{pk.classList.add('on');ims.forEach((im,j)=>im.classList.toggle('on',j==r.dataset.i))});r.addEventListener('pointerleave',()=>pk.classList.remove('on'));r.addEventListener('pointermove',e=>{tx=e.clientX+30;ty=e.clientY-90;if(!run){run=true;if(!pk.dataset.s){px=tx;py=ty;pk.dataset.s=1}requestAnimationFrame(mv)}})})}

/* form */
$$('.opts').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(g.dataset.one)$$('button',g).forEach(x=>x!==b&&x.classList.remove('on'));b.classList.toggle('on')}));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3400)};
const form=$('#form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=form.n.value.trim(),em=form.e.value.trim();if(!n||!/^\S+@\S+\.\S+$/.test(em)){toast('Add your name and a valid email');(!n?form.n:form.e).focus();return}toast(`Thanks ${n.split(' ')[0]}, brief received`);form.reset();$$('.opts .on').forEach(b=>b.classList.remove('on'))});

/* scroll engine */
const hdr=$('#hdr'),projs=$$('.proj'),quoteW=$$('#qt .x'),qt=$('#qt'),par=$$('[data-par]');let ly=0,tk=false;
const frame=()=>{tk=false;const y=scrollY,vh=innerHeight;
 if(y>ly+4&&y>300)hdr.classList.add('hide');else if(y<ly-4)hdr.classList.remove('hide');ly=y;
 const under=document.elementFromPoint(innerWidth/2,40);const lightBg=under&&under.closest('.orange,.white,.build,.why,.faq,.price,.news,.proj,.svc,.stories,.phero:not(.dark)');hdr.classList.toggle('lt',!!lightBg&&y>40);
 projs.forEach((p,i)=>{const nx=projs[i+1];if(!nx)return;const r=nx.getBoundingClientRect();const k=Math.min(1,Math.max(0,1-r.top/vh));p.querySelector('.card').style.setProperty('--s',(1-k*.12).toFixed(3));p.style.setProperty('--dim',(k*.55).toFixed(3))});
 if(quoteW.length){const r=qt.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.3)));const n=Math.round(p*quoteW.length);quoteW.forEach((w,i)=>w.classList.toggle('on',i<n))}}
 par.forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<vh)im.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)/vh)*-10}%,0)`})};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();

/* transitions */
requestAnimationFrame(()=>document.body.classList.add('ready'));
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');document.body.classList.add('ready')}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(!h||/^(mailto|tel|http)/.test(h))return;
 if(h.startsWith('#')){e.preventDefault();if(h.length>1)document.querySelector(h)?.scrollIntoView({behavior:'smooth'});return}
 const u=new URL(h,location.href);if(u.pathname===location.pathname){if(u.hash){e.preventDefault();document.querySelector(u.hash)?.scrollIntoView({behavior:'smooth'})}return}
 e.preventDefault();document.body.classList.remove('ready');document.body.classList.add('leaving');setTimeout(()=>location.href=h,420)});
if(location.hash)setTimeout(()=>document.querySelector(location.hash)?.scrollIntoView(),150);
})();
