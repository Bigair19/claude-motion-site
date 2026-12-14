(function(){
const D=window.MW,{$,$$}=D,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(hover:hover)').matches,lerp=(a,b,t)=>a+(b-a)*t;
/* ---------- ribbon canvas */
const cv=$('#rib'),cx=cv.getContext('2d');let W=0,H=0,mx=.6,my=.4,tmx=.6,tmy=.4,vis=true;
const rs=()=>{const r=cv.getBoundingClientRect(),s=Math.min(1,devicePixelRatio)*.6;W=cv.width=Math.round(r.width*s);H=cv.height=Math.round(r.height*s)};rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth;tmy=e.clientY/innerHeight},{passive:true});
new IntersectionObserver(([e])=>vis=e.isIntersecting).observe($('#hero'));
const RB=[{a:.55,b:.9,w:1,ph:0,sp:.00018,amp:.16},{a:.1,b:.62,w:.6,ph:2,sp:.00024,amp:.12},{a:.85,b:.3,w:.45,ph:4,sp:.0002,amp:.1}];
const draw=t=>{requestAnimationFrame(draw);if(!vis)return;mx=lerp(mx,tmx,.04);my=lerp(my,tmy,.04);cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
 RB.forEach((r,ri)=>{for(let s=0;s<9;s++){cx.beginPath();const off=(s-4)*.012;for(let i=0;i<=48;i++){const u=i/48,x=u*W*1.2-W*.1;
  const base=lerp(r.a,r.b,u)+Math.sin(u*3.2+t*r.sp*6+r.ph+s*.05)*r.amp+Math.sin(u*7+t*r.sp*9)*.03+off;const pull=Math.exp(-Math.pow((u-mx)*3,2))*(my-.5)*.25*(ri==0?1:.6);const y=(base+pull)*H;i?cx.lineTo(x,y):cx.moveTo(x,y)}
  const a=(1-Math.abs(s-4)/5)*.2*r.w;cx.strokeStyle=`rgba(${s==4?'255,236,170':'240,170,80'},${a})`;cx.lineWidth=(s==4?2.2:1+Math.abs(s-4)*2.4)*(W/900);cx.stroke()}});
 cx.globalCompositeOperation='source-over'};requestAnimationFrame(draw);
cv.style.filter='blur(1.2px)';
/* ---------- wordmark */
const wm=$('#wmk');wm.innerHTML=[...D.brand.toUpperCase()].map((c,i)=>`<span style="transition-delay:${.15+i*.08}s">${c}</span>`).join('');
const ls=$$('span',wm);setTimeout(()=>{wm.classList.add('live');ls.forEach(s=>s.style.transitionDelay='0s')},1900);
if(fine){wm.addEventListener('mousemove',e=>{if(!wm.classList.contains('live'))return;ls.forEach(s=>{const r=s.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2))/r.width;s.style.setProperty('--sy',(1+.22*Math.exp(-d*d*1.6)).toFixed(3))})});wm.addEventListener('mouseleave',()=>ls.forEach(s=>s.style.setProperty('--sy',1)))}
/* ---------- deck */
const deck=$('#deck');const P=D.projects;let order=P.map((_,i)=>i),hov=-1,spread=0;
deck.innerHTML=P.map((p,i)=>`<a class="card" href="case.html?id=${p.id}" data-i="${i}" draggable="false"><img src="${p.mob}" alt="${p.n} website on a phone" decoding="async"><span class="cl"><span>${p.n}</span><span>${p.y}</span></span></a>`).join('');
const cards=$$('.card',deck);let intro=0;
const lay=()=>{const n=cards.length,mob=innerWidth<700;order.forEach((ci,pos)=>{const c=cards[ci],k=pos-(n-1)/2;let ang=k*(mob?9:11)*(1+spread*.5),x=k*(mob?34:clamp(innerWidth*.075,60,120))*(1+spread),y=Math.abs(k)*(mob?10:16)-spread*20;
 if(hov>=0){const hp=order.indexOf(hov);if(pos==hp){y-=34;ang*=.4}else{x+=(pos<hp?-1:1)*(mob?14:30)}}
 if(!intro){y+=400;ang*=2}
 c.style.transform=`translate(${x}px,${y}px) rotate(${ang}deg) scale(${pos==Math.floor(n/2)&&hov<0?1.06:1})`;c.style.zIndex=pos==Math.floor(n/2)?20:10-Math.abs(k);if(hov==ci)c.style.zIndex=30;c.classList.toggle('hov',hov==ci)});};
lay();setTimeout(()=>{intro=1;cards.forEach((c,i)=>c.style.transitionDelay=(.6+i*.07)+'s');lay();setTimeout(()=>cards.forEach(c=>c.style.transitionDelay='0s'),1600)},50);
// put the middle card in front: order maps positions; centre pos shows order[2]
if(fine)cards.forEach((c,i)=>{c.addEventListener('mouseenter',()=>{hov=i;lay()});c.addEventListener('mouseleave',()=>{hov=-1;lay()})});
let sx=0,dx=0,down=false,moved=false;
deck.addEventListener('pointerdown',e=>{down=true;moved=false;sx=e.clientX;dx=0});
addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;if(Math.abs(dx)>8)moved=true;if(Math.abs(dx)>70){order=dx<0?[...order.slice(1),order[0]]:[order[order.length-1],...order.slice(0,-1)];sx=e.clientX;hov=-1;lay()}});
addEventListener('pointerup',()=>{down=false});
cards.forEach(c=>c.addEventListener('click',e=>{if(moved){e.preventDefault()}}));
D.counters($('.hbot'));D.magnet($('#talk'));
/* ---------- marquees */
const words=['Web design','Framer','UI/UX','Branding','Motion','Art direction','Webflow','Prototypes'];
const row=(arr)=>arr.map(w=>`<span>${w}</span><i>✦</i>`).join('');
$('#t1').innerHTML=row(words).repeat(3);$('#t2').innerHTML=row([...words].reverse()).repeat(3);
let off=0,vel=0,lsy=scrollY,dir=1;const t1=$('#t1'),t2=$('#t2');
const mq=()=>{const d=scrollY-lsy;lsy=scrollY;if(d)dir=d>0?1:-1;vel=lerp(vel,Math.abs(d),.1);off+= (0.6+vel*.35)*dir;const w=t1.scrollWidth/3;const o=((off%w)+w)%w;t1.style.transform=`translateX(${-o}px)`;t2.style.transform=`translateX(${o-w}px)`;requestAnimationFrame(mq)};requestAnimationFrame(mq);
/* ---------- statement scrub */
const st=$('#stmt');const nodes=[...st.childNodes];st.innerHTML='';nodes.forEach(n=>{if(n.nodeType==3){n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))st.append(w);else{const s=document.createElement('span');s.className='sw';s.textContent=w;st.append(s)}})}else{n.classList.add('sw');st.append(n)}});
const sws=$$('.sw',st);
/* ---------- portrait tilt */
const pc=$('#pcard');if(fine){pc.addEventListener('mousemove',e=>{const r=pc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pc.style.transform=`perspective(900px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`});pc.addEventListener('mouseleave',()=>pc.style.transform='')}
$('#stats').innerHTML=D.stats.map((s,i)=>`<div class="rv" style="transition-delay:${i*.08}s"><b class="num" data-to="${s[0]}" data-suf="${s[1]}">0</b><span>${s[2]}</span></div>`).join('');D.counters($('#stats'));
/* ---------- case stack */
const sk=$('#stack');
sk.innerHTML=P.slice(0,4).map((p,i)=>{const dec=String(p.m[0]).includes('.')?1:0;return `<article class="cs" style="top:${84+i*18}px"><div class="ci"><div class="top"><span class="lab">${String(i+1).padStart(2,'0')} / ${p.cat}</span><span class="lab">${p.y}</span></div><h3>${p.n}</h3><p class="x">${p.x}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="met"><b class="num" data-to="${p.m[0]}" data-dec="${dec}" data-suf="${p.m[1]}">0</b><span>${p.m[2]}</span></div><a class="btn" href="case.html?id=${p.id}" style="align-self:flex-start">${D.roll('View case')}</a></div>
<a class="bw" href="case.html?id=${p.id}" aria-label="Open the ${p.n} case study"><div class="bar"><i></i><i></i><i></i><span>${p.id}.studio</span></div><div class="vp"><img src="${p.long}" alt="Scrolling view of the ${p.n} website" loading="lazy" decoding="async"></div><div class="ph"><img src="${p.mob}" alt="" loading="lazy"></div></a></article>`}).join('');
const css=$$('.cs',sk);D.counters(sk);
const stackS=()=>{const vh=innerHeight;css.forEach((c,i)=>{const r=c.getBoundingClientRect();const nx=css[i+1];let k=0;if(nx){const nr=nx.getBoundingClientRect();k=clamp(1-(nr.top-(84+(i+1)*18))/(vh*.7),0,1)}else{const sr=sk.getBoundingClientRect();k=clamp((84+i*18-sr.bottom+vh*.4)/(vh*.6),0,1)*.0}
 c.style.transform=`scale(${1-k*.06})`;c.style.filter=`brightness(${1-k*.35})`;
 const img=$('.vp img',c),vp=$('.vp',c);if(img.naturalHeight){const span=img.offsetHeight-vp.offsetHeight;const f=clamp((vh*.85-r.top)/(vh*1.4),0,1);img.style.transform=`translateY(${-f*span}px)`}})};
/* ---------- services */
$('#svl').innerHTML=D.services.map((s,i)=>`<div class="sr" data-i="${i}"><button class="srh" aria-expanded="false"><span class="n">0${i+1}</span><span class="t" aria-label="${s.n}">${[...s.n].map((c,j)=>`<span style="transition-delay:${j*.018}s"><b>${c}</b><b>${c}</b></span>`).join('')}</span><span class="circ">+</span></button><div class="srb"><div><div class="in"><span></span><p>${s.x}</p><ul>${s.d.map(d=>`<li>${d}</li>`).join('')}</ul><div class="fr"><span class="lab">From</span><b>${s.from}</b></div></div></div></div></div>`).join('');
const srs=$$('.sr');srs.forEach(r=>$('.srh',r).onclick=()=>{const on=!r.classList.contains('op');srs.forEach(x=>{x.classList.remove('op');$('.srh',x).setAttribute('aria-expanded','false')});if(on){r.classList.add('op');$('.srh',r).setAttribute('aria-expanded','true')}});
srs[0].classList.add('op');$('.srh',srs[0]).setAttribute('aria-expanded','true');
const svp=$('#svp'),svi=$('img',svp);let px=0,py=0,tx=0,ty=0,sr=0;
if(fine){srs.forEach(r=>{r.addEventListener('mouseenter',()=>{svi.src=D.services[r.dataset.i].p;svp.classList.add('on')});r.addEventListener('mouseleave',()=>svp.classList.remove('on'))});
 addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
 const lp=()=>{const vx=tx-px;px=lerp(px,tx,.14);py=lerp(py,ty,.14);svp.style.transform=`translate(${px+30}px,${py-90}px) rotate(${clamp(vx*.05,-10,10)}deg)`;requestAnimationFrame(lp)};lp()}
/* ---------- quotes drag */
const qt=$('#qtrk'),qr=$('#qrow');
qt.innerHTML=D.quotes.map(q=>{const p=D.p(q[3]);return `<figure class="q"><span class="qm">“</span><p>${q[0]}</p><figcaption class="who"><img src="${p.mob}" alt=""><div><b>${q[1]}</b><span>${q[2]}</span></div></figcaption></figure>`}).join('');
let qx=0,qv=0,qd=false,qs=0,qlast=0,qmax=0;const qm=()=>qmax=Math.max(0,qt.scrollWidth-qr.offsetWidth);qm();addEventListener('resize',qm);
qr.addEventListener('pointerdown',e=>{qd=true;qs=e.clientX;qlast=e.clientX;qv=0;qr.setPointerCapture(e.pointerId)});
qr.addEventListener('pointermove',e=>{if(!qd)return;const d=e.clientX-qlast;qlast=e.clientX;qx-=d;qv=-d});
qr.addEventListener('pointerup',()=>qd=false);qr.addEventListener('pointercancel',()=>qd=false);
const step=()=>{const w=$('.q',qt).offsetWidth+16;return w};$('#qn').onclick=()=>{qv=0;qx=Math.min(qmax,Math.round((qx+step())/step())*step())};$('#qp').onclick=()=>{qv=0;qx=Math.max(0,Math.round((qx-step())/step())*step())};
let qcur=0;const ql=()=>{if(!qd){qx+=qv;qv*=.93}qx=clamp(qx,0,qmax);qcur=lerp(qcur,qx,qd?1:.12);qt.style.transform=`translateX(${-qcur}px)`;$('#qbi').style.transform=`translateX(${(qmax?qcur/qmax:0)*(100/30*100-100)}%)`;requestAnimationFrame(ql)};ql();
/* ---------- notes */
$('#ng').innerHTML=D.posts.slice(0,3).map((p,i)=>`<a class="nc rv" href="post.html?id=${p.id}" style="transition-delay:${i*.08}s"><div class="im"><img src="${p.img}" alt="" loading="lazy" decoding="async"><span>${p.cat}</span></div><div class="m"><span>${D.date(p.d)}</span><span>${p.min} min read</span></div><h3>${p.t}</h3></a>`).join('');
/* ---------- cta */
$('#avail').textContent=D.avail;$('#mailt').textContent=D.email;D.magnet($('#big'));
$('#mail').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(D.email).catch(()=>{});D.toast('Email copied')};
const ch=$('#ctah');ch.innerHTML=ch.textContent.split(' ').map(w=>`<span style="display:inline-block">${w}</span>`).join(' ');
/* ---------- scroll loop */
const onS=()=>{const vh=innerHeight;
 // hero parallax
 const hy=scrollY;if(hy<vh*1.2){wm.style.translate=`0 ${hy*.25}px`;spread=clamp(hy/vh,0,1)*.6;if(intro)lay()}
 // statement
 const r=st.getBoundingClientRect(),f=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1),n=Math.round(f*sws.length);sws.forEach((s,i)=>s.classList.toggle('on',i<n));
 stackS();
 const cr=ch.getBoundingClientRect(),cf=clamp((vh-cr.top)/(vh*.8),0,1);ch.style.transform=`scale(${.82+cf*.18})`;$$('span',ch).forEach((s,i)=>s.style.transform=`translateY(${(1-cf)*(30+i*16)}px)`)};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',()=>{lay();onS()});onS();
D.observe();
})();
