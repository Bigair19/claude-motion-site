/* Wayfern · shared behaviour: header, menu, footer, reveals, smooth scroll, helpers */
/* helpers used by pages */
WF.q=k=>new URLSearchParams(location.search).get(k);
WF.money=n=>'$'+n.toLocaleString('en-US');
WF.fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
WF.fmtShort=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
WF.AR='<span class="ar"><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10 10 2M4 2h6v6"/></svg></span>';
/* elevation profile as an svg path */
WF.prof=(p,w=300,h=46,fill=true)=>{const mx=Math.max(...p),pts=p.map((v,i)=>[i/(p.length-1)*w,h-2-(v/mx)*(h-8)]);let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i],cx=(x0+x1)/2;d+=` C${cx},${y0} ${cx},${y1} ${x1},${y1}`}return {line:d,area:d+` L${w},${h} L0,${h}Z`,max:mx}};
WF.card=(t,i=0)=>{const p=WF.prof(t.prof);return `<a class="tc rv d${i%3}" href="tour.html?id=${t.id}" data-tilt>
<img src="${t.img}" alt="${t.name}" loading="lazy">
<div class="top"><span class="pill glass">${t.country}</span><span class="pill glass">${t.diff}</span></div>
<span class="stamp">${t.code}<br>· ${t.days} days ·</span>
<div class="bt glass"><h3>${t.name}</h3><div class="meta"><span>${t.days} days</span><span>${t.group} people</span></div>
<div class="prof"><svg viewBox="0 0 300 46" preserveAspectRatio="none"><path d="${p.area}" fill="rgba(168,190,156,.28)"/><path d="${p.line}" fill="none" stroke="#DDE8D3" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg></div>
<div class="row"><span>From <b>${WF.money(t.price)}</b></span><span>Explore journey →</span></div></div></a>`};
WF.MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
WF.daysTo=d=>Math.max(0,Math.ceil((new Date(d+'T12:00:00')-new Date())/864e5));
WF.dcard=(d,i=0)=>`<a class="dc rv d${i%3}" href="destination.html?id=${d.id}" data-s="${d.season.join(',')}"><img src="${d.img}" alt="${d.name}" loading="lazy"><div class="tp"><span class="glass insn">In season</span><span class="glass" data-tz="${d.tz}"></span></div><div class="bo"><h3>${d.name}</h3><p>${d.line}</p><div class="ms">${WF.MN.map((m,k)=>`<i class="${d.season.includes(k+1)?'y':''}"></i>`).join('')}</div></div></a>`;
WF.ticket=(t,i=0,date)=>{date=date||t.date;const taken=date===t.date?t.taken:Math.max(1,t.taken-3-i);return `<a class="tk rv d${i%3}" href="plan.html?tour=${t.id}"><div class="a"><img class="th" src="${t.img}" alt="" loading="lazy"><div><span class="cd">${t.code} · ${t.country}</span><h3>${t.name}</h3><div class="mt"><span>${t.days} days</span><span>${t.group} people</span><span>From ${WF.money(t.price)}</span></div></div><div class="when"><b>${WF.fmtShort(date)}</b><span>${new Date(date+'T12:00:00').getFullYear()} · in ${WF.daysTo(date)} days</span></div></div>
<div class="b"><div class="st">${Array.from({length:t.seats},(_,k)=>`<i class="${k<taken?'t':''}"></i>`).join('')}</div><div class="left"><b>${t.seats-taken} seats left</b> of ${t.seats}</div><div class="rs"><span>Reserve a seat</span><span>→</span></div></div></a>`};
WF.clocks=()=>{const f=()=>document.querySelectorAll('[data-tz]').forEach(s=>s.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:s.dataset.tz,hour:'2-digit',minute:'2-digit'})+' local');f();setInterval(f,20000)};
/* month picker shared by home and destinations */
WF.months=(mon,onSet)=>{const ind=document.createElement('span');ind.className='ind';mon.appendChild(ind);WF.MN.forEach((m,i)=>{const b=document.createElement('button');b.textContent=m;b.onclick=()=>set(i+1);mon.appendChild(b)});
 let cur=new Date().getMonth()+1;const set=m=>{cur=m;const bs=[...mon.querySelectorAll('button')];bs.forEach((b,i)=>b.classList.toggle('on',i===m-1));const b=bs[m-1];ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px';mon.scrollTo({left:b.offsetLeft-mon.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});
  document.querySelectorAll('.dc').forEach(c=>{const s=c.dataset.s.split(',').map(Number);c.classList.toggle('off',!s.includes(m));c.querySelectorAll('.ms i').forEach((x,k)=>x.classList.toggle('c',k===m-1))});onSet&&onSet(m)};
 requestAnimationFrame(()=>set(cur));addEventListener('resize',()=>set(cur));return set};
/* gentle 3d tilt for cards */
WF.tilt=()=>{if(!matchMedia('(pointer:fine)').matches)return;document.querySelectorAll('[data-tilt]').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`};c.onpointerleave=()=>c.style.transform=''})};

(()=>{
const D=window.WF,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page||'';
const LOGO='<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M3 25 12 9l5 8 3-4 9 12z" fill="currentColor" opacity=".9"/><path d="M12 9l2.6 4.2" stroke="var(--sa)" stroke-width="2.2" stroke-linecap="round"/><circle cx="23.5" cy="7.5" r="2.5" fill="var(--sa)"/></svg>';
const AR='<span class="ar"><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10 10 2M4 2h6v6"/></svg></span>';
const NAV=[['tours.html','Tours','tours'],['destinations.html','Destinations','dest'],['guides.html','Guides','guides'],['journal.html','Journal','journal'],['about.html','About','about']];
/* header + mobile menu */
const h=document.createElement('header');h.className='hdr';
h.innerHTML=`<a class="logo" href="index.html" aria-label="${D.brand} home">${LOGO}${D.brand}</a>
<nav class="nav glass" aria-label="Main">${NAV.map(n=>`<a href="${n[0]}"${page===n[2]?' class="cur"':''}>${n[1]}</a>`).join('')}</nav>
<a class="btn" href="plan.html">${AR}Plan your trip</a>
<button class="burg" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>`;
document.body.prepend(h);
const mn=document.createElement('div');mn.className='mnav';
mn.innerHTML=`<nav>${[['index.html','Home'],...NAV,['plan.html','Plan your trip']].map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</nav><div style="font-size:14px;opacity:.7">${D.email}<br>${D.phone}</div>`;
document.body.appendChild(mn);
$('.burg').onclick=()=>{const o=document.documentElement.classList.toggle('mopen');$('.burg').setAttribute('aria-expanded',o)};
/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="g">
 <div><div class="tag">Small-group journeys to the quiet corners of the world.</div>
  <form class="glass" id="nl"><input type="email" required placeholder="Your email for trip notes" aria-label="Email"><button class="btn">${AR}Join</button></form><div class="ok" id="nlok"></div></div>
 <div><h4>Explore</h4><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
 <div><h4>Upcoming</h4><ul>${D.tours.slice().sort((a,b)=>a.date<b.date?-1:1).slice(0,4).map(t=>`<li><a href="tour.html?id=${t.id}">${t.name.split(' ').slice(0,2).join(' ')} · ${WF.fmtShort(t.date)}</a></li>`).join('')}</ul></div>
 <div><h4>Get in touch</h4><ul><li><a href="mailto:${D.email}">${D.email}</a></li><li>${D.phone}</li><li>${D.city}</li><li><a href="plan.html">Plan a trip</a></li></ul></div>
</div>
<div class="giant" aria-hidden="true">${D.brand}</div>
<div class="bot"><span>© ${new Date().getFullYear()} ${D.brand}. All rights reserved.</span><nav><a href="about.html">Privacy</a><a href="about.html">Terms</a><a href="about.html">Booking conditions</a></nav></div>`;
document.body.appendChild(f);
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlok').textContent='Thanks, you are on the list.';e.target.reset()};

/* header: solid once scrolled, hides on the way down */
let ly=0;const light=document.body.classList.contains('light');
addEventListener('scroll',()=>{const y=scrollY;h.classList.toggle('on',y>innerHeight*.75||light);h.classList.toggle('hide',y>ly&&y>300&&!document.documentElement.classList.contains('mopen'));ly=y},{passive:true});
h.classList.toggle('on',light);

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
WF.split=el=>{el.classList.add('sw');const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;w.appendChild(i);fr.appendChild(w)});c.replaceWith(fr)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(el);[...el.querySelectorAll('.w>span')].forEach((s,i)=>s.style.transitionDelay=(i*.045)+'s')};
WF.reveal=()=>{$$('[data-split]').forEach(el=>{if(!el.classList.contains('sw'))WF.split(el);io.observe(el)});$$('.rv:not(.in)').forEach(el=>io.observe(el))};
addEventListener('DOMContentLoaded',()=>WF.reveal());

/* smooth wheel scrolling on desktop */
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 let ty=scrollY,cy=scrollY,run=false;
 addEventListener('wheel',e=>{if(e.ctrlKey||e.target.closest('[data-noscroll]'))return;e.preventDefault();ty=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,ty+e.deltaY*(e.deltaMode?40:1)));if(!run){run=true;cy=scrollY;requestAnimationFrame(step)}},{passive:false});
 const step=()=>{cy+=(ty-cy)*.11;if(Math.abs(ty-cy)<.5){cy=ty;run=false}scrollTo(0,cy);if(run)requestAnimationFrame(step)};
 addEventListener('scroll',()=>{if(!run)ty=scrollY},{passive:true});
}
})();

