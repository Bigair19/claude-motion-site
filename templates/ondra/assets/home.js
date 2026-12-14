(function(){
const D=window.OD,{$,$$}=D,fine=matchMedia('(pointer:fine)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
document.addEventListener('od:ready',()=>document.body.classList.add('ready'));
// grain (drawn once)
(()=>{const c=$('#hgrain'),x=c.getContext('2d');c.width=200;c.height=200;const d=x.createImageData(200,200);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0)})();
// services ticker
const sv=$$('#hsv li');let si=0;sv[0].classList.add('on');setInterval(()=>{sv[si].classList.remove('on');si=(si+1)%sv.length;sv[si].classList.add('on')},2200);
// booking slot
const nm=new Date();nm.setMonth(nm.getMonth()+1);$('#slot').textContent=`Booking ${nm.toLocaleDateString('en-GB',{month:'long'})}: 2 slots left`;
// recently shipped card
(()=>{const P=D.projects,box=$('#now .nimg'),bar=$('#now .nbar i');let k=0;const T=4500;let t0=performance.now();
P.forEach((p,i)=>{if(i){const im=new Image();im.src=p.img;im.alt='';im.style.clipPath='inset(0 0 0 100%)';box.append(im)}});
const ims=$$('img',box);
const go=()=>{const p=P[k];$('#nowName').textContent=p.n+'.';$('#nowMeta').textContent=p.ind+' · '+p.y;$('#now').href='project.html?id='+p.id;ims.forEach((im,i)=>{im.style.zIndex=i==k?2:1;im.style.clipPath=i==k?'inset(0)':(im.style.zIndex==1&&i==(k-1+P.length)%P.length?'inset(0)':'inset(0 0 0 100%)')})};
(function lp(t){const v=(t-t0)/T;bar.style.transform=`scaleX(${Math.min(1,v)})`;if(v>=1){k=(k+1)%P.length;t0=t;go()}requestAnimationFrame(lp)})(t0)})();
// wordmark: letters thicken and lift near the cursor
const word=$('#word'),wl=$$('.wl',word),hero=$('#hero');
let mx=-1e4,my=0,wt=wl.map(()=>600),wy=wl.map(()=>0);
if(fine){hero.addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});hero.addEventListener('pointerleave',()=>{mx=-1e4})}
else{let a=0;setInterval(()=>{a++},16);(function auto(){const r=word.getBoundingClientRect();mx=r.left+r.width*(.5+.45*Math.sin(performance.now()/1400));my=r.top+r.height*.5;requestAnimationFrame(auto)})()}
const img=$('.hbg img');
(function wlp(){const ready=document.body.classList.contains('ready');
 if(ready){wl.forEach((l,i)=>{const r=l.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,d=Math.hypot((mx-cx)*.8,(my-cy)*.6),k=Math.exp(-Math.pow(d/(innerWidth*.16),2));wt[i]+=(600+220*k-wt[i])*.12;wy[i]+=(-k*.05-wy[i])*.12;l.style.fontVariationSettings=`'wght' ${wt[i].toFixed(1)}`;l.style.transform=`translateY(${(wy[i]).toFixed(4)}em)`})}
 const y=scrollY;if(y<innerHeight*1.2){img.style.transform=`translateY(${y*.25}px) scale(1.02)`;word.style.translate=`0 ${-y*.12}px`}
 requestAnimationFrame(wlp)})();
// magnetic CTA
const mg=$('#magnet');if(fine){mg.addEventListener('pointermove',e=>{const r=mg.getBoundingClientRect();mg.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});mg.addEventListener('pointerleave',()=>{mg.style.transform=''});mg.style.transition='transform .5s cubic-bezier(.16,1,.3,1)'}
// clients marquee (invented names, simple original marks)
const MK=['<circle cx="12" cy="12" r="9" fill="currentColor"/>','<rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor"/>','<path d="M12 2l10 18H2z" fill="currentColor"/>','<circle cx="8" cy="12" r="6" fill="currentColor"/><circle cx="16" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/>','<path d="M3 12h18M12 3v18" stroke="currentColor" stroke-width="4"/>','<path d="M4 18 12 4l8 14" fill="none" stroke="currentColor" stroke-width="3"/>','<rect x="3" y="8" width="18" height="8" rx="4" fill="currentColor"/>','<path d="M12 3a9 9 0 1 0 0 18V3z" fill="currentColor"/>'];
const CL=['Marlow','Tessel','Brightwater','Kettle & Co','Atlas Grid','Penrose','Northfold','Quillo'];
const cl=CL.map((n,i)=>`<div class="cli"><svg viewBox="0 0 24 24">${MK[i]}</svg>${n}</div>`).join('');$('#mqt').innerHTML=cl+cl;
// projects
const pjl=$('#pjl'),imgs=$('#pjimgs');
pjl.innerHTML=D.projects.map((p,i)=>`<li data-i="${i}"><a href="project.html?id=${p.id}"><span class="ix mono">${String(i+1).padStart(2,'0')}</span><span class="nm">${p.n}.</span><span class="yr mono"><b>${p.ind}</b>/${p.y}</span><span class="sc">${p.scope.map(s=>`<span class="chip">${s}</span>`).join('')}</span><span class="mimg"><img src="${p.img}" alt="${p.n} project" loading="lazy"></span></a></li>`).join('');
imgs.innerHTML=D.projects.map((p,i)=>`<img src="${p.img}" alt="${p.n} project" ${i?'loading="lazy"':''}>`).join('');
$('#allp').innerHTML=D.btn('All projects','projects.html');
const rows=$$('li',pjl),pims=$$('img',imgs);let cur=-1;
const setP=i=>{if(i==cur)return;const prev=cur;cur=i;rows.forEach((r,j)=>r.classList.toggle('on',j==i));pims.forEach((m,j)=>{m.classList.toggle('on',j==i);m.classList.toggle('was',j==prev)});const p=D.projects[i];$('#pjurl').textContent='ondra.studio/work/'+p.id;$('#pjcapn').textContent=p.n+'.';$('#pjcapi').textContent=String(i+1).padStart(2,'0')+' / '+String(D.projects.length).padStart(2,'0')};
setP(0);let hov=false;
rows.forEach((r,i)=>{r.addEventListener('pointerenter',()=>{hov=true;setP(i)});r.addEventListener('pointerleave',()=>hov=false);D.tag(r,'View case <b>↗</b>')});
addEventListener('scroll',()=>{if(hov||innerWidth<900)return;const c=innerHeight*.45;let best=0,bd=1e9;rows.forEach((r,i)=>{const b=r.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-c);if(d<bd){bd=d;best=i}});const box=pjl.getBoundingClientRect();if(box.top<c&&box.bottom>c)setP(best)},{passive:true});
// why
$('#whyb').innerHTML=D.btn("Let's talk today",'contact.html','lime');
$('#whys').innerHTML=D.stats.map((s,i)=>`<li class="rv"><i class="mono">0${i+1}</i><b><span data-count="${s[0]}">0</span>${s[1]}</b><span>${s[2]}</span></li>`).join('');
const why=$('#whyimg');
// services accordion
const IC={web:'<svg class="ic" viewBox="0 0 120 120" fill="none"><rect x="10" y="22" width="100" height="76" rx="12" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><rect x="22" y="40" width="40" height="8" rx="4" fill="#D2FF37"><animate attributeName="width" values="10;48;10" dur="3s" repeatCount="indefinite"/></rect><rect x="22" y="56" width="60" height="5" rx="2.5" fill="#fff" fill-opacity=".3"/><rect x="22" y="68" width="44" height="5" rx="2.5" fill="#fff" fill-opacity=".3"/><circle cx="90" cy="76" r="8" fill="#fff"><animate attributeName="cy" values="76;60;76" dur="3s" repeatCount="indefinite"/></circle></svg>',
brand:'<svg class="ic" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="40" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><circle cx="60" cy="60" r="18" fill="#D2FF37"><animate attributeName="r" values="14;24;14" dur="3.4s" repeatCount="indefinite"/></circle><g><animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="9s" repeatCount="indefinite"/><circle cx="60" cy="20" r="6" fill="#fff"/></g></svg>',
social:'<svg class="ic" viewBox="0 0 120 120" fill="none"><rect x="20" y="30" width="34" height="34" rx="8" fill="#fff" fill-opacity=".15"><animate attributeName="y" values="30;24;30" dur="2.6s" repeatCount="indefinite"/></rect><rect x="62" y="30" width="34" height="34" rx="8" fill="#D2FF37"><animate attributeName="y" values="30;36;30" dur="2.6s" repeatCount="indefinite"/></rect><rect x="20" y="72" width="76" height="20" rx="8" fill="#fff" fill-opacity=".15"/></svg>',
seo:'<svg class="ic" viewBox="0 0 120 120" fill="none"><path d="M14 96 40 70l18 12 34-40" stroke="#D2FF37" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="120" stroke-dashoffset="120"><animate attributeName="stroke-dashoffset" values="120;0;0;120" dur="4s" repeatCount="indefinite"/></path><path d="M14 104h92" stroke="#fff" stroke-opacity=".3" stroke-width="2"/></svg>'};
const acc=$('#acc');acc.innerHTML=D.services.map((s,i)=>`<div class="ac ${i?'':'on'}" tabindex="0"><span class="an mono">(00${i+1})</span><div class="at">${s.n}</div><span class="av">${s.n}</span>${IC[s.k]}<span class="plus">+</span><div class="ab"><p>${s.s}</p><span class="lab">Categories</span><div class="tags">${s.tags.map((t,j)=>`<span class="chip" style="transition-delay:${.3+j*.05}s">${t}</span>`).join('')}</div>${D.btn('Get started','contact.html?service='+s.k,'lime')}</div></div>`).join('');
const acs=$$('.ac',acc);acs.forEach(a=>{const open=()=>acs.forEach(b=>b.classList.toggle('on',b==a));a.addEventListener(fine?'pointerenter':'click',open);a.addEventListener('focus',open)});
// build sequence
const build=$('#build'),bpg=$('#bpg'),bst=$$('#bsteps li'),bcur=$('#bcur'),bb=$('#bb');
const CUR=[[.18,.25,'Maya'],[.3,.42,'Ines'],[.72,.5,'Ines'],[.24,.72,'Theo']];
let bs=-1;
const bset=s=>{if(s==bs)return;bs=s;bst.forEach((l,i)=>{l.classList.toggle('on',i==s);l.classList.toggle('done',i<s)});bpg.className='bpg'+(s>=1?' s1':'')+(s>=2?' s2':'')+(s>=3?' s3':'');$('#bstate').textContent=['Discovery','Wireframe','Design','Live'][s];$('#bstate').classList.toggle('live',s==3);$('#btoast').classList.toggle('on',s==3);const c=CUR[s];$('#bcurn').textContent=c[2];bcur.style.transform=`translate(${c[0]*bb.offsetWidth}px,${c[1]*bb.offsetHeight}px)`};
// deck
const deck=$('#deck');const R=D.reviews,TI=['img/t1.webp','img/t3.webp','img/t2.webp','img/t4.webp'];
deck.innerHTML=R.map((r,i)=>`<article class="tc"><span class="qm" aria-hidden="true">”</span><q>${r[2]}</q><div class="who"><img src="${D.projects[i].img}" alt=""><div><b>${r[0]}</b><span>${r[1]}</span></div></div></article>`).join('');
const cards=$$('.tc',deck);let order=cards.map((_,i)=>i),busy=false;
const lay=()=>{order.forEach((ci,pos)=>{const c=cards[ci];c.style.zIndex=10-pos;c.style.transform=`translate(${pos*16}px,${pos*10}px) rotate(${pos*1.6}deg) scale(${1-pos*.04})`;c.style.opacity=pos>2?0:1-pos*.18;c.style.boxShadow=pos?'none':'0 30px 60px -30px rgba(0,0,0,.25)'});$('#tcount').textContent=String(order[0]+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')};
const next=(dir=1)=>{if(busy)return;busy=true;if(dir>0){const c=cards[order[0]];c.style.transform=`translate(120%,-30px) rotate(14deg)`;c.style.opacity=0;setTimeout(()=>{order.push(order.shift());lay();setTimeout(()=>busy=false,300)},450)}else{order.unshift(order.pop());const c=cards[order[0]];c.style.transition='none';c.style.transform='translate(-120%,-30px) rotate(-14deg)';c.style.opacity=0;requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transition='';lay();setTimeout(()=>busy=false,500)}))}};
lay();$('#tnext').onclick=()=>next(1);$('#tprev').onclick=()=>next(-1);
let dx0=null;deck.addEventListener('pointerdown',e=>{dx0=e.clientX;const c=cards[order[0]];c.style.transition='none';deck.setPointerCapture(e.pointerId)});
deck.addEventListener('pointermove',e=>{if(dx0==null)return;const c=cards[order[0]],d=e.clientX-dx0;c.style.transform=`translate(${d}px,0) rotate(${d*.04}deg)`});
deck.addEventListener('pointerup',e=>{if(dx0==null)return;const d=e.clientX-dx0;dx0=null;const c=cards[order[0]];c.style.transition='';if(Math.abs(d)>80)next(d>0?1:1);else lay()});
let auto=setInterval(()=>next(1),5500);deck.addEventListener('pointerenter',()=>clearInterval(auto));
// numbers + philosophy
$('#nums').innerHTML=[[2,'M+','Ad impressions managed'],[120,'+','Sites launched'],[98,'%','Client satisfaction'],[340,'K','Monthly visitors from search']].map(n=>`<div class="rv"><b><span data-count="${n[0]}">0</span>${n[1]}</b><span class="lab">${n[2]}</span></div>`).join('');
const ph=$('#ph');ph.innerHTML=ph.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');const pw=$$('.w',ph);
// case study
$('#csm').innerHTML=[['+48%','Faster page loads'],['−23%','Bounce rate'],['4.2→5.9%','Sign-up rate'],['2 steps','To create an account']].map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('');
$('#csb').innerHTML=D.btn('Read the case','project.html?id=marlow','lime');
(()=>{const S=$('#chsvg'),W=600,H=260,pts=[34,38,36,41,39,44,42,47,52,70,82,88,95,101,99,112];const X=i=>i/(pts.length-1)*W,Y=v=>H-(v-20)/(120-20)*H;
let g='';for(let i=1;i<4;i++)g+=`<line x1="0" x2="${W}" y1="${i*H/4}" y2="${i*H/4}"/>`;$('.grid',S).innerHTML=g;
const dl=pts.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ');const line=$('.line',S),area=$('.area',S);line.setAttribute('d',dl);area.setAttribute('d',dl+` L${W} ${H} L0 ${H}Z`);
const L=line.getTotalLength();line.style.strokeDasharray=L;line.style.strokeDashoffset=L;area.style.opacity=0;const lx=X(8.5);$('.launch',S).setAttribute('x1',lx);$('.launch',S).setAttribute('x2',lx);$('.launch',S).style.opacity=0;
const dot=$('.dot',S);dot.style.opacity=0;
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now(),T=2200;
 (function f(t){const k=Math.min(1,(t-t0)/T),v=1-Math.pow(1-k,3);line.style.strokeDashoffset=L*(1-v);const p=line.getPointAtLength(L*v);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);dot.style.opacity=1;area.style.opacity=v;$('#chv').textContent=Math.round(pts[Math.min(pts.length-1,Math.floor(v*(pts.length-1)))]);if(v>.55){$('.launch',S).style.opacity=1;const pin=$('.lpin');pin.style.left=(lx/W*100)+'%';pin.style.opacity=1}if(k<1)requestAnimationFrame(f)})(t0);
 $('#ringc').style.strokeDashoffset=314*(1-.97);D.count($('#ringv'),97,2000)},{threshold:.35}).observe($('#chart'))})();
// pricing
const roll=$('#roll'),tog=$('#tog'),tb=$$('button',tog),ti=$('i',tog);let mode='project',addOn=new Set();
const setRoll=n=>{const s=n.toLocaleString('en-US');roll.innerHTML=[...s].map(c=>/\d/.test(c)?`<span class="d" data-v="${c}">${[...Array(10)].map((_,j)=>`<span>${j}</span>`).join('')}</span>`:`<span class="c">${c}</span>`).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.d',roll).forEach((d,i)=>{d.style.transitionDelay=i*.06+'s';d.style.transform=`translateY(-${d.dataset.v}em)`})))};
const INC={project:['Homepage plus up to 5 inner pages','Designed for phones first','CMS your team can edit','Speed and SEO basics','Two rounds of revisions','30 days of support after launch'],monthly:['Design and build, on a rolling plan','Unlimited small requests','One larger feature a month','Monthly performance report','Priority replies within hours','Pause or cancel with 30 days notice']};
const total=()=>{const base=D.price[mode];let t=base,names=[];D.price.addons.forEach(a=>{if(addOn.has(a[2])){t+=a[1];names.push(a[0])}});$('#qtot').textContent=D.fmt(t)+(mode=='monthly'?' first month':'');$('#qsub').textContent=(mode=='project'?'Website project':'Monthly plan')+(names.length?' + '+names.join(', '):', no add-ons')};
const setMode=m=>{mode=m;tb.forEach(b=>b.classList.toggle('on',b.dataset.m==m));const a=tb.find(b=>b.dataset.m==m);ti.style.width=a.offsetWidth+'px';ti.style.transform=`translateX(${a.offsetLeft-4}px)`;setRoll(D.price[m]);$('#per').textContent=m=='project'?'/ project':'/ month';$('#pcLab').textContent=m=='project'?'Website project':'Monthly plan';$('#pcNote').textContent=m=='project'?'Fixed price, paid in two parts':'Billed monthly, no long contract';$('#inc').innerHTML=INC[m].map(x=>`<li>${x}</li>`).join('');total()};
tb.forEach(b=>b.onclick=()=>setMode(b.dataset.m));
$('#adds').innerHTML=D.price.addons.map(a=>`<button class="add" data-k="${a[2]}">${a[0]}<i class="mono">+${D.fmt(a[1])}</i><em>+</em></button>`).join('');
$$('.add').forEach(b=>b.onclick=()=>{const k=b.dataset.k;addOn.has(k)?addOn.delete(k):addOn.add(k);b.classList.toggle('on');total()});
$('#pcb').innerHTML=D.btn('Get in touch','contact.html','lime');
let priced=false;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!priced){priced=true;setMode('project')}},{threshold:.2}).observe($('#price'));
requestAnimationFrame(()=>{const a=tb[0];ti.style.width=a.offsetWidth+'px'});
// team
$('#tm').innerHTML=D.team.map((t,i)=>`<div class="mem rv" style="transition-delay:${i*.08}s"><img src="${t[2]}" alt="${t[0]}, ${t[1]}" loading="lazy"><div class="mi"><span>${t[1]}</span><b>${t[0]}</b><em>Say hello →</em></div></div>`).join('');
// faq
$('#fq').innerHTML=D.faq.map((f,i)=>`<details class="rv"><summary>${f[0]}<i>+</i></summary><div class="fa"><div><p>${f[1]}</p></div></div></details>`).join('');
$$('#fq details').forEach(d=>{const s=$('summary',d);s.addEventListener('click',e=>{e.preventDefault();if(d.open){d.classList.remove('op');setTimeout(()=>d.open=false,500)}else{$$('#fq details[open]').forEach(o=>{o.classList.remove('op');setTimeout(()=>o.open=false,500)});d.open=true;requestAnimationFrame(()=>d.classList.add('op'))}})});
$('#fqb').innerHTML=D.btn('Ask directly','contact.html');
// blog
$('#blb').innerHTML=D.btn('See all','blog.html');
$('#bg2').innerHTML=D.posts.slice(0,2).map(p=>`<a class="post rv" href="post.html?id=${p.id}"><div class="pi"><img src="${p.img}" alt="" loading="lazy"></div><div class="pt"><span class="lab mono">${D.date(p.d)} · ${p.min} min</span><div><h3>${p.t}</h3><p>${p.x}</p></div><span class="chip" style="background:var(--bg);width:max-content">${p.cat}</span></div></a>`).join('');
// contact
const types=['Website','Brand','Social','SEO','Not sure yet'];$('#ctype').innerHTML=types.map((t,i)=>`<button type="button" class="${i?'':'on'}">${t}</button>`).join('');
$$('#ctype button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
const clk=()=>{const now=new Date(),h=+now.toLocaleString('en-GB',{timeZone:D.tz,hour:'2-digit',hour12:false}),day=now.toLocaleString('en-GB',{timeZone:D.tz,weekday:'short'}),open=h>=9&&h<18&&!['Sat','Sun'].includes(day);$('#clk').textContent=`${now.toLocaleTimeString('en-GB',{timeZone:D.tz,hour:'2-digit',minute:'2-digit'})} in ${D.city} · ${open?'We are in the studio':'Studio closed, we reply in the morning'}`;$('#cdot').classList.toggle('open',open)};clk();setInterval(clk,20000);
$('#ctf').addEventListener('submit',e=>{e.preventDefault();D.modal('Message sent.','Thank you. We will reply within one working day with a time for a short call.');e.target.reset()});
// scroll-driven bits
const onScroll=()=>{const vh=innerHeight;
 {const r=why.getBoundingClientRect(),k=clamp((vh-r.top)/(vh*.9),0,1),e=1-Math.pow(1-k,2);why.style.clipPath=`inset(${12*(1-e)}% ${14*(1-e)}% ${12*(1-e)}% ${14*(1-e)}% round 22px)`}
 {const r=build.getBoundingClientRect(),k=clamp(-r.top/(r.height-vh),0,1);$('#bprog').style.transform=`scaleX(${k})`;bpg.style.setProperty('--k1',clamp(k*6,0,1));bset(Math.min(3,Math.floor(k*4.2)))}
 {const r=ph.getBoundingClientRect(),k=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1),n=Math.round(k*pw.length);pw.forEach((w,i)=>w.classList.toggle('on',i<n))}
};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
D.tag($('#now'),'Open case <b>↗</b>');
})();
