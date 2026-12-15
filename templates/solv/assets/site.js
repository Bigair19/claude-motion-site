(()=>{
const D=window.SV,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0');
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const A='<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>',CK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const LOGO=`<span class="logo"><svg viewBox="0 0 24 24"><path d="M4 15a8 8 0 0 1 16 0"/><path d="M8 15a4 4 0 0 1 8 0"/><circle cx="12" cy="15" r="1.2" fill="currentColor"/></svg>${D.name}</span>`;
const btn=(t,c,h='#')=>`<a class="btn ${c}" href="${h}">${t}<i>${A}</i></a>`;
const words=s=>s.split(' ').map(w=>w==='&'?`<span class="serif">&amp;</span>`:`<span>${w}</span>`).join(' ');

/* chrome */
document.body.insertAdjacentHTML('afterbegin',`<header class="nav" id="nav"><nav class="soc" aria-label="Social">${D.socials.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</nav><a class="nlogo" href="#top" aria-label="${D.name} home">${LOGO}</a><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></header>
<div class="menu" id="menu" aria-hidden="true">${[['Work','#work'],['Services','#services'],['Plans','#plans'],['Journal','#journal'],['Contact','#contact']].map(([t,h],i)=>`<a class="big d" href="${h}"><small>${pad(i+1)}</small>${t}</a>`).join('')}</div>`);

const R=[];
R.push(`<section class="hero" id="top"><div class="hpic" id="hpic"><div class="hbg"></div></div><div class="hshade"></div><div class="slats" aria-hidden="true">${"<i></i>".repeat(7)}</div>
<span class="plus" style="left:4%;top:22%"></span><span class="plus" style="left:50%;top:22%"></span><span class="plus" style="right:4%;top:22%"></span><span class="plus" style="left:4%;top:62%"></span><span class="plus" style="left:33%;top:62%"></span><span class="plus" style="right:30%;top:62%"></span><span class="plus" style="right:4%;top:62%"></span>
<div class="hin"><div class="htop"><div><h1 class="h1 d">${D.hero.l1}<br>${D.hero.l2}</h1><p class="hsub"><i></i>${D.hero.sub}</p></div><p class="hside serif">${D.hero.side[0]}<br>${D.hero.side[1]}</p></div>
<div class="word" aria-label="${D.name}"><b aria-hidden="true">${[...D.name].map((c,i)=>`<span style="animation-delay:${.15+i*.06}s">${c}</span>`).join('')}</b><sup>®</sup></div></div><a class="badge" href="#stmt" aria-label="Scroll down"><svg viewBox="0 0 120 120"><defs><path id="cp" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><text><textPath href="#cp">SCROLL TO EXPLORE · ${D.name.toUpperCase()} STUDIO · </textPath></text></svg><i><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></i></a></section>`);

R.push(`<section class="stmt" id="stmt"><div class="stk"><div class="sframe"><img src="${D.statement.img}" alt="Close-up of an eye" loading="lazy"></div>
<div class="fl f1" data-sp=".9"><img src="img/p1.webp" alt="" loading="lazy"></div><div class="fl f2" data-sp="1.4"><img src="img/j4.webp" alt="" loading="lazy"></div><div class="fl f3" data-sp="1.15"><img src="img/p3.webp" alt="" loading="lazy"></div><div class="fl f4" data-sp=".7"><img src="img/award.webp" alt="" loading="lazy"></div>
<h2 class="stxt d" id="stxt">${words(D.statement.words)}</h2></div></section>`);

R.push(`<section class="work" id="work">${D.projects.map((p,i)=>`<article class="panel"><div class="pin"><img src="${p.img}" alt="${p.n}" loading="${i?'lazy':'eager'}"><span class="pnum">${pad(i+1)} / ${pad(D.projects.length)}</span>
<div class="pmeta"><div><h3 class="d">${p.n}</h3><p>${p.cat}</p></div><div class="pr"><span>${p.client} · ${p.year}</span>${btn('view case','o')}</div></div></div></article>`).join('')}</section>`);

R.push(`<section class="pad"><div class="wrap"><div class="sh rv"><div><span class="kick">Our achievements</span><h2 class="d" style="margin-top:18px">Metrics <span class="serif">&amp;</span> milestones</h2></div><p>Behind every number is a team that shipped something people loved.</p></div>
<div class="ach"><article class="award rv"><img src="${D.award.img}" alt="" loading="lazy"><a class="play" href="#">Watch<br>reel</a><span class="tag">${D.award.tag}</span><h3 class="d">${D.award.n}</h3><p>${D.award.text}</p>${btn('view project','m')}</article>
<div class="mcol"><div class="mrow">${D.metrics.map(([t,v,u])=>`<div class="mbox rv"><small>${t}</small><div class="big d"><em>+</em><span class="cnt" data-to="${v}">0</span>${u}</div><div class="bar"><i data-w="${v*2}%"></i></div></div>`).join('')}</div>
<div class="mbox rv"><small>Performance snapshot</small><ul class="snap" style="margin-top:8px">${D.snapshot.map(([t,v,u])=>`<li>${t}<b><span class="cnt" data-to="${v}">0</span>${u}</b></li>`).join('')}</ul></div></div></div></div>
<div class="mq" aria-hidden="true"><div class="mqt">${'<span class="d">Transforming industries</span><span class="serif">pixel by perfect pixel</span>'.repeat(4)}</div></div></section>`);

R.push(`<section class="pad" id="services" style="padding-top:0"><div class="wrap"><div class="sh rv"><div><span class="kick">What we do</span><h2 class="d" style="margin-top:18px">Creative and build, <span class="serif">perfectly</span> in tune.</h2></div><p>Three teams under one roof, so ideas never get lost between the deck and the launch.</p></div>
<div class="svc">${D.services.map((s,i)=>`<div class="srow rv" data-i="${i}"><span class="n">{${pad(i+1)}}</span><h3 class="d">${s.t} —</h3><div><p>${s.d}</p><div class="stags">${s.tags.map(t=>`<span>${t}</span>`).join('')}</div></div></div>`).join('')}</div></div>
<div class="peek" id="peek">${D.services.map(s=>`<img src="${s.img}" alt="" loading="lazy">`).join('')}</div></section>`);

R.push(`<section class="pad cta" style="padding-top:20px"><div class="wrap rv"><h2 class="d">Ready to <span class="serif">create?</span></h2><div class="btns">${btn('view our work','m','#work')}${btn('explore plans','o','#plans')}</div></div></section>`);

R.push(`<section class="pad" style="padding-top:0"><div class="wrap"><div class="sh rv"><div><span class="kick">Why choose us</span><h2 class="d" style="margin-top:18px">A partner, <span class="serif">not</span> a project.</h2></div><p>Skip the hiring maze and get a full creative team on a plan that bends with you.</p></div>
<div class="bento">
<div class="bx b1 rv"><span class="vplus">+</span><h3>Premium plans</h3><p>One monthly package for brand, web and launch work.</p><div class="big d">Your vision — <span class="serif">our craft</span></div></div>
<div class="bx b2 rv"><h3>Clear pricing</h3><p>One predictable monthly rate. No surprise invoices.</p><svg class="spark" viewBox="0 0 300 56" preserveAspectRatio="none"><path d="M0 46 C40 44 60 30 90 34 S140 18 170 24 S230 8 300 6"/></svg></div>
<div class="bx b3 rv"><h3>Satisfaction rate</h3><div class="ring"><svg viewBox="0 0 150 150"><circle class="bg" cx="75" cy="75" r="65"/><circle class="fg" cx="75" cy="75" r="65" data-p=".97"/></svg><b><span class="cnt" data-to="97">0</span>%</b></div></div>
<div class="bx b4 rv"><h3>Design dashboard</h3><p>See every request move from kickoff to delivery, live.</p><div class="dash">
${[['Kickoff','From brief to first idea in 48 hours','Done','',100],['Design & build','Bringing it to life with care','In progress','go',64],['Review & delivery','Polished before anything ships','Up next','',18]].map(([a,b,s,c,w])=>`<div class="dl"><span class="ic">${CK}</span><span><b>${a}</b><small>${b}</small></span><span class="st ${c}">${s}</span><span class="pg"><i style="--w:${w}%"></i></span></div>`).join('')}</div></div>
<div class="bx b5 rv"><h3>Client growth</h3><p>Average year-on-year growth across retained clients.</p><div class="stat"><span class="cnt" data-to="128">0</span><em>%</em></div></div>
<div class="bx b6 rv"><h3>Tools we live in</h3><div class="orbit"><span class="r"></span><span class="r r2"></span><span class="c">S</span>${['Fg','Fr','Wf','Ae','Bl','Js'].map((t,i)=>{const a=i/6*Math.PI*2;return `<span class="t" style="left:${50+46*Math.cos(a)}%;top:${50+46*Math.sin(a)}%">${t}</span>`}).join('')}</div></div>
<div class="bx b7 rv"><h3>Flexible &amp; scalable</h3><p>Turn your plan up or down as the business moves.</p><div class="slider"><div class="tr" id="tr"><i></i><b></b><input type="range" min="1" max="6" value="2" id="rng" aria-label="Active requests"></div><div class="lb"><span><b id="rv">2</b> active requests</span><span>drag me</span></div></div></div>
<div class="bx b8 rv"><h3>Dedicated support</h3><p>Real people, quick replies and a studio that is always on.</p><div class="live"><i></i>Studio online · <span id="clk">--:--</span></div></div>
</div></div></section>`);

R.push(`<section class="pad" id="plans" style="padding-top:0"><div class="wrap"><div class="sh rv"><div><span class="kick">Membership plans</span><h2 class="d" style="margin-top:18px">Your pass to <span class="serif">flexible</span> design.</h2></div><p>Unlimited creativity on one monthly plan. Pick a pace, pause when you like.</p></div>
<div class="price"><div class="pl rv">${LOGO}<h3 class="d">Simple pricing, serious work, no hidden fees.</h3><p>Every plan includes a senior team, a private request board and weekly check-ins.</p><small>* Pause or cancel whenever you wish.</small></div>
<div class="pc rv"><div class="tog" id="tog"><i></i><button class="on" data-k="core">Core plan</button><button data-k="pro">Pro plan</button></div><div class="amt"><b id="amt">$${D.plans.core.price.toLocaleString('en-US')}</b><span>/month</span></div><p class="note" id="pnote">${D.plans.core.note} Minimum booking: 2 months.</p>
<div class="acts">${btn('select plan','k','#contact')}${btn('quick call','ko','#contact')}</div><ul class="feats" id="feats"></ul></div></div></div></section>`);

R.push(`<section class="pad" style="padding-top:0"><div class="wrap faq"><div class="side rv"><span class="kick">Popular questions</span><h2 class="d" style="margin-top:18px">Quick, <span class="serif">clear</span> answers.</h2><p>Still curious? We are happy to walk you through how a month with us works.</p>${btn('book a call','m','#contact')}</div>
<div>${D.faq.map(([q,a],i)=>`<div class="qa rv${i?'':' o'}"><button aria-expanded="${!i}">${q}<i></i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('')}</div></div></section>`);

R.push(`<section class="pad" style="padding-top:0"><div class="wrap"><div class="sh rv"><div><span class="kick">Client stories</span><h2 class="d" style="margin-top:18px">Kind words, <span class="serif">real</span> work.</h2></div><div class="rnav" style="justify-self:end"><button id="rp" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><button id="rn" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div></div></div>
<div class="rail" id="rail">${D.quotes.map(([n,r,q])=>`<figure class="qc"><q>${q}</q><figcaption class="who"><span class="av">${n.split(' ').map(x=>x[0]).join('')}</span><span><b>${n}</b><small>${r}</small></span></figcaption></figure>`).join('')}</div></section>`);

R.push(`<section class="pad" id="journal" style="padding-top:0"><div class="wrap"><div class="sh rv"><div><span class="kick">Journal</span><h2 class="d" style="margin-top:18px">Straight from <span class="serif">the studio.</span></h2></div><p>Notes on design, craft and the tools we use every day.</p></div>
<div class="jgrid">${D.journal.map(([dt,au,t,d,im])=>`<a class="jc rv" href="#"><div class="im"><img src="${im}" alt="" loading="lazy"></div><div class="tx"><div class="meta"><span>${dt}</span><span>${au}</span></div><h3>${t}</h3><p>${d}</p></div></a>`).join('')}</div></div></section>`);

$('#app').innerHTML=R.join('');
$('#app').insertAdjacentHTML('afterend',`<footer class="foot" id="contact"><div class="wrap fgrid"><div><h3 class="d">Join the <span class="serif">${D.name}</span> library.</h3><p style="color:#555;margin-top:12px;max-width:36ch">One email a month with our favourite work, tools and ideas.</p><form class="news" id="news"><input type="email" required placeholder="you@email.com" aria-label="Email"><button>Subscribe</button></form></div>
<div class="fcol"><h4>Studio</h4><a href="#work">Work</a><a href="#services">Services</a><a href="#plans">Plans</a><a href="#journal">Journal</a></div>
<div class="fcol"><h4>Say hello</h4><a href="mailto:${D.email}">${D.email}</a>${D.socials.slice(0,3).map(([t,h])=>`<a href="${h}">${({IG:'Instagram',X:'X / Twitter',LI:'LinkedIn'})[t]||t}</a>`).join('')}</div></div>
<b class="fword wrap" aria-hidden="true">${[...D.name].map(c=>`<span>${c}</span>`).join('')}</b><div class="wrap fb"><span>© ${new Date().getFullYear()} ${D.name} Studio</span><span>Made with care, worldwide</span><a href="#top">Back to top ↑</a></div></footer>`);

/* menu */
const tg=$('#burger');tg.onclick=()=>{const o=document.body.classList.toggle('mopen');tg.setAttribute('aria-expanded',o);$('#menu').setAttribute('aria-hidden',!o)};
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('mopen');tg.setAttribute('aria-expanded',false)}));

/* smooth scroll */
let smoothTo=y=>scrollTo({top:y,behavior:reduce?'auto':'smooth'});
if(fine&&!reduce){let cur=scrollY,tgt=scrollY,raf=0;const maxY=()=>document.documentElement.scrollHeight-innerHeight;
 const step=()=>{cur+=(tgt-cur)*.1;if(Math.abs(tgt-cur)<.4)cur=tgt;scrollTo(0,cur);raf=cur!==tgt?requestAnimationFrame(step):0};
 addEventListener('wheel',e=>{if(e.ctrlKey||e.target.closest('.rail'))return;e.preventDefault();if(!raf){cur=scrollY;tgt=scrollY}tgt=cl(tgt+e.deltaY*(e.deltaMode===1?40:1),0,maxY());if(!raf)raf=requestAnimationFrame(step)},{passive:false});
 addEventListener('keydown',()=>{cancelAnimationFrame(raf);raf=0});
 smoothTo=y=>{if(!raf)cur=scrollY;tgt=cl(y,0,maxY());if(!raf)raf=requestAnimationFrame(step)}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h==='#')return e.preventDefault();const t=h==='#top'?document.body:$(h);if(t){e.preventDefault();smoothTo(h==='#top'?0:scrollY+t.getBoundingClientRect().top-(h==='#contact'?0:10))}});

const hp=$('#hpic');

/* reveal + counters + bars + rings */
const count=el=>{const to=+el.dataset.to,t0=performance.now(),f=t=>{const k=cl((t-t0)/1600),q=1-Math.pow(1-k,4);el.textContent=Math.round(to*q).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('v');io.unobserve(el);
 $$('.cnt',el).forEach(count);$$('.bar i',el).forEach(b=>b.style.width=b.dataset.w);$$('.fg',el).forEach(c=>c.style.strokeDashoffset=408*(1-c.dataset.p))}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(x=>io.observe(x));

/* services: image peeks after the cursor */
const peek=$('#peek'),pims=$$('img',peek);let px=0,py=0,qx=0,qy=0,pr=0;
if(fine){$$('.srow').forEach(r=>{r.addEventListener('pointerenter',()=>{peek.classList.add('on');pims.forEach((im,i)=>im.classList.toggle('on',i==r.dataset.i))});r.addEventListener('pointerleave',()=>peek.classList.remove('on'))});
 addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(!pr)pr=requestAnimationFrame(pf)});
 const pf=()=>{qx+=(px-qx)*.16;qy+=(py-qy)*.16;peek.style.left=qx+'px';peek.style.top=qy+'px';pr=Math.abs(px-qx)+Math.abs(py-qy)>.5?requestAnimationFrame(pf):0}}

/* pricing toggle with rolling number */
const tog=$('#tog'),amt=$('#amt'),feats=$('#feats');let plan='core',shown=D.plans.core.price;
const setPlan=k=>{plan=k;const P=D.plans[k];tog.classList.toggle('pro',k==='pro');$$('button',tog).forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 $('#pnote').textContent=P.note+' Minimum booking: 2 months.';feats.innerHTML=P.feats.map((f,i)=>`<li style="animation-delay:${i*.06}s"><i>${CK}</i>${f}</li>`).join('');
 const a=shown,b=P.price,t0=performance.now(),f=t=>{const q=1-Math.pow(1-cl((t-t0)/700),3);shown=Math.round(a+(b-a)*q);amt.textContent='$'+shown.toLocaleString('en-US');if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
$$('button',tog).forEach(b=>b.onclick=()=>setPlan(b.dataset.k));setPlan('core');

/* faq */
$$('.qa button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('o');$$('.qa').forEach(x=>{x.classList.remove('o');$('button',x).setAttribute('aria-expanded',false)});if(o){q.classList.add('o');b.setAttribute('aria-expanded',true)}});

/* testimonial rail: drag + arrows */
const rail=$('#rail');let dn=false,sx=0,sl=0,moved=0;
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;moved=0;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add('dr')});
addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-sx;moved=Math.abs(d);rail.scrollLeft=sl-d});
addEventListener('pointerup',()=>{if(!dn)return;dn=false;rail.classList.remove('dr')});
const stepR=d=>rail.scrollBy({left:d*(rail.querySelector('.qc').offsetWidth+16),behavior:'smooth'});$('#rp').onclick=()=>stepR(-1);$('#rn').onclick=()=>stepR(1);

/* bento bits */
const rng=$('#rng'),tr=$('#tr');const sv=()=>{tr.style.setProperty('--v',((rng.value-1)/5*100)+'%');$('#rv').textContent=rng.value};rng.oninput=sv;sv();
const clk=$('#clk');const tick=()=>{const d=new Date();clk.textContent=d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})};tick();setInterval(tick,15000);
$('#news').onsubmit=e=>{e.preventDefault();const f=e.target;f.classList.add('ok');$('button',f).textContent='You’re in ✓';$('input',f).value=''};

/* scroll scenes */
const nav=$('#nav'),stmt=$('#stmt'),stxt=$$('#stxt span'),fls=$$('.fl'),panels=$$('.panel'),pins=panels.map(p=>$('.pin',p)),pimg=panels.map(p=>$('.pin img',p));let tk=false;
const fr=()=>{tk=false;const vh=innerHeight,y=scrollY;
 nav.classList.toggle('s',y>vh*.6);
 hp.style.setProperty('--hs',cl(y/vh).toFixed(3));
 const r=stmt.getBoundingClientRect(),sp=cl(-r.top/(r.height-vh)),grow=cl(sp/.55);
 stmt.style.setProperty('--sp',(1-Math.pow(1-grow,3)).toFixed(4));
 const lit=Math.floor(cl((sp-.25)/.6)*(stxt.length+.01));stxt.forEach((s,i)=>s.classList.toggle('on',i<lit));
 fls.forEach(f=>{f.style.transform=`translate3d(0,${(.5-sp)*vh*+f.dataset.sp}px,0)`;f.style.opacity=cl(1.2-grow*1.1)});
 panels.forEach((p,i)=>{const nx=panels[i+1];const k=nx?cl(1-nx.getBoundingClientRect().top/vh):0;pins[i].style.setProperty('--k',k.toFixed(3));
  const pr=p.getBoundingClientRect();if(pr.top<vh&&pr.bottom>0)pimg[i].style.setProperty('--py',(pr.top/vh*-40).toFixed(1)+'px')})};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(fr)}},{passive:true});addEventListener('resize',fr);fr();
})();
