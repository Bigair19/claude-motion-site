(function(){
const D=window.EL,{$,$$}=D,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(pointer:fine)').matches;
/* ---------- hero scan */
const hero=$('#hero'),subj=$('#subj'),scan=$('#scanimg'),lens=$('#lens'),gcv=$('#grid');
const g=gcv.getContext('2d');const drawGrid=()=>{const r=subj.getBoundingClientRect();gcv.width=r.width;gcv.height=r.height;g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;for(let x=0;x<r.width;x+=14){g.beginPath();g.moveTo(x,0);g.lineTo(x,r.height);g.stroke()}for(let y=0;y<r.height;y+=14){g.beginPath();g.moveTo(0,y);g.lineTo(r.width,y);g.stroke()}};drawGrid();addEventListener('resize',drawGrid);
let tx=innerWidth*.5,ty=innerHeight*.4,cx=tx,cy=ty,user=false,lastMove=0;
if(fine){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;user=true;lastMove=performance.now()});hero.addEventListener('pointerleave',()=>{user=false})}
hero.addEventListener('touchmove',e=>{const r=hero.getBoundingClientRect(),t=e.touches[0];tx=t.clientX-r.left;ty=t.clientY-r.top;user=true;lastMove=performance.now()},{passive:true});
const zones=[[.5,.08,'forehead'],[.38,.17,'left cheek'],[.66,.15,'right cheek'],[.58,.16,'nose'],[.58,.25,'chin'],[.48,.33,'neck'],[.66,.34,'hand']];
const rh=$('#rh'),rb=$('#rb'),rt=$('#rt'),zone=$('#zone');let vh=72,vb=.86,vt=31.8;
(function lp(t){if(!user||t-lastMove>4000){const r=subj.getBoundingClientRect(),hr=hero.getBoundingClientRect(),a=t/2600;tx=r.left-hr.left+r.width*(.53+.14*Math.sin(a));ty=r.top-hr.top+r.height*(.19+.07*Math.sin(a*1.7))}
 cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;
 lens.style.left=cx+'px';lens.style.top=cy+'px';lens.classList.add('on');lens.classList.toggle('flip',cx>hero.offsetWidth*.62);
 const r=subj.getBoundingClientRect(),hr=hero.getBoundingClientRect(),lx=cx-(r.left-hr.left),ly=cy-(r.top-hr.top),rad=lens.offsetWidth/2;
 const cp=`circle(${rad}px at ${lx}px ${ly}px)`;scan.style.clipPath=cp;gcv.style.clipPath=cp;
 // readouts drift with position
 const nx=lx/r.width,ny=ly/r.height;let best=zones[0],bd=9;zones.forEach(z=>{const d=Math.hypot(z[0]-nx,z[1]-ny);if(d<bd){bd=d;best=z}});
 const th=bd<.12?60+Math.round(30*Math.abs(Math.sin(nx*7+ny*5))):0,tb=bd<.12?.7+.25*Math.abs(Math.cos(nx*9)):0,tt=bd<.12?31+Math.abs(Math.sin(ny*6))*2.4:0;
 vh+=(th-vh)*.08;vb+=(tb-vb)*.08;vt+=(tt-vt)*.08;rh.textContent=Math.round(vh);rb.textContent=vb.toFixed(2);rt.textContent=vt.toFixed(1);zone.textContent='Zone · '+(bd<.12?best[2]:'searching');
 requestAnimationFrame(lp)})(0);
const clk=$('#clock');setInterval(()=>{clk.textContent=new Date().toLocaleTimeString('en-GB')},1000);
/* ---------- trust */
const ic='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8.5 6.5 12 13 4.5"/></svg>';
$('#tr').innerHTML=['Clinically tested','Dermatologist reviewed','Fragrance free','pH balanced','Recyclable aluminium'].map(t=>`<span>${ic}${t}</span>`).join('');
/* ---------- philosophy word fill */
const big=$('#big');big.innerHTML=big.textContent.split(' ').map(w=>`<span class="w2${/numbers|percentages/.test(w)?' n':''}">${w}</span>`).join(' ');const bw=$$('.w2',big);
/* ---------- system */
const P=D.products,sys=$('#sys'),spec=$('#spec');
sys.innerHTML=P.map((p,i)=>`<button class="tube${i==1?' on':''}" data-i="${i}" aria-label="${p.n}"><div class="tt"><b class="mono">${p.code}</b><span class="sw" style="background:${p.c}"></span></div><div class="ti"><img src="${p.img}" alt="${p.n} tube" decoding="async"></div><div class="bb"><div><b>${p.n}</b><span>${p.size}</span></div><em class="mono">${D.fmt(p.p)}</em></div></button>`).join('');
const tubes=$$('.tube',sys);let si=1;
const showSpec=i=>{si=i;tubes.forEach((t,j)=>t.classList.toggle('on',j==i));spec.classList.add('sw');setTimeout(()=>{const p=P[i];
 spec.innerHTML=`<div class="sh"><span class="pill" style="background:#fff"><span class="sw" style="width:10px;height:10px;border-radius:50%;background:${p.c}"></span>${p.code} · ${p.short}</span><h3 style="margin-top:14px">${p.n}</h3><p>${p.x}</p><div class="meta"><span class="pill" style="background:#fff">pH ${p.ph}</span><span class="pill" style="background:#fff">${p.time.join(' + ')}</span><span class="pill" style="background:#fff">${p.tex}</span></div></div>
 <div class="acts">${p.act.map(a=>{const v=parseFloat(a[1])||0,w=a[1].includes('SPF')?100:Math.min(100,v*8);return `<div class="act"><b>${a[0]}</b><b class="mono">${a[1]}</b><div class="bar"><i style="background:${p.c};transform:scaleX(0)" data-w="${w/100}"></i></div><span>${a[2]}</span></div>`}).join('')}</div>
 <div class="bx"><b class="mono">${D.fmt(p.p)}</b><span class="lab" style="color:var(--mut);font-size:13px">${p.size} · free UK delivery over £40</span><button class="btn a" data-add="${p.id}">Add to bag</button><a class="btn l" href="product.html?id=${p.id}">Full details</a></div>`;
 spec.classList.remove('sw');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.act .bar i',spec).forEach(b=>b.style.transform=`scaleX(${b.dataset.w})`)));
 $('[data-add]',spec).onclick=e=>{D.add(p.id,1,e.currentTarget)}},300)};
showSpec(1);
// squeeze: press and hold to extrude a ribbon of product
tubes.forEach((t,i)=>{let hold=null,rib=null;
 const start=()=>{t.classList.add('sq');const p=P[i],ti=$('.ti',t);rib=document.createElementNS('http://www.w3.org/2000/svg','svg');rib.setAttribute('viewBox','0 0 120 120');rib.classList.add('ribbon');rib.style.bottom=(t.offsetHeight*.16+ti.offsetHeight*1.0-6)+'px';rib.innerHTML=`<path d="M60 118 C60 80 30 80 40 50 C50 22 88 34 80 12" stroke="${p.c}" stroke-dasharray="200" stroke-dashoffset="200"/><path d="M60 118 C60 80 30 80 40 50 C50 22 88 34 80 12" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-dasharray="200" stroke-dashoffset="200" transform="translate(-3 -2)"/>`;t.append(rib);
  const t0=performance.now();hold=requestAnimationFrame(function f(tt){const k=Math.min(1,(tt-t0)/900);$$('path',rib).forEach(pa=>pa.style.strokeDashoffset=200*(1-k));if(k<1)hold=requestAnimationFrame(f)})};
 const end=()=>{cancelAnimationFrame(hold);t.classList.remove('sq');if(rib){const r=rib;r.style.transition='opacity .6s';r.style.opacity=0;setTimeout(()=>r.remove(),600);rib=null}};
 t.addEventListener('pointerdown',start);t.addEventListener('pointerup',end);t.addEventListener('pointerleave',end);t.addEventListener('pointercancel',end);
 t.addEventListener('click',()=>showSpec(i))});
/* ---------- routine builder */
const cz=$('#cz');let sel=new Set(['aging']),tod='AM';
cz.innerHTML=D.concerns.map(c=>`<button data-k="${c[0]}" class="${sel.has(c[0])?'on':''}"><i></i>${c[1]}</button>`).join('');
const order=['e01','e02','e03','e04'];
const build=()=>{let L=P.filter(p=>p.time.includes(tod)&&(p.id=='e01'||(tod=='AM'&&p.id=='e04')||p.concern.some(c=>sel.has(c))));if(!sel.size)L=[];L.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
 $('#steps').innerHTML=L.length?L.map((p,i)=>`<li style="animation-delay:${i*.08}s"><i class="mono">${i+1}</i><div class="im"><img src="${p.img}" alt=""></div><div><b>${p.n}</b><span>${['Massage for 30 seconds, rinse','Two drops, press in','Pea-sized amount, last step at night','Two finger lengths, last step every morning'][order.indexOf(p.id)]}</span></div><em class="mono">${D.fmt(p.p)}</em></li>`).join(''):'<span class="none">Pick at least one concern to build a routine.</span>';
 $('#bcount').textContent=L.length+(L.length==1?' step':' steps');$('#btime').textContent='≈ '+Math.max(0,L.length)+' min';$('#btot').textContent=D.fmt(L.reduce((a,p)=>a+p.p,0));$('#addr').dataset.ids=L.map(p=>p.id).join(',')};
$$('#cz button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sel.has(k)?sel.delete(k):sel.add(k);b.classList.toggle('on');build()});
const tb=$$('#ampm button'),tind=$('#ampm i');const setT=b=>{tod=b.dataset.t;tb.forEach(x=>x.classList.toggle('on',x==b));tind.style.width=b.offsetWidth+'px';tind.style.transform=`translateX(${b.offsetLeft-4}px)`;build()};
tb.forEach(b=>b.onclick=()=>setT(b));requestAnimationFrame(()=>setT(tb[0]));
$('#addr').onclick=e=>{const ids=(e.currentTarget.dataset.ids||'').split(',').filter(Boolean);if(!ids.length)return;ids.forEach(id=>D.add(id,1,null,true));D.toast(`${ids.length} products added`,'View bag',D.openBag)};
/* ---------- depth */
const skin=$('#skin'),dots=$('#dots'),cells=$('#cells');
const drawCells=()=>{const w=skin.offsetWidth,h=skin.offsetHeight;let s='';const rows=[[.13,.0,.16,26,10],[.16,.38,.18,46,20],[.38,1,.3,70,32]];rows.forEach(([y0,y1,_,cw,ch],ri)=>{const top=[0,.13,.38][ri]*h,bot=[.13,.38,1][ri]*h;for(let y=top+ch/2;y<bot;y+=ch+4)for(let x=(Math.round(y)%2)*cw/2;x<w;x+=cw+6)s+=`<rect x="${x}" y="${y-ch/2}" width="${cw}" height="${ch}" rx="${ch/2}" fill="none" stroke="rgba(120,50,30,.18)"/>`});cells.setAttribute('viewBox',`0 0 ${w} ${h}`);cells.innerHTML=s};drawCells();addEventListener('resize',()=>{drawCells();placeDots(di)});
$('#dtabs').innerHTML=P.map((p,i)=>`<button class="${i==1?'on':''}" data-i="${i}"><i style="background:${p.c}"></i>${p.code} ${p.short}</button>`).join('');
let di=1;const LY=[.065,.255,.62];
const placeDots=i=>{di=i;const p=P[i],w=skin.offsetWidth,h=skin.offsetHeight;dots.innerHTML=p.act.map((a,j)=>`<div class="mol${j%2?' flip':''}" style="transform:translate(${w*(.2+j*.28)}px,-40px);opacity:0"><i style="background:${p.c}"></i><span><b>${a[0]}</b> · ${D.layers[a[3]]}</span></div>`).join('');
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.mol',dots).forEach((m,j)=>{const a=p.act[j];m.style.transitionDelay=j*.15+'s';const nar=w<640;if(nar)m.classList.remove('flip');const x=nar?12:w*(.18+j*.28)-(j%2?m.offsetWidth-16:0);m.style.transform=`translate(${Math.max(8,Math.min(w-m.offsetWidth-8,x))}px,${h*LY[a[3]]+(nar?j*36:j*14)-8}px)`;m.style.opacity=1})))};
$$('#dtabs button').forEach(b=>b.onclick=()=>{$$('#dtabs button').forEach(x=>x.classList.toggle('on',x==b));placeDots(+b.dataset.i)});
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){placeDots(1);o.disconnect()}},{threshold:.4}).observe(skin);
/* ---------- results */
$('#nums').innerHTML=D.stats.map(s=>`<div class="rv"><b class="mono"><span data-count="${s[0]}">0</span>${s[1]}</b><span>${s[2]}</span></div>`).join('');
const vals=[0,12,24,31,38];$('#bars').innerHTML=vals.map(v=>`<div data-h="${10+v*2}"><span class="mono">+${v}%</span></div>`).join('');
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();$('#chart').classList.add('in');$$('#bars div').forEach((b,i)=>{b.style.transitionDelay=i*.12+'s';b.style.height=b.dataset.h+'%'});D.count($('#chv'),38,1800,'+','%')},{threshold:.4}).observe($('#chart'));
/* ---------- reviews, journal, faq */
const rc=r=>`<article class="rcard"><span class="stars">★★★★★</span><q>${r[2]}</q><div class="w"><span class="av">${r[0].split(' ').map(x=>x[0]).join('')}</span><div><b>${r[0]}</b><span>${r[1]}</span></div></div></article>`;
const h=D.reviews.map(rc).join('');$('#rrow .rtr').innerHTML=h+h;
$('#jg').innerHTML=D.posts.slice(0,3).map((p,i)=>`<a class="jc rv d${i}" href="post.html?id=${p.id}"><div class="im"><img src="${p.img}" alt="" loading="lazy"></div><div class="m"><span class="pill">${p.cat}</span><span>${D.date(p.d)}</span></div><h3>${p.t}</h3></a>`).join('');
$('#fq').innerHTML=D.faq.map(f=>`<details class="qa"><summary>${f[0]}<i>+</i></summary><div class="fa"><div><p>${f[1]}</p></div></div></details>`).join('');D.qa($('#fq'));
/* ---------- scroll */
const onS=()=>{const r=big.getBoundingClientRect(),k=clamp((innerHeight*.85-r.top)/(r.height+innerHeight*.35),0,1),n=Math.round(k*bw.length);bw.forEach((w,i)=>w.classList.toggle('on',i<n))};
addEventListener('scroll',onS,{passive:true});onS();
D.observe();D.counters();
})();
