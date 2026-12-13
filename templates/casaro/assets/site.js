/* Casaro · shared behaviour: header, footer, inquiry block, cards, reveals, counters, FAQ, smooth scroll, shortlist */
(()=>{
const D=window.CASARO,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const COARSE=matchMedia('(pointer: coarse)').matches,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const page=document.body.dataset.page||'';
const H=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const LOGO=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6 2.5 9.4v2.2l1.9-1.3V21h5.4v-6.2h4.4V21h5.4V10.3l1.9 1.3V9.4z"/></svg>`;
const ICON={pin:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-6.1-7-11.3A7 7 0 0 1 19 9.7C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.4"/></svg>',
 area:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.5h17M9.5 9.5v11"/></svg>',
 bed:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 18V7M3 14h18v4M21 14v-2.5A3.5 3.5 0 0 0 17.5 8H11v6"/><circle cx="7" cy="11" r="1.8"/></svg>',
 bath:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 3.6-1.2M7 19l-1 2M17 19l1 2"/></svg>',
 heart:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
 ar:'<svg class="ar" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
window.CICON=ICON;

/* shortlist (saved homes, kept per browser) */
const SK='casaro-saved';
const saved=()=>{try{return JSON.parse(localStorage.getItem(SK)||'[]')}catch(e){return[]}};
const setSaved=a=>{try{localStorage.setItem(SK,JSON.stringify(a))}catch(e){};$$('.svc').forEach(n=>{n.textContent=a.length;n.parentElement.classList.toggle('has',a.length>0)});$$('[data-save]').forEach(b=>b.classList.toggle('on',a.includes(b.dataset.save)))};
window.CSAVED=saved;

/* header */
const NAV=[['listings.html','Listings','listings'],['about.html','About Us','about'],['journal.html','Journal','journal'],['contact.html','Contacts','contact']];
const hdr=document.createElement('header');hdr.className='hdr'+(document.body.hasAttribute('data-dark')?' on-dark':'');
hdr.innerHTML=`<div class="wrap"><a href="index.html" class="logo">${LOGO}Casaro</a><nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${page===k?'cur':''}"><span>${t}</span><span>${t}</span></a>`).join('')}</nav>
<div style="display:flex;gap:8px;align-items:center"><a href="listings.html?saved=1" class="savedpill" aria-label="Saved homes">${ICON.heart}<b class="svc">0</b></a><a href="contact.html" class="btn dark">Work with us</a><button class="burger" aria-label="Menu"><i></i><i></i></button></div></div>`;
document.body.prepend(hdr);
const mn=document.createElement('div');mn.className='mnav';mn.innerHTML=NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')+'<a href="listings.html?saved=1">Saved homes</a><a href="contact.html" class="btn dark">Work with us</a>';
hdr.after(mn);
$('.burger',hdr).onclick=()=>document.body.classList.toggle('mo');
let lastY=0;function hdrTick(){const y=scrollY;hdr.classList.toggle('solid',y>40);hdr.classList.toggle('hide',y>600&&y>lastY+2&&!document.body.classList.contains('mo'));if(y<lastY-2||y<600)hdr.classList.remove('hide');lastY=y}
const st=document.createElement('style');st.textContent=`.savedpill{position:relative;display:grid;place-items:center;width:42px;height:42px;border-radius:10px;background:rgba(255,255,255,.7);color:var(--ink);box-shadow:0 1px 0 var(--ln);transition:transform .35s var(--e)}.savedpill:hover{transform:translateY(-1px)}.savedpill b{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--co);color:#fff;font:600 10px/18px var(--b);text-align:center;transform:scale(0);transition:transform .4s var(--e)}.savedpill.has b{transform:scale(1)}.savedpill.has svg{fill:var(--co);stroke:var(--co)}.savedpill.bump{animation:bump .5s var(--e)}@keyframes bump{40%{transform:scale(1.18)}}
.sv{position:absolute;top:10px;left:10px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.85);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:var(--ink);transition:transform .35s var(--e),background .3s;z-index:2}.sv:hover{transform:scale(1.08)}.sv.on svg{fill:var(--co);stroke:var(--co)}.sv.pop{animation:bump .5s var(--e)}
@media(max-width:760px){.savedpill{width:44px;height:44px}}`;document.head.appendChild(st);

/* listing card */
window.CCARD=(l,i=0)=>{const c=D.locations.find(x=>x.id===l.city);const imgs=[l.img,...l.gallery.slice(0,2)];
 return `<a class="lcard rv d${i%3}" href="listing.html?id=${l.id}" data-imgs="${imgs.join(',')}" data-view>
  <div class="im"><img src="${l.img}" alt="${H(l.title)}" loading="lazy"><button class="sv" data-save="${l.id}" aria-label="Save this home">${ICON.heart}</button><div class="chips"><span class="chip t">${l.type}</span><span class="chip">${l.deal}</span></div><div class="peek">${imgs.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</div></div>
  <div class="bd"><h3>${H(l.title)}</h3><div class="loc">${ICON.pin}${c.name}</div>
  <div class="meta"><span>${ICON.area}${l.area}</span><span>${ICON.bed}${l.beds}</span><span>${ICON.bath}${l.baths}</span><b>${l.price}${l.per?` <small>/${l.per}</small>`:''}</b></div></div></a>`};

/* card hover: step through photos with the cursor position */
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.lcard');if(!c||COARSE)return;const imgs=c.dataset.imgs.split(','),r=c.getBoundingClientRect(),k=Math.min(imgs.length-1,Math.floor((e.clientX-r.left)/r.width*imgs.length));if(c._k===k)return;c._k=k;const im=$('.im img',c);im.src=imgs[k];$$('.peek i',c).forEach((d,j)=>d.classList.toggle('on',j===k))});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.lcard');if(!c||c.contains(e.relatedTarget))return;const imgs=c.dataset.imgs.split(',');c._k=0;$('.im img',c).src=imgs[0];$$('.peek i',c).forEach((d,j)=>d.classList.toggle('on',j===0))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;e.preventDefault();e.stopPropagation();const a=saved(),id=b.dataset.save,i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);setSaved(a);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');const sp=$('.savedpill');sp.classList.remove('bump');void sp.offsetWidth;sp.classList.add('bump');document.dispatchEvent(new Event('saved'))},true);

/* glass "View" cursor */
const cv=document.createElement('div');cv.className='cursor-view';cv.textContent='View';document.body.appendChild(cv);
let cx=0,cy=0,tx=0,ty=0;
if(!COARSE){addEventListener('scroll',()=>cv.classList.remove('on'),{passive:true});document.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const t=e.target.closest&&e.target.closest('[data-view]');const onBtn=e.target.closest&&e.target.closest('.sv');cv.classList.toggle('on',!!t&&!onBtn);if(t&&t.dataset.view)cv.textContent=t.dataset.view;else if(t)cv.textContent='View'})}

/* inquiry block */
$$('[data-inquiry]').forEach(el=>{el.className='inq';el.innerHTML=`<img src="img/bg-contact.webp" alt="" loading="lazy"><div class="wrap"><div class="shead"><span class="eyebrow" style="color:#fff">Message</span><h2 class="h2 wl">Property inquiry</h2></div>
<div class="form rv"><div class="side"><img src="img/l1.webp" alt="" loading="lazy"><h3>Discover<br><span class="ser">your next</span><br>address</h3></div>
<form><p>Tell us what you are looking for, and we will come back with homes worth seeing.</p>
<label class="fld"><span>Name</span><input required name="name" placeholder="Anna Keller" autocomplete="name"></label>
<label class="fld"><span>Email</span><input required type="email" name="email" placeholder="anna@example.com" autocomplete="email"></label>
<label class="fld"><span>Phone</span><input name="phone" placeholder="+44 20 0000 0000" autocomplete="tel"></label>
<label class="fld"><span>Message</span><textarea name="msg" placeholder="A three-bedroom home near the sea, from spring"></textarea></label>
<button class="btn dark">Send inquiry ${ICON.ar}</button></form></div>
<div class="big-line wl">Let’s find <span class="ser">your perfect</span> home</div></div>`});
document.addEventListener('submit',e=>{const f=e.target;if(f.matches('.form form,[data-go-thanks]')){e.preventDefault();location.href='thank-you.html'}});

/* footer */
const ft=document.createElement('footer');ft.className='ftr';
ft.innerHTML=`<div class="ghost">home</div><div class="wrap"><div class="cols">
<div class="links"><a href="listings.html">Listings</a><a href="listing.html?id=casa-coral">Listing page</a><a href="location.html?c=marbella">Location page</a><a href="about.html">About Us</a><a href="team.html">Team</a><a href="agent.html?a=lucas">Agent</a><a href="journal.html">Journal</a><a href="post.html?p=choosing-a-neighbourhood">Article</a><a href="contact.html">Contacts</a><a href="legal.html?d=terms">Terms</a><a href="legal.html?d=privacy">Privacy</a><a href="thank-you.html">Thank you</a><a href="404.html">404</a></div>
<div><p>Avenida del Mar 18, Office 3<br>29602 Marbella, Spain</p><p style="margin-top:18px">Mon – Fri · 9:00 – 18:00</p><div class="soc"><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">YouTube</a></div></div>
<div><h4>Get listing updates</h4><form class="sub" data-go-thanks><input type="email" required placeholder="Your email" aria-label="Email"><button>Subscribe</button></form><div class="ct"><div>Phone<b>+34 600 000 100</b></div><div>Email<b>hello@casaro.example</b></div></div></div>
</div><div class="base"><a href="index.html" class="logo">${LOGO}Casaro</a><span>© 2026 Casaro. All rights reserved.</span></div></div>`;
document.body.appendChild(ft);

/* reveals: word lines + fades */
$$('.wl').forEach(el=>{if(el.dataset.split)return;el.dataset.split=1;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}const w=document.createElement('span');w.className='w';w.innerHTML=`<span>${H(t)}</span>`;f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(el);
  $$('.w>span',el).forEach((s,i)=>s.style.transitionDelay=(i*.05)+'s')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
window.CREVEAL=()=>$$('.rv:not(.in),.wl:not(.in)').forEach(el=>io.observe(el));CREVEAL();

/* count-ups */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now(),d=1600;(function f(n){const k=Math.min(1,(n-t0)/d),v=1-Math.pow(1-k,4);el.textContent=Math.round(to*v);if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.4});
$$('[data-to]').forEach(el=>co.observe(el));

/* FAQ */
document.addEventListener('click',e=>{const b=e.target.closest('.qa>button');if(!b)return;const q=b.parentElement,open=q.classList.contains('open');$$('.qa',q.parentElement).forEach(x=>x.classList.remove('open'));if(!open)q.classList.add('open')});

/* smooth wheel scrolling (desktop) */
let sy=scrollY,ty2=scrollY;const ss=!COARSE&&!RM;
if(ss){addEventListener('wheel',e=>{if(e.ctrlKey||document.body.classList.contains('mo')||e.target.closest('[data-noscroll]'))return;e.preventDefault();ty2=Math.max(0,Math.min(ty2+e.deltaY,document.documentElement.scrollHeight-innerHeight))},{passive:false});
 addEventListener('scroll',()=>{if(Math.abs(scrollY-sy)>2)sy=ty2=scrollY},{passive:true})}
const ticks=[];window.CTICK=f=>ticks.push(f);
(function loop(){if(ss&&Math.abs(ty2-sy)>.5){sy+=(ty2-sy)*.12;scrollTo(0,sy)}hdrTick();cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cv.style.left=cx+'px';cv.style.top=cy+'px';ticks.forEach(f=>f());requestAnimationFrame(loop)})();
setSaved(saved());
window.CQ=k=>new URLSearchParams(location.search).get(k);
})();
