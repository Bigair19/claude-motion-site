/* Halden One · home page */
(()=>{
const D=window.HA,$=D.$,$$=D.$$,RM=D.RM;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const U=D.units,F=D.floors,avail=U.filter(u=>u.status==='Available');
/* ---------- hero: every floor of the tower is a live band ---------- */
/* tower position in the hero photo, as fractions of the image (measured once) */
const T={x0:.415,x1:.58,y0:.10,y1:.755},VW=1600,VH=900;
const fl=$('#fl');let svg=`<defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const fh=(T.y1-T.y0)/F;
for(let f=F;f>=1;f--){const y=(T.y0+(F-f)*fh)*VH,h=fh*VH;svg+=`<rect class="b" data-f="${f}" x="${T.x0*VW}" y="${y.toFixed(1)}" width="${((T.x1-T.x0)*VW).toFixed(1)}" height="${(h-.6).toFixed(1)}" rx="3"/>`}
svg+=`<rect class="scan" id="scan" x="${T.x0*VW}" width="${((T.x1-T.x0)*VW).toFixed(1)}" height="${(fh*VH*4).toFixed(1)}"/>`;
fl.innerHTML=svg;$('#avail').textContent=`${avail.length} of ${U.length} residences available`;
$('#scale').innerHTML=Array.from({length:F},(_,i)=>`<span data-f="${F-i}">${String(F-i).padStart(2,'0')}</span>`).join('');
const fc=$('#fcard'),hero=$('#hero');if(!matchMedia('(pointer:fine)').matches)$('.hero .tx p').textContent='Thirty-two storeys of residences on the water. Tap the tower to see what is available on every floor.';
const info=f=>{const us=U.filter(u=>u.floor===f),av=us.filter(u=>u.status==='Available');return {us,av}};
const pick=f=>{$$('#fl .b').forEach(b=>b.classList.toggle('on',+b.dataset.f===f));$$('#scale span').forEach(s=>s.classList.toggle('on',+s.dataset.f===f));
 const {us,av}=info(f),types=[...new Set(us.map(u=>D.type(u.type).name))];
 fc.innerHTML=f<3?`<div class="fn">${String(f).padStart(2,'0')}<small>Floor</small></div><div class="row"><span>Lobby, wellness and gardens</span></div>`:`<div class="fn">${String(f).padStart(2,'0')}<small>Floor</small></div>
 <div class="row"><span>Residences</span><span>${(hero.offsetWidth<820?types.map(t=>t.replace(' Bedroom','-bed').replace('Sky ','')):types).join(', ')||'—'}</span></div><div class="row"><span>Available</span><span>${av.length} of ${us.length}</span></div>
 <div class="row"><span>From</span><span>${av.length?D.short(Math.min(...av.map(u=>u.price))):'Sold out'}</span></div><div class="row"><span>View</span><span>${us[0]?us[0].view:'Garden'}</span></div><div class="hint">${av.length?(matchMedia('(pointer:fine)').matches?'Click':'Tap the floor again')+' to see these homes':'Join the list for resales'}</div>`;
 const b=$(`#fl .b[data-f="${f}"]`).getBoundingClientRect(),r=hero.getBoundingClientRect();const dk=r.width<820;fc.classList.toggle('dock',dk);if(dk){fc.style.left='';fc.style.top='';fc.classList.add('on');return}const right=b.right-r.left+24;fc.style.left=(right+270>r.width?b.left-r.left-294:right)+'px';fc.style.top=clamp(b.top-r.top-70,70,r.height-260)+'px';fc.classList.add('on')};
let user=0,auto=F;
fl.addEventListener('pointerover',e=>{const b=e.target.closest('.b');if(b){user=performance.now();pick(+b.dataset.f)}});
fl.addEventListener('pointerleave',()=>{user=performance.now()-4000});
fl.addEventListener('click',e=>{const b=e.target.closest('.b');if(!b)return;const f=+b.dataset.f;if(!matchMedia('(pointer:fine)').matches&&!b.classList.contains('on')){user=performance.now();pick(f);return}if(f>=3)location.href='residences.html?floor='+f});
/* until someone hovers, a light scan runs down the tower and lands on a few floors */
const scan=$('#scan');let sy=0;
(function sc(now){const idle=now-user>6000;scan.style.opacity=idle?1:0;if(idle){sy=(sy+.0022)%1;const y=(T.y0+sy*(T.y1-T.y0))*VH-fh*VH*2;scan.setAttribute('y',y.toFixed(1))}requestAnimationFrame(sc)})(0);
setInterval(()=>{if(performance.now()-user<6000||scrollY>innerHeight)return;const pool=[...new Set(avail.map(u=>u.floor))];auto=pool[Math.floor(Math.random()*pool.length)];pick(auto)},3200);
setTimeout(()=>{if(performance.now()-user>3000)pick(24)},2600);
addEventListener('scroll',()=>{const s=scrollY;if(s<innerHeight)$('#himg').style.transform=`translateY(${s*.15}px) scale(${1+s*.0002})`},{passive:true});
/* ---------- facts ---------- */
$('#facts').innerHTML=[[F,'storeys on the bay'],[U.length,'residences'],[avail.length,'still available'],['Q4 27','completion']].map((f,i)=>`<div class="rv d${i%3}"><b ${typeof f[0]==='number'?`data-n="${f[0]}"`:''}>${f[0]}</b><span>${f[1]}</span></div>`).join('');D.count($('#facts'));
/* ---------- sketch to reality: the drawing wipes into the photo ---------- */
const s2r=$('#s2r'),bp=$('#bp'),sln=$('#sln'),slb=$('#slb');
const s2rF=()=>{const r=s2r.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight),0,1),e=p<.1?0:p>.9?1:(p-.1)/.8;bp.style.clipPath=`inset(0 0 0 ${(e*100).toFixed(2)}%)`;sln.style.left=`calc(${(e*100).toFixed(2)}% - 1px)`;sln.style.opacity=e>0&&e<1?1:0;slb.textContent=e<.5?'Drawing · 2023':'Completion · 2027'};
addEventListener('scroll',s2rF,{passive:true});s2rF();
/* ---------- the view from your floor ---------- */
const vf=$('#vf'),vimg=$('#vimg');
const NOTES=[[3,'Palms and the promenade fill the window, with the water just beyond.'],[9,'The bay opens above the palms and boats come into view.'],[16,'The far shore and the bridge line the horizon.'],[23,'The skyline across the water sits at eye level.'],[29,'Sky penthouse level: water on three sides and nothing above but the crown.']];
const vset=()=>{const f=+vf.value,u=(f-3)/(F-3);vf.style.setProperty('--v',(u*100)+'%');vimg.style.transform=`translateY(${(-41.2+u*41.2).toFixed(2)}%) scale(${1+(1-u)*.18})`;vimg.style.top='0';$('#vfl').textContent=f;$('#vnote').textContent=[...NOTES].reverse().find(n=>f>=n[0])[1]};
vf.addEventListener('input',vset);vset();
let vdemo=true;vf.addEventListener('pointerdown',()=>vdemo=false);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting||!vdemo||RM)return;o.disconnect();const t0=performance.now();(function d(t){if(!vdemo)return;const u=Math.min(1,(t-t0)/2600),v=Math.round(12+Math.sin(u*Math.PI)*16);vf.value=v;vset();if(u<1)requestAnimationFrame(d);else{vf.value=12;vset()}})(t0)},{threshold:.6}).observe($('#vbox'));
/* ---------- residence types, each with a simple plan ---------- */
const plan=t=>{const R={one:[['Living',10,10,130,90],['Bed',140,10,90,90],['Bath',140,100,90,50],['Balcony',10,150,220,40]],two:[['Living',10,10,120,100],['Bed',130,10,100,70],['Bed',130,80,100,70],['Bath',10,110,60,40],['Balcony',10,150,220,40]],three:[['Living',10,10,110,110],['Bed',120,10,110,60],['Bed',120,70,110,50],['Bed',120,120,110,30],['Balcony',10,150,220,40]],pent:[['Salon',10,10,140,90],['Suite',150,10,80,90],['Bed',150,100,80,50],['Terrace',10,100,140,90]]}[t];
 return `<svg viewBox="0 0 240 200"><rect class="w" x="10" y="10" width="220" height="180"/>${R.map(r=>`<rect x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}"/><text x="${r[1]+8}" y="${r[2]+16}">${r[0]}</text>`).join('')}</svg>`};
$('#tgrid').innerHTML=D.types.map((t,i)=>{const n=U.filter(u=>u.type===t.id&&u.status==='Available').length;return `<a class="tc rv d${i%3}" href="residences.html?type=${t.id}"><div class="ph"><img src="${t.img}" alt="${t.name}" loading="lazy">${plan(t.id)}</div><div class="bd"><h3>${t.name}</h3><div class="m"><span>${t.size} m²</span><span>Floors ${t.lo}–${t.hi}</span></div><div class="fr">From ${D.short(t.from)} · <span class="mut">${n} available</span></div></div></a>`}).join('');
/* ---------- materials: samples that flip ---------- */
const TEX={Travertine:'repeating-linear-gradient(8deg,rgba(120,95,60,.18) 0 2px,transparent 2px 9px),radial-gradient(circle at 30% 40%,rgba(120,95,60,.25) 0 2px,transparent 3px)',
 'Smoked oak':'repeating-linear-gradient(90deg,rgba(0,0,0,.18) 0 1px,transparent 1px 7px),repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 3px,transparent 3px 19px)',
 Bronze:'repeating-linear-gradient(0deg,rgba(255,255,255,.12) 0 1px,transparent 1px 3px)',
 'Linen glass':'repeating-linear-gradient(90deg,rgba(90,110,125,.25) 0 6px,rgba(255,255,255,.4) 6px 12px)'};
$('#mats').innerHTML=D.materials.map((m,i)=>`<div class="mt rv d${i%3}" tabindex="0" role="button" aria-label="${m[0]}" style="--c1:linear-gradient(145deg,${m[2]},${m[3]});--tex:${TEX[m[0]]};--fg:${i===1||i===2?'#fff':'#0E0E0C'}"><div class="fr2"><span>Sample 0${i+1}</span><h3>${m[0]}</h3></div><div class="bk"><span class="lab">${m[0]}</span><p>${m[1]}</p></div></div>`).join('');
$$('.mt').forEach(m=>{const t=()=>m.classList.toggle('fl2');m.onclick=t;m.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}};m.addEventListener('pointermove',e=>{if(m.classList.contains('fl2'))return;const r=m.getBoundingClientRect();m.style.transform=`rotateX(${((e.clientY-r.top)/r.height-.5)*-10}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg)`});m.addEventListener('pointerleave',()=>m.style.transform='')});
/* ---------- amenities: vertical scroll moves the row sideways ---------- */
const hz=$('#hz'),trk=$('#trk');trk.innerHTML=D.amen.map((a,i)=>`<div class="ap"><img src="${a[2]}" alt="${a[0]}" loading="lazy"><span class="n">0${i+1}</span><div class="t"><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`).join('');
const hzSize=()=>{hz.style.height=(trk.scrollWidth-innerWidth+innerHeight+120)+'px'};hzSize();addEventListener('resize',hzSize);
const hzF=()=>{const r=hz.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight),0,1);trk.style.transform=`translateX(${(-p*(trk.scrollWidth-innerWidth+80)).toFixed(1)}px)`;[...trk.children].forEach(a=>{const b=a.getBoundingClientRect();a.classList.toggle('vis',b.left<innerWidth*.8&&b.right>innerWidth*.2)})};
addEventListener('scroll',hzF,{passive:true});hzF();
/* ---------- construction progress ---------- */
const TOP=24;$('#stages').innerHTML=D.stages.map((s,i)=>`<div class="sgi ${i<D.stageNow?'done':i===D.stageNow?'now':''}"><i></i><b style="font-weight:400">${s[0]}</b><span>${i===D.stageNow?'In progress · '+s[1]:s[1]}</span></div>`).join('');
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();$('#rfg').style.strokeDashoffset=440*(1-TOP/F);const t0=performance.now();(function c(t){const u=Math.min(1,(t-t0)/2400);$('#tops').textContent=Math.round(TOP*(1-Math.pow(1-u,3)));if(u<1)requestAnimationFrame(c)})(t0)},{threshold:.4}).observe($('#con .ring'));
/* ---------- neighbourhood ---------- */
const P=D.places,nimg=$('#nimg');P.filter(p=>p[3]).forEach((p,i)=>{const im=document.createElement('img');im.src=p[3];im.alt=p[0];im.loading='lazy';if(!i)im.className='on';nimg.insertBefore(im,$('#ncap'))});
const max=Math.max(...P.map(p=>p[1]));
$('#walk').innerHTML=P.map((p,i)=>`<div class="wk" data-i="${i}"><em>${p[0]}</em><span>${p[1]} min ${p[2]==='walk'?'on foot':'by car'}</span><div class="bar"><b data-w="${(p[1]/max*100).toFixed(0)}" style="background:${p[2]==='walk'?'var(--b2)':'var(--b3)'}"></b></div></div>`).join('');
$('#ncap').textContent=P[0][4];
const nset=i=>{const p=P[i];if(!p[3])return;const k=P.filter(x=>x[3]).indexOf(p);$$('#nimg img').forEach((im,j)=>im.classList.toggle('on',j===k));$('#ncap').textContent=p[4]};
$('#walk').addEventListener('pointerover',e=>{const w=e.target.closest('.wk');if(w)nset(+w.dataset.i)});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();$$('#walk .bar b').forEach((b,i)=>setTimeout(()=>b.style.width=b.dataset.w+'%',i*150))},{threshold:.4}).observe($('#walk'));
/* ---------- journal ---------- */
$('#jgrid').innerHTML=D.posts.map((p,i)=>`<a class="jc rv d${i}" href="journal.html#${p.slug}"><div class="ph"><img src="${p.img}" alt="" loading="lazy"></div><div class="m"><b>${p.cat}</b><span>${D.fmt(p.date)}</span><span>· ${p.min} min</span></div><h3>${p.t}</h3></a>`).join('');
/* ---------- find your floor: picks update a live count ---------- */
let sel=new Set(['two']);
$('#rch').innerHTML=D.types.map(t=>`<button data-t="${t.id}" class="${sel.has(t.id)?'on':''}">${t.name}</button>`).join('');
const rl=()=>{const us=avail.filter(u=>sel.has(u.type)),fl=[...new Set(us.map(u=>u.floor))];$('#rlive').innerHTML=us.length?`<b>${us.length} homes</b> available on <b>${fl.length} floors</b>, from <b>${D.short(Math.min(...us.map(u=>u.price)))}</b>.`:'Choose a residence type to see what is available.';$('#rgo').href='contact.html?types='+[...sel].join(',')};
$('#rch').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;sel.has(t)?sel.delete(t):sel.add(t);b.classList.toggle('on');rl()};rl();
D.arrows();D.reveal();
})();
