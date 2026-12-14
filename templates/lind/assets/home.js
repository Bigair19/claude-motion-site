(function(){
const D=window.SL,{$,$$}=D,F=D.films,N=F.length,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(hover:hover)').matches;
const car=$('#car'),ring=$('#ring'),grp=$('#grp');let G={};
var lastCur=null,lastTc='';const geo=()=>{const w=innerWidth<700?Math.min(innerWidth*.74,420):clamp(innerWidth*.36,360,620);G={w,h:w*.62,R:w*1.18,step:innerWidth<700?30:24};grp.style.setProperty('--w',w+'px');grp.style.setProperty('--h',G.h+'px');const sp=document.getElementById('spill');if(sp)sp.style.setProperty('--sk',(innerWidth*.8/160).toFixed(2));lastCur=null};geo();
ring.innerHTML=F.map((f,i)=>`<div class="pn" data-i="${i}"><div class="im"><img src="img/${f.id}.webp" alt="${f.t}, ${f.c}" ${i>2&&i<N-2?'loading="lazy"':''} decoding="async"></div><div class="grain"></div><div class="shade"></div><span class="cap">${f.k} · ${Math.floor(f.d/60)}:${String(f.d%60).padStart(2,'0')}</span><span class="bigp"><svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg></span></div>`).join('');
const pns=$$('.pn',ring);
// Ken Burns per panel via WAAPI
const KB=[[[1.08,'-3%','0%'],[1.22,'3%','-2%']],[[1.2,'0%','4%'],[1.06,'0%','-2%']],[[1.05,'-4%','2%'],[1.18,'4%','-1%']],[[1.25,'2%','-3%'],[1.1,'-2%','2%']],[[1.06,'3%','0%'],[1.2,'-3%','2%']],[[1.15,'-2%','-2%'],[1.05,'2%','2%']],[[1.1,'0%','-3%'],[1.22,'0%','3%']],[[1.2,'-3%','2%'],[1.08,'3%','-2%']]];
const anims=pns.map((p,i)=>{const k=KB[i%KB.length];const a=$('img',p).animate([{transform:`scale(${k[0][0]}) translate(${k[0][1]},${k[0][2]})`},{transform:`scale(${k[1][0]}) translate(${k[1][1]},${k[1][2]})`}],{duration:F[i].d*1000,iterations:Infinity,direction:'alternate',easing:'linear'});a.pause();return a});
// strip
const strip=$('#strip');strip.innerHTML=F.map((f,i)=>`<button data-i="${i}" aria-label="${f.t}"><img src="img/${f.id}_t.webp" alt=""></button>`).join('')+'<i class="ph" id="ph"></i>';
const sbs=$$('button',strip),ph=$('#ph');
let spT=0,cur=0,tgt=0,idx=0,play=true,rate=1,t=0,last=performance.now();
const sel=i=>{i=((i%N)+N)%N;let d=i-((Math.round(tgt)%N)+N)%N;if(d>N/2)d-=N;if(d<-N/2)d+=N;tgt=Math.round(tgt)+d};
const setIdx=i=>{if(i===idx&&t>0)return;idx=i;t=0;const f=F[i];$('#ft').textContent=f.t;$('#fc').textContent=`${f.c}, ${f.y}`;sbs.forEach((b,j)=>b.classList.toggle('on',j==i));pns.forEach((p,j)=>p.classList.toggle('on',j==i));anims.forEach((a,j)=>{if(j==i&&play)a.play();else a.pause()});{const sp=$('#spill');if(!sp.children.length)sp.innerHTML='<i></i><i></i>';const a=sp.children[spT=1-spT];a.style.backgroundImage=`url(img/${f.id}_t.webp)`;a.classList.add('on');sp.children[1-spT].classList.remove('on')}if($('#info').classList.contains('on'))fillInfo()};
sbs.forEach(b=>b.onclick=e=>{e.stopPropagation();sel(+b.dataset.i)});
// scrub on strip
let scr=false;strip.addEventListener('pointerdown',e=>{scr=true;strip.setPointerCapture(e.pointerId);scrub(e)});strip.addEventListener('pointermove',e=>{if(scr)scrub(e)});strip.addEventListener('pointerup',()=>scr=false);
const scrub=e=>{const r=strip.getBoundingClientRect(),f=clamp((e.clientX-r.left)/r.width,0,.999);const i=Math.floor(f*N);sel(i);const b=sbs[i],br=b.getBoundingClientRect();t=clamp((e.clientX-br.left)/br.width,0,1)*F[i].d};
// controls
const pp=$('#pp');const setPlay=v=>{play=v;document.body.classList.toggle('paused',!play);pp.setAttribute('aria-label',play?'Pause':'Play');anims.forEach((a,j)=>{if(j==idx&&play)a.play();else a.pause()})};
pp.onclick=()=>setPlay(!play);
$('#sp').onclick=()=>{rate=rate==1?2:rate==2?.5:1;$('#sp').textContent=rate+'x';anims.forEach(a=>a.playbackRate=rate)};
const info=$('#info');const fillInfo=()=>{const f=F[idx];info.innerHTML=`<span class="k">${f.k} · ${f.y}</span><h3>${f.t}</h3><p>${f.x}</p><dl>${[['Client',f.c],...f.cr].map(c=>`<dt>${c[0]}</dt><dd>${c[1]}</dd>`).join('')}</dl>`};
$('#ib').onclick=()=>{fillInfo();info.classList.toggle('on');$('#ib').classList.toggle('on')};
const list=$('#list');$('#lg').innerHTML=F.map((f,i)=>`<button data-i="${i}"><img src="img/${f.id}.webp" alt="" loading="lazy"><span>${f.t}<small>${f.c}, ${f.y}</small></span></button>`).join('');
$('#lb').onclick=()=>list.classList.add('on');$('#lx').onclick=()=>list.classList.remove('on');$$('#lg button').forEach(b=>b.onclick=()=>{sel(+b.dataset.i);list.classList.remove('on')});
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key=='ArrowRight')sel(idx+1);if(e.key=='ArrowLeft')sel(idx-1);if(e.key==' '){e.preventDefault();setPlay(!play)}if(e.key=='Escape'){list.classList.remove('on');info.classList.remove('on')}});
// drag / wheel on carousel
let dn=false,sx=0,mv=0,base=0;
car.addEventListener('pointerdown',e=>{dn=true;mv=0;sx=e.clientX;base=tgt;car.setPointerCapture(e.pointerId)});
car.addEventListener('pointermove',e=>{if(!dn)return;mv=Math.abs(e.clientX-sx);tgt=base-(e.clientX-sx)/(G.w*.55)});
car.addEventListener('pointerup',e=>{dn=false;if(mv<6){const el=document.elementFromPoint(e.clientX,e.clientY),p=el&&el.closest('.pn');if(p){const i=+p.dataset.i;if(i==idx)setPlay(!play);else sel(i)}}else tgt=Math.round(tgt)});
let wt=0;car.addEventListener('wheel',e=>{e.preventDefault();tgt+=(e.deltaX||e.deltaY)/500;clearTimeout(wt);wt=setTimeout(()=>tgt=Math.round(tgt),140)},{passive:false});
D.grab($('#grp'),$('#grab'));D.parWin(grp,.8);
// loop
const pad=n=>String(Math.floor(n)).padStart(2,'0');cur=-1.5;
const loop=now=>{const dt=Math.min(.1,(now-last)/1000);last=now;cur+=(tgt-cur)*.12;if(Math.abs(tgt-cur)<.0005)cur=tgt;
 if(cur!==lastCur){lastCur=cur;pns.forEach((p,i)=>{let d=i-cur;d=((d%N)+N)%N;if(d>N/2)d-=N;const a=d*G.step,ad=Math.abs(d);const sx=Math.sign(d)*Math.min(ad,1)*G.w*.5+Math.sign(d)*Math.max(0,ad-1)*G.w*.26;p.style.transform=`translateX(${sx}px) translateZ(${-Math.min(ad,3.2)*G.w*.42}px) rotateY(${-Math.sign(d)*Math.min(ad,1)*22}deg)`;p.style.opacity=ad>3.2?0:(1-Math.max(0,ad-.4)*.28).toFixed(3);p.style.setProperty('--sh',(Math.min(ad,2)*.2).toFixed(3));p.style.visibility=ad>3.3?'hidden':'visible'})}
 const ni=((Math.round(cur)%N)+N)%N;if(ni!==idx)setIdx(ni);
 if(play&&!scr){t+=dt*rate;if(t>=F[idx].d){t=0;sel(idx+1)}}
 const f=F[idx],fr=t/f.d,b=sbs[idx];ph.style.transform=`translateX(${(b.offsetLeft+fr*b.offsetWidth).toFixed(1)}px)`;
 const s=t;const tcv=`00:${pad(s/60)}:${pad(s%60)}:${pad((s*24)%24)}`;if(tcv!==lastTc){lastTc=tcv;$('#tc').textContent=tcv}
 requestAnimationFrame(loop)};
setIdx(0);requestAnimationFrame(loop);
addEventListener('resize',()=>{geo();lastCur=null});
})();
