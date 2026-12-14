(function(){
const D=window.VL,{$,$$}=D,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(pointer:fine)').matches;
$('#slots').textContent=D.slots;
/* ---------- decision board */
const DEC=[['Raise prices 9%',.86,.32,'Pricing'],['Cut two product lines',.74,.42,'Strategy'],['Hire a COO',.68,.7,'Operations'],['Enter Germany',.8,.84,'Growth'],['Annual billing',.42,.18,'Pricing'],['New CRM',.24,.6,'Operations'],['Weekly all-hands',.18,.22,'Leadership'],['Rebrand',.3,.88,'Marketing']];
const mx=$('#mx'),dw=$('#dots'),tip=$('#tip'),lines=$('#lines');
const col=(i,e)=>i>=.5?(e<.5?'#6BE39C':'#7FA6FF'):(e<.5?'#F2C46B':'#FF7B7B');
dw.innerHTML=DEC.map((d,i)=>`<button class="dot" data-i="${i}" style="--c:${col(d[1],d[2])}" aria-label="${d[0]}"><b>${d[0]}</b></button>`).join('');
const dots=$$('.dot',dw);let sorted=0;
const place=(scatter)=>{const w=mx.offsetWidth,h=mx.offsetHeight;dots.forEach((el,i)=>{const d=DEC[i];let x,y;if(scatter&&!el.classList.contains('sorted')){x=w*(.15+((i*37)%70)/100);y=h*(.2+((i*53)%60)/100)}else{x=w*(.06+d[2]*.86);y=h*(.94-d[1]*.86)}el.style.transform=`translate(${x}px,${y}px)`;el.classList.toggle('flip',x>w*.62)})};
place(true);addEventListener('resize',()=>place(false));
const sortNext=()=>{if(sorted>=DEC.length)return;const order=[0,4,1,2,6,3,5,7];const i=order[sorted];dots[i].classList.add('sorted','done');sorted++;$('#bdone').textContent=`${sorted} of ${DEC.length} decided`;place(true);
 const w=mx.offsetWidth,h=mx.offsetHeight;lines.setAttribute('viewBox',`0 0 ${w} ${h}`);lines.innerHTML=dots.filter(d=>d.classList.contains('sorted')).map(d=>{const k=DEC[+d.dataset.i],x=w*(.06+k[2]*.86),y=h*(.94-k[1]*.86);return `<path d="M${w*.06} ${h*.94} Q ${x*.6} ${y*1.1} ${x} ${y}"/>`}).join('')};
let st=setInterval(()=>{sortNext();if(sorted>=DEC.length)clearInterval(st)},1100);setTimeout(sortNext,700);
dots.forEach((el,i)=>{const d=DEC[i];const show=()=>{const r=el.getBoundingClientRect(),m=mx.getBoundingClientRect();tip.innerHTML=`<b>${d[0]}</b><span class="mut" style="font-size:12px">${d[3]} · ${d[1]>=.5?(d[2]<.5?'Do now':'Plan for it'):(d[2]<.5?'Quick win':'Drop it')}</span><div class="bar">Impact<i style="--v:${d[1]*100}%"></i></div><div class="bar">Effort<i style="--v:${d[2]*100}%"></i></div>`;const tx=clamp(r.left-m.left-80,6,m.width-196),ty=r.top-m.top>m.height*.5?r.top-m.top-tip.offsetHeight-14:r.top-m.top+20;tip.style.left=tx+'px';tip.style.top=ty+'px';tip.classList.add('on')};
 el.addEventListener('pointerenter',show);el.addEventListener('focus',show);el.addEventListener('pointerleave',()=>tip.classList.remove('on'));el.addEventListener('blur',()=>tip.classList.remove('on'));el.addEventListener('click',()=>{if(!el.classList.contains('sorted')){el.classList.add('sorted','done');sorted++;$('#bdone').textContent=`${sorted} of ${DEC.length} decided`;place(true)}show()})});
/* ---------- clients */
const CL=['Brightline','Harrow Foods','Kestle','Northwall','Ombra Home','Pell & Rowe','Quayside','Linnet Labs'];
const SH=['<circle cx="12" cy="12" r="9" fill="currentColor"/>','<rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor"/>','<path d="M12 3l9 16H3z" fill="currentColor"/>','<path d="M3 21V9l9-6 9 6v12" fill="none" stroke="currentColor" stroke-width="2.4"/>','<circle cx="8" cy="12" r="5" fill="currentColor"/><circle cx="16" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/>','<path d="M4 4h7v16H4zM13 4h7v7h-7z" fill="currentColor"/>','<path d="M3 16c4-8 14-8 18 0" fill="none" stroke="currentColor" stroke-width="3"/>','<path d="M12 3v18M3 12h18" stroke="currentColor" stroke-width="3"/>'];
const cl=CL.map((n,i)=>`<span><svg viewBox="0 0 24 24">${SH[i]}</svg>${n}</span>`).join('');$('#mqt').innerHTML=cl+cl;
/* ---------- statement + counters */
const big=$('#big');big.innerHTML=big.textContent.split(' ').map(w=>`<span class="w2">${w}</span>`).join(' ');const bw=$$('.w2',big);
$('#cnt').innerHTML=[[12,'','years advising growing companies'],[160,'+','engagements since 2014'],[88,'%','of clients come back for a second project']].map(c=>`<div class="rv"><b class="num" data-to="${c[0]}" data-suf="${c[1]}">0${c[1]}</b><span>${c[2]}</span></div>`).join('');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const b=e.target;D.count(b,0,+b.dataset.to,1600,0,b.dataset.suf);cio.unobserve(b)}}),{threshold:.6});$$('#cnt b').forEach(b=>cio.observe(b));
/* ---------- services + scope builder */
const ck='<svg viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="2"><path d="M3 7.4 5.8 10 11 4.4"/></svg>';
$('#svl').innerHTML=D.services.map(s=>`<div class="svr" data-id="${s.id}" style="--c:${s.c}" role="button" tabindex="0" aria-pressed="false"><span class="ck">${ck}</span><div><h3>${s.n}</h3><p>${s.x}</p></div><div class="mt"><span>${s.mo?'Ongoing':s.w[0]+' to '+s.w[1]+' weeks'}</span><b class="num">${D.eur(s.fee)}${s.mo?'/mo':''}</b></div><div class="dl"><div><ul>${s.d.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></div>`).join('');
const sel=new Set(['pricing']);
const draw=()=>{const L=D.services.filter(s=>sel.has(s.id));let t=0;const bars=[];let fee=0;
 L.forEach(s=>{if(s.mo){bars.push([s,t,12]);fee+=s.fee*3}else{const len=s.w[1];bars.push([s,t,len]);t+=Math.round(len*.75);fee+=s.fee}});
 const total=Math.max(...bars.map(b=>b[1]+b[2]),0),span=Math.max(12,Math.ceil(total/4)*4);
 $('#gx').innerHTML=[0,.25,.5,.75,1].map(k=>`<span>W${Math.round(span*k)}</span>`).join('');
 $('#gb').innerHTML=bars.map(([s,a,l])=>`<div class="gbar" style="--c:${s.c};margin-left:${a/span*100}%;width:${Math.max(18,l/span*100)}%"><span>${s.n}${s.mo?' · 3 mo':''}</span></div>`).join('');
 $('#gempty').hidden=!!L.length;$('#scw').textContent=total+' weeks';D.count($('#sct'),parseFloat($('#sct').textContent.replace(/[^0-9]/g,''))||0,fee,700,0);setTimeout(()=>$('#sct').textContent=D.eur(fee),720);
 $('#scgo').href='contact.html?scope='+[...sel].join(',');
 $$('.svr').forEach(r=>{const on=sel.has(r.dataset.id);r.classList.toggle('on',on);r.setAttribute('aria-pressed',on)})};
$$('.svr').forEach(r=>{const tg=()=>{const id=r.dataset.id;sel.has(id)?sel.delete(id):sel.add(id);draw()};r.addEventListener('click',tg);r.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();tg()}})});
draw();
/* ---------- work stack */
$('#stack').innerHTML=D.cases.map((c,i)=>{const s=D.svc(c.svc);return `<a class="cs" href="case.html?id=${c.id}" style="--i:${i};--c:${s.c}"><div class="ci"><img src="${c.img}" alt="${c.n} project" loading="lazy"></div><div class="cb"><div class="cm"><i>${s.n}</i><span class="num">${c.y}</span></div><div><h3>${c.n}</h3><p>${c.sub}</p></div><div><div class="big num" data-from="${c.m[3]}" data-to="${c.m[0]}" data-suf="${c.m[1]}">${c.m[0]}${c.m[1]}</div><p class="bl">${c.m[2]}</p></div></div></a>`}).join('');
const cards=$$('.cs');
const wio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const b=$('.big',e.target),to=+b.dataset.to,fr=+b.dataset.from,dec=to%1?1:0;D.count(b,fr,to,1800,dec,b.dataset.suf);wio.unobserve(e.target)}}),{threshold:.5});cards.forEach(c=>wio.observe(c));
/* ---------- process scrubber */
const P=D.phases,MAXW=22,trk=$('#trk'),knob=$('#knob');
$('#segs').innerHTML=P.map(p=>`<i style="width:${(p[4]-p[3]+1)/MAXW*100}%;background:#fff"></i>`).join('');
$('#ticks').innerHTML=P.map((p,i)=>`<span style="left:${(p[3]-1)/MAXW*100}%">${i==3?'+90 days':'W'+p[3]}</span>`).join('');
$('#phs').innerHTML=P.map((p,i)=>`<div class="ph"><div><span class="w">${p[0]}</span></div><div><h3>${p[1]}</h3><p>${p[2]}</p></div><div class="pb"><i></i></div></div>`).join('');
const phs=$$('.ph'),segs=$$('#segs i');let wk=1,autoT=null,user=false;
const setW=w=>{wk=clamp(w,1,MAXW);const W=trk.offsetWidth,x=(wk-.5)/MAXW*W;knob.style.left=clamp(x,44,W-44)+'px';$('#sfill').style.width=x+'px';$('#kw').textContent=wk>=10?'Day '+(Math.floor(wk)-9)*7+' after':'Week '+Math.floor(wk);
 P.forEach((p,i)=>{const on=wk>=p[3]&&wk<=p[4]+.99;phs[i].classList.toggle('on',on);segs[i].classList.toggle('on',on);$('.pb i',phs[i]).style.width=clamp((wk-p[3]+1)/(p[4]-p[3]+1),0,1)*100+'%'})};
const fromX=x=>{const r=trk.getBoundingClientRect();return clamp((x-r.left)/r.width,0,1)*MAXW+.5};
let drag=false;trk.addEventListener('pointerdown',e=>{drag=true;user=true;trk.setPointerCapture(e.pointerId);setW(fromX(e.clientX))});trk.addEventListener('pointermove',e=>{if(drag)setW(fromX(e.clientX))});trk.addEventListener('pointerup',()=>{drag=false;setW(Math.round(wk))});
knob.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){user=true;setW(Math.round(wk)+1)}if(e.key=='ArrowLeft'){user=true;setW(Math.round(wk)-1)}});
setW(1);addEventListener('resize',()=>setW(wk));
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!autoT&&!user){let w=1;autoT=setInterval(()=>{if(user){clearInterval(autoT);return}w+=.25;setW(w);if(w>=MAXW){clearInterval(autoT)}},60)}},{threshold:.5}).observe($('#scrub'));
/* ---------- pricing */
let si=1;$('#sz').innerHTML=D.sizes.map((s,i)=>`<button class="${i==si?'on':''}" data-i="${i}">${s}</button>`).join('')+'<i></i>';
const roll=(el,n)=>{const s=D.eur(n).replace('€','');el.innerHTML='€'+[...s].map(c=>/\d/.test(c)?`<span class="roll"><span class="d" data-v="${c}">${[...Array(10)].map((_,j)=>`<span>${j}</span>`).join('')}</span></span>`:c).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.d',el).forEach((d,i)=>{d.style.transitionDelay=i*.05+'s';d.style.transform=`translateY(-${d.dataset.v}em)`})))};
$('#pl').innerHTML=D.plans.map((p,i)=>`<div class="pc rv${p.best?' best':''}"><div class="pt"><h3>${p.n}</h3>${p.best?'<span class="bd">Most chosen</span>':''}</div><p class="x">${p.x}</p><div class="pr">${p.from?'<span class="from">From</span>':''}<span class="pv num"></span><small>${p.per}</small></div><div class="ln"><span>Length</span><span>${p.len}</span></div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="contact.html?plan=${p.n.toLowerCase()}">Book a call</a></div>`).join('');
const szb=$$('#sz button'),szi=$('#sz i');const setS=i=>{si=i;szb.forEach((b,j)=>b.classList.toggle('on',j==i));const b=szb[i];szi.style.width=b.offsetWidth+'px';szi.style.transform=`translate(${b.offsetLeft-4}px,${b.offsetTop-4}px)`;$$('.pc .pv').forEach((el,j)=>roll(el,D.plans[j].p[i]))};
szb.forEach(b=>b.onclick=()=>setS(+b.dataset.i));requestAnimationFrame(()=>setS(1));addEventListener('resize',()=>setS(si));
/* ---------- testimonials (drag + arrows) */
const tqt=$('#tqt');tqt.innerHTML=D.cases.map(c=>`<article class="tc"><div class="m"><b class="num">${c.m[0]}${c.m[1]}</b><span>${c.m[2]}</span></div><q>${c.q[0]}</q><div class="who">${c.q[1]}<span>${c.q[2]}</span></div></article>`).join('');
let ti=0;const tcs=$$('.tc',tqt),tgo=i=>{ti=clamp(i,0,tcs.length-1);tqt.style.transform=`translateX(${-tcs[ti].offsetLeft}px)`};
$('#tn').onclick=()=>tgo(ti+1);$('#tp').onclick=()=>tgo(ti-1);
let dx=null;const tq=$('#tq');tq.addEventListener('pointerdown',e=>{dx=e.clientX});tq.addEventListener('pointerup',e=>{if(dx==null)return;const d=e.clientX-dx;dx=null;if(Math.abs(d)>50)tgo(ti+(d<0?1:-1))});
/* ---------- insights with hover image */
$('#ins').innerHTML=D.posts.slice(0,3).map(p=>`<a href="post.html?id=${p.id}" data-img="${p.img}"><span class="d num">${D.date(p.d)}</span><h3>${p.t}</h3><span class="c">${p.cat} · ${p.min} min</span></a>`).join('');
const hov=$('#hov'),hi=$('#hovi');let hx=0,hy=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});(function l(){hx+=(tx-hx)*.15;hy+=(ty-hy)*.15;hov.style.left=hx+'px';hov.style.top=hy+'px';requestAnimationFrame(l)})();
if(fine)$$('#ins a').forEach(a=>{a.addEventListener('pointerenter',()=>{hi.src=a.dataset.img;hov.classList.add('on')});a.addEventListener('pointerleave',()=>hov.classList.remove('on'))});
D.clock($('#clk'));
/* ---------- scroll effects */
const onS=()=>{const vh=innerHeight;
 {const r=big.getBoundingClientRect(),k=clamp((vh*.85-r.top)/(r.height+vh*.3),0,1),n=Math.round(k*bw.length);bw.forEach((w,i)=>w.classList.toggle('on',i<n))}
 cards.forEach((c,i)=>{const nx=cards[i+1];if(!nx){c.style.transform='';return}const r=nx.getBoundingClientRect(),k=clamp((vh-r.top)/(vh*.8),0,1);c.style.transform=`scale(${1-k*.06})`;c.style.filter=`brightness(${1-k*.35})`});
};
addEventListener('scroll',onS,{passive:true});onS();
})();
