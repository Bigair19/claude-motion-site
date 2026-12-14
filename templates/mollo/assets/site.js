/* Mollo · shared behaviour: header, order tray, footer, reveals, smooth scroll and helpers */
(()=>{
const D=window.ML,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page||'';
ML.$=$;ML.$$=$$;
ML.money=n=>'$'+n.toFixed(2);
ML.roll=t=>`<span class="roll" aria-label="${t}">${[...t].map((c,i)=>`<i style="--k:${i}" data-c="${c}" aria-hidden="true">${c}</i>`).join('')}</span>`;
ML.ARROW='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13 13 3M5.5 3H13v7.5"/></svg>';
ML.btn=(href,t,cls='')=>`<a class="btn ${cls}" href="${href}">${ML.roll(t)}<span class="ic">${ML.ARROW}</span></a>`;
const BEAN='<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="13" ry="17" transform="rotate(35 20 20)" fill="currentColor"/><path d="M12 31c7-4 3-14 16-22" fill="none" stroke="var(--cr)" stroke-width="2.4" stroke-linecap="round"/></svg>';
ML.BEAN=BEAN;
/* opening status for a café, from its hours */
ML.status=s=>{const n=new Date(),d=(n.getDay()+6)%7+1,m=n.getHours()*60+n.getMinutes();const h=s.hours.find(x=>d>=x[0]&&d<=x[1]);if(!h)return [false,'Closed today'];const t=x=>{const [a,b]=x.split(':');return +a*60+ +b};
 if(m<t(h[2]))return [false,'Opens at '+h[2]];if(m>=t(h[3]))return [false,'Closed · opens tomorrow'];return [true,'Open now · until '+h[3]]};
const NAV=[['index.html#about','About','about'],['menu.html','Menu','menu'],['blog.html','Journal','blog'],['contact.html','Visit','contact']];
/* header */
const h=document.createElement('header');h.className='hdr';
h.innerHTML=`<div class="in"><nav aria-label="Main">${NAV.map(n=>`<a href="${n[0]}"${page===n[2]?' class="cur"':''}>${ML.roll(n[1])}</a>`).join('')}</nav>
<a class="logo" href="index.html" aria-label="${D.brand} home">${BEAN}<span class="tx">${D.brand}</span></a>
<div class="r"><a class="btn sm" href="menu.html">${ML.roll('Order ahead')}<span class="ic">${ML.ARROW}</span></a><button class="cartb" aria-label="Your order"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><b id="cc">0</b></button><button class="burg" aria-label="Menu"><span></span></button></div></div>`;
document.body.prepend(h);
const mn=document.createElement('div');mn.className='mnav';
mn.innerHTML=`<nav>${[['index.html','Home'],...NAV].map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</nav><div style="font-size:18px">${D.email}<br>${D.phone}</div>`;document.body.appendChild(mn);
$('.burg').onclick=()=>document.documentElement.classList.toggle('mopen');
mn.addEventListener('click',e=>{if(e.target.closest('a'))document.documentElement.classList.remove('mopen')});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;h.classList.toggle('hide',y>ly&&y>240&&!document.documentElement.classList.contains('mopen'));ly=y},{passive:true});

/* ---------- order tray (kept in this browser only) ---------- */
let C=[];try{C=JSON.parse(localStorage.getItem('mollo-cart')||'[]')}catch(e){C=[]}
const save=()=>{try{localStorage.setItem('mollo-cart',JSON.stringify(C))}catch(e){}};
const cart=document.createElement('aside');cart.className='cart';cart.setAttribute('aria-label','Your order');
cart.innerHTML=`<div class="top"><h3 class="tx">Your order</h3><button class="x" aria-label="Close">×</button></div><div class="ls" id="cls"></div>
<div class="bt"><div class="row"><span>Items</span><span id="cn"></span></div><div class="row t"><span>Total</span><span id="ct"></span></div>
<select id="cs" aria-label="Pick up at">${D.spots.map(s=>`<option value="${s.id}">Pick up at ${s.name.split('/ ')[1]}</option>`).join('')}</select>
<select id="cw" aria-label="When"><option>As soon as possible</option><option>In 15 minutes</option><option>In 30 minutes</option><option>In 1 hour</option></select>
<button class="btn" id="cgo">${ML.roll('Place order')}<span class="ic">${ML.ARROW}</span></button></div>
<div class="ok"><svg width="90" height="90" viewBox="0 0 90 90" fill="none"><circle cx="45" cy="45" r="42" stroke="var(--hn)" stroke-width="3"/><path d="M27 46l12 12 24-26" stroke="var(--br)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><h4 class="tx">Brewing it now</h4><p id="okm"></p><button class="btn lt" id="cnew" style="margin-top:24px">${ML.roll('New order')}<span class="ic">${ML.ARROW}</span></button></div>`;
const veil=document.createElement('div');veil.className='veil';document.body.append(veil,cart);
const toast=document.createElement('div');toast.className='toast';document.body.appendChild(toast);
const open=o=>document.documentElement.classList.toggle('copen',o);
$('.cartb').onclick=()=>{cart.classList.remove('done');open(true)};cart.querySelector('.x').onclick=()=>open(false);veil.onclick=()=>open(false);
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
function draw(){const n=C.reduce((a,x)=>a+x.q,0),t=C.reduce((a,x)=>a+x.q*x.p,0);
 const b=$('#cc');b.textContent=n;b.classList.toggle('on',n>0);
 $('#cn').textContent=n;$('#ct').textContent=ML.money(t);$('#cgo').disabled=!n;$('#cgo').style.opacity=n?1:.45;
 $('#cls').innerHTML=n?C.map((x,i)=>`<div class="it"><img src="${x.img}" alt=""><div><b>${x.n}</b><small>${x.s} · ${ML.money(x.p)}</small></div><div class="q"><button data-i="${i}" data-d="-1" aria-label="One less">−</button>${x.q}<button data-i="${i}" data-d="1" aria-label="One more">+</button></div></div>`).join(''):`<div class="em">Your tray is empty.<br>Pick something warm from the menu.</div>`}
$('#cls').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=C[+b.dataset.i];x.q+= +b.dataset.d;if(x.q<1)C.splice(+b.dataset.i,1);save();draw()};
$('#cgo').onclick=()=>{const s=D.spots.find(x=>x.id===$('#cs').value);$('#okm').textContent=`Order #${Math.floor(1000+Math.random()*9000)} will be ready at ${s.name.split('/ ')[1]}, ${$('#cw').value.toLowerCase()}. Pay at the counter.`;C=[];save();draw();cart.classList.add('done')};
$('#cnew').onclick=()=>{cart.classList.remove('done');open(false)};
ML.add=(item,size,from)=>{const s=item.sz[size]||item.sz[0],k=item.id+'|'+s[0];const f=C.find(x=>x.k===k);if(f)f.q++;else C.push({k,n:item.n,s:s[0],p:s[1],img:item.img,q:1});save();draw();
 toast.textContent=`${item.n} added to your order`;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),1800);
 /* the drink flies into the tray */
 if(from){const r=from.getBoundingClientRect(),t=$('.cartb').getBoundingClientRect(),im=document.createElement('img');im.src=item.img;im.className='fly';im.style.left=(r.left+r.width/2-35)+'px';im.style.top=(r.top+r.height/2-35)+'px';document.body.appendChild(im);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{im.style.transform=`translate(${t.left+t.width/2-r.left-r.width/2}px,${t.top+t.height/2-r.top-r.height/2}px) scale(.25) rotate(30deg)`;im.style.opacity=.6}));
  setTimeout(()=>{im.remove();const cb=$('.cartb');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')},800)}};
draw();

/* menu card with a size switch */
ML.card=(m,i=0)=>`<article class="mc rv d${i%3}" data-id="${m.id}">${m.tag?`<span class="tg">${m.tag}</span>`:''}<div class="im"><img src="${m.img}" alt="${m.n}" loading="lazy"></div><h3 class="tx">${m.n}</h3><p>${m.d}</p>
${m.sz.length>1?`<div class="opt"><span class="k"></span>${m.sz.map((s,k)=>`<button data-s="${k}"${k===0?' class="on"':''}>${s[0]}</button>`).join('')}</div>`:''}
<div class="ft"><span class="pr">${ML.money(m.sz[0][1])}</span><button class="add" aria-label="Add ${m.n}">Add +</button></div></article>`;
ML.wire=root=>{root.querySelectorAll('.mc').forEach(c=>{const m=D.menu.find(x=>x.id===c.dataset.id);let s=0;const k=c.querySelector('.k'),bs=[...c.querySelectorAll('.opt button')];
 const place=()=>{if(!k)return;const b=bs[s];k.style.left=b.offsetLeft+'px';k.style.width=b.offsetWidth+'px'};requestAnimationFrame(place);addEventListener('resize',place);
 bs.forEach(b=>b.onclick=()=>{s=+b.dataset.s;bs.forEach(x=>x.classList.toggle('on',x===b));place();const pr=c.querySelector('.pr'),from=parseFloat(pr.textContent.slice(1)),to=m.sz[s][1],t0=performance.now();
  const f=n=>{const p=Math.min(1,(n-t0)/400);pr.textContent=ML.money(from+(to-from)*p);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  const im=c.querySelector('.im img');im.style.transform=`scale(${s?1.1:1})`;setTimeout(()=>im.style.transform='',500)});
 c.querySelector('.add').onclick=e=>ML.add(m,s,c.querySelector('.im img'))})};

/* footer */
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="g"><div><h4>Stay in the loop</h4><p style="font-size:19px;max-width:360px">New beans, seasonal drinks and the odd free bun. One email a month.</p><form id="nl"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn lt sm">${ML.roll('Join')}<span class="ic">${ML.ARROW}</span></button></form><div class="nt" id="nlok"></div></div>
<div><h4>Pages</h4><ul>${[['index.html','Home'],...NAV].map(n=>`<li><a href="${n[0]}">${ML.roll(n[1])}</a></li>`).join('')}</ul></div>
<div><h4>Say hi</h4><ul><li><a href="mailto:${D.email}">${D.email}</a></li><li>${D.phone}</li><li><a href="#">Instagram</a></li><li><a href="#">TikTok</a></li></ul></div>
<div>${D.spots.map(s=>{const st=ML.status(s);return `<h4>${s.name.split('/ ')[1]}</h4><ul style="margin-bottom:22px"><li>${s.addr.join(', ')}</li><li>Mon–Fri ${s.hours[0][2]}–${s.hours[0][3]} · Sat–Sun ${s.hours[1][2]}–${s.hours[1][3]}</li><li><span class="open${st[0]?'':' no'}"><i></i>${st[1]}</span></li></ul>`}).join('')}</div></div>
<div class="giant tx" aria-hidden="true">${D.brand}</div>
<div class="bot"><span>© ${new Date().getFullYear()} ${D.brand} Coffee. All rights reserved.</span><span>Roasted slowly in Portland</span></div>`;
document.body.appendChild(f);
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlok').textContent='Thanks! See you in your inbox.';e.target.reset()};

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
ML.reveal=()=>$$('.rv:not(.in),.pop:not(.in)').forEach(el=>io.observe(el));
addEventListener('DOMContentLoaded',()=>ML.reveal());

/* smooth wheel scrolling on desktop */
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 let ty=scrollY,cy=scrollY,run=false;
 addEventListener('wheel',e=>{if(e.ctrlKey||e.target.closest('.cart,[data-noscroll]'))return;e.preventDefault();ty=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,ty+e.deltaY*(e.deltaMode?40:1)));if(!run){run=true;cy=scrollY;requestAnimationFrame(step)}},{passive:false});
 const step=()=>{cy+=(ty-cy)*.11;if(Math.abs(ty-cy)<.5){cy=ty;run=false}scrollTo(0,cy);if(run)requestAnimationFrame(step)};
 addEventListener('scroll',()=>{if(!run)ty=scrollY},{passive:true});
}
})();
