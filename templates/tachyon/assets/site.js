/* Tachyon · page behaviour. Content comes from data.js */
(()=>{
const T=window.T,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DPR=Math.min(2,devicePixelRatio||1);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pad=n=>String(n).padStart(2,'0');
const vis=(el,fn,t=0)=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting)),{threshold:t});io.observe(el)};
const once=(el,fn,t=.3)=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();fn()}},{threshold:t});io.observe(el)};

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!RM){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const t=$(id);if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:id==='#top'?0:-20,duration:1.4}):t.scrollIntoView({behavior:'smooth'})}));
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>rio.observe(el));
requestAnimationFrame(()=>setTimeout(()=>document.documentElement.classList.add('ready'),80));
$('#ll').textContent=T.launchLabel;

/* ---------- hero: orbits with orders racing along them ---------- */
const cv=$('#orbit'),cx=cv.getContext('2d');let W=0,H=0,heroOn=true,mx=0,my=0,tmx=0,tmy=0;
const ORB=[{r:.30,dash:0},{r:.42,dash:1},{r:.55,dash:0},{r:.70,dash:1}];
const NODES=T.nodes.map((n,i)=>({n,o:i%4,a:[3.55,5.9,2.6,.35,4.35,1.2][i],c:i%2?'#9AA868':'#E2703A'}));
const PK=Array.from({length:22},(_,i)=>({o:i%4,a:Math.random()*Math.PI*2,s:(.0025+Math.random()*.006)*(Math.random()<.5?1:-1),c:Math.random()<.6?'#E2703A':'#9AA868'}));
const lay=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR};lay();addEventListener('resize',lay);
const geo=o=>{const base=Math.max(W,H*1.3)*.62,rx=base*ORB[o].r*1.35,ry=rx*(.34+my*.04);return[W/2+mx*18,H*(W<700?.74:.7)+my*10,rx,ry]};
const pt=(o,a)=>{const [x,y,rx,ry]=geo(o);return[x+Math.cos(a)*rx,y+Math.sin(a)*ry]};
const draw=()=>{const c=cx;c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);
 ORB.forEach((O,o)=>{const [x,y,rx,ry]=geo(o);c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.setLineDash(O.dash?[2,6]:[]);c.strokeStyle=O.dash?'rgba(90,86,82,.55)':'rgba(35,32,32,.55)';c.lineWidth=1;c.stroke()});c.setLineDash([]);
 for(const p of PK){p.a+=RM?0:p.s;const [x,y,rx,ry]=geo(p.o);for(let k=0;k<14;k++){const a=p.a-p.s*k*3;c.globalAlpha=(1-k/14)*.7;c.fillStyle=p.c;c.beginPath();c.arc(x+Math.cos(a)*rx,y+Math.sin(a)*ry,2.6-k*.15,0,7);c.fill()}}
 c.globalAlpha=1;c.font=`11px GMono, ui-monospace, monospace`;c.textBaseline='middle';
 const small=W<700;
 NODES.forEach((nd,i)=>{if(small&&i%2)return;const [px,py]=pt(nd.o,nd.a);if(px<-20||px>W+20||py<-20||py>H+20)return;c.fillStyle=nd.c;c.beginPath();c.arc(px,py,5,0,7);c.fill();c.fillStyle='rgba(35,32,32,.75)';const lab=nd.n.toUpperCase(),left=px>W/2;c.textAlign=left?'right':'left';c.fillText(lab,px+(left?-12:12),py)})};
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5},{passive:true});
vis($('#top'),v=>heroOn=v);

/* countdown */
const L=new Date(T.launch).getTime(),cd=[$('#cd'),$('#ch'),$('#cm'),$('#cs')];let lastS=-1;
const tickC=()=>{let s=Math.max(0,Math.floor((L-Date.now())/1000));if(s===lastS)return;lastS=s;const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];v.forEach((n,i)=>cd[i].textContent=pad(n))};

/* waitlist forms */
$$('[data-wl]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const i=$('input',f),m=$('.msg',f);if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)){m.textContent='Enter a valid email address';i.focus();return}
 const n=4200+Math.floor(Math.random()*400);f.classList.add('done');m.innerHTML=`You are on the list. Position <b>#${n.toLocaleString('en-US')}</b>. We will email ${i.value.replace(/[<>&]/g,'')} before launch.`}));

/* ---------- why: four cards, each with a live picture ---------- */
const grid=$('#grid');
grid.innerHTML=T.why.map((w,i)=>`<article class="wc"><div><h3 class="rv">${w.t}</h3><p class="rv d1">${w.d}</p></div><div class="stat" data-n="${w.n}">${/\D/.test(w.n)?w.n:'0'}${w.u?`<small>${w.u}</small>`:''}</div><div class="vz ${w.v}"></div></article>`).join('');
$$('.wc .rv').forEach(el=>rio.observe(el));
$$('.stat').forEach(s=>{const n=s.dataset.n;if(/\D/.test(n))return;once(s,()=>{const to=+n,t0=performance.now(),u=s.querySelector('small');const st=t=>{const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);s.firstChild.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)})});
/* speed streaks */
const sp=$('.vz.speed');sp.innerHTML=Array.from({length:9},(_,i)=>`<b style="top:${12+i*10}%"></b><i style="top:calc(${12+i*10}% - .5px);animation-delay:${(-Math.random()*1.4).toFixed(2)}s;animation-duration:${(.9+Math.random()*.9).toFixed(2)}s"></i>`).join('');
/* equal-length fiber */
const fz=$('.vz.fiber'),ys=[14,32,50,68,86];
fz.innerHTML=`<svg viewBox="0 0 300 300" preserveAspectRatio="none">${ys.map((y,i)=>{const d=`M10 ${y*3} C ${80+i*14} ${y*3+(i%2?60:-60)}, ${150-i*10} ${150+(i-2)*70}, 290 150`;return `<path d="${d}"/><path class="p" d="${d}"/><circle cx="10" cy="${y*3}" r="4"/>`}).join('')}<circle class="x" cx="290" cy="150" r="7"/></svg>`;
$$('.vz.fiber path.p').forEach(p=>p.style.setProperty('--l',p.getTotalLength().toFixed(0)));
/* verifiable chain */
const ch=$('.vz.chain');let hgt=812440;const hx=()=>Array.from({length:4},()=>Math.floor(Math.random()*65536).toString(16).padStart(4,'0')).join('');
const blk=(n,nw)=>`<div class="blk${nw?' new':''}"><b>#${n.toLocaleString('en-US')}</b><span>0x${hx().slice(0,10)}</span></div>`;
ch.innerHTML='<svg class="ring" viewBox="0 0 54 54"><circle class="bgc" cx="27" cy="27" r="23"/><circle class="fgc" cx="27" cy="27" r="23" stroke-dasharray="144.5" stroke-dashoffset="0"/></svg><span class="ringl"></span>'+[3,2,1,0].map(k=>blk(hgt-k)).join('');
const ring=$('.fgc',ch);let chOn=false,chT=performance.now();
const ringTxt=document.createElement('span');ringTxt.className='mono';ringTxt.style.cssText='position:absolute;right:30px;top:30px;width:54px;height:54px;display:grid;place-items:center;font-size:12px';ch.appendChild(ringTxt);
vis(ch,v=>chOn=v);
/* 24/7 dial */
const cl=$('.vz.clock');cl.innerHTML='<div class="dial"><i class="hand"></i><span class="ctr">OPEN 24/7</span></div>';const hand=$('.hand',cl);

/* ---------- race: the same order, slowed 10,000 times ---------- */
const go=$('#go'),p1=$('#p1'),p2=$('#p2'),t1=$('#t1'),t2=$('#t2'),rres=$('#rres');let race=null;
go.onclick=()=>{if(race)return;go.disabled=true;rres.textContent='Sending...';race={t0:performance.now(),d1:4000,d2:T.race.fast/T.race.cloud*4000,done2:false};p1.classList.add('mv');p2.classList.add('mv')};
const raceF=t=>{if(!race)return;const el=t-race.t0;const W1=p1.parentElement.clientWidth-50;
 const k1=Math.min(1,el/race.d1),k2=Math.min(1,el/Math.max(race.d2,60));
 p1.style.transform=`translate3d(${(k1*W1).toFixed(1)}px,0,0)`;p2.style.transform=`translate3d(${(k2*W1).toFixed(1)}px,0,0)`;
 t1.textContent=(k1*T.race.cloud).toFixed(3)+' ms';t2.textContent=(k2*T.race.fast).toFixed(3)+' ms';
 if(k2>=1&&!race.done2){race.done2=true;p2.classList.remove('mv');rres.innerHTML='tachyon filled. Cloud order still travelling...'}
 if(k1>=1){p1.classList.remove('mv');rres.innerHTML=`tachyon arrived <b>${Math.round(T.race.cloud/T.race.fast)}x</b> sooner`;go.disabled=false;go.lastChild.textContent='Send again';race=null;setTimeout(()=>{if(!race){p1.style.transform='';p2.style.transform=''}},1600)}};

/* ---------- how it works: an order travels the orbit as you scroll ---------- */
const how=$('#how'),cards=$('#cards'),hp=$('#hp'),hpd=$('#hpd'),hdot=$('#hdot'),hdot2=$('#hdot2'),hb=$('#hb'),hn=$('#hn');
cards.innerHTML=T.steps.map(s=>`<article class="hc glass"><span class="ic"><i></i></span><span class="n">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></article>`).join('');
const hcs=$$('.hc',cards),HL=hp.getTotalLength();hpd.style.strokeDasharray=HL;hpd.style.strokeDashoffset=HL;let lastHP=-1,hAct=-1;
const howF=()=>{const r=how.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight),0,1);if(Math.abs(p-lastHP)<.0008)return;lastHP=p;
 const cw=hcs[0].offsetWidth,gap=parseFloat(getComputedStyle(cards).gap)||24;cards.style.paddingLeft=((innerWidth-cw)/2)+'px';const f=p*(hcs.length-1),fi=Math.floor(f),fr=f-fi,k=clamp((fr-.3)/.4,0,1),sm=k*k*(3-2*k);cards.style.transform=`translate3d(${(-(fi+sm)*(cw+gap)).toFixed(1)}px,0,0)`;
 hpd.style.strokeDashoffset=(HL*(1-p)).toFixed(1);const q=hp.getPointAtLength(HL*p);hdot.setAttribute('cx',q.x);hdot.setAttribute('cy',q.y);hdot2.setAttribute('cx',q.x);hdot2.setAttribute('cy',q.y);
 hb.style.transform=`scaleX(${p.toFixed(3)})`;const a=Math.min(hcs.length-1,Math.round(p*(hcs.length-1)));if(a!==hAct){hAct=a;hcs.forEach((c,i)=>c.classList.toggle('on',i===a));hn.textContent=T.steps[a][0]}};

/* ---------- FAQ ---------- */
$('#qa').innerHTML=T.faq.map(q=>`<div class="qi"><button aria-expanded="false"><span>${q[0]}</span><i></i></button><div class="an"><div><p>${q[1]}</p></div></div></div>`).join('');
$$('.qi button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('on');q.classList.toggle('on',o);b.setAttribute('aria-expanded',o)});

/* ---------- one loop ---------- */
const nav=$('#nav');let sy=-1,lastY=0,navH=false;
const loop=t=>{requestAnimationFrame(loop);tickC();
 if(scrollY!==sy){const y=scrollY;sy=y;howF();if(y>lastY+6&&y>300&&!navH){nav.classList.add('hid');navH=true}else if(y<lastY-6&&navH){nav.classList.remove('hid');navH=false}lastY=y}
 if(heroOn){mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;draw()}
 if(chOn){const el=(t-chT)/1000;ring.setAttribute('stroke-dashoffset',(144.5*(el%15)/15).toFixed(1));ringTxt.textContent=(15-Math.floor(el%15))+'s';
  if(!ch._n||t-ch._n>2600){ch._n=t;hgt++;const b=$$('.blk',ch);b.forEach(x=>x.classList.remove('new'));b[0].insertAdjacentHTML('beforebegin',blk(hgt,true));if(b.length>=4)b[b.length-1].remove()}}
 const d=new Date(),dayFrac=(d.getUTCHours()*3600+d.getUTCMinutes()*60+d.getUTCSeconds()+d.getMilliseconds()/1000)/86400;hand.style.transform=`rotate(${(180+dayFrac*360+(t/1000*6))%360}deg)`;
 raceF(t)};
howF();addEventListener('resize',()=>{lastHP=-1;howF()});requestAnimationFrame(loop);
})();
