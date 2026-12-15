(()=>{
const D=window.OV,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home',fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));const P=D.projects,N=P.length;
const pad=n=>String(n).padStart(2,'0');
const IMG=(src,alt,c='',lazy=true)=>`<img class="${c}" src="${src}" alt="${alt||''}" ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async" draggable="false">`;
const frame=(p,k='a',lazy=true)=>`<div class="bf"><div class="bfin">${IMG(`img/${p.id}-${k}.webp`,`${p.n} website, ${k==='a'?'home page':'inner section'}`,'',lazy)}</div></div>`;

/* chrome */
document.body.insertAdjacentHTML('afterbegin',`<header class="top" id="top"><a class="mark" href="index.html" aria-label="${D.name}, home"><b>${D.mark}</b><span>${D.name}</span></a>
<nav class="nav">${[['Work','index.html#index'],['Process','index.html#process'],['Contact','index.html#contact']].map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</nav>
<div class="st"><span class="av"><i></i>${D.available}</span><span class="mono clk" id="clk"></span></div></header>`);
const clk=$('#clk');const tick=()=>{try{clk.textContent=D.tzLabel+' '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:D.tz})}catch(e){}};tick();setInterval(tick,20000);
const top=$('#top');let ly=0;addEventListener('scroll',()=>{const y=scrollY;top.classList.toggle('sc',y>40);top.classList.toggle('hide',y>ly&&y>500);ly=y},{passive:true});

const R={};
/* ---------- home ---------- */
R.hero=()=>{const tiles=[...P,...P.slice(3),...P.slice(0,3),...P];return `<section class="hero" id="hero"><div class="lt" id="lt">${tiles.map((p,i)=>`<a class="tile" href="project.html?id=${p.id}" data-i="${P.indexOf(p)}" style="--d:${i}">${IMG(`img/${p.id}-t.webp`,p.n+' website',`t`,i>9)}</a>`).join('')}</div>
<div class="loupe" id="loupe" aria-hidden="true"><div class="hdw" id="hdw"><div class="lt hd" id="lthd">${tiles.map(p=>`<div class="tile">${IMG(`img/${p.id}-a.webp`,'','',true)}</div>`).join('')}</div></div><span class="lr mono" id="lr">×2.4</span></div>
<div class="hcopy"><p class="mono k rv">${D.hero.kicker}</p><h1 class="h1"><span class="ln"><span>${D.hero.line1}</span></span><span class="ln"><span><em>${D.hero.line2}</em></span></span></h1>
<div class="hrow rv"><p class="lead">${D.intro}</p><a class="btn" href="#index">See the index <i>↓</i></a></div></div>
<div class="hfoot mono"><span>${N} projects · ${D.sectors.length} sectors</span><span class="hint">${fine?'Move to look closer':'Tap a project'}</span><span>${D.city}</span></div></section>`};

R.index=()=>`<section class="sec idx" id="index"><div class="wrap"><div class="shd"><h2 class="h2 rv">Index<sup class="mono">${pad(N)}</sup></h2>
<div class="flt rv" id="flt"><button class="on" data-s="all">All <span>${N}</span></button>${D.sectors.map(s=>`<button data-s="${s}">${s} <span>${P.filter(p=>p.sector===s).length}</span></button>`).join('')}</div></div>
<div class="thead mono"><span>№</span><span>Project</span><span>Sector</span><span>Scope</span><span>Year</span><span></span></div>
<ol class="rows" id="rows">${P.map((p,i)=>`<li class="row" data-s="${p.sector}" data-i="${i}"><a href="project.html?id=${p.id}"><span class="mono n">${pad(i+1)}</span><span class="pn">${p.n}<small>${p.line}</small></span><span class="mono">${p.sector}</span><span class="mono sc">${p.scope.join(' · ')}</span><span class="mono">${p.year}</span><span class="go">→</span>${IMG(`img/${p.id}-t.webp`,'','mt')}</a></li>`).join('')}</ol></div>
<div class="peek" id="peek" aria-hidden="true"><span id="peekurl" hidden></span><div class="pin"><img id="peekimg" alt="" src="img/${P[0].id}-full.webp" loading="lazy"></div><span class="mono pl">Live scroll</span></div></section>`;

R.reel=()=>`<section class="reel" id="reel" style="--n:${N}"><div class="rstick"><div class="rhead wrap"><h2 class="h2">In detail</h2><div class="rail" id="rail">${P.map((p,i)=>`<button data-i="${i}"><i></i><span class="mono">${pad(i+1)}</span></button>`).join('')}</div></div>
<div class="track" id="track">${P.map((p,i)=>`<article class="slide" style="--c:${p.c}"><a class="sf" href="project.html?id=${p.id}">${frame(p,'a')}<span class="glow"></span></a>
<div class="sm"><span class="mono">${pad(i+1)} / ${pad(N)} — ${p.sector}, ${p.year}</span><h3>${p.n}</h3><p>${p.line}</p><div class="chips">${p.scope.map(s=>`<span>${s}</span>`).join('')}</div><a class="lnk" href="project.html?id=${p.id}">Open case study <i>→</i></a></div></article>`).join('')}</div></div></section>`;

R.process=()=>`<section class="sec proc" id="process"><div class="wrap"><p class="mono k rv">How a project runs</p><h2 class="h2 rv">Seven weeks,<br><em>no surprises.</em></h2>
<div class="steps" id="steps"><span class="bar"><i id="pbar"></i></span>${D.process.map(([w,t,d],i)=>`<div class="step rv" style="--d:${i}"><span class="mono">${w}</span><b>${pad(i+1)}</b><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
<div class="tools mono rv">${D.tools.map(t=>`<span>${t}</span>`).join('<i>/</i>')}</div></div></section>`;

R.quotes=()=>`<section class="sec qs"><div class="wrap"><div class="qv" id="qv">${D.quotes.map(([q,w],i)=>`<figure class="${i?'':'on'}"><blockquote>“${q}”</blockquote><figcaption class="mono">${w}</figcaption></figure>`).join('')}</div><div class="qd" id="qd">${D.quotes.map((_,i)=>`<button class="${i?'':'on'}" aria-label="Quote ${i+1}"></button>`).join('')}</div></div></section>`;

R.contact=()=>{const days=[];const d=new Date();d.setHours(0,0,0,0);while(days.length<12){d.setDate(d.getDate()+1);const w=d.getDay();if(w>0&&w<5)days.push(new Date(d))}
 const fmt=x=>x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 return `<section class="sec ct" id="contact"><div class="wrap cgrid"><div><p class="mono k rv">Contact</p><h2 class="h2 rv">Have a page that<br><em>should be better?</em></h2><p class="lead rv">Tell me what it needs to do. I reply within two working days, usually sooner.</p>
<button class="mail rv" id="mail"><span>${D.email}</span><i class="mono" id="mailt">Copy</i></button>
<div class="soc mono rv">${D.socials.map(([t,h])=>`<a href="${h}">${t} ↗</a>`).join('')}</div></div>
<div class="slots rv"><div class="sh mono"><span>Book a 20-minute intro</span><span>${D.tzLabel} time</span></div><div class="days" id="days">${days.map((x,i)=>`<button data-d="${fmt(x)}" class="${i===1?'on':''}"><span class="mono">${x.toLocaleDateString('en-GB',{weekday:'short'})}</span><b>${x.getDate()}</b><span class="mono">${x.toLocaleDateString('en-GB',{month:'short'})}</span></button>`).join('')}</div>
<div class="times" id="times">${['09:30','11:00','14:00','16:30'].map((t,i)=>`<button class="${i===1?'on':''}" data-t="${t}">${t}</button>`).join('')}</div><a class="btn wide" id="book" href="#">Request this slot <i>→</i></a><p class="mono note" id="sel"></p></div></div></section>`};

R.foot=()=>`<footer class="foot"><div class="wrap"><div class="frow mono"><span>© ${new Date().getFullYear()} ${D.name}</span><span>${D.role}, ${D.city}</span><a href="#top" id="totop">Back to top ↑</a></div><div class="big" id="big">${D.name.split('').map(c=>`<span>${c===' '?'&nbsp;':c}</span>`).join('')}</div></div></footer>`;

/* ---------- project ---------- */
const pid=new URLSearchParams(location.search).get('id');const pi=Math.max(0,P.findIndex(p=>p.id===pid));const p=P[pi],nx=P[(pi+1)%N];
R.case=()=>`<section class="ch wrap" style="--c:${p.c}"><a class="crumb mono" href="index.html#index">← Index / ${pad(pi+1)}</a><h1 class="h1 ct1"><span class="ln"><span>${p.n}</span></span></h1><p class="lead cl rv">${p.line}</p>
<dl class="meta mono rv"><div><dt>Sector</dt><dd>${p.sector}</dd></div><div><dt>Year</dt><dd>${p.year}</dd></div><div><dt>Scope</dt><dd>${p.scope.join(', ')}</dd></div><div><dt>Role</dt><dd>Design & build</dd></div></dl></section>
<section class="chero wrap" style="--c:${p.c}"><div class="par" id="par">${frame(p,'a',false)}</div></section>
<section class="sec wrap cbody"><div class="cc rv"><span class="mono k">The brief</span><p class="big2">${p.brief}</p></div><div class="cc rv"><span class="mono k">The move</span><p class="big2">${p.move}</p></div></section>
<section class="whole" id="whole"><div class="wstick"><div class="wrap wgrid"><div><p class="mono k">The whole page</p><h2 class="h2">Scroll it<br><em>top to bottom.</em></h2><ul class="bl">${p.build.map(b=>`<li><i></i>${b}</li>`).join('')}</ul><div class="wprog mono"><span id="wp">0%</span><span class="wb"><i id="wbi"></i></span></div></div>
<div class="dev"><div class="dvin"><img id="wimg" src="img/${p.id}-full.webp" alt="${p.n}, full page" loading="lazy"></div></div></div></div></section>
<section class="sec wrap gal"><div class="rv">${frame(p,'b')}</div></section>
<a class="next" href="project.html?id=${nx.id}" style="--c:${nx.c}"><div class="wrap"><span class="mono k">Next project — ${pad((pi+1)%N+1)}</span><h2 class="h1">${nx.n} <i>→</i></h2></div><div class="nimg">${IMG(`img/${nx.id}-a.webp`,'')}</div></a>`;

const app=$('#app');
if(page==='home')app.innerHTML=R.hero()+R.index()+R.reel()+R.process()+R.quotes()+R.contact();
else if(page==='case'){document.title=`${p.n} — ${D.name}`;app.innerHTML=R.case()+R.contact()}
else app.innerHTML=`<section class="nf wrap"><p class="mono k">404</p><h1 class="h1"><span class="ln"><span>Not in the</span></span><span class="ln"><span><em>index.</em></span></span></h1><a class="btn" href="index.html">Back to the work <i>→</i></a></section>`;
document.body.insertAdjacentHTML('beforeend',R.foot());
requestAnimationFrame(()=>document.body.classList.add('in'));

/* smooth scroll: eased wheel scrolling on desktop, native momentum on touch */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let smoothTo=y=>scrollTo({top:y,behavior:reduce?'auto':'smooth'});
if(fine&&!reduce){let cur=scrollY,tgt=scrollY,raf=0;const maxY=()=>document.documentElement.scrollHeight-innerHeight;
 const step=()=>{cur+=(tgt-cur)*.095;if(Math.abs(tgt-cur)<.4)cur=tgt;scrollTo(0,cur);raf=cur!==tgt?requestAnimationFrame(step):0};
 addEventListener('wheel',e=>{if(e.ctrlKey||e.defaultPrevented)return;e.preventDefault();if(!raf){cur=scrollY;tgt=scrollY}tgt=cl(tgt+e.deltaY*(e.deltaMode===1?40:1),0,maxY());if(!raf)raf=requestAnimationFrame(step)},{passive:false});
 addEventListener('keydown',()=>{cancelAnimationFrame(raf);raf=0});
 smoothTo=y=>{if(!raf){cur=scrollY}tgt=cl(y,0,maxY());if(!raf)raf=requestAnimationFrame(step)};}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv,.big,.steps').forEach(x=>io.observe(x));

/* hero light table + loupe */
const lt=$('#lt'),hd=$('#lthd'),lp=$('#loupe'),hero=$('#hero');
if(lt){const K=2.4;let mx=innerWidth*.62,my=innerHeight*.5,lx=mx,ly2=my,t0=performance.now(),auto=true,on=false,vis=true,last=-1;
 const hdw=$('#hdw');const sz=()=>{hdw.style.width=hero.clientWidth+'px';hdw.style.height=hero.clientHeight+'px'};sz();addEventListener('resize',sz);const io2=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io2.observe(hero);
 hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;auto=false;on=true});
 hero.addEventListener('pointerleave',()=>{on=false;auto=true});
 const loop=t=>{requestAnimationFrame(loop);if(!vis)return;const s=(t-t0)/1000;
  const dx=Math.sin(s*.13)*80;const ty=Math.sin(s*.21)*14;
  if(auto){const w=hero.clientWidth,h=hero.clientHeight;mx=w*(.55+.3*Math.sin(s*.45));my=h*(.42+.22*Math.sin(s*.7+1))}
  lx+=(mx-lx)*.14;ly2+=(my-ly2)*.14;
  const tf=`translate3d(${dx}px,${ty}px,0) rotate(-7deg)`;lt.style.transform=tf;hd.style.transform=tf;
  const R0=lp.offsetWidth/2;lp.style.transform=`translate3d(${lx-R0}px,${ly2-R0}px,0)`;lp.classList.toggle('on',on||auto);
  hdw.style.transform=`translate3d(${R0-lx*K}px,${R0-ly2*K}px,0) scale(${K})`;
  if(((t|0)%6)===0){const el=document.elementFromPoint(hero.getBoundingClientRect().left+lx,hero.getBoundingClientRect().top+ly2);const tl=el&&el.closest&&el.closest('.tile');const i=tl?+tl.dataset.i:-1;if(i!==last){last=i;$('#lr').textContent=i>=0?`×${K} · ${P[i].n}`:`×${K}`}}
 };requestAnimationFrame(loop);
 /* the loupe sits on top: send clicks through to the tile under it */
 lp.style.pointerEvents='none';}

/* index filter + peek */
const rows=$$('.row');
$('#flt')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#flt button').forEach(x=>x.classList.toggle('on',x===b));const s=b.dataset.s;let k=0;rows.forEach(r=>{const show=s==='all'||r.dataset.s===s;r.classList.toggle('off',!show);if(show){r.style.setProperty('--k',k++)}})});
const peek=$('#peek');if(peek&&fine){const pimg=$('#peekimg');let tx=0,ty=0,x=0,y=0,raf=0,on=false,a=0;
 const loop=()=>{x+=(tx-x)*.16;y+=(ty-y)*.16;a+=(cl((tx-x)*.06,-8,8)-a)*.12;peek.style.transform=`translate3d(${x}px,${y}px,0) rotate(${a}deg)`;if(on||Math.abs(tx-x)>.5)raf=requestAnimationFrame(loop);else raf=0};
 rows.forEach(r=>{r.addEventListener('pointerenter',()=>{const q=P[+r.dataset.i];if(!pimg.src.includes(q.id+'-full')){pimg.src=`img/${q.id}-full.webp`;pimg.style.animation='none';void pimg.offsetWidth;pimg.style.animation=''}peek.style.setProperty('--c',q.c);peek.classList.add('on');on=true;if(!raf)raf=requestAnimationFrame(loop)});r.addEventListener('pointerleave',()=>{peek.classList.remove('on');on=false})});
 $('#index').addEventListener('pointermove',e=>{const s=$('#index').getBoundingClientRect();tx=e.clientX-s.left+28;ty=e.clientY-s.top-210});}

/* quotes */
const qv=$('#qv');if(qv){const fs=$$('figure',qv),ds=$$('#qd button');let qi=0;const show=i=>{qi=i;fs.forEach((f,j)=>f.classList.toggle('on',j===i));ds.forEach((d,j)=>d.classList.toggle('on',j===i))};ds.forEach((d,i)=>d.onclick=()=>show(i));setInterval(()=>{if(!document.hidden)show((qi+1)%fs.length)},5200)}

/* contact */
const mail=$('#mail');if(mail)mail.onclick=async()=>{try{await navigator.clipboard.writeText(D.email);$('#mailt').textContent='Copied'}catch(e){location.href='mailto:'+D.email}setTimeout(()=>$('#mailt').textContent='Copy',1800)};
const upd=()=>{const d=$('#days .on'),t=$('#times .on');if(!d||!t)return;const txt=`${d.dataset.d}, ${t.dataset.t} ${D.tzLabel}`;$('#sel').textContent='Selected: '+txt;$('#book').href=`mailto:${D.email}?subject=${encodeURIComponent('Intro call — '+txt)}`};
['#days','#times'].forEach(id=>$(id)?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$(id+' button').forEach(x=>x.classList.toggle('on',x===b));upd()}));upd();

/* scroll scenes */
const reel=$('#reel'),track=$('#track'),rail=$$('#rail button'),slides=$$('.slide'),steps=$('#steps'),pbar=$('#pbar'),par=$('#par'),whole=$('#whole'),wimg=$('#wimg'),big=$('#big');
const mobile=()=>innerWidth<900;let rs=-1,tk=false;
rail.forEach(b=>b.onclick=()=>{const i=+b.dataset.i;const r=reel.getBoundingClientRect();smoothTo(scrollY+r.top+(reel.offsetHeight-innerHeight)*(i/(N-1)))});
const frame2=()=>{tk=false;const vh=innerHeight;
 if(reel&&!mobile()){const r=reel.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=cl(-r.top/(reel.offsetHeight-vh));const st=slides[1].offsetLeft-slides[0].offsetLeft;track.style.transform=`translate3d(${-p*(N-1)*st}px,0,0)`;const a=Math.round(p*(N-1));if(a!==rs){rs=a;rail.forEach((b,i)=>{b.classList.toggle('on',i===a);b.classList.toggle('done',i<a)})}
  slides.forEach((s,i)=>{const sr=s.getBoundingClientRect();const c=(sr.left-slides[0].offsetLeft-parseFloat(getComputedStyle(track).paddingLeft)*0)/innerWidth;s.style.setProperty('--x',cl(c,-1,1).toFixed(3))})}}
 if(reel&&mobile()){track.style.transform='';slides.forEach(s=>{const r=s.getBoundingClientRect();if(r.top>vh+40||r.bottom<-40)return;const q=cl((vh-r.top)/(vh*.75));const e=1-Math.pow(1-q,3);const f=s.firstElementChild,m=s.lastElementChild;
  f.style.transform=`perspective(900px) translate3d(0,${(1-e)*70}px,0) rotateX(${(1-e)*16}deg) scale(${.86+.14*e})`;f.style.opacity=(.25+.75*e).toFixed(3);m.style.transform=`translate3d(0,${(1-e)*46}px,0)`;m.style.opacity=(cl(e*1.4-.25)).toFixed(3)})}
 else if(reel){slides.forEach(s=>{s.firstElementChild.style.opacity='';s.lastElementChild.style.transform='';s.lastElementChild.style.opacity=''})}
 if(steps){const r=steps.getBoundingClientRect();pbar.style.transform=`scaleX(${cl((vh*.85-r.top)/(r.height+vh*.4))})`}
 if(par){const r=par.getBoundingClientRect();par.style.transform=`translate3d(0,${cl(-r.top/vh,-1,1)*-40}px,0) scale(${1+cl(1-(r.top+r.height/2)/vh,0,1)*.04})`}
 if(whole&&wimg.complete){const r=whole.getBoundingClientRect();const p=cl(-r.top/(whole.offsetHeight-vh));const box=wimg.parentElement;const max=wimg.offsetHeight-box.offsetHeight;wimg.style.transform=`translate3d(0,${-p*Math.max(0,max)}px,0)`;$('#wp').textContent=Math.round(p*100)+'%';$('#wbi').style.transform=`scaleX(${p})`}
};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame2)}},{passive:true});addEventListener('resize',frame2);wimg&&wimg.addEventListener('load',frame2);frame2();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"],a[href^="index.html#"]');if(!a)return;const h=a.getAttribute('href').replace('index.html','');if(page!=='home'&&a.getAttribute('href').startsWith('index.html'))return;const t=h.length>1&&document.querySelector(h);if(t){e.preventDefault();smoothTo(scrollY+t.getBoundingClientRect().top-(h==='#top'?0:10))}});
})();
