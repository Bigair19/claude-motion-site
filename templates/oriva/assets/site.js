/* Oriva · shared behaviour: header, saved homes, footer, shutter loader, reveals, helpers */
(()=>{
const D=window.OR,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page||'';D.$=$;D.$$=$$;
D.RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
D.q=k=>new URLSearchParams(location.search).get(k);
D.eur=n=>'€'+Math.round(n).toLocaleString('en-US');
D.short=n=>n>=1e6?'€'+(n/1e6).toFixed(n%1e6?1:0)+'M':'€'+Math.round(n/1e3)+'K';
D.get=id=>D.props.find(p=>p.id===id);
D.HEART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20.5s-7.5-4.4-9.3-9.4C1.6 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.6 3.3 4.5 6.6-1.8 5-9.3 9.4-9.3 9.4z"/></svg>';
D.ARR='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 7h10M8 3l4 4-4 4"/></svg>';
/* saved homes: kept in this browser when it allows it, otherwise for this visit only */
let mem=[];const load=()=>{try{return JSON.parse(localStorage.getItem('oriva_saved')||'[]')}catch(e){return mem}};
const store=a=>{mem=a;try{localStorage.setItem('oriva_saved',JSON.stringify(a))}catch(e){}};
D.saved=()=>load().filter(id=>D.get(id));
D.isSaved=id=>D.saved().includes(id);
D.toggle=id=>{let a=D.saved();a=a.includes(id)?a.filter(x=>x!==id):[...a,id];store(a);D.syncSaved();return a.includes(id)};
D.card=(p,i=0,cls='')=>`<a class="card rv d${i%3} ${cls}" href="property.html?id=${p.id}"><div class="ph"><img src="${p.img[0]}" alt="${p.name}" loading="lazy"><span class="pr">${D.eur(p.price)}</span><button class="heart" data-save="${p.id}" aria-label="Save ${p.name}">${D.HEART}</button>
<div class="tx"><h3>${p.name}</h3><div class="lc">${p.loc}, ${p.country}</div><div class="sp"><span>${p.beds} bedrooms</span><span>${p.baths} baths</span><span>${p.size} m²</span></div></div></div></a>`;
/* header */
const NAV=[['index.html','Home','home'],['properties.html','Properties','properties'],['stories.html','Client stories','stories'],['about.html','About','about'],['contact.html','Contact','contact']];
const h=document.createElement('header');h.className='hdr'+(document.body.dataset.hdr==='lt'?' lt':'');
h.innerHTML=`<div class="in"><a class="logo" href="index.html" aria-label="${D.brand} home">${D.brand.toUpperCase()}</a><nav class="nav" aria-label="Main">${NAV.map(n=>`<a href="${n[0]}"${page===n[2]?' class="cur"':''}>${n[1]}</a>`).join('')}</nav>
<button class="savedb" id="savedb" aria-label="Saved homes">${D.HEART}<span>Saved</span><b id="savedn">0</b></button><a class="btn" href="contact.html?tour=1">Book a tour</a><button class="burg" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div>`;
document.body.prepend(h);
let ly=0;addEventListener('scroll',()=>{const y=scrollY;h.classList.toggle('sc',y>60);h.classList.toggle('hide',y>ly&&y>500);ly=y},{passive:true});
const mn=document.createElement('div');mn.className='mnav';mn.innerHTML=`<nav>${NAV.map((n,i)=>`<a href="${n[0]}" style="transition-delay:${i*.05}s">${n[1]}</a>`).join('')}</nav><div style="opacity:.7">${D.email}<br>${D.phone}</div>`;document.body.appendChild(mn);
h.querySelector('.burg').onclick=()=>{const o=document.documentElement.classList.toggle('mopen');h.querySelector('.burg').setAttribute('aria-expanded',o)};
/* saved drawer */
const dr=document.createElement('aside');dr.className='drawer';dr.setAttribute('aria-label','Saved homes');
dr.innerHTML=`<div class="hd"><h3>Saved homes</h3><button class="x" id="drx" aria-label="Close">✕</button></div><div class="ls" id="drl"></div><div class="ft"><a class="btn" href="contact.html?saved=1">Ask about these homes</a><a class="btn dk" href="properties.html?saved=1">See them on the map</a></div>`;
const sc=document.createElement('div');sc.className='scrim';document.body.append(dr,sc);
const open=o=>{dr.classList.toggle('on',o);sc.classList.toggle('on',o)};
$('#savedb').onclick=()=>open(true);sc.onclick=()=>open(false);$('#drx').onclick=()=>open(false);
D.syncSaved=()=>{const a=D.saved();$('#savedn').textContent=a.length;
 $$('[data-save]').forEach(b=>{const on=a.includes(b.dataset.save);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 $('#drl').innerHTML=a.length?a.map(id=>{const p=D.get(id);return `<div class="it"><a href="property.html?id=${p.id}"><img src="${p.img[0]}" alt=""></a><a href="property.html?id=${p.id}"><b>${p.name}</b><small>${p.loc} · ${D.short(p.price)}</small></a><button class="x" data-save="${p.id}" aria-label="Remove">✕</button></div>`}).join(''):'<p class="empty">Tap the heart on any home to keep it here.</p>'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;e.preventDefault();e.stopPropagation();D.toggle(b.dataset.save);const sb=$('#savedb');sb.classList.remove('bump');void sb.offsetWidth;sb.classList.add('bump')},true);
/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="wrap"><div class="g"><div><a class="logo" href="index.html">${D.brand.toUpperCase()}</a><p>Homes by the Mediterranean and the Atlantic, chosen for their light, their land and their view of the water.</p><a class="btn" href="contact.html?tour=1">Book a tour</a></div>
<div><h4>Navigation</h4><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h4>Contact</h4><ul><li><a href="mailto:${D.email}">${D.email}</a></li><li>${D.phone}</li><li>${D.city}</li></ul></div>
<div><h4>Follow</h4><ul><li><a href="#">Instagram</a></li><li><a href="#">LinkedIn</a></li><li><a href="#">Pinterest</a></li></ul></div></div>
<div class="giant" aria-hidden="true">${D.brand.toUpperCase()}</div><div class="bot"><span>© ${new Date().getFullYear()} ${D.brand}. All rights reserved.</span><nav><a href="about.html">Terms</a><a href="about.html">Privacy</a></nav></div></div>`;
document.body.appendChild(f);
/* shutter loader: dark louvres turn open onto the page */
const first=!sessionStorage.getItem('or_seen');try{sessionStorage.setItem('or_seen','1')}catch(e){}
if(page==='home'&&first&&!D.RM){const s=document.createElement('div');s.className='shut';const N=innerWidth<640?6:12;s.innerHTML=Array.from({length:N},(_,i)=>`<i style="transition-delay:${(.5+Math.abs(i-(N-1)/2)*.05).toFixed(2)}s"></i>`).join('')+`<b>${D.brand.toUpperCase()}</b>`;document.body.appendChild(s);
 setTimeout(()=>s.classList.add('go'),500);setTimeout(()=>{document.documentElement.classList.add('ready');},900);setTimeout(()=>s.remove(),2300)}else document.documentElement.classList.add('ready');
D.reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv:not(.in)').forEach(el=>io.observe(el))};
D.count=root=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,m=el.dataset.n.match(/^([^\d]*)([\d.]+)(.*)$/);if(!m)return;const end=+m[2],dec=(m[2].split('.')[1]||'').length,t0=performance.now();(function f(t){const u=Math.min(1,(t-t0)/1800),v=end*(1-Math.pow(1-u,4));el.textContent=m[1]+v.toFixed(dec)+m[3];if(u<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});root.querySelectorAll('[data-n]').forEach(el=>io.observe(el))};
D.syncSaved();addEventListener('DOMContentLoaded',()=>{D.syncSaved();D.reveal()});
})();
