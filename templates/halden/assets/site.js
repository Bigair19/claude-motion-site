/* Halden One · shared behaviour: header, menu, footer, loader, reveals, helpers */
(()=>{
const D=window.HA,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page||'';D.$=$;D.$$=$$;
D.RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
D.q=k=>new URLSearchParams(location.search).get(k);
D.money=n=>'$'+Math.round(n).toLocaleString('en-US');D.short=n=>n>=1e6?'$'+(n/1e6).toFixed(2).replace(/0$/,'')+'M':'$'+Math.round(n/1e3)+'K';D.type=id=>D.types.find(t=>t.id===id);
D.fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
D.ARR='<svg class="arr" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 11 11 3M5 3h6v6"/></svg>';
D.MARK='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" stroke="currentColor" stroke-width="1.3"/><path d="M1 13.5h22" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 13.5a6.5 6.5 0 0 1 13 0" fill="currentColor"/></svg>';
/* header */
const NAV=[['index.html','Home','home'],['residences.html','Residences','residences'],['building.html','The building','building'],['neighbourhood.html','Neighbourhood','neighbourhood'],['journal.html','Journal','journal']];
const tk=document.createElement('div');tk.className='tick';tk.textContent=`${D.tower}  —  ${D.tag}  ·  Completion Q4 2027`;
const h=document.createElement('header');h.className='hdr';
h.innerHTML=`<div class="in"><a class="logo" href="index.html" aria-label="${D.brand} home">${D.MARK}${D.brand}</a>
<nav class="nav" aria-label="Main"><span class="pl"></span>${NAV.map(n=>`<a href="${n[0]}"${page===n[2]?' class="cur"':''}>${n[1]}</a>`).join('')}</nav>
<a class="btn" href="contact.html">Register interest <i>${D.ARR}</i></a><button class="burg" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div>`;
document.body.prepend(h);document.body.prepend(tk);
const nav=h.querySelector('.nav'),pl=nav.querySelector('.pl');
const plTo=a=>{if(!a){pl.style.opacity=0;return}pl.style.opacity=1;pl.style.left=a.offsetLeft+'px';pl.style.width=a.offsetWidth+'px'};
nav.querySelectorAll('a').forEach(a=>a.addEventListener('pointerenter',()=>{nav.querySelectorAll('a').forEach(x=>x.classList.toggle('cur',x===a));plTo(a)}));
nav.addEventListener('pointerleave',()=>{const c=NAV.findIndex(n=>n[2]===page);nav.querySelectorAll('a').forEach((x,i)=>x.classList.toggle('cur',i===c));plTo(nav.querySelectorAll('a')[c])});
requestAnimationFrame(()=>plTo(nav.querySelector('a.cur')));addEventListener('resize',()=>plTo(nav.querySelector('a.cur')));
addEventListener('scroll',()=>h.classList.toggle('sc',scrollY>40),{passive:true});
const mn=document.createElement('div');mn.className='mnav';mn.innerHTML=`<nav>${[...NAV,['contact.html','Register interest']].map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</nav><div style="color:rgba(255,255,255,.7)">${D.email}<br>${D.phone}</div>`;document.body.appendChild(mn);
h.querySelector('.burg').onclick=()=>{const o=document.documentElement.classList.toggle('mopen');h.querySelector('.burg').setAttribute('aria-expanded',o)};
/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="wrap"><div class="top"><div class="nl"><h3>First to know, <em>first to choose.</em></h3><form id="nl"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn lt">Join the list</button></form><div class="ok" id="nlok"></div></div>
<div><h4>Explore</h4><ul>${NAV.slice(1).map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h4>Sales gallery</h4><ul><li>${D.addr}</li><li>Open daily, 10:00 to 18:00</li><li><a href="contact.html">Book a private visit</a></li></ul></div>
<div><h4>Contact</h4><ul><li><a href="mailto:${D.email}">${D.email}</a></li><li>${D.phone}</li><li><a href="#">Instagram</a></li></ul></div></div>
<div class="giant" aria-hidden="true">${D.tower}</div>
<div class="bot"><span>© ${new Date().getFullYear()} ${D.brand} Development. Images are illustrative.</span><nav><a href="contact.html">Privacy</a><a href="contact.html">Terms</a></nav></div></div>`;
document.body.appendChild(f);
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlok').textContent='You are on the list. Release news will reach you first.';e.target.reset()};
/* loader: the tower is drawn as a blueprint, then the sky folds away */
D.loader=full=>{if(D.RM||!full){document.documentElement.classList.add('ready');return}const l=document.createElement('div');l.className='ld';
 let p='';const x0=520,x1=680,top=120,bot=820,F=32,fh=(bot-top)/F;p+=`M${x0} ${bot}V${top}H${x1}V${bot}`;for(let k=1;k<F;k++){const y=top+k*fh;p+=`M${x0} ${y.toFixed(1)}H${x1}M${x0-14} ${y.toFixed(1)}q${(x1-x0)/2+14} 14 ${x1-x0+28} 0`}p+=`M${x0+20} ${top}V${top-60}M${x1-20} ${top}V${top-40}M300 ${bot}H900`;
 l.innerHTML=`<svg class="bp" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid meet"><path d="${p}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.2" pathLength="1"/></svg><div class="w">${[...D.tower].map((c,i)=>`<span style="transition-delay:${i*.04}s">${c===' '?'&nbsp;':c}</span>`).join('')}</div><div class="n">000</div>`;document.body.appendChild(l);
 requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add('go')));const t0=performance.now(),n=l.querySelector('.n');
 (function c(t){const u=Math.min(1,(t-t0)/1900);n.textContent=String(Math.round(u*32)).padStart(2,'0')+' / 32';if(u<1)requestAnimationFrame(c);else{l.classList.add('out');document.documentElement.classList.add('ready');setTimeout(()=>l.remove(),1300)}})(t0)};
const first=!sessionStorage.getItem('ha_seen');try{sessionStorage.setItem('ha_seen','1')}catch(e){}
D.loader(page==='home'&&first);
D.reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv:not(.in),.wipe:not(.in)').forEach(el=>io.observe(el))};
D.count=(root=document)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,raw=el.dataset.n,m=raw.match(/^([^\d]*)([\d.]+)(.*)$/);if(!m){el.textContent=raw;return}const end=parseFloat(m[2]),dec=(m[2].split('.')[1]||'').length,t0=performance.now();(function f(t){const u=Math.min(1,(t-t0)/1600),v=end*(1-Math.pow(1-u,4));el.textContent=m[1]+v.toFixed(dec)+m[3];if(u<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});root.querySelectorAll('[data-n]').forEach(el=>io.observe(el))};
D.arrows=()=>$$('.btn i:empty').forEach(i=>i.innerHTML=D.ARR);D.arrows();
addEventListener('DOMContentLoaded',()=>{D.arrows();D.reveal()});
})();
