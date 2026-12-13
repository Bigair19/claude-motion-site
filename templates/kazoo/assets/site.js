/* Kazoo · shared behaviour: chrome (mark, menu, clock), footer, cursor, reveals, FAQ, smooth scroll */
(()=>{
const D=window.KZ,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const COARSE=matchMedia('(pointer: coarse)').matches,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const page=document.body.dataset.page||'';
const MARK='<svg viewBox="0 0 26 30" fill="currentColor"><path d="M2 2h5.6v13.2L17.4 2h6.8l-9.6 11.8L25 28h-7l-7.6-10.6-2.8 3.4V28H2z"/></svg>';
window.KMARK=MARK;

/* chrome */
const NAV=[['index.html','Home','home'],['works.html','Works','works'],['about.html','About','about'],['journal.html','Journal','journal'],['contact.html','Contact','contact']];
document.body.insertAdjacentHTML('afterbegin',`<a href="index.html" class="mark" aria-label="Kazoo home">${MARK}</a><button class="plus" aria-label="Menu"><i></i><i></i></button>
<div class="menu" aria-hidden="true"><nav>${NAV.map(([h,t,k],i)=>`<a href="${h}" class="${page===k?'cur':''}"><span>( _0${i+1} )</span>${t}</a>`).join('')}</nav>
<div class="bot"><a href="mailto:hello@kazoo.example">hello@kazoo.example</a><div class="mono"><a href="#">BE</a>/<a href="#">DR</a>/<a href="#">IG</a></div></div></div>`);
$('.plus').onclick=()=>{const o=document.body.classList.toggle('menu-open');$('.menu').setAttribute('aria-hidden',!o)};
addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu-open')});

/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="top"><div><p class="say">We’d love to hear from you — <span>whether you have a project in mind, or just want to say hi.</span></p><a class="mail" href="mailto:hello@kazoo.example">hello@kazoo.example</a></div>
<form data-thanks><h3>Join our newsletter</h3><p class="mono" style="text-transform:none">A weekly dose of design ideas from the studio.</p><input placeholder="Name" aria-label="Name" autocomplete="name"><input type="email" required placeholder="Email" aria-label="Email" autocomplete="email"><button class="btn">SEND</button></form></div>
<div class="bot"><nav>${NAV.slice(1).map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav><span class="mono">( ©26 Kazoo® )</span></div>
<div class="giant">${[...'Kazoo'].map(c=>`<span>${c}</span>`).join('')}<sup>®</sup></div>`;
document.body.appendChild(f);
$$('.giant span',f).forEach((s,i)=>s.style.transitionDelay=i*.06+'s');
document.addEventListener('submit',e=>{if(e.target.matches('[data-thanks]')){e.preventDefault();const b=e.target.querySelector('.btn');b.textContent=e.target.dataset.done||'THANK YOU — TALK SOON';e.target.querySelectorAll('input,textarea').forEach(i=>i.value='')}});

/* local clock (Rotterdam) */
const ck=document.createElement('div');ck.className='clock';document.body.appendChild(ck);
const tick=()=>{const t=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Amsterdam'}));ck.textContent=`( ${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')} RTM )`};tick();setInterval(tick,20000);
if(page!=='home')ck.classList.add('hide');

/* cursor label */
const cu=document.createElement('div');cu.className='cursor';document.body.appendChild(cu);let cx=0,cy=0,tx=0,ty=0;
if(!COARSE){document.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const t=e.target.closest&&e.target.closest('[data-cur]');cu.classList.toggle('on',!!t);if(t)cu.textContent=t.dataset.cur});addEventListener('scroll',()=>cu.classList.remove('on'),{passive:true})}

/* split text for blur-in words */
window.KSPLIT=el=>{const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))fr.appendChild(document.createTextNode(t));else{const s=document.createElement('span');s.className='w';s.textContent=t;fr.appendChild(s)}});c.replaceWith(fr)}else if(c.nodeType===1&&!c.classList.contains('w'))walk(c)});walk(el);$$('.w',el).forEach((w,i)=>w.style.transitionDelay=i*.035+'s')};
$$('.bw').forEach(KSPLIT);

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
window.KREVEAL=()=>$$('.rv:not(.in),.bw:not(.in),.giant:not(.in)').forEach(el=>io.observe(el));KREVEAL();

/* count-ups */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now();(function g(n){const k=Math.min(1,(n-t0)/1700),v=1-Math.pow(1-k,4);el.textContent=Math.round(to*v);if(k<1)requestAnimationFrame(g)})(t0)}),{threshold:.5});
$$('[data-to]').forEach(el=>co.observe(el));

/* FAQ */
window.KFAQ=(el)=>{el.innerHTML=D.faq.map(([q,a],i)=>`<div class="qa${i?'':' open'}"><button>${q}<i>+</i></button><div class="a"><div><p>${a}</p></div></div></div>`).join('')};
document.addEventListener('click',e=>{const b=e.target.closest('.qa>button');if(!b)return;const q=b.parentElement,o=q.classList.contains('open');$$('.qa',q.parentElement).forEach(x=>x.classList.remove('open'));if(!o)q.classList.add('open')});

/* card renderers */
window.KCARD=(p,i=0)=>`<a class="pc rv d${i%2}" href="project.html?p=${p.id}" data-cur="View"><div class="im"><img src="${p.img}" alt="${p.name} project" loading="lazy"><span class="tag mono">${p.cat}</span></div><div class="cap mono"><span>${p.name}®</span><span>_${p.date}</span></div></a>`;
window.KPOST=(p,i=0)=>`<a class="bc rv d${i}" href="post.html?p=${p.id}" data-cur="Read"><div class="im"><img src="${p.img}" alt="" loading="lazy"></div><div class="bd"><span class="mono" style="color:var(--mu)">${p.date}</span><h3>${p.title}</h3></div></a>`;

/* smooth wheel */
let sy=scrollY,ty2=scrollY;const ss=!COARSE&&!RM;
if(ss){addEventListener('wheel',e=>{if(e.ctrlKey||document.body.classList.contains('menu-open')||e.target.closest('[data-noscroll]'))return;e.preventDefault();ty2=Math.max(0,Math.min(ty2+e.deltaY,document.documentElement.scrollHeight-innerHeight))},{passive:false});
 addEventListener('scroll',()=>{if(Math.abs(scrollY-sy)>2)sy=ty2=scrollY},{passive:true})}
const ticks=[];window.KTICK=fn=>ticks.push(fn);
(function loop(){if(ss&&Math.abs(ty2-sy)>.5){sy+=(ty2-sy)*.11;scrollTo(0,sy)}cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cu.style.left=cx+'px';cu.style.top=cy+'px';ticks.forEach(fn=>fn());requestAnimationFrame(loop)})();
window.KQ=k=>new URLSearchParams(location.search).get(k);
})();
