/* Tallgrass · page behaviour. Content comes from data.js */
(()=>{
const D=window.TG,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),money=n=>'$'+Math.round(n).toLocaleString('en-US');
const vis=(el,fn,opt={threshold:.25})=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting,e)),opt);io.observe(el);return io};
const once=(el,fn,t=.3)=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();fn()}},{threshold:t});io.observe(el)};

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!RM){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const t=$(id);if(!t)return;e.preventDefault();closeSheet();lenis?lenis.scrollTo(t,{offset:id==='#top'?0:-90,duration:1.4}):t.scrollIntoView({behavior:'smooth'})}));
$('#clog').setAttribute('data-lenis-prevent','');

/* nav + menu */
const nav=$('#nav'),burger=$('#burger'),sheet=$('#sheet');
function closeSheet(){sheet.classList.remove('on');burger.setAttribute('aria-expanded','false')}
burger.onclick=()=>{const o=!sheet.classList.contains('on');sheet.classList.toggle('on',o);burger.setAttribute('aria-expanded',o)};
let lastY=0,navH=false;
/* text fills */
$('#mail').textContent=D.email;$('#mail').href='mailto:'+D.email;$('#mail2').textContent='Contact';$('#mail2').href='mailto:'+D.email;

/* reveal */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(el=>rio.observe(el));
requestAnimationFrame(()=>setTimeout(()=>document.documentElement.classList.add('ready'),80));

/* ---------- hero: sky drift + dashboard that tilts flat as you scroll ---------- */
const sky=$('#heroimg'),dash=$('#dash'),dw=$('#dashwrap');
let tilt=-1,skyT='';
const heroF=()=>{const y=scrollY,vh=innerHeight;
 if(y<vh*1.3){const t=`translate3d(0,${(y*.22).toFixed(1)}px,0) scale(${(1.06+y*.00008).toFixed(4)})`;if(t!==skyT){sky.style.transform=t;skyT=t}}
 const r=dw.getBoundingClientRect(),p=clamp(1-(r.top-vh*.18)/(vh*.6),0,1),k=Math.round(p*200)/200;
 if(k!==tilt){tilt=k;dash.style.transform=`rotateX(${(22*(1-k)).toFixed(2)}deg) scale(${(.94+.06*k).toFixed(3)})`}
 if(y>lastY+6&&y>300&&!navH){nav.classList.add('hid');navH=true}else if(y<lastY-6&&navH){nav.classList.remove('hid');navH=false}lastY=y};

/* dashboard chart: three ranges, crosshair on hover */
const R=[{l:'Last 30 days',v:[85.1,85.6,85.2,86.0,86.4,86.1,86.9,87.3,87.0,87.8,88.2,88.0,88.88]},{l:'Last 6 months',v:[79.1,80.2,79.4,81.8,82.6,81.9,83.7,84.4,85.6,84.9,86.8,87.6,88.88]},{l:'Last 12 months',v:[71.2,72.9,72.1,74.8,76.0,75.1,78.3,79.6,81.2,82.7,84.0,86.1,88.88]}];
const dline=$('#dline'),darea=$('#darea'),dsvg=$('#dsvg'),dchart=$('.dchart'),dtip=$('#dtip'),dx=$('#dx'),ddot=$('#ddot');
let pts=[],cur=1,anim=null;
const toPts=v=>{const mn=Math.min(...v)-1.5,mx=Math.max(...v)+1;return v.map((y,i)=>[i*600/(v.length-1),190-(y-mn)/(mx-mn)*170])};
const pathD=p=>{let d=`M${p[0][0]},${p[0][1]}`;for(let i=1;i<p.length;i++){const [x0,y0]=p[i-1],[x1,y1]=p[i],cx=(x0+x1)/2;d+=` C${cx},${y0} ${cx},${y1} ${x1},${y1}`}return d};
const drawP=p=>{const d=pathD(p);dline.setAttribute('d',d);darea.setAttribute('d',d+` L600,200 L0,200Z`)};
const setRange=i=>{cur=i;$$('#drange button').forEach(b=>b.classList.toggle('on',+b.dataset.r===i));$('#dlab').textContent=R[i].l;const to=toPts(R[i].v),from=pts.length?pts:to.map(q=>[q[0],200]);const t0=performance.now();cancelAnimationFrame(anim);
 const st=n=>{const k=Math.min(1,(n-t0)/900),e=1-Math.pow(1-k,4);pts=to.map((q,j)=>[q[0],from[j][1]+(q[1]-from[j][1])*e]);drawP(pts);if(k<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)};
$('#drange').onclick=e=>{const b=e.target.closest('button');if(b)setRange(+b.dataset.r)};
once(dw,()=>setRange(1),.1);
dsvg.addEventListener('pointermove',e=>{const r=dsvg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*600,i=clamp(Math.round(x/600*(pts.length-1)),0,pts.length-1);const [px,py]=pts[i];
 dx.setAttribute('x1',px);dx.setAttribute('x2',px);ddot.setAttribute('cx',px);ddot.setAttribute('cy',py);dchart.classList.add('hv');
 const val=R[cur].v[i]*1000;dtip.textContent=money(val);dtip.style.left=(px/600*r.width+14)+'px';dtip.style.top=(py/200*r.height+24)+'px'});
dsvg.addEventListener('pointerleave',()=>dchart.classList.remove('hv'));
/* allocation donuts */
const ring=(svg,data,w)=>{const tot=data.reduce((a,b)=>a+b[1],0);let off=0;const C=2*Math.PI*15.9;svg.innerHTML=`<circle cx="21" cy="21" r="15.9" stroke="#EEF2EF" stroke-width="${w}"/>`+data.map(([n,v,c])=>{const l=v/tot*C,s=`<circle cx="21" cy="21" r="15.9" stroke="${c}" stroke-dasharray="0 ${C}" data-d="${(l-.6).toFixed(2)} ${(C-l+.6).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" stroke-linecap="round"/>`;off+=l;return s}).join('');return $$('circle[data-d]',svg)};
const dc=ring($('#donut svg'),D.holdings.map(h=>[h[0],h[1],h[3]]),6);
const tot=D.holdings.reduce((a,h)=>a+h[1],0);
$('#dleg').innerHTML=D.holdings.map(h=>`<li><i style="background:${h[3]}"></i>${h[0]}<span>${Math.round(h[1]/tot*100)}%</span></li>`).join('');
once(dw,()=>setTimeout(()=>dc.forEach(c=>c.setAttribute('stroke-dasharray',c.dataset.d)),300),.1);

/* ---------- logo marquee ---------- */
const mqs=[];
const marquee=(el,html,speed)=>{el.innerHTML=html+html;const m={el,x:0,half:0,speed,on:true};mqs.push(m);const ms=()=>{m.half=el.scrollWidth/2};ms();addEventListener('resize',ms);vis(el.parentElement,v=>m.on=v,{threshold:0});if(fine){el.parentElement.addEventListener('pointerenter',()=>m.slow=true);el.parentElement.addEventListener('pointerleave',()=>m.slow=false)}};
marquee($('#logos'),D.logos.map(n=>`<span class="lg"><i></i>${n}</span>`).join(''),.45);

/* ---------- clarity: notes fly from a mess into order ---------- */
const lever=$('#lever'),board=$('#board'),bf=$('#bfield');
const messy=[[2,6,-9],[38,30,7],[6,54,4],[34,72,-6]],tidy=[[0,0,0],[0,33.3,0],[0,66.7,0],[0,100,0]];
bf.innerHTML=D.before.map(()=>`<div class="note"><b><i></i><em></em></b><span></span></div>`).join('');
const notes=$$('.note',bf);
const place=s=>{const W=bf.offsetWidth,H=bf.offsetHeight;notes.forEach((n,i)=>{const [x,y,r]=s?tidy[i]:messy[i];const nw=n.offsetWidth;const tx=s?(W-nw)/2+(i%2?14:-14)*(W>600?1:0):x/100*W,ty=y/100*(H-n.offsetHeight)*(s?1:1.02);n.style.transform=`translate(${tx.toFixed(0)}px,${ty.toFixed(0)}px) rotate(${r}deg)`;const d=(s?D.after:D.before)[i];setTimeout(()=>{$('em',n).textContent=d[0];$('span',n).textContent=d[1]},s?260:160)})};
const copy=[['Money today is a mess','Four places to check, numbers that never agree and no clear answer to the simple question: am I doing okay?','68%','feel unsure about their money','2 hrs','a week spent tracking by hand'],['A calmer way to see it all','Tallgrass pulls everything into one live picture and tells you, in plain words, what changed this week.','3x','faster money decisions','24/7','tracking with zero effort']];
const setS=s=>{lever.setAttribute('aria-checked',!!s);board.dataset.s=s;place(s);const c=copy[s];['bh','bp','bs1','bl1','bs2','bl2'].forEach((id,i)=>$('#'+id).textContent=c[i])};
notes.forEach((n,i)=>{$('em',n).textContent=D.before[i][0];$('span',n).textContent=D.before[i][1]});place(0);
let leverUser=false;
lever.onclick=()=>{leverUser=true;setS(board.dataset.s==='1'?0:1)};lever.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lever.click()}};
once(board,()=>setTimeout(()=>{if(!leverUser)setS(1)},1400),.5);
addEventListener('resize',()=>place(+board.dataset.s));

/* ---------- features ---------- */
/* risk radar */
const radar=$('#radar');[[30,38],[62,28],[72,64],[40,70],[55,48],[24,58],[78,40]].forEach(([x,y],i)=>{const b=document.createElement('i');b.className='blip'+(i===2?' hot':'');b.style.left=x+'%';b.style.top=y+'%';radar.appendChild(b)});
const count=(el,to,dur=1600,fmt=v=>Math.round(v))=>{const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(to*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
once(radar,()=>count($('#rsc'),32));
/* allocation, hover a slice */
const fc=ring($('#fdonut svg'),D.holdings.map(h=>[h[0],h[1],h[3]]),7);
once($('#fdonut'),()=>setTimeout(()=>fc.forEach(c=>c.setAttribute('stroke-dasharray',c.dataset.d)),200));
let fi=0;const fShow=i=>{fi=i;fc.forEach((c,j)=>{c.classList.toggle('on',j===i);c.classList.toggle('dim',j!==i)});$('#fdv').textContent=Math.round(D.holdings[i][1]/tot*100)+'%';$('#fdl').textContent=D.holdings[i][0]};
$('#fdonut').addEventListener('pointermove',e=>{const r=e.currentTarget.getBoundingClientRect(),a=(Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI+450)%360;let acc=0;for(let i=0;i<D.holdings.length;i++){acc+=D.holdings[i][1]/tot*360;if(a<=acc){if(i!==fi)fShow(i);break}}});
let fAuto=setInterval(()=>{if(!document.hidden)fShow((fi+1)%D.holdings.length)},2600);$('#fdonut').addEventListener('pointerenter',()=>clearInterval(fAuto),{once:true});
/* AI notes feed: types one note at a time */
const feed=$('#feed');let ni=0,feedOn=false,typing=false;
const nextNote=()=>{if(!feedOn||typing)return;typing=true;const t=D.insights[ni++%D.insights.length];const el=document.createElement('div');el.className='fn';el.innerHTML='<i></i><span></span>';feed.appendChild(el);while(feed.children.length>4)feed.firstChild.remove();const sp=$('span',el);let k=0;const ty=()=>{sp.innerHTML=t.slice(0,k)+'<b class="cur"></b>';if(k++<t.length)setTimeout(ty,RM?0:18);else{sp.textContent=t;typing=false;setTimeout(nextNote,1800)}};ty()};
vis(feed,v=>{feedOn=v;if(v)nextNote()},{threshold:.2});
/* fanned holdings cards */
const fan=$('#fan');fan.innerHTML=D.holdings.slice(0,3).map(h=>{const pts=Array.from({length:12},(_,i)=>`${i*20},${(40-i*2.4-Math.sin(i*1.3)*6).toFixed(1)}`).join(' L');return `<div class="hc"><span>${h[0]}</span><b>${money(h[1])}</b><em>+${h[2]}%</em><svg viewBox="0 0 220 46" preserveAspectRatio="none"><path d="M${pts}" stroke="${h[3]}"/></svg></div>`}).join('');
const hcs=$$('.hc',fan),fanSet=o=>hcs.forEach((c,i)=>{const k=i-1;c.style.transform=`translateX(${k*(o?150:58)}px) rotate(${k*(o?12:7)}deg) translateY(${Math.abs(k)*(o?26:14)}px)`;c.style.zIndex=i===1?3:1});
fanSet(0);const ft=$('.ft');ft.addEventListener('pointerenter',()=>fanSet(1));ft.addEventListener('pointerleave',()=>fanSet(0));if(!fine)vis(ft,v=>fanSet(v),{threshold:.6});
addEventListener('resize',()=>{if(innerWidth<640)hcs.forEach(c=>c.style.width='190px')});
/* smart alerts: a stack that cycles */
const stack=$('#stack');stack.innerHTML=D.alerts.map(a=>`<div class="al"><i></i><div><b>${a[0]}</b><span>${a[1]}</span></div></div>`).join('');
const als=$$('.al',stack);let ai=0,alOn=false;
const alSet=()=>als.forEach((el,i)=>{const k=(i-ai+als.length)%als.length;el.style.transform=`translateY(${-k*16}px) scale(${1-k*.06})`;el.style.opacity=k>2?0:1-k*.25;el.style.zIndex=10-k});
alSet();setInterval(()=>{if(alOn){ai=(ai+1)%als.length;alSet()}},2400);vis(stack,v=>alOn=v,{threshold:.3});

/* ---------- Ask Tallgrass ---------- */
const clog=$('#clog'),qs=$('#qs');let busy=false;
qs.innerHTML=D.ask.map((a,i)=>`<button data-i="${i}">${a.q}</button>`).join('');
const scrollLog=()=>clog.scrollTo({top:clog.scrollHeight,behavior:RM?'auto':'smooth'});
qs.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;busy=true;$$('button',qs).forEach(x=>x.disabled=true);const a=D.ask[+b.dataset.i];
 clog.insertAdjacentHTML('beforeend',`<div class="msg me">${a.q}</div>`);scrollLog();
 setTimeout(()=>{clog.insertAdjacentHTML('beforeend','<div class="msg ai typing"><i></i><i></i><i></i></div>');scrollLog();
  setTimeout(()=>{$('.typing',clog).remove();const m=document.createElement('div');m.className='msg ai';m.innerHTML=`<span></span><div class="bars">${a.bars.map(([n,v])=>`<div class="bar"><span>${n}</span><u><i style="transform:scaleX(0)" data-v="${v/100}"></i></u><b>${v}%</b></div>`).join('')}</div><div class="bunit">${a.unit}</div>`;clog.appendChild(m);
   const sp=$('span',m);let k=0;const ty=()=>{sp.textContent=a.a.slice(0,k);scrollLog();if(k<a.a.length){k+=2;setTimeout(ty,RM?0:14)}else{$$('.bar i',m).forEach(i=>i.style.transform=`scaleX(${i.dataset.v})`);busy=false;$$('button',qs).forEach(x=>x.disabled=false);b.disabled=true;scrollLog()}};ty()},1100)},350)};

/* ---------- how it works: three scenes that play in turn ---------- */
const steps=$('#steps'),scs=$$('.sc'),spi=$('#spi');steps.innerHTML=D.steps.map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');
const lis=$$('li',steps);let si=0,sOn=false,sT=0,sLast=0;const DUR=4200;
const sGo=i=>{si=i;sT=0;lis.forEach((l,j)=>l.classList.toggle('on',j===i));scs.forEach((s,j)=>s.classList.toggle('on',j===i));$('#stt').textContent=D.steps[i][0];$('#std').textContent=['Read-only links to every account','AI sorts, matches and cleans','Clear weekly notes, real growth'][i]};
lis.forEach((l,i)=>l.onclick=()=>sGo(i));sGo(0);
const sLoop=t=>{if(sOn){const dt=Math.min(64,t-(sLast||t));sT+=dt;if(sT>=DUR)sGo((si+1)%3);spi.style.transform=`scaleX(${(sT/DUR).toFixed(3)})`}sLast=t;requestAnimationFrame(sLoop)};
vis($('#stage'),v=>{sOn=v;sLast=0},{threshold:.3});requestAnimationFrame(sLoop);

/* ---------- security orbit ---------- */
const obs=$('#obs');obs.innerHTML=D.secure.map((s,i)=>{const a=i/D.secure.length*Math.PI*2-Math.PI/2,r=innerWidth<640?36:44;return `<div class="ob" style="left:${(50+Math.cos(a)*r).toFixed(1)}%;top:${(50+Math.sin(a)*r).toFixed(1)}%"><b>${s[0]}</b><span>${s[1]}</span></div>`}).join('');
vis($('#orbit'),v=>{obs.style.animationPlayState=v?'running':'paused';$$('.ob',obs).forEach(o=>o.style.animationPlayState=v?'running':'paused')},{threshold:0});

/* ---------- who it is for: cards that open ---------- */
const wrow=$('#wrow');wrow.innerHTML=D.who.map((w,i)=>`<article class="wc${i===0?' on':''}" tabindex="0"><img src="${w.img}" alt="" loading="lazy"><div class="wt"><div class="ws"><b>${w.s}</b><span>${w.l}</span></div><h3>${w.t}</h3><p>${w.d}</p></div></article>`).join('');
const wcs=$$('.wc',wrow),wOpen=c=>wcs.forEach(x=>x.classList.toggle('on',x===c));
wcs.forEach(c=>{c.addEventListener(fine?'pointerenter':'click',()=>wOpen(c));c.addEventListener('focus',()=>wOpen(c))});

/* ---------- stats ---------- */
const srow=$('#srow');srow.innerHTML=D.stats.map(s=>`<div class="st"><b data-n="${s[0]}" data-s="${s[1]}" data-p="${s[3]||''}">${s[3]||''}0${s[1]}</b><span>${s[2]}</span></div>`).join('');
once(srow,()=>$$('b',srow).forEach(b=>{const n=+b.dataset.n,dec=n%1?1:0;count(b,n,1800,v=>b.dataset.p+(dec?v.toFixed(1):Math.round(v).toLocaleString('en-US'))+b.dataset.s)}));

/* ---------- reviews: two rows drifting opposite ways ---------- */
const rcard=r=>`<div class="rc"><div class="stars">★★★★★</div><p>${r[2]}</p><div class="who2"><span class="av">${r[0].split(' ').map(w=>w[0]).join('')}</span><div><b>${r[0]}</b><span>${r[1]}</span></div></div></div>`;
marquee($('#rv1'),D.reviews.slice(0,4).map(rcard).join(''),.35);marquee($('#rv2'),D.reviews.slice(4).map(rcard).join(''),-.35);

/* ---------- pricing: digits roll when you switch ---------- */
const plans=$('#plans'),bill=$('#bill');let yr=false;
plans.innerHTML=D.plans.map(p=>`<div class="plan${p.hot?' hot':''}"><h3>${p.n}${p.hot?'<em>Most popular</em>':''}</h3><p>${p.d}</p><div class="amt">${p.m?`<b>$<span class="num"><span>${p.m}</span></span></b><small>/ month</small>`:'<b>Custom</b>'}</div><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul><a class="btn ${p.hot?'pr':'gl'}" href="#">${p.m?'Start 14 days free':'Talk to us'}</a></div>`).join('');
const pNums=$$('.num',plans);
const setNum=(el,n,dir)=>{const old=$('span:last-child',el);if(old.textContent==String(n))return;const nu=document.createElement('span');nu.textContent=n;nu.className='in'+(dir>0?' up':' dn');el.appendChild(nu);old.className='out'+(dir>0?' up':' dn');requestAnimationFrame(()=>requestAnimationFrame(()=>nu.className=''));setTimeout(()=>old.remove(),700)};
const pill=$('i',bill);const pillTo=b=>{pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-4}px)`};
bill.onclick=e=>{const b=e.target.closest('button');if(!b)return;yr=b.dataset.b==='y';$$('button',bill).forEach(x=>x.classList.toggle('on',x===b));pillTo(b);pNums.forEach((el,i)=>setNum(el,yr?D.plans[i].y:D.plans[i].m,yr?1:-1))};
const pinit=()=>pillTo($('button.on',bill));pinit();addEventListener('resize',pinit);document.fonts&&document.fonts.ready.then(pinit);

/* ---------- FAQ ---------- */
$('#qa').innerHTML=D.faq.map((q,i)=>`<div class="qi${i===0?' on':''}"><button aria-expanded="${i===0}"><span>${q[0]}</span><i></i></button><div class="an"><div><p>${q[1]}</p></div></div></div>`).join('');
$$('.qi button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('on');$$('.qi').forEach(x=>{x.classList.remove('on');$('button',x).setAttribute('aria-expanded','false')});q.classList.toggle('on',o);b.setAttribute('aria-expanded',o)});

/* ---------- one loop for scroll work + marquees ---------- */
let sy=-1;
const loop=()=>{requestAnimationFrame(loop);if(scrollY!==sy){sy=scrollY;heroF()}
 for(const m of mqs){if(!m.on||!m.half)continue;m.x-=m.speed*(m.slow?.35:1);if(m.x<=-m.half)m.x+=m.half;if(m.x>0)m.x-=m.half;m.el.style.transform=`translate3d(${m.x.toFixed(1)}px,0,0)`}};
heroF();requestAnimationFrame(loop);
})();
