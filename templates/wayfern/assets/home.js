/* Wayfern · landing page */
(()=>{
const D=WF,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FINE=matchMedia('(pointer:fine)').matches;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const TODAY=new Date();

/* ---------- hero: each destination dissolves into the next along topographic contour lines ---------- */
const T=D.tours,cv=$('#hc'),cx=cv.getContext('2d'),hero=$('#hero');
const imgs=T.map(t=>{const i=new Image();i.decoding='async';i.src=t.img;return i});
const oc=document.createElement('canvas'),ox=oc.getContext('2d');
const NW=200;let NH=112,F,mc=document.createElement('canvas'),mx=mc.getContext('2d'),mImg;
let W=0,H=0,dpr=1;
/* smooth value noise, layered, normalised to 0..1 */
function field(){const seed=7.13,hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7+seed)*43758.5453;return s-Math.floor(s)};
 const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hs(xi,yi),b=hs(xi+1,yi),c=hs(xi,yi+1),d=hs(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 F=new Float32Array(NW*NH);let lo=9,hi=-9;
 for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){const X=x/NW*5,Y=y/NW*5;let v=vn(X,Y)*.55+vn(X*2.1+3,Y*2.1+1)*.28+vn(X*4.3+7,Y*4.3+5)*.12+vn(X*8.7,Y*8.7)*.05;
  v=v*.82+(x/NW)*.18; /* the change sweeps loosely from left to right */
  F[y*NW+x]=v;if(v<lo)lo=v;if(v>hi)hi=v}
 for(let i=0;i<F.length;i++)F[i]=(F[i]-lo)/(hi-lo);
 mc.width=NW;mc.height=NH;mImg=mx.createImageData(NW,NH)}
function size(){dpr=Math.min(devicePixelRatio||1,1.5);W=hero.clientWidth;H=hero.clientHeight;cv.width=oc.width=Math.round(W*dpr);cv.height=oc.height=Math.round(H*dpr);NH=Math.max(40,Math.round(NW*H/W));field()}
size();addEventListener('resize',size);
/* contour line at one height, traced with marching squares */
function iso(L,ctx){const sx=cv.width/(NW-1),sy=cv.height/(NH-1);
 for(let y=0;y<NH-1;y++)for(let x=0;x<NW-1;x++){const i=y*NW+x,a=F[i],b=F[i+1],c=F[i+NW+1],d=F[i+NW];
  const k=(a>L?8:0)|(b>L?4:0)|(c>L?2:0)|(d>L?1:0);if(k===0||k===15)continue;
  const tE=(p,q)=>(L-p)/(q-p);
  const P={t:[x+tE(a,b),y],r:[x+1,y+tE(b,c)],b:[x+tE(d,c),y+1],l:[x,y+tE(a,d)]};
  const seg=(m,n)=>{ctx.moveTo(P[m][0]*sx,P[m][1]*sy);ctx.lineTo(P[n][0]*sx,P[n][1]*sy)};
  switch(k){case 1:case 14:seg('l','b');break;case 2:case 13:seg('b','r');break;case 3:case 12:seg('l','r');break;case 4:case 11:seg('t','r');break;
   case 5:seg('l','t');seg('b','r');break;case 6:case 9:seg('t','b');break;case 7:case 8:seg('l','t');break;case 10:seg('t','r');seg('l','b');break}}}
function mask(L){const d=mImg.data;for(let i=0;i<F.length;i++){const a=cl((L-F[i])/.03+.5);d[i*4+3]=a*255}mx.putImageData(mImg,0,0)}
let px=0,py=0,tx=0,ty=0;
hero.addEventListener('pointermove',e=>{if(!FINE)return;tx=(e.clientX/W-.5)*2;ty=(e.clientY/H-.5)*2});
function cover(c,img,now,k){if(!img.complete||!img.naturalWidth)return;const z=1.08+Math.sin(now/7000+k)*.015,iw=img.naturalWidth,ih=img.naturalHeight,s=Math.max(c.canvas.width/iw,c.canvas.height/ih)*z,w=iw*s,h=ih*s;
 c.drawImage(img,(c.canvas.width-w)/2-px*14*dpr,(c.canvas.height-h)/2-py*10*dpr,w,h)}
let cur=0,nxt=-1,t0=0,hold=performance.now(),DUR=1800,HOLD=6500,inView=true;
const tabs=$('#tabs');
T.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=`${t.country}<span class="pg"></span>`;b.onclick=()=>go(i);tabs.insertBefore(b,$('#geo'))});
const tbs=$$('#tabs button');
function go(i){if(i===cur||nxt>=0)return;nxt=i;t0=performance.now();setTabs(i);setDep(i)}
function setTabs(i){tbs.forEach((b,j)=>{b.classList.toggle('on',j===i);b.querySelector('.pg').style.width='0'})}
new IntersectionObserver(e=>inView=e[0].isIntersecting).observe(hero);
function heroFrame(now){if(!inView)return;
 px+=(tx-px)*.05;py+=(ty-py)*.05;
 cx.globalCompositeOperation='source-over';cover(cx,imgs[cur],now,cur);
 if(nxt>=0){const p=cl((now-t0)/DUR),e=ease(p),L=e*1.1-.04;
  mask(L);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,oc.width,oc.height);cover(ox,imgs[nxt],now,nxt);
  ox.globalCompositeOperation='destination-in';ox.imageSmoothingEnabled=true;ox.drawImage(mc,0,0,oc.width,oc.height);cx.drawImage(oc,0,0);
  /* the wake of contour lines, like a topographic map drawing itself */
  const fade=Math.sin(p*Math.PI);cx.lineCap='round';
  for(let k=-2;k<=5;k++){const l=L-k*.045;if(l<=0||l>=1)continue;cx.beginPath();iso(l,cx);
   const a=(k===0?.95:Math.max(0,.5-Math.abs(k)*.08))*fade;cx.strokeStyle=k===0?`rgba(232,240,224,${a})`:`rgba(168,190,156,${a})`;cx.lineWidth=(k===0?1.8:1)*dpr;cx.stroke()}
  if(p>=1){cur=nxt;nxt=-1;hold=now}}
 else{const pr=cl((now-hold)/HOLD);tbs[cur].querySelector('.pg').style.width=(pr*100)+'%';if(pr>=1&&!RM)go((cur+1)%T.length)}
}
/* next-departure card follows the destination on screen */
const dep=$('#dep'),eL=$('#eL'),eA=$('#eA'),wk=$('#wk'),alt=$('#alt');let prof=null,geoT='',geoS='';
function daysTo(d){return Math.max(0,Math.ceil((new Date(d+'T12:00:00')-TODAY)/864e5))}
function setDep(i,first){const t=T[i];dep.classList.add('chg');setTimeout(()=>{
 $('#dDt').textContent=WF.fmt(t.date);$('#dNm').textContent=t.name;$('#dMt').textContent=`${t.days} days · ${t.group} people · ${t.diff}`;
 const p=WF.prof(t.prof,286,70);eL.setAttribute('d',p.line);eA.setAttribute('d',p.area);prof={p:t.prof,max:p.max,len:eL.getTotalLength()};
 $('#seats').innerHTML=Array.from({length:t.seats},(_,k)=>`<i class="${k<t.taken?'on':''}"></i>`).join('');
 $('#dSt').textContent=`${t.taken} of ${t.seats} places reserved`;$('#dCd').textContent=`in ${daysTo(t.date)} days`;
 $('#dPr').textContent=WF.money(t.price);dep.href=`tour.html?id=${t.id}`;
 geoT=`${Math.abs(t.lat).toFixed(2)}°${t.lat>=0?'N':'S'} · ${Math.abs(t.lon).toFixed(2)}°${t.lon>=0?'E':'W'}`;
 dep.classList.remove('chg')},first?0:320)}
setTabs(0);setDep(0,true);
function depFrame(now){if(!prof||!inView)return;const u=(now/5200)%1,pt=eL.getPointAtLength(u*prof.len);wk.style.transform=`translate(${pt.x}px,${pt.y}px)`;
 const f=u*(prof.p.length-1),i=Math.floor(f),v=prof.p[i]+(prof.p[Math.min(i+1,prof.p.length-1)]-prof.p[i])*(f-i);alt.textContent=`ALT ${Math.round(v*2.4)} M`;
 if(geoS!==geoT){/* coordinates type themselves in */const n=geoS.length<geoT.length&&geoT.startsWith(geoS)?geoS.length+1:0;geoS=geoT.slice(0,n);$('#geo').textContent=geoS}}

/* ---------- stats ---------- */
$$('[data-to]').forEach(el=>{new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const to=+el.dataset.to,s=performance.now();
 const f=n=>{const p=cl((n-s)/1800),v=Math.round(to*(1-Math.pow(1-p,4)));el.textContent=el.hasAttribute('data-sep')?v.toLocaleString('en-US'):v;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}).observe(el)});
const rt=$('#rt'),rtd=$('#rtd'),rtl=rt.getTotalLength();

/* ---------- intro words light up as you read ---------- */
const ip=$('#ip');ip.innerHTML=ip.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');const iws=$$('#ip .w');

/* ---------- tours rail: drag with momentum ---------- */
const rail=$('#rail');rail.innerHTML=T.map((t,i)=>WF.card(t,i)).join('');
let rx=0,rv=0,rdn=false,rsx=0,rlx=0,moved=0;const rmax=()=>Math.max(0,rail.scrollWidth-rail.parentElement.clientWidth+parseFloat(getComputedStyle(rail.parentElement).paddingLeft));
rail.addEventListener('pointerdown',e=>{rdn=true;rsx=e.clientX;rlx=e.clientX;moved=0;rail.setPointerCapture(e.pointerId)});
rail.addEventListener('pointermove',e=>{if(!rdn)return;const dx=e.clientX-rlx;rlx=e.clientX;rx-=dx;rv=-dx;moved+=Math.abs(dx);if(moved>6)rail.classList.add('drag')});
const rup=()=>{rdn=false;setTimeout(()=>rail.classList.remove('drag'),0)};rail.addEventListener('pointerup',rup);rail.addEventListener('pointercancel',rup);
rail.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation()}},true);
$('#rn').onclick=()=>{rv=0;rtx=Math.min(rmax(),rx+390)};$('#rp').onclick=()=>{rv=0;rtx=Math.max(0,rx-390)};let rtx=null;
rail.style.touchAction='pan-y';
function railFrame(){if(!rdn){if(rtx!==null){rx+=(rtx-rx)*.12;if(Math.abs(rtx-rx)<.5)rtx=null}else{rx+=rv;rv*=.92}}
 const m=rmax();if(!rdn){if(rx<0)rx+=(0-rx)*.2;if(rx>m)rx+=(m-rx)*.2}rail.style.transform=`translate3d(${-rx}px,0,0)`;$('#rpg').style.width=(m?cl(rx/m)*80+20:100)+'%'}

/* ---------- why us + compass that points at your cursor ---------- */
$('#wcards').innerHTML=D.why.map((w,i)=>`<div class="wc rv d${i%2}"><svg viewBox="0 0 24 24">${w[2]}</svg><div><h3>${w[0]}</h3><p>${w[1]}</p></div></div>`).join('');
let cang=0,ctar=0;const nd=$('#nd'),comp=$('#comp'),wi=$('#whyimg');
addEventListener('pointermove',e=>{const r=comp.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;ctar=Math.atan2(e.clientX-(r.left+r.width/2),-(e.clientY-(r.top+r.height/2)))*180/Math.PI},{passive:true});

/* ---------- journey ---------- */
const J=[['The arrival','Meet your guide and group, settle into a family-run guesthouse and share the first dinner together.','img/d1.webp',420],
 ['Into the landscape','Our first full day on the trail, easing in with wide views, a riverside picnic and plenty of time to stop.','img/d2.webp',980],
 ['Local experiences','Bread from the oven, stories from the village and a slower afternoon with the people who live here.','img/d3.webp',760],
 ['The adventure continues','The big day: an early start, a high ridge and the summit of the trip, with the whole valley below.','img/d4.webp',1840],
 ['A moment to remember','A last sunset together around the fire, before the journey home and the stories begin.','img/d5.webp',1210]];
const days=$('#days');days.insertAdjacentHTML('beforeend',J.map((d,i)=>`<div class="day"><span class="lab">Day 0${i+1}</span><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join(''));
const jpic=$('#jpic');jpic.insertAdjacentHTML('afterbegin',J.map((d,i)=>`<img src="${d[2]}" alt="${d[0]}" loading="lazy"${i===0?' class="base on"':''}>`).join(''));
const dEls=$$('.day'),jImgs=$$('#jpic img'),tsv=$('#tsv'),tb=$('#tb'),tpth=$('#tp'),hik=$('#hik');let tl=1,jOn=0,jz=2,jAlt=420,jAltS=420;
function trailPath(){const h=days.offsetHeight,w=$('.trail').offsetWidth;tsv.setAttribute('viewBox',`0 0 ${w} ${h}`);let d=`M${w/2},0`;const n=10;for(let i=1;i<=n;i++){const y=h*i/n,x=w/2+(i%2?1:-1)*w*.38;d+=` Q${x},${y-h/n/2} ${w/2},${y}`}tb.setAttribute('d',d);tpth.setAttribute('d',d);tl=tpth.getTotalLength();tpth.style.strokeDasharray=tl}
trailPath();addEventListener('resize',trailPath);addEventListener('load',trailPath);
function setDay(i){if(i===jOn)return;jOn=i;dEls.forEach((d,k)=>d.classList.toggle('on',k===i));const im=jImgs[i];im.style.transition='none';im.classList.remove('on');void im.offsetWidth;im.style.transition='';im.style.zIndex=++jz;im.classList.add('on');
 $('#jd').textContent='Day 0'+(i+1);$('#jt').textContent=J[i][0];jAlt=J[i][3]}
dEls[0].classList.add('on');$('#jt').textContent=J[0][0];

/* ---------- departures ---------- */
const up=T.slice().sort((a,b)=>a.date<b.date?-1:1).slice(0,3);
$('#tix').innerHTML=up.map((t,i)=>`<a class="tk rv d${i}" href="plan.html?tour=${t.id}"><div class="a"><img class="th" src="${t.img}" alt="" loading="lazy"><div><span class="cd">${t.code} · ${t.country}</span><h3>${t.name}</h3><div class="mt"><span>${t.days} days</span><span>${t.group} people</span><span>From ${WF.money(t.price)}</span></div></div><div class="when"><b>${WF.fmtShort(t.date)}</b><span>${new Date(t.date).getFullYear()} · in ${daysTo(t.date)} days</span></div></div>
<div class="b"><div class="st">${Array.from({length:t.seats},(_,k)=>`<i class="${k<t.taken?'t':''}"></i>`).join('')}</div><div class="left"><b>${t.seats-t.taken} seats left</b> of ${t.seats}</div><div class="rs"><span>Reserve a seat</span><span>→</span></div></div></a>`).join('');

/* ---------- destinations by month ---------- */
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],mon=$('#mon'),mind=$('#mind');
MN.forEach((m,i)=>{const b=document.createElement('button');b.textContent=m;b.onclick=()=>setMonth(i+1);mon.appendChild(b)});
$('#dgrid').innerHTML=D.dests.map((d,i)=>`<a class="dc rv d${i%3}" href="destination.html?id=${d.id}" data-s="${d.season.join(',')}"><img src="${d.img}" alt="${d.name}" loading="lazy"><div class="tp"><span class="glass insn">In season</span><span class="glass" data-tz="${d.tz}"></span></div><div class="bo"><h3>${d.name}</h3><p>${d.line}</p><div class="ms">${MN.map((m,k)=>`<i class="${d.season.includes(k+1)?'y':''}"></i>`).join('')}</div></div></a>`).join('');
function setMonth(m){const bs=$$('#mon button');bs.forEach((b,i)=>b.classList.toggle('on',i===m-1));const b=bs[m-1];mind.style.left=b.offsetLeft+'px';mind.style.width=b.offsetWidth+'px';mon.scrollTo({left:b.offsetLeft-mon.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});
 $$('.dc').forEach(c=>{const s=c.dataset.s.split(',').map(Number);c.classList.toggle('off',!s.includes(m));c.querySelectorAll('.ms i').forEach((x,k)=>x.classList.toggle('c',k===m-1))})}
const clock=()=>$$('[data-tz]').forEach(s=>s.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:s.dataset.tz,hour:'2-digit',minute:'2-digit'})+' local');
clock();setInterval(clock,20000);
requestAnimationFrame(()=>setMonth(TODAY.getMonth()+1));addEventListener('resize',()=>setMonth(+($$('#mon button').findIndex(b=>b.classList.contains('on')))+1));

/* ---------- guides ---------- */
$('#ggrid').innerHTML=D.guides.map((g,i)=>`<a class="gd rv d${i}" href="guides.html#${g.id}"><img src="${g.img}" alt="${g.name}" loading="lazy"><div class="pn glass"><h3>${g.name}</h3><div class="wh">${g.where} · ${g.years} years guiding</div><div class="nt"><div><blockquote>“${g.note}”</blockquote><div class="lg">${g.langs}</div></div></div></div></a>`).join('');

/* ---------- reviews ---------- */
const rc=r=>`<div class="rc glass lt"><div class="stars">★★★★★</div><q>${r.q}</q><div class="by"><span class="av">${r.n.split(' ').map(x=>x[0]).join('')}</span><div>${r.n}<span>${r.c} · ${r.t}</span></div></div></div>`;
const R=D.reviews;$('#mq1').innerHTML=[...R.slice(0,3),...R.slice(0,3),...R.slice(0,3),...R.slice(0,3)].map(rc).join('');$('#mq2').innerHTML=[...R.slice(3),...R.slice(3),...R.slice(3),...R.slice(3)].map(rc).join('');

/* ---------- globe ---------- */
const gc=$('#globe'),gx=gc.getContext('2d');let gs=0,gIn=false;const GP=[];
{const N=1400,ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=ga*i;GP.push([Math.cos(th)*r,y,Math.sin(th)*r])}}
const ll=(lat,lon)=>{const a=lat*Math.PI/180,b=lon*Math.PI/180;return [Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)]};
const PINS=D.dests.map(d=>ll(d.lat,d.lon));
function gsize(){const r=gc.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);gc.width=Math.round(r.width*d);gc.height=Math.round(r.height*d);gs=gc.width}
gsize();addEventListener('resize',gsize);new IntersectionObserver(e=>gIn=e[0].isIntersecting).observe(gc);
function globe(now){if(!gIn)return;const W2=gc.width,R2=W2*.4,c=W2/2,rot=now/9000,tl=.38;gx.clearRect(0,0,W2,W2);
 const pr=p=>{let [x,y,z]=p;const x1=x*Math.cos(rot)+z*Math.sin(rot),z1=-x*Math.sin(rot)+z*Math.cos(rot);const y2=y*Math.cos(tl)-z1*Math.sin(tl),z2=y*Math.sin(tl)+z1*Math.cos(tl);return [c+x1*R2,c-y2*R2,z2]};
 const g=gx.createRadialGradient(c,c,R2*.2,c,c,R2*1.25);g.addColorStop(0,'rgba(95,127,88,.25)');g.addColorStop(1,'rgba(95,127,88,0)');gx.fillStyle=g;gx.beginPath();gx.arc(c,c,R2*1.25,0,7);gx.fill();
 for(const p of GP){const [x,y,z]=pr(p);if(z<-.05)continue;const sz=(1.4+z*1.6)*(W2/860);gx.fillStyle=`rgba(190,210,178,${.18+z*.62})`;gx.fillRect(x-sz/2,y-sz/2,sz,sz)}
 /* arcs between destinations, lifted off the surface */
 for(let i=0;i<PINS.length;i++){const a=PINS[i],b=PINS[(i+1)%PINS.length];const dot=a[0]*b[0]+a[1]*b[1]+a[2]*b[2],om=Math.acos(cl(dot,-1,1));if(om<1e-3)continue;
  gx.beginPath();let st=false;const head=((now/2600)+i*.17)%1;
  for(let k=0;k<=48;k++){const t=k/48,s1=Math.sin((1-t)*om)/Math.sin(om),s2=Math.sin(t*om)/Math.sin(om),h=1+Math.sin(t*Math.PI)*.18*om;const q=[(a[0]*s1+b[0]*s2)*h,(a[1]*s1+b[1]*s2)*h,(a[2]*s1+b[2]*s2)*h];const [x,y,z]=pr(q);
   if(z<0){st=false;continue}if(!st){gx.moveTo(x,y);st=true}else gx.lineTo(x,y)}
  gx.strokeStyle='rgba(221,232,211,.35)';gx.lineWidth=1.2*(W2/860);gx.stroke();
  {const t=head,s1=Math.sin((1-t)*om)/Math.sin(om),s2=Math.sin(t*om)/Math.sin(om),h=1+Math.sin(t*Math.PI)*.18*om;const [x,y,z]=pr([(a[0]*s1+b[0]*s2)*h,(a[1]*s1+b[1]*s2)*h,(a[2]*s1+b[2]*s2)*h]);if(z>0){gx.fillStyle='#fff';gx.beginPath();gx.arc(x,y,2.4*(W2/860),0,7);gx.fill()}}}
 PINS.forEach((p,i)=>{const [x,y,z]=pr(p);if(z<0)return;const pl=(Math.sin(now/500+i)+1)/2;gx.fillStyle=`rgba(168,190,156,${.25*(1-pl)})`;gx.beginPath();gx.arc(x,y,(6+pl*10)*(W2/860),0,7);gx.fill();gx.fillStyle='#DDE8D3';gx.beginPath();gx.arc(x,y,3.5*(W2/860),0,7);gx.fill()})}

/* ---------- one loop for everything ---------- */
const col2=$('#col2'),p1=$('#col2 .p1 img'),p2=$('#col2 .p2 img');
function loop(now){requestAnimationFrame(loop);
 heroFrame(now);depFrame(now);railFrame();
 const vh=innerHeight;
 {const r=$('.stats').getBoundingClientRect(),p=cl((vh*.95-r.top)/(vh*.8)),pt=rt.getPointAtLength(p*rtl);rtd.setAttribute('cx',pt.x);rtd.setAttribute('cy',pt.y)}
 {const r=ip.getBoundingClientRect(),p=cl((vh*.85-r.top)/(vh*.6));iws.forEach((w,i)=>w.classList.toggle('on',i/iws.length<p))}
 {cang+=(((ctar-cang+540)%360)-180)*.08;nd.style.transform=`rotate(${cang.toFixed(1)}deg)`;$('#rd').textContent='BEARING '+String(Math.round((cang%360+360)%360)).padStart(3,'0')+'°'}
 {const r=days.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=cl((vh*.5-r.top)/r.height);tpth.style.strokeDashoffset=tl*(1-p);const pt=tpth.getPointAtLength(p*tl);hik.style.transform=`translate(${pt.x}px,${pt.y}px)`;
  let best=0,bd=1e9;dEls.forEach((d,i)=>{const b=d.getBoundingClientRect(),dd=Math.abs(b.top+b.height/2-vh*.5);if(dd<bd){bd=dd;best=i}});setDay(best);
  jAltS+=(jAlt-jAltS)*.08;$('#ja').textContent='Alt '+Math.round(jAltS).toLocaleString('en-US')+' m'}}
 {const r=col2.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=(r.top+r.height/2-vh/2)/vh;p1.style.transform=`translateY(${(-8+p*-10).toFixed(2)}%)`;p2.style.transform=`translateY(${(-8+p*8).toFixed(2)}%)`}}
 globe(now)}
requestAnimationFrame(loop);
WF.tilt();
})();
