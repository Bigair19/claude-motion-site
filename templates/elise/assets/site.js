/* Elise Marchetti · shared behaviour: header, glass dock, footer, liquid glass, cursor, reveals, FAQ, smooth scroll */
(()=>{
const D=window.EM,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const COARSE=matchMedia('(pointer: coarse)').matches,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const page=document.body.dataset.page||'';
const AR='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7M8 7h9v9"/></svg>';
window.EAR=AR;
const NAV=[['index.html','Home','home'],['portfolio.html','Portfolio','portfolio'],['journal.html','Journal','journal'],['about.html','About me','about'],['contact.html','Contact','contact']];

/* liquid-glass refraction map (used where the browser supports SVG backdrop filters) */
(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),im=x.createImageData(128,128),d=im.data;
 for(let j=0;j<128;j++)for(let i=0;i<128;i++){const u=i/127*2-1,v=j/127*2-1;const ex=Math.pow(Math.abs(u),4),ey=Math.pow(Math.abs(v),4);const k=(j*128+i)*4;d[k]=128-Math.sign(u)*ex*110;d[k+1]=128-Math.sign(v)*ey*110;d[k+2]=128;d[k+3]=255}
 x.putImageData(im,0,0);
 document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lgref" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`)})();
const CHROMIUM=!!(navigator.userAgentData&&navigator.userAgentData.brands&&navigator.userAgentData.brands.some(b=>/Chromium/.test(b.brand)));
window.EGLASS=()=>{$$('.lg:not([data-g])').forEach(el=>{el.dataset.g=1;if(CHROMIUM&&el.dataset.refract!==undefined)el.classList.add('lgx');
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})})};

/* header */
const h=document.createElement('header');h.className='hdr';
h.innerHTML=`<a href="index.html" class="nm">Elise Marchetti</a><div class="hx">Photographer<small>(Based in Copenhagen)</small></div><div class="hx"><a href="tel:+4500000000">+45 00 00 00 00</a><small><a href="mailto:hello@elise.example">hello@elise.example</a></small></div><div class="hx"><a href="#">Instagram ↗</a></div><button class="mbtn lg dk" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h16M4 15h16"/></svg></button>`;
document.body.prepend(h);
if(document.body.hasAttribute('data-light'))h.style.color='var(--ink)';
const mn=document.createElement('nav');mn.className='mnav';mn.innerHTML=NAV.map(([u,t])=>`<a href="${u}">${t}</a>`).join('');h.after(mn);
$('.mbtn').onclick=()=>document.body.classList.toggle('mo');
/* floating liquid-glass dock */
const dk=document.createElement('nav');dk.className='dock lg lt';dk.setAttribute('aria-label','Main');
dk.innerHTML=`<span class="blob"></span>${NAV.slice(0,4).map(([u,t,k])=>`<a href="${u}" class="${page===k?'cur':''}" data-k="${k}">${t}</a>`).join('')}<a href="contact.html" class="bk">Book a shoot</a>`;
document.body.appendChild(dk);
const blob=$('.blob',dk);let curA=$('a.cur',dk);
const place=a=>{if(!a){blob.style.width='0px';return}blob.style.left=a.offsetLeft+'px';blob.style.width=a.offsetWidth+'px'};
dk.addEventListener('pointerover',e=>{const a=e.target.closest('a[data-k]');if(a){place(a);$$('a[data-k]',dk).forEach(x=>x.classList.toggle('cur',x===a))}});
dk.addEventListener('pointerleave',()=>{place(curA);$$('a[data-k]',dk).forEach(x=>x.classList.toggle('cur',x===curA))});
setTimeout(()=>place(curA),60);

/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<img src="img/foot.webp" alt="" loading="lazy"><div class="grid-l"><i></i><i></i><i></i><i></i><i></i></div><div class="corners"><i></i><i></i><i></i><i></i></div>
<div class="ct"><h2 class="ln">Ready to keep the moments that matter most?</h2><div class="row"><a class="lg dk" data-refract href="tel:+4500000000">+45 00 00 00 00</a><a class="lg dk" data-refract href="mailto:hello@elise.example">hello@elise.example</a><a href="contact.html" style="background:#fff;color:var(--ink)">Let’s talk ${AR}</a></div></div>
<div><div class="bot"><div class="big">Elise<br><span class="ser">Marchetti.</span></div><nav>${NAV.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}<a href="#">Instagram ↗</a></nav></div>
<div class="base"><span>© 2026 All rights reserved.</span><span>Copenhagen · Available worldwide</span></div></div>`;
document.body.appendChild(f);

/* cursor bubble (liquid glass) */
const cu=document.createElement('div');cu.className='cursor lg dk';document.body.appendChild(cu);let cx=0,cy=0,tx=0,ty=0;
if(!COARSE){document.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const t=e.target.closest&&e.target.closest('[data-cur]');cu.classList.toggle('on',!!t);if(t)cu.textContent=t.dataset.cur});addEventListener('scroll',()=>cu.classList.remove('on'),{passive:true})}

/* split lines into masked words */
window.ESPLIT=el=>{if(el.dataset.sp)return;el.dataset.sp=1;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))fr.appendChild(document.createTextNode(t));else{const w=document.createElement('span');w.className='w';w.innerHTML='<span></span>';w.firstChild.textContent=t;fr.appendChild(w)}});c.replaceWith(fr)}else if(c.nodeType===1&&c.tagName!=='BR'&&!c.classList.contains('w'))walk(c)});walk(el);$$('.w>span',el).forEach((s,i)=>s.style.transitionDelay=(i*.045)+'s')};
$$('.ln').forEach(ESPLIT);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
window.EREVEAL=()=>{$$('.ln').forEach(ESPLIT);$$('.rv:not(.in),.ln:not(.in),.focus:not(.in),.dev:not(.in)').forEach(el=>io.observe(el));EGLASS()};EREVEAL();

/* count-ups (thin spaces for thousands) */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now();(function g(n){const k=Math.min(1,(n-t0)/1800),v=1-Math.pow(1-k,4);el.textContent=Math.round(to*v).toLocaleString('en-US').replace(/,/g,' ');if(k<1)requestAnimationFrame(g)})(t0)}),{threshold:.5});
$$('[data-to]').forEach(el=>co.observe(el));

/* FAQ */
window.EFAQ=el=>{el.innerHTML=D.faq.map(([q,a],i)=>`<div class="qa${i?'':' open'}"><button>${q}<i></i></button><div class="a"><div><p>${a}</p></div></div></div>`).join('')};
document.addEventListener('click',e=>{const b=e.target.closest('.qa>button');if(!b)return;const q=b.parentElement,o=q.classList.contains('open');$$('.qa',q.parentElement).forEach(x=>x.classList.remove('open'));if(!o)q.classList.add('open')});
document.addEventListener('submit',e=>{const fm=e.target;if(!fm.matches('[data-thanks]'))return;e.preventDefault();const b=fm.querySelector('button[type=submit],button:not([type])');if(b)b.textContent=fm.dataset.done||'Sent. Talk soon';fm.querySelectorAll('input,textarea').forEach(i=>i.value='')});

/* card */
window.ECARD=(p,i=0)=>`<a class="pc rv d${i%2}" href="project.html?p=${p.id}" data-cur="View"><div class="im"><img class="dev" src="${p.img}" alt="${p.title}" loading="lazy"><div class="corners"><i></i><i></i><i></i><i></i></div><span class="af"></span></div><div class="cap"><div><h3>${p.title}</h3><small>${p.cat}</small></div><small>${p.date}</small></div></a>`;

/* smooth wheel + shared ticker */
let sy=scrollY,ty2=scrollY;const ss=!COARSE&&!RM;
if(ss){addEventListener('wheel',e=>{if(e.ctrlKey||document.body.classList.contains('mo')||e.target.closest('[data-noscroll]'))return;e.preventDefault();ty2=Math.max(0,Math.min(ty2+e.deltaY,document.documentElement.scrollHeight-innerHeight))},{passive:false});
 addEventListener('scroll',()=>{if(Math.abs(scrollY-sy)>2)sy=ty2=scrollY},{passive:true})}
const ticks=[];window.ETICK=fn=>ticks.push(fn);let lastY=0;
(function loop(){if(ss&&Math.abs(ty2-sy)>.5){sy+=(ty2-sy)*.11;scrollTo(0,sy)}
  const y=scrollY;dk.classList.toggle('on',y>innerHeight*.5||document.body.dataset.dock==='always');h.classList.toggle('hide',y>120);lastY=y;
  cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cu.style.left=cx+'px';cu.style.top=cy+'px';ticks.forEach(fn=>fn());requestAnimationFrame(loop)})();
window.EQ=k=>new URLSearchParams(location.search).get(k);
})();
