(()=>{
const S=window.SITE,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home';
const IMG=n=>`assets/img/${n}.webp`;
const AR='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 10 10 2M4 2h6v6"/></svg>';
const btn=(t,h,c='')=>`<a class="btn ${c}" href="${h}">${t}<span class="ar">${AR}${AR}</span></a>`;
const lnk=(t,h)=>`<a class="lnk" href="${h}">${t}<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M0 4h11M8 1l3 3-3 3"/></svg></a>`;
const MARK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10.2"/><path d="M5 10.5c2.3-1.6 4.7-1.6 7 0s4.7 1.6 7 0M6 14.5c2-1.3 4-1.3 6 0s4 1.3 6 0M8 18.2c1.4-.8 2.7-.8 4 0s2.6.8 4 0"/></svg>';
const head=(eb,ebr,h,cnt)=>`<div class="shead"><div class="eb"><span>${eb}</span><span>${ebr}</span></div><h2 class="lines">${h.split('|').map(x=>`<span class="ln"><span>${x}</span></span>`).join('')}</h2><span class="cnt">${cnt||''}</span></div>`;
const pl='<span class="pl"><i></i><i></i></span>';
const fmt=n=>n.toLocaleString('en-US');
const Y=S.year;

/* ---------- chrome */
const cur=page==='post'?'journal':page;
document.body.insertAdjacentHTML('afterbegin',`<div class="veil"></div>
<header class="top" id="top"><a class="logo" href="index.html" aria-label="${S.brand} home">${MARK}${S.brand}<sup>®</sup></a>
<div class="avail"><i></i><span>Available — ${S.city}</span><span class="sl">/</span><span class="tm1">Local time</span><span class="num tm2" id="clk">00:00:00</span></div>
<button class="mbtn" id="mb" aria-label="Menu"><span class="lb"><span>Menu</span><span>Close</span></span><span class="burg"><i></i><i></i></span></button></header>
<div class="menu" id="menu"><nav>${S.nav.map(([t,h],i)=>`<a href="${h}" data-i="${i}" class="${h.startsWith(cur)||(cur==='home'&&i===0)?'cur':''}"><small>/ 0${i+1} /</small>${t}</a>`).join('')}</nav>
<div class="side"><div class="prev">${['isle','office','tapestry','bloom','dune','loop'].map((m,i)=>`<img src="${IMG(m)}" alt="" data-i="${i}" class="${i?'':'on'}" loading="lazy">`).join('')}</div>
<div class="meta"><a href="mailto:${S.email}">${S.email}</a><br>${S.phone}<br>${S.social.map(([t,h])=>`<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join(' · ')}</div></div></div>
<div class="gauge" aria-hidden="true"><span class="v" id="gv">Depth 000 m</span><span class="rl"><span class="mk"></span></span></div>`);

const app=$('#app');
const R={};

R.hero=()=>`<section class="wrap hero" id="hero"><div>
<span class="chip rv">${S.hero.chip}</span>
<h1 class="lines">${S.hero.title.map(t=>`<span class="ln"><span>${t}</span></span>`).join('')}</h1>
<p class="lead rv">${S.hero.lead}</p>
<div class="acts rv">${btn('Start a project','contact.html')}${lnk('See the work','work.html')}</div>
<div class="st rv"><b data-count="${parseFloat(S.hero.stat[0])}" data-dec="1" data-suf="x">0x</b><span>${S.hero.stat[1]}</span></div></div>
<div class="stage" id="stage"><span class="halo" id="halo"></span><div class="ang" id="ang"><img src="${IMG('angel')}" alt="Marble angel sculpture" fetchpriority="high"></div>
<svg class="ann" viewBox="0 0 100 100" preserveAspectRatio="none">${S.hero.notes.map((n,i)=>{const x2=n.x<50?n.x-12:n.x+10;return `<line x1="${n.x}" y1="${n.y}" x2="${x2}" y2="${n.y-8}" style="transition-delay:${.5+i*.25}s"/>`}).join('')}</svg>
${S.hero.notes.map((n,i)=>`<span class="tag t${i}" style="left:${n.x<50?n.x-12:n.x+10}%;top:${n.y-8}%;transform-origin:left;translate:${n.x<50?'-100%':'0'} -50%;transition-delay:${1+i*.25}s"><b class="num" data-live="${i}">${['+24','+61','+38'][i]}%</b>${n.label}</span>`).join('')}
${S.hero.notes.map(n=>`<svg class="ann" viewBox="0 0 100 100" preserveAspectRatio="none" style="pointer-events:none"><circle class="d" cx="${n.x}" cy="${n.y}" r=".7"/></svg>`).join('')}
<div class="seal"><svg viewBox="0 0 120 120"><defs><path id="cp" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#cp" textLength="286">${S.brand}® · Est. ${S.est} · ${S.city} ·</textPath></text></svg><span class="mk">${MARK}</span></div></div>
<div class="logos"><div class="tr">${[...S.clients,...S.clients].map((c,i)=>`<span class="lg">${['<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="currentColor"/></svg>','<svg viewBox="0 0 20 20"><path d="M3 17 10 3l7 14z" fill="currentColor"/></svg>','','<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="14" height="14" rx="4"/></svg>'][i%4]}${c}</span>`).join('')}</div></div></section>`;

R.mani=()=>`<section class="dk mani" id="mani"><img class="ghost" src="${IMG('hand')}" alt="" loading="lazy"><div class="wrap"><p class="mt" id="mt">${S.manifesto.replace(/<em>(.*?)<\/em>/,'¤$1¤').split(' ').map(w=>w.includes('¤')?`<span class="w"><em>${w.replace(/¤/g,'')}</em></span>`:`<span class="w">${w}</span>`).join(' ')}</p>
<div class="meta"><span>/ ${S.est}–${String(Y+1).slice(2)} / ©</span><span>${S.city}, Belgium</span></div></div></section>`;

R.services=(all)=>`<section class="sec ${all?'':'alt'}" id="services"><div class="wrap">${all?'':head('What we do','Capabilities — '+Y,'Services',`/ ${S.services.length} / ©`)}
<div class="svc">${S.services.map((s,i)=>`<div class="row ${all?'open':''}" data-img="${s.img}"><button class="hd"><span class="i">/ 0${i+1}</span><h3>${s.t}</h3><span class="tags">${s.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</span>${pl}</button>
<div class="bd"><div><div class="in2"><p>${s.d}</p><div class="im"><img src="${IMG(s.img)}" alt="" loading="lazy"></div></div></div></div></div>`).join('')}</div>
<div class="svcfoot rv"><p>${S.servicesNote}</p>${btn('Start a project','contact.html')}</div></div></section>`;

R.why=()=>`<section class="sec" id="why"><div class="wrap">${head('Our edge','Why '+S.brand+' — '+Y,'Why choose us','/ 3 / ©')}
<div class="why"><div class="pic rv"><img src="${IMG(S.why.img)}" alt="" loading="lazy" data-par="1"><span class="wm">${S.brand}®</span><div class="cap"><b>${S.why.cap[0]}</b><span>${S.why.cap[1]}</span></div></div>
<div class="txt"><p class="rv">${S.why.text}</p><div class="stats">${S.why.stats.map(s=>`<div class="s rv"><b class="num" data-count="${s.n}" data-suf="${s.s}">0</b><div><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join('')}</div></div></div></div></section>`;

const wcard=(w,i)=>`<a class="wc" href="work.html#${w.id}" data-cat="${w.cat}" id="${w.id}"><div class="im"><img src="${IMG(w.img)}" alt="${w.n}" loading="lazy"><span class="no">0${i+1}</span><span class="kp"><b>${w.k}</b><span>${w.kl}</span></span></div><div class="mt"><h3>${w.n}</h3><span>${w.s}</span></div>${page==='work'?`<p>${w.d}</p>`:''}</a>`;
R.work=()=>`<section class="hw alt" id="work"><div class="pin"><div class="wrap">${head('In practice','Case studies — '+Y,'Selected work','/ 4 / ©')}</div>
<div class="track" id="track">${S.work.slice(0,4).map(wcard).join('')}<div class="wc end"><p>Six more stories in the archive.</p>${btn('See all work','work.html')}</div></div>
<div class="wrap"><div class="bar"><i id="hbar"></i></div></div></div></section>`;

R.proof=()=>`<section class="sec" id="proof"><div class="wrap">${head('Proof in numbers','Est. '+S.est+' ©','Measured, <em>not</em> guessed','')}
<div class="proof">${S.proof.map((p,i)=>`<div class="p rv ${i===1?'dk':''}"><span class="mtr"><i></i></span><b class="num" data-count="${p.n}" data-suf="${p.s}">0</b><span>${p.t}</span></div>`).join('')}</div></div></section>`;

R.process=()=>`<section class="sec alt" id="process"><div class="wrap">${head('The method','Our process — '+Y,'How we work','/ 3 / ©')}
<div class="proc" id="proc"><span class="fill"></span>${S.process.map((p,i)=>`<div class="st"><span class="w">${p.w}</span><b>0${i+1}</b><h4>${p.t}</h4><p>${p.d}</p></div>`).join('')}</div>
<div class="ctaline rv"><p>Have a project in mind? Let’s chart the route.</p>${btn('Start a project','contact.html')}</div></div></section>`;

R.quotes=()=>`<section class="sec dk" id="quotes"><div class="wrap">${head('Kind words','Testimonials — '+Y,'What clients say',`/ ${S.quotes.length} / ©`)}
<div class="qt"><div class="ctl"><div class="who" id="qwho"></div><div class="pr" id="qpr">${S.quotes.map(()=>'<i><b></b></i>').join('')}</div><div class="nav"><button id="qp" aria-label="Previous"><svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 5H1M5 1 1 5l4 4"/></svg></button><button id="qn" aria-label="Next"><svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 5h13M9 1l4 4-4 4"/></svg></button></div></div>
<div class="stack" id="qs">${S.quotes.map(q=>`<p class="q">${q.q.split(' ').map((w,i)=>`<span class="w" style="transition-delay:${i*.025}s">${w}</span>`).join(' ')}</p>`).join('')}</div></div></div></section>`;

R.pricing=()=>`<section class="sec" id="pricing"><div class="wrap">${head('Simple pricing','Pricing — '+Y,'Pricing','/ © /')}
<div class="ptop"><span>Engagement & billing</span><div class="tog" id="tog"><i></i>${S.pricing.modes.map((m,i)=>`<button class="${i?'':'on'}" data-m="${i}">${m}</button>`).join('')}</div></div>
<div class="plans">${S.pricing.plans.map((p,i)=>`<div class="plan rv ${p.hot?'hot':''}"><div class="ph"><span>0${i+1}</span>${p.hot?'<span class="chip">Most chosen</span>':''}</div><h3>${p.t}</h3><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul>
<div class="pr"><b data-p="${i}"></b><span class="per">/ project</span></div>${btn(p.c,'contact.html',p.hot?'lt':'')}</div>`).join('')}</div></div></section>`;

R.team=()=>`<section class="sec alt" id="team"><div class="wrap">${head('The people','Studio team — '+Y,'Meet the team',`/ ${S.team.length} / ©`)}
<div class="team">${S.team.map(t=>`<div class="tm rv"><div class="ph"><img src="${IMG(t.img)}" alt="${t.n}" loading="lazy"><p>${t.d}</p></div><h4>${t.n}</h4><span>${t.r}</span></div>`).join('')}</div>
<div class="ctaline rv"><p>A small, senior team of strategists, designers and builders.</p>${btn('Work with us','contact.html')}</div></div></section>`;

const pcard=p=>`<a class="post rv" href="post.html?p=${p.id}" data-cat="${p.c}"><div class="im"><img src="${IMG(p.img)}" alt="" loading="lazy"></div><div class="mt"><b>${p.c}</b><span>${p.dt}</span><span>${p.min} min</span></div><h3>${p.t}</h3><p>${p.x}</p></a>`;
R.journal=()=>`<section class="sec" id="journal"><div class="wrap">${head('Learn','Growth marketing — '+Y,'Notes from the studio','/ 3 / ©')}
<div class="posts">${S.posts.slice(0,3).map(pcard).join('')}</div>
<div class="ctaline rv"><p>Guides, playbooks and field notes across every channel.</p>${btn('Explore the journal','journal.html')}</div></div></section>`;

R.faq=()=>`<section class="sec alt" id="faq"><div class="wrap"><div class="faq"><div>${head('Questions','FAQ — '+Y,'Frequently|asked questions',`/ ${S.faq.length} / ©`).replace('class="shead"','class="shead" style="grid-template-columns:1fr"')}</div>
<div class="lst">${S.faq.map(([q,a],i)=>`<div class="row ${i?'':'open'}"><button class="hd">${q}${pl}</button><div class="bd"><div><p>${a}</p></div></div></div>`).join('')}</div></div></div></section>`;

R.cta=()=>`<section class="sec dk cta" id="contact-cta"><div class="wrap"><div class="shead" style="margin-bottom:40px"><div class="eb"><span>Get in touch</span><span>Contact — ${Y}</span></div></div>
<h2 class="lines">${S.contact.title.split(' people ').map((x,i,a)=>`<span class="ln"><span>${x}${i<a.length-1?' people':''}</span></span>`).join('')}</h2>
<div class="grid">${S.contact.perks.map(([t,d])=>`<div class="rv"><h4>${t}</h4><p>${d}</p></div>`).join('')}<div class="ct rv">${btn('Start a project','contact.html','lt')}<a href="mailto:${S.email}" style="margin-top:14px">${S.email}</a><span>${S.phone}</span><span style="color:rgba(237,232,220,.6)">${S.address}</span></div></div></div></section>`;

/* inner pages */
R.phero=(eb,h,lead,im)=>`<section class="wrap phero">${im?`<img class="pimg" src="${IMG(im)}" alt="" data-par="1">`:''}<span class="eb rv">${eb}</span><h1 class="lines">${h.split('|').map(x=>`<span class="ln"><span>${x}</span></span>`).join('')}</h1>${lead?`<p class="lead rv">${lead}</p>`:''}</section>`;
R.story=()=>`<section class="sec" style="padding-top:20px"><div class="wrap story"><div class="im rv"><img src="${IMG('office')}" alt="The studio" loading="lazy" data-par="1"></div><div>${S.about.story.map(p=>`<p class="rv">${p}</p>`).join('')}</div></div></section>`;
R.values=()=>`<section class="sec alt"><div class="wrap">${head('What we believe','Values — '+Y,'Three rules we keep','/ 3 / ©')}<div class="vals">${S.about.values.map(([t,d],i)=>`<div class="v rv"><b>/ 0${i+1}</b><div><h4>${t}</h4><p>${d}</p></div></div>`).join('')}</div></div></section>`;
R.wgrid=()=>{const cats=['All',...new Set(S.work.map(w=>w.cat))];return `<section class="sec" style="padding-top:20px"><div class="wrap"><div class="filt" id="filt">${cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${c}">${c}</button>`).join('')}</div><div class="wgrid">${S.work.map(wcard).join('')}</div></div></section>`};
R.jlist=()=>{const f=S.posts[0],cats=['All',...new Set(S.posts.map(p=>p.c))];return `<section class="sec" style="padding-top:20px"><div class="wrap"><a class="feat rv" href="post.html?p=${f.id}"><div class="im"><img src="${IMG(f.img)}" alt=""></div><div><span class="chip">Featured · ${f.c}</span><h2>${f.t}</h2><p>${f.x}</p>${lnk('Read the note','post.html?p='+f.id)}</div></a>
<div class="filt" id="filt">${cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${c}">${c}</button>`).join('')}</div><div class="posts">${S.posts.slice(1).map(pcard).join('')}</div></div></section>`};
R.post=()=>{const id=new URLSearchParams(location.search).get('p');const p=S.posts.find(x=>x.id===id)||S.posts[0];document.title=p.t+' — '+S.brand;
return `<section class="wrap phero" style="padding-bottom:40px"><span class="eb rv">${p.c} · ${p.dt} · ${p.min} min read</span><h1 class="lines" style="font-size:clamp(44px,6.4vw,100px)"><span class="ln"><span>${p.t}</span></span></h1><p class="lead rv">${p.x}</p></section>
<section class="sec" style="padding-top:10px"><div class="wrap art"><div class="im rv"><img src="${IMG(p.img)}" alt=""></div>${S.postBody.map(b=>b.startsWith('## ')?`<h2 class="rv">${b.slice(3)}</h2>`:`<p class="rv">${b}</p>`).join('')}<div class="ctaline">${lnk('Back to the journal','journal.html')}</div></div></section>`};
R.cform=()=>`<section class="sec" style="padding-top:10px"><div class="wrap cgrid"><form class="form rv" id="form" novalidate><label>Your name<input name="n" required autocomplete="name"></label><label>Email<input name="e" type="email" required autocomplete="email"></label>
<label class="full">What do you need?<div class="opts" data-g="need">${['Strategy','Performance media','SEO & content','Analytics & CRO','Not sure yet'].map(o=>`<button type="button">${o}</button>`).join('')}</div></label>
<label class="full">Budget<div class="opts" data-g="b" data-one="1">${['Under €5k','€5–15k','€15–40k','€40k+'].map(o=>`<button type="button">${o}</button>`).join('')}</div></label>
<label class="full">Tell us about the project<textarea name="m"></textarea></label><div class="full">${btn('Send enquiry','#').replace('<a ','<button type="submit" ').replace('</a>','</button>').replace(' href="#"','')}</div></form>
<div class="cside">${S.contact.perks.map(([t,d])=>`<div class="b rv"><h4>${t}</h4><p>${d}</p></div>`).join('')}<div class="b rv"><h4>Studio</h4><a href="mailto:${S.email}">${S.email}</a><p>${S.phone}</p><p>${S.address}</p></div></div></div></section>`;
R.nf=()=>`<section class="nf"><div><b class="lines"><span class="ln"><span>404</span></span></b><p>This page is deeper than our soundings go.</p>${btn('Back to the surface','index.html')}</div></section>`;

const P={
 home:()=>R.hero()+R.mani()+R.services()+R.why()+R.work()+R.proof()+R.process()+R.quotes()+R.pricing()+R.team()+R.journal()+R.faq()+R.cta(),
 about:()=>R.phero('About — '+S.brand+'®',S.about.title.replace(' that ',' that|'),S.about.lead,'wing')+R.story()+R.values()+R.proof()+R.team()+R.cta(),
 services:()=>R.phero('Services — '+Y,'What we|<em>do</em> best','Four disciplines, one team. Each engagement mixes them to fit the problem, never the other way round.','hand')+R.services(true)+R.process()+R.pricing()+R.faq()+R.cta(),
 work:()=>R.phero('Case studies — '+Y,'Selected|<em>work</em>','Launches, repositionings and quiet compounding systems. Every result here was measured, and every case comes with its numbers.','laurel')+R.wgrid()+R.quotes()+R.cta(),
 journal:()=>R.phero('Journal — '+Y,'Notes from|the <em>studio</em>','Guides, playbooks and field notes on strategy, measurement and craft.','arch')+R.jlist()+R.cta(),
 post:()=>R.post()+R.journal(),
 contact:()=>R.phero('Contact — '+Y,'Let’s talk|<em>growth</em>','Tell us where you are and where you want to be. We reply within two working days.','angel')+R.cform()+R.faq(),
 nf:()=>R.nf()
};
app.innerHTML=(P[page]||P.home)();

document.body.insertAdjacentHTML('beforeend',`<footer class="foot"><div class="wrap"><div class="cols"><div><a class="logo" href="index.html">${MARK}${S.brand}<sup>®</sup></a><p style="color:var(--mut);font-size:14px;max-width:280px;margin-top:14px">Available for new projects. A growth studio in ${S.city}.</p></div>
<div><h5>Navigation</h5>${S.nav.slice(0,3).map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</div><div><h5>Company</h5>${S.nav.slice(3).map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</div><div><h5>Social</h5>${S.social.map(([t,h])=>`<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join('')}</div></div>
<div class="big" id="big">${(S.brand).split('').map((c,i)=>`<span style="transition-delay:${i*.03}s">${c}</span>`).join('')}<span><sup>®</sup></span></div>
<div class="bt"><span>© ${Y} ${S.brand}. All rights reserved.</span><span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div></div></footer><div class="toast" id="toast"></div>`);

/* ---------- clock */
const clk=$('#clk');const tick=()=>{clk.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:S.tz,hour12:false})};tick();setInterval(tick,1000);

/* ---------- menu */
const mb=$('#mb');mb.onclick=()=>document.body.classList.toggle('menu-on');
$$('.menu nav a').forEach(a=>a.addEventListener('mouseenter',()=>$$('.menu .prev img').forEach(im=>im.classList.toggle('on',im.dataset.i===a.dataset.i))));
addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu-on')});

/* ---------- reveal + counters */
const count=el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'';const t0=performance.now(),D=1600;const f=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,4);el.textContent=(to*e).toFixed(dec)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');$$('[data-count]',t).forEach(count);if(t.matches('[data-count]'))count(t);if(t.matches('.p'))t.querySelector('.mtr i')?.style.setProperty('--f',(40+Math.random()*55|0)+'%');io.unobserve(t)}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv,.lines,.hero,.st,.stats .s,.proof .p').forEach(el=>io.observe(el));

/* ---------- accordions */
$$('.svc .row .hd,.faq .row .hd').forEach(b=>b.addEventListener('click',()=>{const r=b.parentElement,list=r.parentElement;if(list.closest('.faq')||page==='home')$$('.row',list).forEach(x=>{if(x!==r)x.classList.remove('open')});r.classList.toggle('open')}));
/* services cursor peek */
const svc=$('.svc');
if(svc&&matchMedia('(hover:hover) and (min-width:901px)').matches&&page==='home'){
 document.body.insertAdjacentHTML('beforeend',`<div class="peek" id="peek">${S.services.map(s=>`<img src="${IMG(s.img)}" alt="" data-k="${s.img}">`).join('')}</div>`);
 const pk=$('#peek');let px=0,py=0,tx=0,ty=0,run=false;
 const mv=()=>{px+=(tx-px)*.16;py+=(ty-py)*.16;pk.style.transform=`translate3d(${px-120}px,${py-150}px,0) rotate(${(tx-px)*.04}deg)`;if(Math.abs(tx-px)+Math.abs(ty-py)>.3)requestAnimationFrame(mv);else run=false};
 svc.addEventListener('pointermove',e=>{tx=e.clientX+150;ty=e.clientY;if(!pk.classList.contains('on')){px=tx;py=ty}if(!run){run=true;requestAnimationFrame(mv)}});
 $$('.row',svc).forEach(r=>r.addEventListener('pointerenter',()=>{pk.classList.toggle('on',!r.classList.contains('open'));$$('img',pk).forEach(i=>i.classList.toggle('on',i.dataset.k===r.dataset.img))}));
 $$('.row',svc).forEach(r=>r.addEventListener('click',()=>pk.classList.remove('on')));
 svc.addEventListener('pointerleave',()=>pk.classList.remove('on'));
}

/* ---------- quotes */
const qs=$('#qs');if(qs){const Q=$$('.q',qs),bars=$$('#qpr i'),who=$('#qwho');let qi=-1,qt;
 const go=i=>{qi=(i+Q.length)%Q.length;Q.forEach((q,j)=>q.classList.toggle('on',j===qi));bars.forEach((b,j)=>{b.className=j<qi?'done':'';});void bars[qi].offsetWidth;bars[qi].className='on';const q=S.quotes[qi];who.innerHTML=`<span class="av">${q.n[0]}</span><div><b>${q.n}</b><span>${q.r}</span></div>`;clearTimeout(qt);qt=setTimeout(()=>go(qi+1),7000)};
 const qio=new IntersectionObserver(([e])=>{if(e.isIntersecting&&qi<0)go(0)});qio.observe(qs);
 $('#qn').onclick=()=>go(qi+1);$('#qp').onclick=()=>go(qi-1);
 let sx=0;qs.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});qs.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(qi+(d<0?1:-1))});}

/* ---------- pricing roll */
const tog=$('#tog');if(tog){let mode=0;const ind=$('i',tog),bs=$$('button',tog);
 const place=()=>{const b=bs[mode];ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft-4}px)`};
 const draw=()=>{$$('[data-p]').forEach(el=>{const v=S.pricing.cur+fmt(S.pricing.plans[+el.dataset.p].p[mode]);if(!el.children.length||el.dataset.len!=v.length){el.dataset.len=v.length;el.innerHTML=[...v].map(c=>/\d/.test(c)?`<span class="dg"><span class="col">${'0123456789'.split('').map(d=>`<span>${d}</span>`).join('')}</span></span>`:`<span>${c}</span>`).join('')}
  let k=0;[...v].forEach((c,i)=>{const s=el.children[i];if(/\d/.test(c)){s.firstChild.style.transform=`translateY(${-c*1.02}em)`;s.firstChild.style.transitionDelay=(k++*.05)+'s'}else s.textContent=c})});
  $$('.per').forEach(p=>p.textContent=mode?'/ month':'/ project')};
 bs.forEach(b=>b.onclick=()=>{mode=+b.dataset.m;bs.forEach(x=>x.classList.toggle('on',x===b));place();draw()});
 place();draw();addEventListener('resize',place);document.fonts.ready.then(place);}

/* ---------- filters */
const filt=$('#filt');if(filt)filt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',filt).forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;$$('[data-cat]',filt.parentElement).forEach(el=>{const show=c==='All'||el.dataset.cat===c;el.classList.toggle('out',!show);el.style.display=show?'':'none'})});

/* ---------- contact form */
$$('.opts').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(g.dataset.one)$$('button',g).forEach(x=>x!==b&&x.classList.remove('on'));b.classList.toggle('on')}));
const toast=(m)=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3200)};
const form=$('#form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=form.n.value.trim(),em=form.e.value.trim();if(!n||!/^\S+@\S+\.\S+$/.test(em)){toast('Please add your name and a valid email.');(!n?form.n:form.e).focus();return}toast(`Thanks ${n.split(' ')[0]}, we’ll reply within two working days.`);form.reset();$$('.opts button.on').forEach(b=>b.classList.remove('on'))});

/* ---------- scroll engine (one rAF, only active parts) */
const top=$('#top'),gv=$('#gv'),gauge=$('.gauge'),track=$('#track'),hw=$('#work.hw'),hbar=$('#hbar'),proc=$('#proc'),big=$('#big'),mt=$('#mt'),ang=$('#ang'),halo=$('#halo'),ghost=$('.mani .ghost');
const words=mt?$$('.w',mt):[];const pars=$$('[data-par]');
let lastY=-1,lastDir=0,ticking=false,wide=innerWidth>900,vh=innerHeight;
const sizeHW=()=>{wide=innerWidth>900;vh=innerHeight;if(hw&&track){if(wide){const over=track.scrollWidth-innerWidth+parseFloat(getComputedStyle(track).paddingLeft);hw.style.setProperty('--hh',(vh+over)+'px');hw._over=over}else{hw.style.removeProperty('--hh');track.style.transform=''}}};
const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>-50&&r.top<vh+50?r:null};
const frame=()=>{ticking=false;const y=scrollY,H=document.documentElement.scrollHeight-vh;
 if(y!==lastY){const dir=y>lastY?1:-1;if(y>200&&dir!==lastDir){top.classList.toggle('hide',dir>0&&!document.body.classList.contains('menu-on'));lastDir=dir}if(y<=200){top.classList.remove('hide');lastDir=0}top.classList.toggle('solid',y>60);lastY=y}
 const g=H>0?y/H:0;gauge.style.setProperty('--g',g.toFixed(4));gv.textContent='Depth '+String(Math.round(g*180)).padStart(3,'0')+' m';
 let r;
 if(ang&&(r=vis(ang))){const k=Math.min(1,y/vh);ang.style.transform=`translate3d(${pX*14}px,${k*60+pY*10}px,0) rotate(${pX*1.5}deg)`;halo.style.transform=`translate3d(${-pX*24}px,${-pY*16+k*20}px,0) scale(${1+k*.15})`}
 if(mt&&(r=vis(mt))){const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n));if(ghost)ghost.style.transform=`translate3d(-50%,${-50+(p-.5)*30}%,0) rotate(${(p-.5)*-12}deg)`}
 if(hw&&wide&&(r=vis(hw))){const p=Math.min(1,Math.max(0,-r.top/(r.height-vh)));track.style.transform=`translate3d(${-p*hw._over}px,0,0)`;hbar.style.setProperty('--p',p.toFixed(4));const cards=track.children,c=Math.min(cards.length-1,Math.round(p*(cards.length-1)));for(let i=0;i<cards.length;i++)cards[i].classList.toggle('act',i===c)}
 if(proc&&(r=vis(proc))){const p=Math.min(1,Math.max(0,(vh*.7-r.top)/r.height));proc.style.setProperty('--pp',p.toFixed(3));$$('.st',proc).forEach((s,i,a)=>s.classList.toggle('on',p>=(i/(a.length))-0.001&&p>0))}
 pars.forEach(im=>{const q=vis(im.parentElement);if(q){const p=(q.top+q.height/2-vh/2)/vh;im.style.transform=`translate3d(0,${p*-6}%,0)`}});
 if(big&&(r=vis(big))){const p=Math.min(1,Math.max(0,(vh-r.top)/(r.height*1.2)));big.style.setProperty('--fb',p.toFixed(3))}
};
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
let pX=0,pY=0;
if(matchMedia('(hover:hover)').matches&&ang){let tx=0,ty=0,run=false;const sm=()=>{pX+=(tx-pX)*.06;pY+=(ty-pY)*.06;frame();if(Math.abs(tx-pX)+Math.abs(ty-pY)>.002)requestAnimationFrame(sm);else run=false};
 addEventListener('pointermove',e=>{if(scrollY>vh)return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;if(!run){run=true;requestAnimationFrame(sm)}},{passive:true});}
/* live hero tag numbers */
$$('[data-live]').forEach((el,i)=>{let base=parseInt(el.textContent);setInterval(()=>{if(scrollY>vh)return;base+=Math.random()<.6?1:0;el.textContent='+'+base+'%'},2200+i*700)});
addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{sizeHW();req()});
sizeHW();frame();document.fonts.ready.then(()=>{sizeHW();frame()});addEventListener('load',()=>{sizeHW();frame()});

/* ---------- page transitions */
requestAnimationFrame(()=>document.body.classList.add('ready'));
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');document.body.classList.add('ready')}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(!h||h.startsWith('#')||h.startsWith('mailto')||h.startsWith('http'))return;
 const u=new URL(h,location.href);if(u.pathname===location.pathname&&u.search===location.search){if(u.hash){e.preventDefault();document.body.classList.remove('menu-on');document.querySelector(u.hash)?.scrollIntoView({behavior:'smooth'})}return}
 e.preventDefault();document.body.classList.remove('ready');document.body.classList.add('leaving');setTimeout(()=>location.href=h,480)});
if(location.hash)setTimeout(()=>{const t=document.querySelector(location.hash);if(t)t.scrollIntoView()},100);
})();
