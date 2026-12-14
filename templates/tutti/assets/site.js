(()=>{
const S=window.SITE,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home';
const BTN=(t,h,c='')=>`<a class="btn ${c}" href="${h}">${t}<i>↗</i></a>`;
const SH=S.shades;
const fine=matchMedia('(pointer:fine)').matches;
let uid=0;

/* ---------- nails drawn in code (set builder, glyphs, trail) ---------- */
const SHAPES={
 Almond:'M50 3C72 12 92 48 92 92V150Q92 158 84 158H16Q8 158 8 150V92C8 48 28 12 50 3Z',
 Round:'M8 62C8 22 30 4 50 4C70 4 92 22 92 62V150Q92 158 84 158H16Q8 158 8 150Z',
 Square:'M8 16Q8 4 20 4H80Q92 4 92 16V150Q92 158 84 158H16Q8 158 8 150Z',
 Coffin:'M26 4H74Q80 4 82 10L92 58V150Q92 158 84 158H16Q8 158 8 150V58L18 10Q20 4 26 4Z'
};
const STAR=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}return d+'Z'};
const FLOWER='M50 6C60 6 64 18 70 22C78 18 90 20 92 30C94 40 84 46 84 50C84 54 94 60 92 70C90 80 78 82 70 78C64 82 60 94 50 94C40 94 36 82 30 78C22 82 10 80 8 70C6 60 16 54 16 50C16 46 6 40 8 30C10 20 22 18 30 22C36 18 40 6 50 6Z';
const light=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return(r*299+g*587+b*114)/1000>150};
const nail=(shape,c,art,ac,cls='')=>{const id='n'+(uid++);const P=SHAPES[shape]||SHAPES.Almond;let fill=c,ex='',defs='';
 if(art==='Chrome'){defs=`<linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset=".55" stop-color="#fff" stop-opacity=".9"/><stop offset=".8" stop-color="${c}"/><stop offset="1" stop-color="#333"/></linearGradient>`;fill=`url(#g${id})`}
 if(art==='Cat-eye'){defs=`<radialGradient id="g${id}" cx=".35" cy=".45" r=".7"><stop offset="0" stop-color="${ac}"/><stop offset=".25" stop-color="${ac}" stop-opacity=".5"/><stop offset=".6" stop-color="${c}"/></radialGradient>`;fill=`url(#g${id})`}
 if(art==='French')ex=`<path d="M0 0H100V40Q50 66 0 40Z" fill="${ac}"/>`;
 if(art==='Dots')ex=[[30,40],[66,30],[48,72],[26,104],[70,92],[50,132],[74,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${ac}"/>`).join('');
 if(art==='Checker'){defs=`<pattern id="p${id}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${c}"/><rect width="14" height="14" fill="${ac}"/><rect x="14" y="14" width="14" height="14" fill="${ac}"/></pattern>`;fill=`url(#p${id})`}
 if(art==='Stars')ex=[[34,46,13],[68,82,10],[36,118,9],[70,136,7]].map(([x,y,r])=>`<path d="${STAR(x,y,r)}" fill="${ac}"/>`).join('');
 if(art==='Swirl')ex=`<path d="M-4 40C20 20 40 60 64 40S104 20 108 44M-4 92C20 72 40 112 64 92S104 72 108 96M-4 140C20 120 40 160 64 140S104 120 108 144" fill="none" stroke="${ac}" stroke-width="9" stroke-linecap="round"/>`;
 return `<svg class="nail ${cls}" viewBox="0 0 100 162"><defs><clipPath id="c${id}"><path class="shape" d="${P}"/></clipPath>${defs}</defs><g clip-path="url(#c${id})"><path class="shape" d="${P}" fill="${fill}"/>${ex}<path d="M22 30C20 60 20 100 24 136" stroke="#fff" stroke-opacity=".5" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="30" cy="20" r="4" fill="#fff" fill-opacity=".7"/></g><path class="shape" d="${P}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/></svg>`};
const IMG=(src,alt,cls='',eager)=>`<img class="${cls}" src="${src}" alt="${alt||''}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" draggable="false">`;

/* ---------- chrome ---------- */
document.body.insertAdjacentHTML('afterbegin',`<header class="top" id="top"><a class="logo" href="index.html">${S.brand}<i></i></a><nav>${S.nav.map(([t,h])=>`<a href="${page==='home'?h:'index.html'+h}">${t}</a>`).join('')}</nav>${BTN('Book a set',page==='home'?'#book':'index.html#book','co')}<button class="mb" id="mb" aria-label="Menu"><span></span><span></span></button></header>
<div class="sheet">${S.nav.map(([t,h])=>`<a href="index.html${h}">${t}</a>`).join('')}<a href="index.html#book">Book</a></div>`);
const app=$('#app');
const SKIN=['#F2C9A8','#E7B48F','#C98E6A','#A8704E','#7E5039'];
const R={};
const ring=(t,id)=>`<svg class="ring" viewBox="0 0 200 200"><defs><path id="${id}" d="M100 100m-82 0a82 82 0 1 1 164 0a82 82 0 1 1-164 0"/></defs><text><textPath href="#${id}">${t}</textPath></text></svg>`;

R.hero=()=>`<section class="hero box" id="hero"><div class="head">
<div class="introw rv"><div class="blobp">${IMG(S.hero.blob,'Woman with bright makeup and pastel nails touching her lips','',1)}${ring(`${S.brand} NAIL CLUB ✦ ${S.city.toUpperCase()} ✦ EST ${S.est} ✦ `,'rg1')}</div><p class="intro">${S.brand} nail club. ${S.tagline}<small>Est. ${S.est} · ${S.city}</small></p></div>
<div class="t1 U">${[...S.hero.top].map((ch,i)=>ch===' '?' ':`<span class="pop" style="transition-delay:${i*.035}s">${ch}</span>`).join('')}</div>
<h1 class="t2 A">${[...S.hero.big].map((ch,i)=>ch===' '?' ':`<span class="pop ${i%4===1?'o':''}" style="transition-delay:${.18+i*.04}s">${ch}</span>`).join('')}</h1>
${S.stickers.map((s,i)=>`<span class="stk" style="${['left:2%;top:64%;--r2:-8deg;transform:rotate(-8deg);background:var(--lime)','right:1%;top:44%;--r2:9deg;transform:rotate(9deg);background:var(--coral)','right:4%;top:72%;--r2:-6deg;transform:rotate(-6deg);background:var(--sky)','left:34%;top:96%;--r2:5deg;transform:rotate(5deg);background:#fff','left:36%;top:0%;--r2:-12deg;transform:rotate(-12deg);background:var(--butter)','right:34%;top:98%;--r2:7deg;transform:rotate(7deg);background:var(--lime)'][i]}">${s}</span>`).join('')}</div>
<div class="pillw" id="pillw"><div class="pill" id="pill">${IMG(S.hero.photo,S.hero.alt,'',1)}<a class="cur" id="cur" href="#book" aria-label="Book a set">${ring('BOOK A SET ✦ BOOK A SET ✦ BOOK A SET ✦ ','rg2')}<b>↗</b></a></div>
<div class="pmeta"><span><i></i>Booking this week</span><span>Tue–Sun</span></div></div></section>`;

R.shades=()=>`<section class="shbar box" id="shades"><div class="lab"><span>The shade bar</span><span>${SH.length} shades. Zero rush.</span></div>
<div class="mid"><div class="name U" id="bigname"></div></div><svg class="bigbottle" viewBox="0 0 120 200"><rect x="44" y="0" width="32" height="62" rx="6" fill="#111"/><rect x="38" y="56" width="44" height="12" rx="3" fill="#222"/><path d="M20 78Q20 66 32 66H88Q100 66 100 78V180Q100 196 84 196H36Q20 196 20 180Z" fill="rgba(255,255,255,.35)" stroke="#111" stroke-width="3"/><path class="liq" id="liq" d="M24 96Q60 86 96 96V180Q96 192 84 192H36Q24 192 24 180Z" fill="#540C2F"/><path d="M34 100V176" stroke="#fff" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><text x="60" y="150" text-anchor="middle" font-family="Anton" font-size="20" fill="#fff" id="btxt">${S.brand}</text></svg>
<div class="hex" id="hex"></div><div class="swatch" id="sw">${SH.map((s,i)=>`<button style="--c:${s.h}" data-i="${i}" aria-label="${s.n}" class="${i?'':'on'}"></button>`).join('')}</div>
<div class="foot"><b id="wear">Wear plum</b>${BTN('Book this shade','#book','lt')}</div></section>`;

R.about=()=>{let w=0;const words=S.about.split(' ').map(x=>`<span class="w" style="--i:${w++}">${x}</span>`).join(' ');
 return `<section class="aboutw" id="about"><div class="about box"><span class="chip">About ${S.brand}</span><p class="U" id="abt">${words}</p>${BTN('Book a set','#book','co')}<svg class="fl" viewBox="0 0 100 100"><path d="${FLOWER}"/></svg></div></section>`};

R.sets=()=>`<section class="sec boring" id="sets"><div class="hd"><div class="t1 U rv">Life’s too short for</div><h2 class="t2 A rv">B<span class="nailglyph">${nail('Almond','#FF8FD8','Solid','#fff')}</span>ring nails.</h2></div>
<div class="stack" id="stack">${S.sets.map((s,i)=>`<article class="card ${['#540C2F'].includes(s.bg)?'dk':''}" style="--bg:${s.bg};--i:${i}"><div class="in"><div class="txt"><div class="tags">${s.tag.map(t=>`<span class="chip">${t}</span>`).join('')}</div><div class="bt"><small>0${i+1} / 0${S.sets.length}</small><h3 class="A">${s.n}</h3><p>${s.d}</p>${BTN('Book this set','#book',s.bg==='#540C2F'?'co':'')}</div></div><figure>${IMG(s.img,s.alt)}</figure></div></article>`).join('')}</div></section>
<div class="mq"><div class="tr">${[...Array(2)].map(()=>['Art','Builder','French','Press-ons','Cat-eye','Chrome','Gel',S.city].map(w=>`<span>${w}</span>`).join('')).join('')}</div></div>`;

R.promise=()=>`<section class="promise box" id="promise"><span class="chip">The ${S.brand} promise</span><h2 class="U rv">${S.promise.join(' ')}</h2><span class="gl A">${[...'GLOSSY.'].map(c=>`<span>${c}</span>`).join('')}</span><div class="trail" id="trail"></div></section>`;

R.menu=()=>`<section class="sec menu" id="menu"><div class="hd"><h2 class="U rv">The menu</h2><p class="rv">${S.menuNote}</p></div>${S.menu.map((m,i)=>`<div class="mrow" data-img="${m.img}"><button class="q"><small>0${i+1}</small><h3 class="A">${m.c}</h3><span class="th">${IMG(m.img,m.c+' set at '+S.brand)}</span><span class="pl">+</span></button><div class="a"><div><div class="mlist">${m.items.map(([n,t,p])=>`<div class="mi"><div><b>${n}</b><span>${t}</span></div><em>$${p}</em></div>`).join('')}</div></div></div></div>`).join('')}<div class="follow" id="follow"><img alt="" src="${S.menu[0].img}"></div></section>`;

R.ritual=()=>`<section class="ritual" id="ritual"><div class="stick box"><div class="l"><span class="chip">How a set is made</span><h2 class="A" id="rw">${S.steps[0].t}</h2><p id="rd">${S.steps[0].d}</p><ol>${S.steps.map((s,i)=>`<li data-i="${i}"><b>${i+1}</b><i></i><span class="A">${s.t}</span></li>`).join('')}</ol></div>
<div class="r"><div class="arch">${S.steps.map((s,i)=>IMG(s.img,s.t+' step at the nail table','ph')).join('')}<span class="cnt" id="rc">1 / 4</span></div><span class="lab" id="rl">${S.steps[0].chip}</span></div></div></section>`;

R.journal=()=>`<section class="sec jr" id="journal"><div class="hd"><h2 class="U rv">Fresh off the table.</h2>${BTN(S.insta,'https://instagram.com','')}</div>
<div class="track" id="track">${S.journal.map(j=>`<article class="jc"><div class="meta"><span class="chip" style="background:${j.c}">${j.tag}</span><small>${S.est}</small></div><h3 class="A">${j.t}</h3><figure>${IMG(j.img,j.t)}</figure></article>`).join('')}</div><div class="tip">← Drag →</div></section>`;

R.build=()=>`<section class="build box" id="build"><span class="chip">Build your set</span><h2 class="U rv">Dream it. Book it.</h2>
<div class="bgrid"><div class="ctl"><div class="grp"><h4 class="A">01 — Shape</h4><div class="opts" id="shp">${S.shapes.map((s,i)=>`<button class="${i?'':'on'}" data-v="${s}">${s}</button>`).join('')}</div></div>
<div class="grp"><h4 class="A">02 — Colour <span id="shn">${SH[0].n}</span></h4><div class="shd" id="shd">${SH.map((s,i)=>`<button class="bot ${i?'':'on'}" style="--c:${s.h}" data-i="${i}" aria-label="${s.n}"></button>`).join('')}</div></div>
<div class="grp"><h4 class="A">03 — Art</h4><div class="opts" id="art">${S.arts.map((s,i)=>`<button class="${i?'':'on'}" data-v="${s}">${s}</button>`).join('')}</div></div>
<div class="grp row"><button class="mini" id="all">Paint all</button><button class="mini" id="rnd">Shuffle ✦</button><span id="skins">${SKIN.map((s,i)=>`<button class="sk ${i===1?'on':''}" style="--s:${s}" data-s="${i}" aria-label="Skin tone ${i+1}"></button>`).join('')}</span></div></div>
<div class="panel"><div class="sumc"><span class="chip">Your set</span><b class="A" id="sum">Almond · Plum · Solid</b><a class="btn" id="bookset" href="#book">Book this set<i>↗</i></a></div>
<div class="hand" id="hand">${[...Array(5)].map((_,i)=>`<div class="finger" data-i="${i}" style="--h:${[62,84,92,86,56][i]}%;--rot:${[-14,-5,0,5,16][i]}deg;--skin:${SKIN[1]}"><span class="skin"></span><span class="knuckle"></span><div class="nw"></div></div>`).join('')}</div>
<div class="tip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11V5a2 2 0 0 1 4 0v6m0-1a2 2 0 0 1 4 0v3m-8-2a2 2 0 0 0-4 0v3c0 4 3 7 7 7h1c3 0 6-3 6-6v-3"/></svg>Tap a nail to paint it</div></div></div></section>`;

R.faq=()=>`<section class="faqw box" id="faq"><div class="faq"><h2 class="U rv">Good to know.</h2><div>${S.faq.map(([q,a],i)=>`<div class="it ${i?'':'open'}"><button class="q">${q}<i>+</i></button><div class="a"><div><p>${a}</p></div></div></div>`).join('')}</div></div></section>`;

R.studio=()=>`<section class="studio box" id="studio">${IMG(S.studio.img,S.studio.alt,'bg')}<div class="scard rv"><span class="chip">The studio</span><h2 class="U">${S.studio.t}</h2><p>${S.address}. ${S.studio.d}</p></div></section>`;

R.feed=()=>`<section class="feed box" id="feed"><div class="hd"><h2 class="U rv">Follow ${S.brand}.</h2>${BTN(S.insta,'https://instagram.com','')}</div>
<div class="ticker"><div class="tr">${[...S.feed,...S.feed].map((f,i)=>`<a class="post" href="https://instagram.com" target="_blank" rel="noopener" style="--t:${[-3,2,-1.5,3,-2][i%5]}deg">${IMG(f,S.brand+' nail set on Instagram')}</a>`).join('')}</div></div></section>`;

R.book=()=>{const q=new URLSearchParams(location.search).get('set')||'';return `<section class="book box" id="book"><div class="grid"><div><span class="off">${S.offer}</span><h2 class="U rv">Save your seat.</h2>
<div class="info"><div><small>Find us</small>${S.address}</div><div><small>Hours</small>${S.hours}</div><div><small>Say hi</small><a href="tel:${S.phoneHref}">${S.phone}</a></div></div></div>
<form class="form rv" id="form" novalidate><div class="preview full" id="pv"><span id="pvt">${q||'Build a set above and it lands here'}</span></div><label>Name<input name="n" autocomplete="name" placeholder="Your name"></label><label>Phone / WhatsApp<input name="p" type="tel" autocomplete="tel" placeholder="${S.phone}"></label><label>Preferred date<input name="d" type="date"></label><label>Time<input name="t" type="time" value="14:00"></label><label class="full">Your set / inspo<textarea name="m" id="msg" placeholder="almond · plum · french">${q?'I’d love: '+q:''}</textarea></label><div class="full"><button class="btn wide" type="submit">Request booking<i>↘</i></button></div></form></div></section>`};

R.foot=()=>`<footer class="foot"><div class="fin"><div class="cols"><div><span class="logo" style="font-size:34px">${S.brand}<i></i></span><p style="margin-top:10px;max-width:280px">Soft hands, loud nails. See you at the table.</p></div><div><small>Studio</small><a href="#about">About</a><a href="#journal">Journal</a><a href="#faq">FAQ</a></div><div><small>Services</small><a href="#menu">Menu</a><a href="#build">Build a set</a><a href="#book">Book</a></div><div><small>Contact</small><a href="tel:${S.phoneHref}">${S.phone}</a><span>${S.address}</span><a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a></div></div>
<div class="big" id="fbig">${[...S.brand].map(c=>`<span>${c}</span>`).join('')}</div><div class="bt"><span>© ${new Date().getFullYear()} ${S.brand} nail club · ${S.city}</span><span>Drag the stickers ✦</span></div>
<div class="play">${['GLOSSY','✦ HI!','CHROME','FRENCH','★'].map((s,i)=>`<span class="stk" style="${['left:8%;top:56%;background:var(--lime);--r2:-10deg;transform:rotate(-10deg)','left:38%;top:48%;background:#fff;--r2:6deg;transform:rotate(6deg)','right:12%;top:54%;background:var(--coral);--r2:-5deg;transform:rotate(-5deg)','right:30%;top:74%;background:var(--sky);--r2:12deg;transform:rotate(12deg)','left:22%;top:78%;background:var(--butter);--r2:4deg;transform:rotate(4deg)'][i]}">${s}</span>`).join('')}</div></div></footer><div class="toast" id="toast"></div>`;

const P={home:()=>R.hero()+R.shades()+R.about()+R.sets()+R.promise()+R.menu()+R.ritual()+R.journal()+R.build()+R.faq()+R.studio()+R.feed()+R.book(),
 nf:()=>`<section class="nf box"><div><b class="A">4${nail('Almond','#540C2F','Stars','#C8EB5C').replace('class="nail "','class="nail" style="display:inline-block;width:.42em;vertical-align:-.05em"')}4</b><p>Oops, this page chipped.</p>${BTN('Back home','index.html')}</div></section>`};
app.innerHTML=(P[page]||P.home)();
document.body.insertAdjacentHTML('beforeend',page==='home'?R.foot():'<div class="toast" id="toast"></div>');

/* menu sheet */
$('#mb').onclick=()=>document.body.classList.toggle('mopen');$$('.sheet a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('mopen')));

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.boring .hd,.promise,.foot .big').forEach(x=>io.observe(x));requestAnimationFrame(()=>$('.hero')?.classList.add('in'));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3000)};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* hero pill: cursor badge */
const pill=$('#pill'),cur=$('#cur');
if(pill&&fine){let tx=0,ty=0,x=0,y=0,on=false,raf=0;const loop=()=>{x+=(tx-x)*.16;y+=(ty-y)*.16;cur.style.transform=`translate(${x}px,${y}px)`;if(on||Math.abs(tx-x)+Math.abs(ty-y)>.5)raf=requestAnimationFrame(loop);else raf=0};
 pill.addEventListener('pointermove',e=>{const r=pill.getBoundingClientRect();tx=e.clientX-r.left-r.width+150;ty=e.clientY-r.top-r.height+150;if(!raf)raf=requestAnimationFrame(loop)});
 pill.addEventListener('pointerenter',()=>{on=true;pill.classList.add('hv')});pill.addEventListener('pointerleave',()=>{on=false;tx=0;ty=0;pill.classList.remove('hv');if(!raf)raf=requestAnimationFrame(loop)});}

/* ---------- builder hand ---------- */
const hand=$('#hand');
if(hand){const st={shade:0,shape:'Almond',art:'Solid'};const fingers=$$('.finger',hand);
 const nails=[[0,'Solid',9],[1,'Dots',0],[2,'French',4],[6,'Stars',9],[3,'Checker',4]].map(([c,a,ac])=>({c,a,ac}));
 const accentFor=c=>light(SH[c].h)?0:(c===2?0:2);
 const drawN=(i,anim)=>{const f=fingers[i],n=nails[i];f.querySelector('.nw').innerHTML=nail(st.shape,SH[n.c].h,n.a,SH[n.ac].h);if(anim){f.classList.remove('wig');void f.offsetWidth;f.classList.add('wig');sparks(f,SH[n.c].h)}};
 const sum=()=>{const n=nails;const same=n.every(x=>x.c===n[0].c&&x.a===n[0].a);const t=`${st.shape} · ${same?SH[n[0].c].n+' · '+n[0].a:'Mix & match'}`;$('#sum').textContent=t;$('#bookset').dataset.set=t+' ('+n.map(x=>SH[x.c].n+' '+x.a.toLowerCase()).join(', ')+')'};
 const sparks=(f,c)=>{const r=f.getBoundingClientRect(),h=hand.getBoundingClientRect();const d=document.createElement('span');d.className='drip';d.style.setProperty('--c',c);f.appendChild(d);setTimeout(()=>d.remove(),600);
  for(let k=0;k<7;k++){const s=document.createElement('span');s.className='spark';s.style.left=(r.left-h.left+r.width/2-11)+'px';s.style.top=(r.top-h.top+20)+'px';s.style.setProperty('--dx',(Math.random()*140-70)+'px');s.style.setProperty('--dy',(-Math.random()*110-20)+'px');s.innerHTML=`<svg viewBox="0 0 40 40"><path d="${STAR(20,20,18)}" fill="${['#C8EB5C','#FF8769','#fff','#540C2F'][k%4]}"/></svg>`;hand.appendChild(s);setTimeout(()=>s.remove(),950)}};
 fingers.forEach((f,i)=>{drawN(i);f.addEventListener('click',()=>{nails[i]={c:st.shade,a:st.art,ac:accentFor(st.shade)};drawN(i,true);sum()})});
 $('#shd').onclick=e=>{const b=e.target.closest('.bot');if(!b)return;st.shade=+b.dataset.i;$$('#shd .bot').forEach(x=>x.classList.toggle('on',x===b));$('#shn').textContent=SH[st.shade].n};
 const opt=(id,k)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;st[k]=b.dataset.v;$$(id+' button').forEach(x=>x.classList.toggle('on',x===b));if(k==='shape'){fingers.forEach(f=>{f.querySelectorAll('path.shape').forEach(p=>p.setAttribute('d',SHAPES[st.shape]));f.classList.remove('wig');void f.offsetWidth;f.classList.add('wig')});sum()}};
 opt('#shp','shape');opt('#art','art');
 $('#all').onclick=()=>{fingers.forEach((f,i)=>setTimeout(()=>{nails[i]={c:st.shade,a:st.art,ac:accentFor(st.shade)};drawN(i,true);sum()},i*110))};
 $('#rnd').onclick=()=>{fingers.forEach((f,i)=>setTimeout(()=>{const c=Math.random()*SH.length|0;nails[i]={c,a:S.arts[Math.random()*S.arts.length|0],ac:(c+3+(Math.random()*5|0))%SH.length};drawN(i,true);sum()},i*90))};
 $('#skins').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#skins button').forEach(x=>x.classList.toggle('on',x===b));fingers.forEach(f=>f.style.setProperty('--skin',SKIN[+b.dataset.s]))};
 $('#bookset').addEventListener('click',()=>{const t=$('#bookset').dataset.set;if(t){$('#msg').value='I’d love: '+t;$('#pvt').textContent=$('#sum').textContent;$('#pv').querySelectorAll('svg').forEach(s=>s.remove());$('#pv').insertAdjacentHTML('afterbegin',nails.map(n=>nail(st.shape,SH[n.c].h,n.a,SH[n.ac].h)).join(''))}});
 sum();}

/* ---------- shade bar ---------- */
const sw=$('#sw');if(sw){let si=0,auto=true;const show=i=>{si=i;const s=SH[i];const bar=$('.shbar');const lt=light(s.h);bar.style.setProperty('--sh',lt?s.h:'#FF8769');bar.style.setProperty('--fg',lt?'#111':s.h);
 $('#bigname').innerHTML=[...s.n].map((c,j)=>`<span style="animation-delay:${j*.04}s">${c===' '?'&nbsp;':c}</span>`).join('');$('#hex').textContent=`${s.h} · ${s.d}`;$('#liq').setAttribute('fill',s.h);$('#btxt').setAttribute('fill',lt?'#111':'#fff');$('#wear').textContent='Wear '+s.n.toLowerCase();$$('button',sw).forEach((b,j)=>b.classList.toggle('on',j===i))};
 sw.addEventListener('click',e=>{const b=e.target.closest('button');if(b){auto=false;show(+b.dataset.i)}});sw.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&fine){auto=false;show(+b.dataset.i)}});
 show(0);setInterval(()=>{if(auto&&!document.hidden)show((si+1)%SH.length)},2600);}

/* drag-scroll journal */
const tr=$('#track');if(tr){let dn=false,sx=0,sl=0,v=0,lx=0;tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;sx=e.clientX;sl=tr.scrollLeft;lx=e.clientX;tr.classList.add('drag')});
 addEventListener('pointermove',e=>{if(!dn)return;tr.scrollLeft=sl-(e.clientX-sx);v=e.clientX-lx;lx=e.clientX});
 addEventListener('pointerup',()=>{if(!dn)return;dn=false;tr.classList.remove('drag');let k=v*1.4;const f=()=>{tr.scrollLeft-=k;k*=.92;if(Math.abs(k)>.5)requestAnimationFrame(f)};f()});}

/* accordions */
$$('.mrow .q').forEach(b=>b.onclick=()=>{const r=b.parentElement;$$('.mrow').forEach(x=>x!==r&&x.classList.remove('open'));r.classList.toggle('open')});
$$('.faq .q').forEach(b=>b.onclick=()=>{const r=b.parentElement;$$('.faq .it').forEach(x=>x!==r&&x.classList.remove('open'));r.classList.toggle('open')});

/* menu: photo follows the cursor */
const fol=$('#follow');if(fol&&fine){const fi=$('img',fol);let tx=0,ty=0,x=0,y=0,a=0,raf=0,on=false;const loop=()=>{const dx=tx-x;x+=dx*.14;y+=(ty-y)*.14;a+=(cl(dx*.08,-12,12)-a)*.1;fol.style.transform=`translate(${x}px,${y}px) rotate(${a}deg)`;if(on||Math.abs(dx)>.5)raf=requestAnimationFrame(loop);else raf=0};
 $$('.mrow').forEach(r=>{r.addEventListener('pointerenter',()=>{fi.src=r.dataset.img;fol.classList.add('on');on=true;if(!raf)raf=requestAnimationFrame(loop)});r.addEventListener('pointerleave',()=>{fol.classList.remove('on');on=false})});
 $('#menu').addEventListener('pointermove',e=>{const m=$('#menu').getBoundingClientRect();tx=e.clientX-m.left-130;ty=e.clientY-m.top-170});}

/* promise: nail trail */
const pr=$('#promise'),trail=$('#trail');if(pr&&fine){let last=0,k=0;pr.addEventListener('pointermove',e=>{const now=performance.now();if(now-last<70)return;last=now;const r=pr.getBoundingClientRect();const d=document.createElement('span');d.className='tn';d.style.left=(e.clientX-r.left-14)+'px';d.style.top=(e.clientY-r.top-22)+'px';d.style.setProperty('--r',(Math.random()*60-30)+'deg');d.innerHTML=k%3===2?`<svg viewBox="0 0 40 40"><path d="${STAR(20,20,18)}" fill="#540C2F"/></svg>`:nail(['Almond','Coffin','Round'][k%3],['#FF8769','#CFE685','#540C2F','#fff','#7CC6FF'][k%5],'Solid','#fff');k++;trail.appendChild(d);setTimeout(()=>d.remove(),900)})}

/* draggable stickers */
$$('.stk').forEach(s=>{let dn=false,ox=0,oy=0,bx=0,by=0;s.addEventListener('pointerdown',e=>{dn=true;s.setPointerCapture(e.pointerId);ox=e.clientX;oy=e.clientY;const m=(s.style.translate||'0px 0px').split(' ');bx=parseFloat(m[0])||0;by=parseFloat(m[1])||0;s.style.transition='none'});
 s.addEventListener('pointermove',e=>{if(dn)s.style.translate=`${bx+e.clientX-ox}px ${by+e.clientY-oy}px`});const up=()=>{dn=false;s.style.transition=''};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up)});

/* form */
const form=$('#form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=form.n.value.trim();if(!n){toast('Add your name ✦');form.n.focus();return}if(!form.p.value.trim()){toast('Add a phone number ✦');form.p.focus();return}toast(`Yay ${n.split(' ')[0]}! We’ll text you to confirm`);form.reset()});

/* ---------- scroll scenes ---------- */
const top=$('#top'),pw=$('#pillw'),pimg=pill&&$('img',pill),words=$$('#abt .w'),abt=$('#abt'),cards=$$('.card'),rit=$('#ritual'),rimgs=$$('.arch .ph'),rli=$$('.ritual li'),stu=$('.studio .bg'),big=$('#fbig');
let ly=0,tk=false,rs=-1,lw=-1;
const frame=()=>{tk=false;const y=scrollY,vh=innerHeight;if(y>ly+4&&y>300)top.classList.add('hide');else if(y<ly-4)top.classList.remove('hide');ly=y;
 if(pw){const r=pw.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=cl((vh-r.top)/(vh*.95));const ins=(1-p)*7;pill.style.clipPath=`inset(0 ${ins}% round ${Math.round(400-(400-28)*p)}px)`;pimg.style.transform=`translateY(${(p-.5)*-8}%) scale(${1.16-.1*p})`}}
 if(abt){const r=abt.getBoundingClientRect();if(r.bottom>-50&&r.top<vh){const p=cl((vh*.85-r.top)/(r.height+vh*.25));const n=Math.round(p*words.length);if(n!==lw){lw=n;words.forEach((w,i)=>w.classList.toggle('on',i<n))}}}
 if(cards.length){cards.forEach((c,i)=>{const nx=cards[i+1];let s=0;if(nx){const a=c.getBoundingClientRect(),b=nx.getBoundingClientRect();s=cl(1-(b.top-a.top)/a.height)}c.firstElementChild.style.transform=s>0?`scale(${1-s*.06}) translateY(${-s*14}px)`:'';c.firstElementChild.style.filter=s>.02?`brightness(${1-s*.18})`:''})}
 if(rit){const r=rit.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=cl(-r.top/(r.height-vh));const a=Math.min(3,Math.floor(p*4.0001));
  rimgs.forEach((im,i)=>{const q=cl(p*4-i+.35);im.style.clipPath=i?`inset(${(1-q)*100}% 0 0 0)`:'none';im.style.transform=`scale(${1.12-.12*q})`});
  if(a!==rs){rs=a;const s=S.steps[a];$('#rw').textContent=s.t;$('#rd').textContent=s.d;$('#rl').textContent=s.chip;$('#rc').textContent=`${a+1} / 4`;rli.forEach((l,i)=>{l.classList.toggle('on',i===a);l.classList.toggle('done',i<a)});$('#rw').animate([{transform:'translateY(30%)',opacity:0},{transform:'none',opacity:1}],{duration:500,easing:'cubic-bezier(.34,1.56,.64,1)'})}}}
 if(stu){const r=stu.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=(vh-r.top)/(vh+r.height);stu.style.transform=`translateY(${(p-.5)*-12}%) scale(1.15)`}}
};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href');if(h&&h.startsWith('#')&&h.length>1){const t=document.querySelector(h);if(t){e.preventDefault();document.body.classList.remove('mopen');t.scrollIntoView({behavior:'smooth'})}}});
})();
