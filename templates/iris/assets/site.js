/* Iris Novak · shared behaviour: header, dock nav, footer, iris loader, reveals, sound, helpers */
(()=>{
const D=window.IR,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page||'';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
D.RM=RM;D.$=$;D.$$=$$;
D.q=k=>new URLSearchParams(location.search).get(k);
D.fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
D.AR='<span class="ar"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10 10 2M4 2h6v6"/></svg></span>';
/* aperture mark: six blades drawn as lines */
D.mark=(sw=1.6)=>{let p='';for(let i=0;i<6;i++){const a=i*Math.PI/3,b=a+Math.PI/3,r=6.2,x1=16+Math.cos(a)*r,y1=16+Math.sin(a)*r,x2=x1+Math.cos(b+.55)*13,y2=y1+Math.sin(b+.55)*13;p+=`M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`}
 return `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="${sw}" aria-hidden="true"><circle cx="16" cy="16" r="13.2"/><path d="${p}" stroke-linecap="round"/></svg>`};
/* small sounds, made in the browser (no files) */
let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
D.snd=(kind='shutter')=>{const c=ac();if(!c)return;const t=c.currentTime;
 const burst=(at,dur,f,g)=>{const n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=c.createBufferSource();s.buffer=b;const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;fl.Q.value=.9;const gn=c.createGain();gn.gain.value=g;s.connect(fl).connect(gn).connect(c.destination);s.start(at)};
 if(kind==='shutter'){burst(t,.045,3200,.55);burst(t+.07,.06,1800,.45)}
 else if(kind==='tick'){burst(t,.018,5200,.18)}
 else if(kind==='ring'){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(1320,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.35);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.4)}};
/* cards */
D.pc=(p,i=0)=>`<a class="pc rv d${i%3}" href="project.html?p=${p.slug}"><div class="ph vf"><img src="${p.img[0]}" alt="${p.t}" loading="lazy"><i class="c1"></i><i class="c2"></i><span class="meta">${p.cam}</span></div>
<div class="row"><div><h3>${p.t}</h3><small>${D.fmt(p.date)}</small></div><span class="pill">${p.cat}</span></div></a>`;
D.bc=(b,i=0)=>`<a class="bc rv d${i%3}" href="post.html?p=${b.slug}"><div class="ph"><img src="${b.img}" alt="" loading="lazy"></div><div class="tx"><span class="pill">${b.cat}</span><h3>${b.t}</h3><p>${b.ex}</p></div></a>`;
/* header */
const h=document.createElement('header');h.className='hdr'+(document.body.dataset.hdr==='inv'?' inv':'');
h.innerHTML=`<a class="who" href="index.html"><b>${D.brand}</b><span>${D.role}</span></a><a class="mark" href="index.html" aria-label="Home">${D.mark()}</a><a class="btn" href="contact.html">Contact</a>`;
document.body.prepend(h);
/* dock */
const NAV=[['index.html','Home','home'],['portfolio.html','Portfolio','portfolio'],['blog.html','Blog','blog'],['about.html','About','about'],['contact.html','Contact','contact']];
const dk=document.createElement('nav');dk.className='dock';dk.setAttribute('aria-label','Main');
dk.innerHTML=`<a class="ap" href="index.html" aria-label="Home">${D.mark(1.7)}</a><span class="hl"></span>`+NAV.map(n=>`<a href="${n[0]}"${page===n[2]?' class="cur"':''}>${n[1]}</a>`).join('');
document.body.appendChild(dk);
const hl=dk.querySelector('.hl'),apS=dk.querySelector('.ap svg');
const hlTo=a=>{if(!a){hl.style.opacity=0;return}hl.style.left=a.offsetLeft+'px';hl.style.width=a.offsetWidth+'px';hl.style.opacity=1};
dk.querySelectorAll('a:not(.ap)').forEach(a=>a.addEventListener('pointerenter',()=>hlTo(a)));
dk.addEventListener('pointerleave',()=>hlTo(dk.querySelector('a.cur')));
requestAnimationFrame(()=>hlTo(dk.querySelector('a.cur')));
const dockShow=()=>{const s=scrollY;dk.classList.toggle('on',s>innerHeight*.35||document.body.dataset.dock==='always');apS.style.transform=`rotate(${s*.25}deg)`};
addEventListener('scroll',dockShow,{passive:true});setTimeout(dockShow,60);
/* footer */
const P=D.projects;
const f=document.createElement('footer');f.className='ftr';
f.innerHTML=`<div class="fan" id="fan">${[P[0].img[1],P[3].img[0],P[2].img[0]].map(s=>`<div class="card vf"><img src="${s}" alt="" loading="lazy"><i class="c1"></i><i class="c2"></i></div>`).join('')}</div>
<div class="soc">${D.social.map(s=>`<a href="${s[1]}">${s[0]} ${D.AR}</a>`).join('')}</div>
<div class="wrap fg"><div><span class="flogo vf-dk">${D.brand}</span><p>Fashion, brand and portrait photography from ${D.city.split(',')[0]}, for people who care how things look.</p><div class="fcopy">© ${new Date().getFullYear()} ${D.brand}. All rights reserved.</div></div>
<div><h4>Pages</h4><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h4>Information</h4><ul><li><a href="mailto:${D.email}">${D.email}</a></li><li>${D.phone}</li><li>${D.city}</li><li><a href="404.html">404</a></li></ul></div></div>`;
document.body.appendChild(f);
/* the three footer cards fan out and lean toward the cursor */
const fan=$('#fan'),fc=[...fan.children];let fo=0,ft=0,fx=0,ftx=0;
const fanSet=()=>{const m=innerWidth<640?.45:1;fc.forEach((c,i)=>{const k=i-1;c.style.transform=`translateX(${(k*(150*fo+60)+fx*14*(1+Math.abs(k)))*m}px) rotate(${k*(8+10*fo)+fx*3}deg) translateY(${Math.abs(k)*(18+20*fo)-fo*10*(k===0)}px)`})};
new IntersectionObserver(e=>{ft=e[0].isIntersecting?1:0},{threshold:.35}).observe(fan);
fan.addEventListener('pointermove',e=>{const r=fan.getBoundingClientRect();ftx=((e.clientX-r.left)/r.width-.5)*2});fan.addEventListener('pointerleave',()=>ftx=0);
(function fl(){fo+=(ft-fo)*.06;fx+=(ftx-fx)*.08;fanSet();requestAnimationFrame(fl)})();
/* footer logo gets viewfinder corners */
const fl=$('.flogo');fl.style.cssText+='position:relative;';fl.insertAdjacentHTML('beforeend','<i style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(var(--ink),var(--ink)) 0 0/10px 1.5px,linear-gradient(var(--ink),var(--ink)) 0 0/1.5px 10px,linear-gradient(var(--ink),var(--ink)) 100% 0/10px 1.5px,linear-gradient(var(--ink),var(--ink)) 100% 0/1.5px 10px,linear-gradient(var(--ink),var(--ink)) 0 100%/10px 1.5px,linear-gradient(var(--ink),var(--ink)) 0 100%/1.5px 10px,linear-gradient(var(--ink),var(--ink)) 100% 100%/10px 1.5px,linear-gradient(var(--ink),var(--ink)) 100% 100%/1.5px 10px;background-repeat:no-repeat"></i>');
/* reveals */
D.reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv:not(.in)').forEach(el=>io.observe(el))};
/* iris loader: blades close, then open onto the page */
D.loader=(full)=>{if(RM)return;const cv=document.createElement('canvas');cv.className='irisld';cv.style.cssText='position:fixed;inset:0;z-index:100;pointer-events:none;width:100%;height:100%';document.body.appendChild(cv);
 const ro=document.createElement('div');ro.style.cssText='position:fixed;left:50%;top:calc(50% + 120px);transform:translateX(-50%);z-index:101;color:#fff;font-size:13px;letter-spacing:.08em;opacity:.8;pointer-events:none;font-variant-numeric:tabular-nums';document.body.appendChild(ro);
 const x=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);const W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.scale(dpr,dpr);
 const N=8,R0=Math.hypot(W,H)/2+40,T=full?1900:900,t0=performance.now(),FS=[22,16,11,8,5.6,4,2.8,2,1.4];
 const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
 (function fr(now){let u=Math.min(1,(now-t0)/T);const hold=full?.32:0,p=u<hold?0:ease((u-hold)/(1-hold));
  const r=full?(u<hold?34+Math.sin(u/hold*Math.PI)*6:34+p*R0):(14+p*R0),rot=-p*1.4-(full?u*.3:0);
  x.clearRect(0,0,W,H);x.fillStyle='#0B0B0C';x.beginPath();x.rect(0,0,W,H);
  const V=[];for(let i=0;i<N;i++){const a=rot+i*Math.PI*2/N;V.push([W/2+Math.cos(a)*r,H/2+Math.sin(a)*r])}
  x.moveTo(V[0][0],V[0][1]);for(let i=N-1;i>=0;i--)x.lineTo(V[i][0],V[i][1]);x.closePath();x.fill('evenodd');
  x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=1.2;x.beginPath();
  for(let i=0;i<N;i++){const a=V[i],b=V[(i+1)%N],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;x.moveTo(a[0],a[1]);x.lineTo(a[0]+dx/l*R0*2,a[1]+dy/l*R0*2)}x.stroke();
  ro.textContent='f/'+FS[Math.min(FS.length-1,Math.floor(p*FS.length))];ro.style.opacity=(1-p*1.6)*.8;
  if(u<1)requestAnimationFrame(fr);else{cv.remove();ro.remove();document.documentElement.classList.add('opened')}})(t0)};
const first=!sessionStorage.getItem('ir_seen');try{sessionStorage.setItem('ir_seen','1')}catch(e){}
if(!window.NO_LOADER)D.loader(page==='home'&&first);else document.documentElement.classList.add('opened');
addEventListener('DOMContentLoaded',()=>D.reveal());if(document.readyState!=='loading')setTimeout(D.reveal,0);
})();
