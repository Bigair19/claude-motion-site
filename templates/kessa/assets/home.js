(function(){
const D=window.KS,{$,$$}=D,P=D.projects,N=P.length,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(hover:hover)').matches;
const helix=$('#helix'),cam=$('#cam'),stage=$('#stage');let G={};
const S=16,COPIES=[-1,0,1],STEP=62,ARC=56;
const geo=()=>{const w=innerWidth,mob=w<900;const R=mob?Math.min(w*.3,125,innerHeight*.165):clamp(w*.155,190,300),H=mob?R*.82:R*.6,DY=H*1.16/(360/STEP);const sw=2*Math.PI*R*(ARC/360)/S;return {R,H,DY,sw,mob}};
const build=()=>{G=geo();let h='';COPIES.forEach(c=>P.forEach((p,k)=>{const K=k+c*N;h+=`<div class="pj" data-k="${K}" data-i="${k}">`;for(let s=0;s<S;s++){const a=K*STEP+(s-(S-1)/2)*(ARC/S);h+=`<div class="strip" style="width:${G.sw+.8}px;height:${G.H}px;margin:${-G.H/2}px 0 0 ${-G.sw/2}px;background-image:url(${'img/'+p.id+'.webp'});background-size:${S*G.sw}px ${G.H}px;background-position:${-s*G.sw}px 0;transform:translateY(${K*G.DY}px) rotateY(${a}deg) translateZ(${G.R}px)"></div>`}h+='</div>'}));helix.innerHTML=h};
build();
const pjs=()=>$$('.pj',helix);let PJ=pjs();
/* list */
const pl=$('#plist');pl.innerHTML=P.map((p,i)=>`<li data-i="${i}"><button><span class="k">${p.cat}</span><span class="n">${p.n}</span><span class="d">${p.line}</span></button></li>`).join('');
const lis=$$('li',pl);lis.forEach(l=>$('button',l).onclick=()=>{const i=+l.dataset.i;let d=i-((Math.round(cur)%N)+N)%N;if(d>N/2)d-=N;if(d<-N/2)d+=N;tgt=Math.round(cur)+d});
/* state */
let cur=0,tgt=0,vel=0,drag=false,dx0=0,last=0,moved=0,tilt=0,ttilt=0,idleT=0;
const wrap=()=>{if(cur>N){cur-=N;tgt-=N}if(cur<0){cur+=N;tgt+=N}};
const snap=()=>{tgt=Math.round(tgt)};
stage.addEventListener('wheel',e=>{e.preventDefault();tgt+=(Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX)/420;clearTimeout(idleT);idleT=setTimeout(snap,160)},{passive:false});
stage.addEventListener('pointerdown',e=>{drag=true;moved=0;dx0=e.clientX;last=e.clientY;stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(fine){const vw=$('#view');vw.style.left=e.clientX+'px';vw.style.top=e.clientY+'px';ttilt=(e.clientY/innerHeight-.5)*-6}if(!drag)return;const d=(e.clientX-dx0)+(e.clientY-last)*.0;moved+=Math.abs(e.clientX-dx0);tgt-=(e.clientX-dx0)/(G.mob?220:340);dx0=e.clientX});
stage.addEventListener('pointerup',e=>{drag=false;snap();if(moved<6){const i=((Math.round(cur)%N)+N)%N;go(P[i].id)}});
stage.addEventListener('pointerleave',()=>$('#view').classList.remove('on'));stage.addEventListener('pointerenter',()=>fine&&$('#view').classList.add('on'));
stage.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowDown'){tgt=Math.round(tgt)+1}if(e.key=='ArrowLeft'||e.key=='ArrowUp'){tgt=Math.round(tgt)-1}if(e.key=='Enter'){go(P[((Math.round(cur)%N)+N)%N].id)}});
let touchY=0;stage.addEventListener('touchstart',e=>touchY=e.touches[0].clientY,{passive:true});stage.addEventListener('touchmove',e=>{const y=e.touches[0].clientY;tgt+=(touchY-y)/260;touchY=y},{passive:true});stage.addEventListener('touchend',snap);
const go=id=>{const a=document.createElement('a');a.href='project.html?id='+id;document.body.append(a);a.click()};
/* intro spin */
cur=-2.4;tgt=0;
let li=-1;const loop=()=>{cur+=(tgt-cur)*.075;tilt+=(ttilt-tilt)*.06;wrap();
 helix.style.transform=`translateY(${-cur*G.DY}px) rotateY(${-cur*STEP}deg)`;cam.style.transform=`translateY(${G.H*.1}px) rotateX(${(G.mob?-9:-11)+tilt}deg) rotateZ(${G.mob?-5:-7}deg)`;
 PJ.forEach(p=>{const d=+p.dataset.k-cur;const a=Math.abs(d);p.style.setProperty('--o',a>6.5?0:a>2.5?.22:a>1.5?.42:a>.55?.78:1);p.style.visibility=a>6.8?'hidden':'visible'});
 const i=((Math.round(cur)%N)+N)%N;if(i!==li){li=i;$('#pidx').textContent=String(i+1).padStart(2,'0');{const c=`color-mix(in srgb, #EEE5D9 92%, ${P[i].c})`;document.body.style.background=c;helix.style.setProperty('--bgc',c)}}
 lis.forEach((l,j)=>{let d=j-(((cur%N)+N)%N);if(d>N/2)d-=N;if(d<-N/2)d+=N;l.classList.toggle('on',j==i);l.style.transform=`translateY(calc(-50% + ${d*(G.mob?0:74)+(d>0.5?20:d<-.5?-20:0)}px))`;l.style.opacity=G.mob?(j==i?1:0):Math.max(0,1-Math.abs(d)*.33)});
 requestAnimationFrame(loop)};loop();
addEventListener('resize',()=>{const m=G.mob;build();PJ=pjs()});
D.clock($('#hclk'));
})();
