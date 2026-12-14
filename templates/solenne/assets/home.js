/* Solenne · home page */
(()=>{
const D=window.SO,$=D.$,$$=D.$$,RM=D.RM;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* ---------- hero: drag the sun to see the building at any hour ---------- */
const dusk=$('#idusk'),night=$('#inight'),sun=$('#dsun'),glow=$('#dglow'),fill=$('#dfill'),dt=$('#dtime');
const L=fill.getTotalLength();fill.style.strokeDasharray=L;
let t=8,user=0,fast=null;
const bez=u=>{const a=(1-u)*(1-u),b=2*(1-u)*u,c=u*u;return [a*8+b*240+c*472,a*52+b*-26+c*52]};
const setT=v=>{t=clamp(v,6,22);const u=(t-6)/16,[x,y]=bez(u);sun.setAttribute('cx',x);sun.setAttribute('cy',y);glow.setAttribute('cx',x);glow.setAttribute('cy',y);fill.style.strokeDashoffset=L*(1-u);
 dusk.style.opacity=sm(15.8,18.2,t).toFixed(3);night.style.opacity=Math.max(sm(19,20.8,t),1-sm(6,7.4,t)).toFixed(3);
 const nt=sm(18.5,20.5,t);sun.setAttribute('fill',nt>.5?'#E8ECFF':t>16?'#FFC58A':'#FFE3A6');glow.setAttribute('fill',nt>.5?'rgba(200,210,255,.2)':'rgba(255,210,140,.28)');
 const h=Math.floor(t),m=Math.floor((t-h)*60/5)*5;dt.textContent=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`};
const svg=$('#dsvg');let drag=false;
const fromX=e=>{const r=svg.getBoundingClientRect();return 6+clamp((e.clientX-r.left)/r.width*480-8,0,464)/464*16};
svg.addEventListener('pointerdown',e=>{drag=true;user=performance.now();svg.setPointerCapture(e.pointerId);setT(fromX(e))});
svg.addEventListener('pointermove',e=>{if(drag){user=performance.now();setT(fromX(e))}});
svg.addEventListener('pointerup',()=>drag=false);
$('#dial').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){setT(t+.5);user=performance.now()}if(e.key==='ArrowLeft'){setT(t-.5);user=performance.now()}});$('#dial').tabIndex=0;
$('#reel').onclick=()=>{fast={t0:performance.now(),from:6};user=performance.now()};
let last=performance.now();
(function loop(now){const dtm=Math.min(.1,(now-last)/1000);last=now;
 if(fast){const u=(now-fast.t0)/6000;setT(6+u*16);if(u>=1){fast=null;user=now}}
 else if(!drag&&!RM&&now-user>5000&&scrollY<innerHeight){let v=t+dtm*16/22;if(v>22)v=6;setT(v)}
 const s=scrollY;if(s<innerHeight*1.2)$('#ims').style.transform=`translateY(${s*.18}px) scale(${1+s*.00012})`;
 requestAnimationFrame(loop)})(last);
setT(8);
/* ---------- featured residence with a floor plan ---------- */
const P=D.properties.find(p=>p.feat)||D.properties[0];
$('#fsum').textContent=P.sum;$('#fprice').textContent=D.money(P.price);
$('#fspecs').innerHTML=[['Bedrooms',P.beds],['Bathrooms',P.baths],['Interior',P.int+' m²'],['Terrace',P.ter+' m²'],['Location',P.area],['Completion',P.done]].map(s=>`<div><span>${s[0]}</span>${s[1]}</div>`).join('');
const fimg=$('#fimg'),IM=[['Exterior','Travertine and bronze glass','img/h-dusk.webp'],...P.rooms.map(r=>[r[0],r[1],r[3],r[2]])];
IM.forEach((m,i)=>{const im=document.createElement('img');im.src=m[2];im.alt=m[1];im.loading='lazy';if(i)im.className='off';fimg.insertBefore(im,fimg.firstChild)});
const fims=[...fimg.querySelectorAll('img')].reverse();
const RM2=[['Living',10,10,190,150],['Kitchen',200,10,110,95],['Suite',310,10,100,150],['Terrace',10,160,400,90]];
let ps='<rect class="wall" x="10" y="10" width="400" height="240" rx="2"/>';
RM2.forEach(r=>{ps+=`<rect class="rm" data-r="${r[0]}" x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}"/><text class="rl" data-r="${r[0]}" x="${r[1]+14}" y="${r[2]+24}">${r[0]}</text>`});
ps+='<rect x="200" y="105" width="110" height="55" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text class="rl" x="214" y="138" fill="#999">Hall</text><path class="door" d="M200 140a20 20 0 0 1 20-20M310 60a20 20 0 0 1-20 20"/><line x1="10" y1="160" x2="410" y2="160" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="6 4"/>';
$('#psvg').innerHTML=ps;
const pick=k=>{$$('#psvg .rm,#psvg .rl').forEach(e=>e.classList.toggle('on',e.dataset.r===k));const i=IM.findIndex(m=>m[0]===k);fims.forEach((im,j)=>im.classList.toggle('off',j!==Math.max(0,i)));const m=IM[Math.max(0,i)];$('#fcap').innerHTML=`<b>${m[0]}</b><span class="mut">${m[1]}</span>`;$('#ptot').textContent=m[3]?m[3]+' m²':'Tap a room'};
$('#psvg').addEventListener('pointerover',e=>{const r=e.target.closest('[data-r]');if(r)pick(r.dataset.r)});
$('#psvg').addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r)pick(r.dataset.r)});
$('#plan').addEventListener('pointerleave',()=>pick('Exterior'));
/* ---------- developments: towers build up to their real progress ---------- */
$('#dgrid').innerHTML=D.devs.map((d,i)=>{const c=D.city(d.city),n=Math.min(d.floors,14);return `<a class="dcard rv d${i}" href="developments.html#${d.id}"><div class="ph"><img src="${d.img}" alt="${d.name}" loading="lazy"><span class="st">${d.stage}</span></div>
<div class="bd"><div><h3>${d.name}</h3><div class="loc">${c.name}, ${c.country}</div><div class="from">From ${D.money(d.from)}</div></div><div class="tower" data-p="${d.progress}">${'<i></i>'.repeat(n)}</div>
<div class="prog"><span>${d.progress}%</span><div class="bar"><b data-w="${d.progress}"></b></div><span>${d.deliver}</span></div></div></a>`}).join('');
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();$$('#dgrid .dcard').forEach((c,k)=>{const tw=c.querySelector('.tower'),fl=[...tw.children],p=+tw.dataset.p,on=Math.round(p/100*fl.length);
 fl.forEach((f,j)=>setTimeout(()=>{if(j<on)f.classList.add('on');if(j===on&&p<100)f.classList.add('cr')},300+k*200+j*110));const b=c.querySelector('.bar b');setTimeout(()=>b.style.width=b.dataset.w+'%',300+k*200)})},{threshold:.3}).observe($('#dgrid'));
/* ---------- principles ---------- */
const pimg=$('#pimg');D.principles.forEach((p,i)=>{const im=document.createElement('img');im.src=p[2];im.alt='';im.loading='lazy';if(!i)im.className='on';pimg.insertBefore(im,$('#pbig'))});
const pims=[...pimg.querySelectorAll('img')];
$('#plist').innerHTML=D.principles.map((p,i)=>`<div class="pit${i?'':' on'}" data-i="${i}"><span class="n">0${i+1}</span><div><h3>${p[0]}</h3><p>${p[1]}</p></div></div>`).join('');
let pc=0;const pset=i=>{if(i===pc)return;pims.forEach((im,j)=>{im.classList.toggle('was',j===pc);im.classList.toggle('on',j===i)});pc=i;$('#pbig').textContent='0'+(i+1);$$('.pit').forEach((x,j)=>x.classList.toggle('on',j===i))};
const pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)pset(+e.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});$$('.pit').forEach(x=>pio.observe(x));
/* ---------- locations with the live sun ---------- */
$('#lgrid').innerHTML=D.cities.map((c,i)=>`<a class="lc rv d${i%3}" href="locations.html#${c.id}"><div class="ph"><img src="${c.img}" alt="${c.name}" loading="lazy"><span class="yoy">${c.yoy} YoY</span></div>
<div class="bd"><h3>${c.name}</h3><div class="ct">${c.country}</div><div class="sun" data-c="${c.id}"><svg viewBox="0 0 200 58"><path d="M6 52 Q100 -18 194 52" fill="none" stroke="rgba(14,14,12,.2)" stroke-dasharray="2 4"/><line x1="0" y1="52" x2="200" y2="52" stroke="rgba(14,14,12,.15)"/><circle r="7" fill="#F2B45A"/></svg><div class="tm"><span class="r"></span><span class="now"></span><span class="s"></span></div></div></div></a>`).join('');
const suns=()=>$$('.lc .sun').forEach(s=>{const c=D.city(s.dataset.c),r=D.sun(c.lat,c.lon),u=clamp(r.u,0,1),up=r.u>=0&&r.u<=1;const a=(1-u)*(1-u),b=2*(1-u)*u,cc=u*u,x=a*6+b*100+cc*194,y=up?a*52+b*-18+cc*52:52;
 const ci=s.querySelector('circle');ci.setAttribute('cx',up?x:100);ci.setAttribute('cy',up?y:52);ci.setAttribute('fill',up?'#F2B45A':'#9AA6C8');ci.setAttribute('r',up?7:5);
 s.querySelector('.r').textContent='↑ '+D.utcToLocal(r.rise,c.tz);s.querySelector('.s').textContent='↓ '+D.utcToLocal(r.set,c.tz);
 s.querySelector('.now').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:c.tz,hour:'2-digit',minute:'2-digit'})+(up?'':' · night')});
suns();setInterval(suns,30000);
/* ---------- stats and journal ---------- */
$('#stats').innerHTML=D.stats.map((s,i)=>`<div class="rv d${i%3}"><b data-n="${s[0]}">${s[0]}</b><span>${s[1]}</span></div>`).join('');D.count($('#stats'));
$('#jgrid').innerHTML=D.posts.map((p,i)=>`<a class="jc rv d${i}" href="post.html?p=${p.slug}"><div class="ph"><img src="${p.img}" alt="" loading="lazy"></div><div class="m"><b>${p.cat}</b><span>${D.fmt(p.date)}</span><span>· ${p.min} min</span></div><h3>${p.t}</h3></a>`).join('');
/* ---------- brief builder: tap a word to change it ---------- */
const OP={size:['a 2-bedroom','a 3-bedroom','a 4-bedroom','a 5-bedroom'],type:['apartment','penthouse','villa','townhouse'],city:D.cities.map(c=>c.name),budget:['$750K','$1M','$1.5M','$2M+'],when:['this year','next spring','when the right one appears']};
const cur={size:1,type:0,city:0,budget:2,when:0};
const draw=()=>{const b=k=>`<button data-k="${k}">${OP[k][cur[k]]} <i>↻</i></button>`;$('#sent').innerHTML=`I’m looking for ${b('size')} ${b('type')} in ${b('city')}, around ${b('budget')}, ready to move ${b('when')}.`;
 const txt=`${OP.size[cur.size]} ${OP.type[cur.type]} in ${OP.city[cur.city]}, around ${OP.budget[cur.budget]}, ${OP.when[cur.when]}`;$('#bgo').href='contact.html?brief='+encodeURIComponent(txt)};
draw();$('#sent').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;cur[k]=(cur[k]+1)%OP[k].length;draw();const nb=$(`#sent button[data-k="${k}"]`);nb.classList.add('pop');setTimeout(()=>nb.classList.remove('pop'),200)};
D.arrows();D.reveal();
})();
