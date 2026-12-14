/* Iris Novak · home page */
(()=>{
const D=window.IR,$=D.$,$$=D.$$,RM=D.RM;
const FINE=matchMedia('(pointer:fine)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- hero: a viewfinder you can focus and shoot ---------- */
const hero=$('#hero'),af=$('#af'),aft=$('#aft'),subj=$('#subj'),lbg=$('#lbg'),lfg=$('#lfg');
let alpha=null,aw=0,ah=0;
const probe=new Image();probe.src=subj.src;probe.onload=()=>{aw=120;ah=Math.round(120*probe.naturalHeight/probe.naturalWidth);const c=document.createElement('canvas');c.width=aw;c.height=ah;const x=c.getContext('2d');x.drawImage(probe,0,0,aw,ah);try{alpha=x.getImageData(0,0,aw,ah).data}catch(e){alpha=null}};
const onSubject=(cx,cy)=>{const r=subj.getBoundingClientRect();if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom)return false;
 if(!alpha)return true;const u=Math.floor((cx-r.left)/r.width*aw),v=Math.floor((cy-r.top)/r.height*ah);let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const uu=clamp(u+dx,0,aw-1),vv=clamp(v+dy,0,ah-1);s+=alpha[(vv*aw+uu)*4+3]}return s/9>90};
let ax=innerWidth*.6,ay=innerHeight*.4,tx=ax,ty=ay,mode='',lockT=0,user=false,lastMove=0;
const SS=['1/250','1/320','1/400','1/500','1/640','1/800','1/1000','1/1250','1/1600','1/2000'];
const setFocus=(cx,cy)=>{const hr=hero.getBoundingClientRect();const s=onSubject(cx,cy+0);const m=s?'s':'b';
 if(m!==mode){mode=m;hero.classList.toggle('fs',s);hero.classList.toggle('fb',!s);aft.textContent=s?'FACE':'SKY';$('#hfoc').textContent='AF-C · '+(s?'subject':'background');$('#hf').textContent=s?'f/1.8':'f/5.6';af.classList.remove('lock');lockT=performance.now()}
 const u=clamp((cx-hr.left)/hr.width,0,1),v=clamp((cy-hr.top)/hr.height,0,1);$('#hss').textContent=SS[Math.round(u*(SS.length-1))];$('#hiso').textContent='ISO '+[100,100,125,160,200][Math.round(v*4)];$('#evm').style.left=(4+u*80)+'px'};
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;user=true;lastMove=performance.now();const r=hero.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;setFocus(e.clientX,e.clientY)});
/* idle demo: the AF point drifts between the face and the sky so people see it */
let demo=0;const demoPts=()=>{const r=subj.getBoundingClientRect(),h=hero.getBoundingClientRect();return [[r.left+r.width*.6-h.left,r.top+r.height*.28-h.top],[h.width*.2,h.height*.66],[r.left+r.width*.5-h.left,r.top+r.height*.62-h.top],[h.width*.8,h.height*.3]]};
setInterval(()=>{if(user&&performance.now()-lastMove<4000)return;if(scrollY>innerHeight)return;const p=demoPts()[demo++%4];tx=p[0];ty=p[1];const h=hero.getBoundingClientRect();setFocus(p[0]+h.left,p[1]+h.top)},2400);
(function loop(now){ax+=(tx-ax)*.16;ay+=(ty-ay)*.16;af.style.transform=`translate(${ax.toFixed(1)}px,${ay.toFixed(1)}px)`;
 if(!af.classList.contains('lock')&&now-lockT>420&&Math.hypot(tx-ax,ty-ay)<3)af.classList.add('lock');
 const s=scrollY;if(s<innerHeight*1.2){lbg.style.transform=`translateY(${s*.35}px)`;lfg.style.transform=`translateY(${s*.12}px)`}
 requestAnimationFrame(loop)})(0);
/* shoot: shutter, flash, and a print drops into the roll */
let left=36;const roll=$('#roll');
const shot=(cx,cy)=>{D.snd('shutter');const fl=$('#flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');hero.classList.remove('snap');void hero.offsetWidth;hero.classList.add('snap');
 left=left>1?left-1:36;$('#hcnt').textContent=left;
 const hr=hero.getBoundingClientRect(),W=200,H=Math.round(W*hr.height/hr.width),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),k=W/hr.width;
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1E7F98');g.addColorStop(.45,'#3FA2B7');g.addColorStop(1,'#8BCAD3');x.fillStyle=g;x.fillRect(0,0,W,H);
 const bl=mode==='s'?2:0,fb=mode==='s'?0:1.6;
 x.filter=bl?`blur(${bl}px)`:'none';$$('#lbg .cloud').forEach(im=>{if(getComputedStyle(im).display==='none')return;const r=im.getBoundingClientRect();x.drawImage(im,(r.left-hr.left)*k,(r.top-hr.top)*k,r.width*k,r.height*k)});
 const h1=$('#hname'),hr1=h1.getBoundingClientRect(),fs=parseFloat(getComputedStyle(h1).fontSize)*k;x.fillStyle='#fff';x.font=`600 ${fs}px Inter, sans-serif`;x.textAlign='center';x.textBaseline='top';x.fillText('IRIS',W/2,(hr1.top-hr.top)*k+fs*.02);
 x.filter=fb?`blur(${fb}px)`:'none';const sr=subj.getBoundingClientRect();x.drawImage(subj,(sr.left-hr.left)*k,(sr.top-hr.top)*k,sr.width*k,sr.height*k);x.filter='none';
 const pol=document.createElement('div');pol.className='fly';pol.style.left=(cx-60)+'px';pol.style.top=(cy-50)+'px';c.style.width='120px';pol.appendChild(c);document.body.appendChild(pol);
 const slot=document.createElement('div');slot.className='pol';slot.style.setProperty('--r',(Math.random()*10-5).toFixed(1)+'deg');slot.style.visibility='hidden';roll.prepend(slot);while(roll.children.length>3)roll.lastChild.remove();
 requestAnimationFrame(()=>{const t=slot.getBoundingClientRect();pol.style.left=t.left+'px';pol.style.top=t.top+'px';pol.style.transform=`rotate(${slot.style.getPropertyValue('--r')})`;pol.style.padding='4px 4px 14px';c.style.width=(t.width-8)+'px'});
 setTimeout(()=>{c.style.width='100%';slot.appendChild(c);slot.style.visibility='';pol.remove()},1000);
 $('#hint').textContent=left===35?'Nice. Keep shooting, it is your roll.':`${36-left} shot${36-left>1?'s':''} on the roll`};
hero.addEventListener('click',e=>{if(e.target.closest('a,button'))return;if(e.pointerType!=='mouse'||!FINE){const r=hero.getBoundingClientRect();user=true;lastMove=performance.now();tx=ax=e.clientX-r.left;ty=ay=e.clientY-r.top;setFocus(e.clientX,e.clientY)}shot(e.clientX,e.clientY)});
addEventListener('keydown',e=>{if(e.code==='Space'&&scrollY<innerHeight*.6&&document.activeElement===document.body){e.preventDefault();const r=hero.getBoundingClientRect();shot(r.left+ax,r.top+ay)}});
setFocus(innerWidth*.6,innerHeight*.4);if(!FINE)$('#hint').textContent='Tap anywhere to focus and shoot';
/* ---------- laurels ---------- */
const laurel=()=>{let s='<path d="M50 104 C20 86 10 52 22 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
 for(let i=0;i<8;i++){const t=i/8,y=98-t*86,x=44-Math.sin(t*2.2)*24-t*6,a=-30-t*40;s+=`<ellipse cx="${(x-9).toFixed(1)}" cy="${(y-3).toFixed(1)}" rx="10" ry="4.2" transform="rotate(${a+60} ${(x-9).toFixed(1)} ${(y-3).toFixed(1)})"/><ellipse cx="${(x+7).toFixed(1)}" cy="${(y-7).toFixed(1)}" rx="9" ry="3.8" transform="rotate(${a-20} ${(x+7).toFixed(1)} ${(y-7).toFixed(1)})"/>`}return s};
$('#laurel').innerHTML=laurel();$('#laurel2').innerHTML=laurel();$('#nb').textContent=D.stats.brands;$('#yrs').textContent=D.stats.years;
/* ---------- philosophy: words come into focus, images rise past ---------- */
const ptx=$('#ptx');ptx.innerHTML=ptx.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const words=[...ptx.children];
const FL=[['img/p1b.webp',6,8,200,250,1.15],['img/p2a.webp',74,4,230,200,1.35],['img/p3a.webp',2,62,220,280,1.55],['img/p4b.webp',80,58,190,240,1.25],['img/p2c.webp',36,92,200,160,1.7],['img/p4a.webp',58,96,240,180,1.45]];
const st=$('#philo .st');const fls=FL.map(f=>{const d=document.createElement('div');d.className='fl';d.style.cssText=`left:${f[1]}%;top:${f[2]}%;width:${f[3]}px;height:${f[4]}px`;d.innerHTML=`<img src="${f[0]}" alt="" loading="lazy">`;st.appendChild(d);return [d,f[5]]});
const DIST=['0.45','0.5','0.6','0.7','0.8','1','1.2','1.5','2','3','5','10','∞'];const rl=$('#rl');let rh='';DIST.forEach((d,i)=>{rh+=`<div class="tk m"><i></i><b>${d}${i===0?' m':''}</b></div>`;if(i<DIST.length-1)rh+='<div class="tk"><i></i><b></b></div><div class="tk"><i></i><b></b></div>'});rl.innerHTML=rh;const RW=(DIST.length*3-2)*22;
const philo=$('#philo');let lastP=-1;
const philoFrame=()=>{const r=philo.getBoundingClientRect(),tot=r.height-innerHeight,p=clamp(-r.top/tot,0,1);if(Math.abs(p-lastP)<.0005)return;lastP=p;
 const N=words.length;words.forEach((w,i)=>{const d=i/N-p*1.25+.08;const b=clamp(d*44,0,9);w.style.filter=b>.2?`blur(${b.toFixed(1)}px)`:'none';w.style.opacity=(1-clamp(d*3,0,.75)).toFixed(2)});
 rl.style.transform=`translateX(${(-11-p*(RW-22)).toFixed(1)}px)`;
 const sm=innerWidth<640?.55:1;fls.forEach(([d,sp],i)=>{d.style.transform=`translateY(${((1-p)*innerHeight*1.1*sp-innerHeight*.55*sp*p).toFixed(0)}px) scale(${sm}) rotate(${(i%2?3:-3)*(1-p)}deg)`})};
addEventListener('scroll',philoFrame,{passive:true});philoFrame();
/* ---------- services ---------- */
const CHK='<svg viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="9" fill="#0B0B0C"/><path d="m5.5 9.2 2.3 2.2 4.6-4.8" stroke="#fff" stroke-width="1.6"/></svg>';
$('#inc').innerHTML=D.includes.map(t=>`<li>${CHK}${t}</li>`).join('');
$('#scards').innerHTML=D.services.map((s,i)=>`<a class="scard rv d${i}" href="portfolio.html?c=${encodeURIComponent(s.t)}"><div class="big"><img src="${s.img}" alt="" loading="lazy"></div><div class="th"><img src="${s.img}" alt="" loading="lazy"></div><div><h3>${s.t}</h3><p>${s.d}</p></div><span class="ar2">${D.AR}</span></a>`).join('');
/* ---------- bento ---------- */
const ps=$('#pstack'),PS=[D.projects[3].img[1],D.projects[2].img[1],D.projects[0].img[0],D.projects[1].img[1]];
ps.innerHTML=PS.map(s=>`<div class="p"><img src="${s}" alt="" loading="lazy"></div>`).join('');let pord=[...ps.children];
const lay=(open)=>pord.forEach((p,i)=>{const k=i-(pord.length-1)/2;p.style.zIndex=i;p.style.transform=open?`translate(${k*58}px,${Math.abs(k)*14-8}px) rotate(${k*9}deg)`:`translate(${k*10}px,${-i*3}px) rotate(${[-9,6,-4,3][i]}deg)`});
lay(false);const exp=ps.closest('.bx');exp.addEventListener('pointerenter',()=>lay(true));exp.addEventListener('pointerleave',()=>lay(false));
const shuf=()=>{pord.unshift(pord.pop());lay(true);D.snd('tick')};ps.onclick=shuf;ps.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();shuf()}};
const lb=$('#lensbx'),lens=$('#lens');let lrx=0,lry=0,lfx=.5;
lb.addEventListener('pointermove',e=>{const r=lb.getBoundingClientRect();const u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;lry=(u-.5)*30;lrx=-(v-.5)*24;lfx=u;
 const ds=['0.45 m','0.6 m','0.8 m','1 m','1.5 m','2 m','3 m','5 m','10 m','∞'];$('#lspec').innerHTML=`50mm · f/1.2<br>focus ${ds[Math.round(u*(ds.length-1))]}`});
lb.addEventListener('pointerleave',()=>{lrx=0;lry=0});
(function lf(){const sr=lb.getBoundingClientRect(),sp=(innerHeight-sr.top)/(innerHeight+sr.height);lens.style.transform=`translate(-50%,-50%) perspective(700px) rotateX(${lrx}deg) rotateY(${lry}deg) rotate(${(sp*40-20).toFixed(1)}deg)`;requestAnimationFrame(lf)})();
const ba=$('#ba');let bad=false,touched=false;const baSet=x=>{ba.style.setProperty('--x',(clamp(x,0,1)*100).toFixed(1)+'%')};
ba.addEventListener('pointerdown',e=>{bad=true;touched=true;ba.setPointerCapture(e.pointerId);const r=ba.getBoundingClientRect();baSet((e.clientX-r.left)/r.width)});
ba.addEventListener('pointermove',e=>{const r=ba.getBoundingClientRect();if(bad||(e.pointerType==='mouse'&&FINE)){touched=true;baSet((e.clientX-r.left)/r.width)}});
addEventListener('pointerup',()=>bad=false);
let bat=0;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!touched&&!RM){const t0=performance.now();(function sw(n){if(touched)return;const u=(n-t0)/2600;baSet(.5+Math.sin(u*Math.PI*2)*.32);if(u<1.75)requestAnimationFrame(sw)})(t0)}},{threshold:.6}).observe(ba);
const STP=[['Brief and quote','within 2 days'],['Moodboard','shared board'],['Shoot day','on set'],['Your gallery','7 days later']];
$('#steps').innerHTML=STP.map((s,i)=>`<div class="s"><i>${i+1}</i>${s[0]}<small>${s[1]}</small></div>`).join('');let si=0;const ss=[...$('#steps').children];
setInterval(()=>{ss.forEach((s,i)=>s.classList.toggle('on',i<=si));si=(si+1)%(ss.length+1)},1100);
$('#gch').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#gch button').forEach(x=>x.classList.toggle('on',x===b));$('#gimg').style.filter=b.dataset.f;D.snd('tick')};
const cal=$('#cal');cal.innerHTML=`<div class="big"><span id="cd">0</span><small>days</small></div><div class="lb"><span>Shoot</span><span>Delivered</span></div><div class="g">${Array.from({length:7},(_,i)=>`<i>${['M','T','W','T','F','S','S'][i]}</i>`).join('')}</div>`;
const cells=[...cal.querySelectorAll('.g i')];let cdn=0;
const calRun=()=>{cdn=0;cells.forEach(c=>c.className='');const iv=setInterval(()=>{cdn++;$('#cd').textContent=cdn;cells[cdn-1].className=cdn===7?'dl':'on';if(cdn>=7){clearInterval(iv);setTimeout(calRun,2600)}},420)};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();calRun()}},{threshold:.5}).observe(cal);
/* ---------- portfolio, reviews, blog, faq ---------- */
$('#pgrid').innerHTML=D.projects.map((p,i)=>D.pc(p,i)).join('');
const rc=r=>`<div class="rc"><img src="img/av${r.a}.webp" alt=""><div class="stars">★★★★★</div><p>${r.q}</p><b>${r.n}</b><small>${r.r}</small></div>`;
const R1=D.reviews.slice(0,3),R2=D.reviews.slice(3);$('#mq1 .tr').innerHTML=[...R1,...R2,...R1,...R2].map(rc).join('');$('#mq2 .tr').innerHTML=[...R2,...R1,...R2,...R1].map(rc).join('');
const F=D.posts.find(p=>p.feat)||D.posts[0];
$('#bfeat').innerHTML=`<a class="feat rv" href="post.html?p=${F.slug}"><div class="ph"><img src="${F.img}" alt="" loading="lazy"></div><div class="tx"><span><span class="pill dk">Must read</span></span><h3>${F.t}</h3><p>${F.ex}</p><div class="ft"><span>By ${D.brand}</span><span class="pill">${F.cat}</span></div></div></a>`;
$('#bgrid').innerHTML=D.posts.filter(p=>p!==F).map((p,i)=>D.bc(p,i)).join('');
$('#faq').innerHTML=D.faq.map((q,i)=>`<div class="qa${i===0?' on':''}"><button aria-expanded="${i===0}">${q[0]}<i><svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.6"><path d="M6 1v10M1 6h10"/></svg></i></button><div class="an"><div><p>${q[1]}</p></div></div></div>`).join('');
$('#faq').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.parentElement,o=!q.classList.contains('on');$$('#faq .qa').forEach(x=>{x.classList.remove('on');x.querySelector('button').setAttribute('aria-expanded','false')});if(o){q.classList.add('on');b.setAttribute('aria-expanded','true')}};
$('.stud .tc').innerHTML=D.mark(1.5)+' Studio 4, Copenhagen';
const t0=performance.now();setInterval(()=>{const s=(performance.now()-t0)/1000,p=n=>String(Math.floor(n)).padStart(2,'0');$('#tcode').textContent=`REC ${p(s/3600)}:${p(s/60%60)}:${p(s%60)}:${p(s*25%25)}`},40);
D.reveal();
})();
