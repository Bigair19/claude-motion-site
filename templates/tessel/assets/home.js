(function(){
const D=window.TS,{$,$$}=D,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(hover:hover)').matches;
$('#slots').textContent=D.slots;
/* ---------- hero engagement chart */
const NB=innerWidth<700?32:52,bars=$('#bars');
const val=w=>w<=9?w*.35:3.2+(w-9)*0.48; // % uplift curve by week
const H=[...Array(NB)].map((_,i)=>{const w=i/(NB-1)*52;return 10+Math.pow(w/52,1.6)*82+Math.sin(i*1.7)*3});
bars.innerHTML=H.map((h,i)=>`<i style="--h:${h.toFixed(1)}"></i>`).join('');
const bs=$$('i',bars),k=$('#engk'),eng=$('#eng');
const PH=[['Listen','Weeks 1 to 2',1],['Choose','Weeks 3 to 9',3],['Make it stick','Weeks 10 to 22',10],['Results','Weeks 23 to 52',23]];
$('#engp').innerHTML=PH.map(p=>`<span style="left:${(p[2]-1)/52*100}%">${p[0]}<small>${p[1]}</small></span>`).join('');
const pss=$$('#engp span');let cur=-1;
const setB=(f,mx)=>{const idx=Math.round(f*(NB-1));const w=Math.max(1,Math.round(f*52));
 if(idx!==cur){cur=idx;bs.forEach((b,i)=>{b.classList.toggle('on',i<idx);b.classList.toggle('cur',i==idx)})}
 const x=(idx+.5)/NB*eng.offsetWidth;k.style.left=clamp(x,40,eng.offsetWidth-40)+'px';
 k.style.top=Math.max(0,(eng.offsetHeight-46)-(eng.offsetHeight-116)*H[idx]/100-78)+'px';
 $('#engv').textContent='+'+val(w).toFixed(0)+'%';$('#engw').textContent='Week '+w+' · margin';
 pss.forEach((s,i)=>s.classList.toggle('on',w>=PH[i][2]&&(i==3||w<PH[i+1][2])))};
// equalizer bump near the pointer
const bump=x=>bs.forEach((b,i)=>{const c=(i+.5)/NB*eng.offsetWidth,d=Math.abs(c-x)/60;b.style.setProperty('--s',x==null?1:1+.12*Math.exp(-d*d))});
let user=false,auto=0,t0=performance.now();
const play=t=>{if(user)return;const f=clamp((t-t0-600)/3200,0,1),e=1-Math.pow(1-f,3);setB(e*.999);if(f<1)auto=requestAnimationFrame(play)};auto=requestAnimationFrame(play);
const fx=e=>{const r=eng.getBoundingClientRect();return clamp((e.clientX-r.left)/r.width,0,.999)};
let drag=false;
eng.addEventListener('pointerdown',e=>{user=true;cancelAnimationFrame(auto);drag=true;eng.setPointerCapture(e.pointerId);setB(fx(e))});
eng.addEventListener('pointermove',e=>{const r=eng.getBoundingClientRect();if(e.pointerType=='mouse')bump(e.clientX-r.left);if(drag||(e.pointerType=='mouse'&&user))setB(fx(e));else if(e.pointerType=='mouse'){user=true;cancelAnimationFrame(auto);setB(fx(e))}});
eng.addEventListener('pointerup',()=>drag=false);eng.addEventListener('pointerleave',()=>bump(null));
addEventListener('resize',()=>setB(cur/(NB-1)));
/* ---------- clients */
const shp=['border-radius:50%','border-radius:4px','border-radius:50% 50% 4px 4px','clip-path:polygon(50% 0,100% 100%,0 100%)','border-radius:4px 50%'];
const row=D.clients.map((c,i)=>`<span><i style="${shp[i%5]}"></i>${c}</span>`).join('');$('#mqt').innerHTML=row+row;
/* ---------- services */
const syms=[...new Set(D.services.flatMap(s=>s.sym))];
$('#sym').innerHTML=syms.map(s=>`<button aria-pressed="false">${s}</button>`).join('');
$('#svl').innerHTML=D.services.map((s,i)=>`<a class="svr rv" href="service.html?id=${s.id}" data-id="${s.id}" style="--c:${s.c}"><span class="n num">0${i+1}</span><div><h3><i></i>${s.n}</h3><p>${s.x}</p></div><div class="m">${s.mo?'Month to month':s.w[0]+' to '+s.w[1]+' weeks'}<b>${s.mo?D.eur(s.fee)+'/mo':'From '+D.eur(s.fee)}</b></div><span class="go">→</span></a>`).join('');
const svl=$('#svl'),rows=$$('.svr');
$$('#sym button').forEach(b=>b.onclick=()=>{const on=!b.classList.contains('on');$$('#sym button').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false')});
 rows.forEach(r=>r.classList.remove('hit'));svl.classList.toggle('filt',on);
 if(on){b.classList.add('on');b.setAttribute('aria-pressed','true');const hit=D.services.filter(s=>s.sym.includes(b.textContent));rows.forEach(r=>r.classList.toggle('hit',hit.some(s=>s.id==r.dataset.id)));const f=rows.find(r=>r.classList.contains('hit'));if(f&&f.getBoundingClientRect().top>innerHeight*.7)f.scrollIntoView({behavior:'smooth',block:'center'})}});
const svp=$('#svp');let px=0,py=0,tx=0,ty=0,raf=0;
const loop=()=>{px+=(tx-px)*.16;py+=(ty-py)*.16;svp.style.transform=`translate(${px+24}px,${py-60}px) scale(${svp.classList.contains('on')?1:.9}) rotate(${clamp((tx-px)*.04,-6,6)}deg)`;raf=requestAnimationFrame(loop)};
if(fine){rows.forEach(r=>{r.addEventListener('mouseenter',()=>{const s=D.svc(r.dataset.id);svp.style.setProperty('--c',s.c);svp.innerHTML=`<div class="hd2"><span>${s.n}</span><span>${s.mo?'Ongoing':s.w[1]+' weeks max'}</span></div><div class="bar"><i style="width:${s.mo?100:s.w[1]/12*100}%"></i></div><ul>${s.d.map(x=>`<li>${x}</li>`).join('')}</ul>`;svp.classList.add('on');if(!raf){px=tx;py=ty;loop()}});r.addEventListener('mouseleave',()=>svp.classList.remove('on'))});
 addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY},{passive:true})}
/* ---------- work horizontal */
const wt=$('#wtrack');
wt.innerHTML=D.cases.map(c=>{const s=D.svc(c.svc),sp=c.spark,mn=Math.min(...sp),mx=Math.max(...sp),pts=sp.map((v,i)=>[i/(sp.length-1)*300,40-(v-mn)/(mx-mn||1)*34]);const d='M'+pts.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join(' L');const dec=String(c.m[0]).includes('.')?1:0;
 return `<a class="hwc" href="case.html?id=${c.id}" style="--c:${s.c}"><div class="im"><img src="${c.img}" alt="${c.sub}" loading="lazy" decoding="async"><span class="tg"><i style="background:${s.c}"></i>${s.n} · ${c.y}</span></div><div class="bd"><div><h3>${c.n}</h3><p>${c.sub}</p></div><div class="mv"><b class="num" data-to="${c.m[0]}" data-dec="${dec}" data-suf="${c.m[1]}">${c.m[0]}${c.m[1]}</b><small>${c.m[2]}</small></div></div><svg viewBox="0 0 300 46" preserveAspectRatio="none"><path class="ar2" d="${d} L300 46 L0 46Z" style="stroke:none"/><path d="${d}" style="stroke:${s.c};--l:400"/></svg></a>`}).join('');
const wcs=$$('.hwc',wt),work=$('#work');
const wio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!e.target.classList.contains('in')){e.target.classList.add('in');const b=$('b',e.target);D.count(b,0,+b.dataset.to,1500,+b.dataset.dec,x=>x.toFixed(+b.dataset.dec)+b.dataset.suf)}}),{threshold:.35});wcs.forEach(w=>wio.observe(w));
const sizeW=()=>{if(innerWidth<=800){work.style.removeProperty('--wh');return}const over=wt.scrollWidth-innerWidth+40;work.style.setProperty('--wh',(innerHeight+Math.max(0,over))+'px')};
/* ---------- process */
const cal=$('#cal');const WK=22,col=w=>{const p=D.phases.find(p=>w>=p[3]&&w<=p[4]);return [['#0B0B0C','#3E3E43','#6A6A70','#9A9AA0'][D.phases.indexOf(p)],p]};
cal.innerHTML=[...Array(WK)].map((_,i)=>`<i style="--c:${col(i+1)[0]}">W${i+1}</i>`).join('');
$('#phs').innerHTML=D.phases.map((p,i)=>`<div class="ph" style="--c:${['#0B0B0C','#3E3E43','#6A6A70','#9A9AA0'][i]}"><span class="w"><i></i>${p[0]}</span><h3>${p[1]}</h3><p>${p[2]}</p></div>`).join('');
const cells=$$('i',cal),phs=$$('.ph'),proc=$('#process');let lw=-1;
const setWk=w=>{if(w===lw)return;lw=w;cells.forEach((c,i)=>{c.classList.toggle('on',i<w);c.classList.toggle('cur',i==w-1)});const [,p]=col(Math.max(1,w));phs.forEach((x,i)=>x.classList.toggle('on',D.phases[i]==p));$('#pnw').textContent='Week '+Math.max(1,w);$('#pnn').textContent=p[1]};
/* ---------- scroll */
const onS=()=>{
 if(innerWidth>800){const r=work.getBoundingClientRect(),len=work.offsetHeight-innerHeight,f=clamp(-r.top/len,0,1);const over=wt.scrollWidth-innerWidth+40;wt.style.transform=`translateX(${-f*Math.max(0,over)}px)`;$('#wpi').style.transform=`scaleX(${f})`}
 const pr=proc.getBoundingClientRect();if(innerWidth>900){const len=proc.offsetHeight-innerHeight;setWk(clamp(Math.ceil(clamp(-pr.top/len,0,1)*WK),1,WK))}else{const f=clamp((innerHeight*.75-pr.top)/(proc.offsetHeight*.8),0,1);setWk(clamp(Math.ceil(f*WK),1,WK))}};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',()=>{sizeW();onS()});sizeW();onS();
/* ---------- pricing slider */
const sl=$('#ppl'),steps=[20,30,40,50,60,75,90,100,120,140,160,180,200,230,260,300,350,400,450,500,600,700,800,900,1000];
const ppl=v=>steps[Math.round(v/100*(steps.length-1))];
$('#rt').innerHTML=['20','100','300','1,000'].map(t=>`<span>${t}</span>`).join('');
$('#pl').innerHTML=D.plans.map((p,i)=>`<div class="pc rv${p.best?' best':''}" style="transition-delay:${i*.08}s"><div class="pt"><h3>${p.n}</h3>${p.best?'<span class="bd">Most chosen</span>':''}</div><p class="x">${p.x}</p><div class="pr">${p.from?'<small style="color:inherit">From</small>':''}<span class="pv num"></span><small>${p.per}</small></div><div class="ln"><span>Length</span><span>${p.len}</span></div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn${p.best?'':' '}" href="contact.html?plan=${encodeURIComponent(p.n.toLowerCase())}">Book a call</a></div>`).join('');
const pvs=$$('.pv'),last=['','',''];
const roll=(el,n,j)=>{const s=D.eur(n).replace('€','');if(last[j]&&last[j].length==s.length){$$('.d',el).forEach((d,i)=>{const c=s.replace(/,/g,'')[i];d.style.transform=`translateY(-${c}em)`});last[j]=s;return}last[j]=s;el.innerHTML='€'+[...s].map(c=>/\d/.test(c)?`<span class="roll"><span class="d">${[...Array(10)].map((_,j)=>`<span>${j}</span>`).join('')}</span></span>`:c).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.d',el).forEach((d,i)=>{d.style.transitionDelay=i*.04+'s';d.style.transform=`translateY(-${s.replace(/,/g,'')[i]}em)`})))};
const upd=()=>{const v=+sl.value,n=ppl(v);sl.style.setProperty('--p',v+'%');$('#pplv').textContent=n.toLocaleString('en-US')+' people';pvs.forEach((el,j)=>roll(el,D.price(D.plans[j].base,n),j))};
sl.addEventListener('input',upd);upd();
/* ---------- testimonial stack */
const st=$('#stack');let order=D.cases.map((_,i)=>i);
st.innerHTML=D.cases.map((c,i)=>{const s=D.svc(c.svc);return `<div class="tcard" data-i="${i}" style="--c:${s.c}"><div class="tm"><b class="num">${c.m[0]}${c.m[1]}</b><span>${c.m[2]}</span></div><q>${c.q[0]}</q><div class="who"><i></i><b style="font-weight:500">${c.q[1]}</b><span>${c.q[2]}</span></div></div>`}).join('');
const tcs=$$('.tcard',st);
const lay=()=>{order.forEach((ix,pos)=>{const c=tcs[ix];c.classList.toggle('top',pos==0);c.style.zIndex=10-pos;c.style.transform=`translate(${pos*14}px,${-pos*14}px) scale(${1-pos*.04})`;c.style.opacity=pos>2?0:1});$('#tcnt').textContent=(order[0]+1)+' / '+tcs.length};
const next=(dir=1)=>{const top=tcs[order[0]];top.style.transform=`translate(${dir*120}%,-6%) rotate(${dir*10}deg)`;top.style.opacity=0;setTimeout(()=>{order.push(order.shift());lay()},380)};
lay();$('#tnext').onclick=()=>next(1);
let sx=0,dx=0,dg=null;
st.addEventListener('pointerdown',e=>{const c=e.target.closest('.tcard.top');if(!c)return;dg=c;sx=e.clientX;dx=0;c.classList.add('drag');c.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',e=>{if(!dg)return;dx=e.clientX-sx;dg.style.transform=`translate(${dx}px,${-Math.abs(dx)*.04}px) rotate(${dx*.03}deg)`});
const endD=()=>{if(!dg)return;dg.classList.remove('drag');if(Math.abs(dx)>90)next(Math.sign(dx));else lay();dg=null};
st.addEventListener('pointerup',endD);st.addEventListener('pointercancel',endD);
/* ---------- team accordion */
$('#acc').innerHTML=D.team.map((t,i)=>`<div class="ac${i==0?' on':''}" tabindex="0" role="button" aria-expanded="${i==0}"><img src="${t[2]}" alt="Portrait of ${t[0]}" loading="lazy" decoding="async"><div class="cap"><b>${t[0]}</b><span>${t[1]}</span><p>${t[3]}</p></div></div>`).join('');
const acs=$$('.ac');const act=a=>acs.forEach(x=>{x.classList.toggle('on',x==a);x.setAttribute('aria-expanded',x==a)});
acs.forEach(a=>{a.addEventListener(fine?'mouseenter':'click',()=>act(a));a.addEventListener('click',()=>act(a));a.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();act(a)}})});
/* ---------- insights + faq */
$('#ig3').innerHTML=D.posts.slice(0,3).map((p,i)=>`<a class="ic rv" href="post.html?id=${p.id}" style="transition-delay:${i*.08}s"><div class="im"><img src="${p.img}" alt="" loading="lazy" decoding="async"></div><div class="bd"><div class="m"><span>${p.cat}</span><span>${p.min} min read</span></div><h3>${p.t}</h3><span class="mut" style="margin-top:auto;font-size:14px">${D.date(p.d)}</span></div></a>`).join('');
$('#fqs').innerHTML=D.faq.map(q=>`<details class="qa"><summary>${q[0]}<i>+</i></summary><div class="fa"><div><p>${q[1]}</p></div></div></details>`).join('');D.qa($('#fqs'));
/* ---------- ask */
D.clock($('#clk'));
const KW={growth:['grow','growth','flat','stall','expand','new market','bet','idea'],pricing:['price','pricing','margin','discount','plan','package','charge'],org:['decision','slow','meeting','structure','team','org','approval','bottleneck','manager'],gtm:['sales','sell','customer','win','pipeline','founder','marketing','segment'],dd:['buy','acquire','acquisition','invest','deal','diligence','target'],advisory:['board','sounding','advice','monthly','ongoing','coach']};
const ta=$('#askt'),sg=$('#sug');let lastId='';
ta.addEventListener('input',()=>{const t=ta.value.toLowerCase();let best='',sc=0;Object.entries(KW).forEach(([id,ws])=>{const n=ws.filter(w=>t.includes(w)).length;if(n>sc){sc=n;best=id}});
 if(best!==lastId){lastId=best;const s=best?D.svc(best):null;sg.style.setProperty('--c',s?s.c:'#fff');$('#sugn').innerHTML=s?`<i></i>${s.n}`:'a quick call';sg.classList.remove('pop');void sg.offsetWidth;sg.classList.add('pop')}});
$('#askf').onsubmit=e=>{e.preventDefault();const q=new URLSearchParams();if(lastId)q.set('scope',lastId);if(ta.value.trim())q.set('msg',ta.value.trim().slice(0,400));location.href='contact.html'+(q.toString()?'?'+q:'')};
D.observe();
})();
