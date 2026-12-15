(()=>{
const D=window.RK,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home',fine=matchMedia('(hover:hover) and (pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0'),P=D.projects,N=P.length;
const I={
 home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
 folder:'<svg viewBox="0 0 24 24"><path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>',
 play:'<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.2"/><circle cx="16.5" cy="8" r="3.2"/><path d="M3.5 20c.6-3 2.4-4.6 4.5-4.6S12 17 12.5 20M12 20c.6-3 2.4-4.6 4.5-4.6S20.4 17 21 20"/></svg>',
 file:'<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
 arrow:'<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>'
};
const star='<svg class="spark" viewBox="0 0 40 40"><path d="M20 2c1.6 9.6 8.4 16.4 18 18-9.6 1.6-16.4 8.4-18 18-1.6-9.6-8.4-16.4-18-18C11.6 18.4 18.4 11.6 20 2z"/></svg>';
const chip=t=>`<span class="chip"><i>✳</i>${t}</span>`;
const hl=t=>`<span class="hl"><span>${t}</span></span>`;

/* chrome: logo pill, file tag, dock */
document.body.insertAdjacentHTML('afterbegin',`<a class="logo" id="top" href="index.html">${D.logo}<b>✳</b></a>
<div class="ftag"><span class="fi">${I.folder}</span><span class="mono"><b>${D.tag[0]}</b><br>${D.tag[1]}</span></div>`);
document.body.insertAdjacentHTML('beforeend',`<nav class="dock" id="dock" aria-label="Main">
${[['Home',I.home,'index.html#top'],['About',I.user,'index.html#about'],['Work',I.folder,'index.html#work'],['Process',I.play,'index.html#process']].map(([t,ic,h],i)=>`<a href="${h}" data-k="${t.toLowerCase()}" class="${i===2?'on':''}"><span class="ic">${ic}</span><span>${t}</span></a>`).join('')}
<a class="hello" href="#hello"><span>Say hello</span><span class="hi">${I.arrow}</span></a></nav>`);

const R={};
R.hero=()=>`<section class="hero" id="about"><div class="ghost" id="ghost" aria-hidden="true"><span class="o">WORK</span><span class="f" id="gf">WORK</span><svg class="path" viewBox="0 0 900 120"><path d="M10 90 C 200 10, 360 10, 520 60 S 800 100, 890 20" /></svg>${star}</div>
<div class="hin">${chip(D.hero.chip)}<h1 class="h1"><span class="w">${D.hero.l1}</span><br>${hl(D.hero.hl)}</h1><p class="htxt rv">${D.hero.text}</p></div>
<div class="me" id="me"><button class="bub" id="bub" type="button">${D.hero.hi}<i></i></button><figure class="pol" id="pol"><span class="tape"></span><span class="pimg"><img src="${D.hero.photo}" alt="Portrait of ${D.name}" width="1000" height="1250" fetchpriority="high"></span><figcaption><b>${D.name}</b><span class="mono">${D.hero.role}</span></figcaption></figure>
${D.hero.stickers.map((t,i)=>`<span class="stk s${i}" data-drag>${t}</span>`).join('')}<span class="stk sm sface" data-drag aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18"/><circle cx="14" cy="16" r="2.2"/><circle cx="26" cy="16" r="2.2"/><path d="M12 24c4 5 12 5 16 0"/></svg></span><span class="mono dhint">Psst: drag the stickers</span></div></section>
<div class="mq" aria-hidden="true"><div class="mqt">${(D.skills.map(t=>`<span>${t}</span><b>✳</b>`).join('')).repeat(4)}</div></div>`;

R.work=()=>`<section class="work" id="work"><span class="cross c1"></span><span class="cross c2"></span><span class="cross c3"></span><span class="cross c4"></span>
<div class="wrap"><div class="whead">${chip('All projects')}<span class="mono tagb">Selected files / ${new Date().getFullYear()}</span></div>
<div class="files">${P.map((p,i)=>`<article class="file c-${p.c}" style="--i:${i}"><div class="tab"><span class="ti">${I.file}</span><span class="mono">Project ${pad(i+1)}</span></div>
<div class="fbody"><div class="info"><span class="mono yr">Year ${p.year}</span><span class="cat">${p.cat}</span><h2>${p.n}</h2><p>${p.d}</p><div class="tags">${p.tags.map((t,j)=>`<span class="${j?'g':'p'}">${t}</span>`).join('')}</div><a class="view" href="project.html?id=${p.id}">View project <i>${I.arrow}</i></a></div>
<a class="art" href="project.html?id=${p.id}" aria-label="${p.n} preview"><span class="sel"><i></i><i></i><i></i><i></i></span><span class="badge mono">✳ Artwork</span><span class="size mono">2400 × 1500</span><span class="scr"><img src="img/${p.id}-a.webp" alt="${p.n} website" loading="${i<2?'eager':'lazy'}" decoding="async"><img class="full" data-src="img/${p.id}-full.webp" alt="" decoding="async"></span><span class="hint mono">Hover to scroll the page</span></a></div></article>`).join('')}</div>
<p class="end mono"><span>✦</span> End of selected files</p></div></section>`;

R.cta=()=>`<section class="cta wrap" id="process"><div class="cbox"><div>${chip(D.cta.chip)}<h2 class="h2">${D.cta.l1}<br>${hl(D.cta.hl)}</h2><p>${D.cta.text}</p><a class="btn pk" href="#hello">Start a project <i>${I.arrow}</i></a></div>
<div class="tilt" id="tilt"><div class="pcard"><div class="pc1"><span class="chip sm"><i>✳</i>${D.cta.card[0]}</span><span class="mono">${D.cta.card[1]}</span></div><span class="pstar">✳</span><h3>${D.cta.card[2]}</h3><p>${D.cta.card[3]}</p><a class="btn" href="#hello">Tell me about it <i>${I.arrow}</i></a><div class="pc2 mono"><span>Remote · Worldwide</span><span>✦</span></div><span class="glare"></span></div></div></div></section>`;

R.foot=()=>`<footer class="foot" id="hello"><div class="wrap fgrid"><div><span class="mono fk">✦ Say hi / Start something</span><h2 class="hh">${D.foot.l1}</h2><p>${D.foot.text}</p>
<button class="mail" id="mail"><span>${D.email}</span><i class="mono" id="mt">Copy</i></button><div class="soc mono">${D.socials.map(([t,h])=>`<a href="${h}">${t} ↗</a>`).join('')}</div></div>
<div class="lcard"><span class="chip sm dk"><i>✳</i>${D.foot.card[0]}</span><h3>${D.foot.card[1]}<br>${D.foot.card[2]}</h3><span class="mono">${D.foot.card[3]}</span><span class="lstar">✳</span></div></div>
<div class="wrap fb mono"><span>© ${new Date().getFullYear()} ${D.name}</span><span>Designed & built by hand</span><a href="#top">Back to top ↑</a></div></footer>`;

/* case study */
const pid=new URLSearchParams(location.search).get('id');const pi=Math.max(0,P.findIndex(p=>p.id===pid)),p=P[pi],nx=P[(pi+1)%N];
R.case=()=>`<section class="hero chero"><div class="hin"><a class="chip back" href="index.html#work"><i>←</i>All projects</a><h1 class="h1"><span class="w">Project ${pad(pi+1)}</span><br>${hl(p.n.toLowerCase().replace(/(^|\s)\S/g,m=>m.toUpperCase())+'.')}</h1></div><p class="htxt rv">${p.d}</p></section>
<section class="work cw"><div class="wrap"><div class="file c-${p.c} open"><div class="tab"><span class="ti">${I.file}</span><span class="mono">${p.cat}</span></div>
<div class="fbody one"><div class="meta mono"><div><b>Year</b>${p.year}</div><div><b>Sector</b>${p.cat.split(' · ')[0]}</div><div><b>Scope</b>${p.tags.join(', ')}</div><div><b>Role</b>Design & build</div></div>
<div class="art big"><span class="sel"><i></i><i></i><i></i><i></i></span><span class="badge mono">✳ Artwork</span><span class="scr"><img src="img/${p.id}-a.webp" alt="${p.n} home page" fetchpriority="high"></span></div></div></div>
<div class="file c-${p.c} open long" id="long"><div class="tab"><span class="ti">${I.file}</span><span class="mono">Full page · scroll</span></div><div class="fbody one"><div class="lwin"><img id="limg" src="img/${p.id}-full.webp" alt="${p.n} full page" loading="lazy"></div><div class="lbar"><i id="lbi"></i></div></div></div>
<a class="file c-${nx.c} nextf" href="project.html?id=${nx.id}"><div class="tab"><span class="ti">${I.file}</span><span class="mono">Next project</span></div><div class="fbody"><div class="info"><span class="cat">${nx.cat}</span><h2>${nx.n}</h2><span class="view">Open file <i>${I.arrow}</i></span></div><div class="art"><span class="scr"><img src="img/${nx.id}-a.webp" alt="" loading="lazy"></span></div></div></a></div></section>`;

const app=$('#app');
if(page==='home')app.innerHTML=R.hero()+R.work()+R.cta();
else if(page==='case'){document.title=`${p.n} — ${D.name}`;app.innerHTML=R.case()+R.cta()}
else app.innerHTML=`<section class="hero"><div class="hin">${chip('Error 404')}<h1 class="h1"><span class="w">This file is</span><br>${hl('missing.')}</h1><a class="btn pk" href="index.html" style="margin-top:34px">Back to the work <i>${I.arrow}</i></a></div></section>`;
app.insertAdjacentHTML('afterend',R.foot());
requestAnimationFrame(()=>document.body.classList.add('in'));
if(page!=='home')$$('.dock a[data-k]').forEach(a=>a.classList.toggle('on',a.dataset.k==='work'));

/* smooth scroll */
let smoothTo=y=>scrollTo({top:y,behavior:reduce?'auto':'smooth'});
if(fine&&!reduce){let cur=scrollY,tgt=scrollY,raf=0;const maxY=()=>document.documentElement.scrollHeight-innerHeight;
 const step=()=>{cur+=(tgt-cur)*.095;if(Math.abs(tgt-cur)<.4)cur=tgt;scrollTo(0,cur);raf=cur!==tgt?requestAnimationFrame(step):0};
 addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();if(!raf){cur=scrollY;tgt=scrollY}tgt=cl(tgt+e.deltaY*(e.deltaMode===1?40:1),0,maxY());if(!raf)raf=requestAnimationFrame(step)},{passive:false});
 addEventListener('keydown',()=>{cancelAnimationFrame(raf);raf=0});
 smoothTo=y=>{if(!raf)cur=scrollY;tgt=cl(y,0,maxY());if(!raf)raf=requestAnimationFrame(step)}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;let h=a.getAttribute('href')||'';if(h.startsWith('index.html#')&&page==='home')h=h.slice(10);if(!h.startsWith('#'))return;const t=h==='#top'?document.body:$(h);if(t){e.preventDefault();smoothTo(h==='#top'?0:scrollY+t.getBoundingClientRect().top-20)}});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});$$('.rv,.cw .file,.cbox,.hh,.lcard,.end').forEach(x=>io.observe(x));

/* ghost WORK: the outline fills where you look */
const gh=$('#ghost'),gf=$('#gf');
if(gh){let x=.6,y=.5,tx=.6,ty=.5,on=false,t0=performance.now();const hero=$('.hero');
 hero.addEventListener('pointermove',e=>{const r=gh.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;on=true});hero.addEventListener('pointerleave',()=>on=false);
 const loop=t=>{requestAnimationFrame(loop);if(scrollY>innerHeight)return;if(!on){const s=(t-t0)/1000;tx=.5+.38*Math.sin(s*.5);ty=.5+.25*Math.sin(s*.9)}x+=(tx-x)*.08;y+=(ty-y)*.08;gf.style.setProperty('--mx',(x*100).toFixed(2)+'%');gf.style.setProperty('--my',(y*100).toFixed(2)+'%')};requestAnimationFrame(loop)}

/* artwork: hover scrolls the whole page; size badge counts up */
$$('.file .art').forEach(a=>{const f=$('.full',a);if(!f)return;let loaded=false;
 a.addEventListener('pointerenter',()=>{if(!loaded&&f.dataset.src){f.src=f.dataset.src;loaded=true}a.classList.add('go')});a.addEventListener('pointerleave',()=>a.classList.remove('go'))});
const sizes=$$('.size');const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;sio.unobserve(e.target);const el=e.target,t0=performance.now();const f=t=>{const k=cl((t-t0)/900),q=1-Math.pow(1-k,3);el.textContent=`${Math.round(2400*q)} × ${Math.round(1500*q)}`;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}));sizes.forEach(s=>sio.observe(s));

/* tilt card */
const tilt=$('#tilt');if(tilt&&fine){const c=$('.pcard',tilt);tilt.addEventListener('pointermove',e=>{const r=tilt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotate(-4deg) rotateY(${x*16}deg) rotateX(${-y*14}deg)`;c.style.setProperty('--gx',(x+.5)*100+'%');c.style.setProperty('--gy',(y+.5)*100+'%')});tilt.addEventListener('pointerleave',()=>{c.style.transform=''})}

/* dock: magnify neighbours + follow the section you are in */
const dock=$('#dock');if(dock&&fine){const its=$$('a',dock);dock.addEventListener('pointermove',e=>its.forEach(a=>{const r=a.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));a.style.setProperty('--s',(1+.18*Math.max(0,1-d/150)).toFixed(3))}));dock.addEventListener('pointerleave',()=>its.forEach(a=>a.style.setProperty('--s',1)))}

/* mail */
const mail=$('#mail');if(mail)mail.onclick=async()=>{try{await navigator.clipboard.writeText(D.email);$('#mt').textContent='Copied'}catch(e){location.href='mailto:'+D.email}setTimeout(()=>$('#mt').textContent='Copy',1600)};

/* scroll scenes: stacking files, full-page scroller, dock state */
const files=$$('.work:not(.cw) .file'),long=$('#long'),limg=$('#limg'),secs=[['about','#about'],['work','#work'],['process','#process']];let tk=false;
const fr=()=>{tk=false;const vh=innerHeight;
 files.forEach(f=>{const r=f.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;const p=cl((vh-r.top)/(vh*.62)),q=1-Math.pow(1-p,3),k=cl((vh*.5-r.top-r.height*.5)/vh,-1,1);f.style.setProperty('--p',q.toFixed(3));f.style.setProperty('--y',(k*-40).toFixed(1)+'px')});
 if(long&&limg.complete){const r=long.getBoundingClientRect();const p=cl((vh*.5-r.top)/(r.height-vh*.2));const w=limg.parentElement;limg.style.transform=`translate3d(0,${-p*Math.max(0,limg.offsetHeight-w.offsetHeight)}px,0)`;$('#lbi').style.transform=`scaleX(${p})`}
 if(page==='home'){let cur='about';secs.forEach(([k,s])=>{const el=$(s);if(el&&el.getBoundingClientRect().top<vh*.45)cur=k});if(scrollY<120)cur='home';$$('.dock a[data-k]').forEach(a=>a.classList.toggle('on',a.dataset.k===cur))}};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(fr)}},{passive:true});addEventListener('resize',fr);limg&&limg.addEventListener('load',fr);fr();

/* fun: draggable, tossable stickers */
$$('[data-drag]').forEach((el,i)=>{let x=0,y=0,vx=0,vy=0,lx=0,ly=0,dn=false,raf=0,r0=0;el.style.setProperty('--d',(i*.12)+'s');
 const put=()=>el.style.translate=`${x}px ${y}px`;
 const box=()=>{const h=el.closest('.me,.fgrid').getBoundingClientRect(),b=el.getBoundingClientRect();return{l:h.left-(b.left-x)-30,r:h.right-(b.right-x)+30,t:h.top-(b.top-y)-30,b:h.bottom-(b.bottom-y)+30}};
 const fly=()=>{vx*=.93;vy*=.93;x+=vx;y+=vy;const B=box();if(x<B.l||x>B.r){x=cl(x,B.l,B.r);vx*=-.6}if(y<B.t||y>B.b){y=cl(y,B.t,B.b);vy*=-.6}put();raf=Math.abs(vx)+Math.abs(vy)>.2?requestAnimationFrame(fly):0};
 el.addEventListener('pointerdown',e=>{dn=true;cancelAnimationFrame(raf);el.setPointerCapture(e.pointerId);lx=e.clientX;ly=e.clientY;vx=vy=0;el.classList.add('held');el.style.zIndex=++r0+30});
 el.addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-lx,dy=e.clientY-ly;x+=dx;y+=dy;vx=dx;vy=dy;lx=e.clientX;ly=e.clientY;put()});
 const up=()=>{if(!dn)return;dn=false;el.classList.remove('held');raf=requestAnimationFrame(fly);const h=$('.dhint');h&&h.classList.add('gone')};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});

/* fun: confetti */
const confetti=(cx,cy,n=46)=>{if(reduce)return;const cols=['#FF5B37','#FFE066','#CBB9FF','#A8EBCB','#16130F'];for(let i=0;i<n;i++){const c=document.createElement('i');c.className='cf';const a=Math.random()*Math.PI*2,v=6+Math.random()*9;let x=cx,y=cy,vx=Math.cos(a)*v,vy=Math.sin(a)*v-7,r=Math.random()*360,vr=(Math.random()-.5)*24,t=0;c.style.background=cols[i%5];if(i%3==0)c.style.borderRadius='50%';document.body.appendChild(c);
 const f=()=>{t++;vy+=.45;vx*=.98;x+=vx;y+=vy;r+=vr;c.style.transform=`translate3d(${x}px,${y}px,0) rotate(${r}deg)`;c.style.opacity=cl(2-t/45);if(t<90)requestAnimationFrame(f);else c.remove()};requestAnimationFrame(f)}};
const boom=e=>{const r=e.currentTarget.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2)};
const bub=$('#bub'),hellos=['Hi, I’m Tamsin!','Nice to meet you!','Scroll for the good stuff ↓','Let’s build something!'];let hn=0;
if(bub)bub.addEventListener('click',e=>{hn=(hn+1)%hellos.length;bub.firstChild.textContent=hellos[hn];bub.classList.remove('pop');void bub.offsetWidth;bub.classList.add('pop');boom(e)});
if(mail)mail.addEventListener('click',boom);
$$('.btn.pk,.hello').forEach(b=>b.addEventListener('click',boom));

/* fun: polaroid leans toward the cursor */
const pol=$('#pol');if(pol&&fine){const me=$('#me');me.addEventListener('pointermove',e=>{if(e.target.closest('[data-drag]'))return;const r=pol.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pol.style.transform=`rotate(${3+x*4}deg) rotateY(${x*12}deg) rotateX(${-y*10}deg)`});me.addEventListener('pointerleave',()=>pol.style.transform='')}
})();
