/* Solenne · shared behaviour: header, menu, footer, loader, reveals, helpers */
(()=>{
const D=window.SO,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page||'';D.$=$;D.$$=$$;
D.RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
D.q=k=>new URLSearchParams(location.search).get(k);
D.money=n=>'$'+Math.round(n).toLocaleString('en-US');
D.city=id=>D.cities.find(c=>c.id===id)||D.cities[0];
D.fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
D.ARR='<svg class="arr" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 11 11 3M5 3h6v6"/></svg>';
D.MARK='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" stroke="currentColor" stroke-width="1.3"/><path d="M1 13.5h22" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 13.5a6.5 6.5 0 0 1 13 0" fill="currentColor"/></svg>';
D.pcard=(p,i=0)=>{const c=D.city(p.city);return `<a class="pcard rv d${i%3}" href="property.html?id=${p.id}"><div class="ph"><img src="${p.img[0]}" alt="${p.name}" loading="lazy"><span class="st">${p.status}</span><span class="go">${D.ARR}</span></div>
<div class="meta"><div><h3>${p.name}</h3><div class="loc">${p.area}, ${c.name}</div></div><div class="pr">${D.money(p.price)}</div></div><div class="sp"><span>${p.beds} bed</span><span>${p.baths} bath</span><span>${p.int} m²</span></div></a>`};
/* sun position: elevation and progress through the day, from latitude, longitude and the current time */
D.sun=(lat,lon,now=new Date())=>{const R=Math.PI/180,start=Date.UTC(now.getUTCFullYear(),0,0),n=(now-start)/864e5,g=2*Math.PI/365*(n-1);
 const dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
 const eot=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
 const utcMin=now.getUTCHours()*60+now.getUTCMinutes()+now.getUTCSeconds()/60,st=utcMin+eot+4*lon,ha=(st/4-180)*R,la=lat*R;
 const el=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha))/R;
 const h0=Math.acos(Math.max(-1,Math.min(1,(Math.cos(90.833*R)-Math.sin(la)*Math.sin(dec))/(Math.cos(la)*Math.cos(dec)))))/R;
 const rise=720-4*(lon+h0)-eot,set=720-4*(lon-h0)-eot;let u=(utcMin-rise)/(set-rise);if(set<rise)u=((utcMin-rise+1440)%1440)/((set-rise+1440)%1440);
 const fm=m=>{m=((m%1440)+1440)%1440;return m};return {el,u,rise:fm(rise),set:fm(set)}};
D.utcToLocal=(min,tz)=>{const d=new Date();d.setUTCHours(0,0,0,0);d.setUTCMinutes(min);return d.toLocaleTimeString('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit'})};
/* header */
const NAV=[['index.html','Home','home'],['properties.html','Properties','properties'],['developments.html','Developments','developments'],['locations.html','Locations','locations'],['journal.html','Journal','journal'],['about.html','About','about']];
const tk=document.createElement('div');tk.className='tick';tk.textContent=`${D.brand}  —  Luxury residences & property development`;
const h=document.createElement('header');h.className='hdr';
h.innerHTML=`<div class="in"><a class="logo" href="index.html" aria-label="${D.brand} home">${D.MARK}${D.brand}</a>
<nav class="nav" aria-label="Main"><span class="pl"></span>${NAV.map(n=>`<a href="${n[0]}"${page===n[2]?' class="cur"':''}>${n[1]}</a>`).join('')}</nav>
<a class="btn" href="contact.html">Contact <i>${D.ARR}</i></a><button class="burg" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div>`;
document.body.prepend(h);document.body.prepend(tk);
const nav=h.querySelector('.nav'),pl=nav.querySelector('.pl');
const plTo=a=>{if(!a){pl.style.opacity=0;return}pl.style.opacity=1;pl.style.left=a.offsetLeft+'px';pl.style.width=a.offsetWidth+'px'};
nav.querySelectorAll('a').forEach(a=>a.addEventListener('pointerenter',()=>{nav.querySelectorAll('a').forEach(x=>x.classList.toggle('cur',x===a));plTo(a)}));
nav.addEventListener('pointerleave',()=>{const c=NAV.findIndex(n=>n[2]===page);nav.querySelectorAll('a').forEach((x,i)=>x.classList.toggle('cur',i===c));plTo(nav.querySelectorAll('a')[c])});
requestAnimationFrame(()=>plTo(nav.querySelector('a.cur')));addEventListener('resize',()=>plTo(nav.querySelector('a.cur')));
addEventListener('scroll',()=>h.classList.toggle('sc',scrollY>40),{passive:true});
const mn=document.createElement('div');mn.className='mnav';mn.innerHTML=`<nav>${[...NAV,['contact.html','Contact']].map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</nav><div class="mut" style="color:rgba(255,255,255,.7)">${D.email}<br>${D.phone}</div>`;document.body.appendChild(mn);
h.querySelector('.burg').onclick=()=>{const o=document.documentElement.classList.toggle('mopen');h.querySelector('.burg').setAttribute('aria-expanded',o)};
/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="wrap"><div class="top"><div class="nl"><h3>Private listings, <em>first.</em></h3><form id="nl"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn lt">Subscribe</button></form><div class="ok" id="nlok"></div></div>
<div><h4>Explore</h4><ul>${NAV.slice(1,5).map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h4>Company</h4><ul><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li><li><a href="about.html#team">Advisors</a></li><li><a href="journal.html">Press</a></li></ul></div>
<div><h4>Offices</h4><ul>${D.offices.map(o=>`<li>${o[0]} — ${o[1]}</li>`).join('')}</ul></div></div>
<div class="giant" aria-hidden="true">${D.brand}</div>
<div class="bot"><span>© ${new Date().getFullYear()} ${D.brand} Residences &amp; Development</span><nav><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="about.html">Privacy</a><a href="about.html">Terms</a></nav></div></div>`;
document.body.appendChild(f);
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlok').textContent='Thank you. New homes will reach you first.';e.target.reset()};
/* loader: dawn over the name, then the sky folds away */
D.loader=full=>{if(D.RM||!full){document.documentElement.classList.add('ready');return}const l=document.createElement('div');l.className='ld';l.innerHTML=`<div class="hz"></div><div class="w">${[...D.brand].map((c,i)=>`<span style="transition-delay:${i*.05}s">${c}</span>`).join('')}</div><div class="n">000</div>`;document.body.appendChild(l);
 requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add('go')));const t0=performance.now(),n=l.querySelector('.n');
 (function c(t){const u=Math.min(1,(t-t0)/1500);n.textContent=String(Math.round(u*100)).padStart(3,'0');if(u<1)requestAnimationFrame(c);else{l.classList.add('out');document.documentElement.classList.add('ready');setTimeout(()=>l.remove(),1300)}})(t0)};
const first=!sessionStorage.getItem('so_seen');try{sessionStorage.setItem('so_seen','1')}catch(e){}
D.loader(page==='home'&&first);
D.reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv:not(.in),.wipe:not(.in)').forEach(el=>io.observe(el))};
D.count=(root=document)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,raw=el.dataset.n,m=raw.match(/^([^\d]*)([\d.]+)(.*)$/);if(!m){el.textContent=raw;return}const end=parseFloat(m[2]),dec=(m[2].split('.')[1]||'').length,t0=performance.now();(function f(t){const u=Math.min(1,(t-t0)/1600),v=end*(1-Math.pow(1-u,4));el.textContent=m[1]+v.toFixed(dec)+m[3];if(u<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});root.querySelectorAll('[data-n]').forEach(el=>io.observe(el))};
D.arrows=()=>$$('.btn i:empty').forEach(i=>i.innerHTML=D.ARR);D.arrows();
addEventListener('DOMContentLoaded',()=>{D.arrows();D.reveal()});
})();
