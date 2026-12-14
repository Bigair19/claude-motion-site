(function(){
const D=window.KS,{$,$$}=D,P=document.body.dataset.page,Q=new URLSearchParams(location.search),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),M=window.MARKS||{};
if(P=='project'){
 const p=D.p(Q.get('id')),i=D.projects.indexOf(p),N=D.projects.length;document.title=p.n+' · '+D.full;document.body.style.setProperty('--c',p.c);document.body.style.setProperty('--c2',p.c2);
 $('#pl').textContent=`(Work) — ${p.cat}`;$('#pn').innerHTML=p.n;$('#pline').textContent=p.line;
 $('#pf').innerHTML=[['Category',p.cat],['Year',p.y],['Services',p.sv]].map(f=>`<div><span class="lab">${f[0]}</span><b>${f[1]}</b></div>`).join('');
 $('#pci').src='img/'+p.id+'.webp';$('#pci').alt=p.n+' cover';
 $('#oh').textContent=p.h;$('#op').innerHTML=p.ov.map(x=>`<p>${x}</p>`).join('');
 const mk=M[p.id]||'';const w=p.n.split(' ');
 $('#gal').innerHTML=`<div class="g1 rv"><div class="mk">${mk}</div><span class="wm">${w[0]}${w[1]?' <i>'+w.slice(1).join(' ')+'</i>':''}</span></div>
<div class="g2 rv"><div class="phone"><div class="sc"><div class="ic">${mk}</div><b>${p.n}</b><i style="width:80%"></i><i style="width:55%"></i><div class="cd"></div></div></div></div>
<div class="g3 rv"><div class="sw"><span style="background:${p.c};color:#fff">Primary</span><span style="background:${p.c2}">Soft</span><span style="background:#141414;color:#fff">Ink</span><span style="background:#F5F0E6">Paper</span></div><div class="ty"><span class="lab">Type</span><b>Aa <i>Aa</i></b></div></div>
<div class="g4 rv"><img src="img/${p.id}.webp" alt="" loading="lazy"><div class="card"><div class="mk">${mk}</div><span>${p.n} · ${D.city}</span></div></div>`;
 $('#more').innerHTML=[2,3,4].map(k=>D.projects[(i+k)%N]).map(x=>`<a class="mc rv" href="project.html?id=${x.id}"><div class="im"><img src="img/${x.id}.webp" alt="" loading="lazy"></div><span class="lab">${x.cat} · ${x.y}</span><h3>${x.n}</h3></a>`).join('');
 const n=D.projects[(i+1)%N];$('#nx').href='project.html?id='+n.id;$('#nx').innerHTML=`<span class="lab">Next project — ${n.cat}</span><h2 class="h1" style="margin-top:12px">${n.n.split(' ')[0]}<span class="ser" style="display:inline"> ↗</span></h2><div class="pv"><img src="img/${n.id}.webp" alt=""></div>`;
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.pcover').classList.add('in');o.disconnect()}},{threshold:.2}).observe($('.pcover'));
}
if(P=='about'){
 $('#nums').innerHTML=D.stats.map((s,i)=>`<div class="rv" style="transition-delay:${i*.08}s"><span class="lab">${s[1]}</span><b class="num" data-to="${s[0]}">00</b></div>`).join('');
 $$('#nums b').forEach(b=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();D.count(b,+b.dataset.to)}},{threshold:.5}).observe(b));
 const row=D.projects.map(p=>`<span>${p.n}</span><i>✳</i>`).join('');$('#mq').innerHTML=row+row;
 $('#svl').innerHTML=D.services.map((s,i)=>`<div class="r rv"><span class="lab">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
 $('#aw').innerHTML=D.awards.map(a=>`<div class="r rv"><span class="lab">${a[0]}</span><span>${a[1]}</span><span class="mut">${a[2]}</span></div>`).join('');
 const big=$('#big');big.innerHTML=big.textContent.split(' ').map(w=>`<span class="hl">${w}</span>`).join(' ');const hs=$$('.hl',big);
 const sc=()=>{const r=big.getBoundingClientRect(),f=clamp((innerHeight*.8-r.top)/(r.height+innerHeight*.3),0,1);hs.forEach((h,i)=>h.classList.toggle('on',i<f*hs.length))};addEventListener('scroll',sc,{passive:true});sc();
}
if(P=='playground'){
 const pg=$('#pg'),w=$('#pgw'),items=D.play;const mob=innerWidth<700,CW=mob?170:260,GAP=mob?10:16,COLS=mob?4:6;
 // masonry layout for one block
 const cols=Array(COLS).fill(0),pos=[];items.forEach((it,i)=>{const c=cols.indexOf(Math.min(...cols));const h=CW*it.h;pos.push([c*(CW+GAP),cols[c],h]);cols[c]+=h+GAP});
 const BW=COLS*(CW+GAP),BH=Math.max(...cols);
 const tileHTML=(it,i)=>{let inner='';if(it.img)inner=`<img src="${it.img}" alt="${it.t}" loading="lazy" decoding="async">`;else if(it.css=='type')inner='';else if(it.css=='geo')inner=`<i style="left:14%;top:16%;width:46%;aspect-ratio:1;border-radius:50%;background:#D7663F"></i><i style="right:12%;top:30%;width:36%;aspect-ratio:1;background:#141414;border-radius:6px;transform:rotate(18deg)"></i><i style="left:30%;bottom:12%;width:50%;height:18%;border-radius:40px;background:#7BA58C"></i>`;else if(it.css=='paper')inner=[...Array(5)].map((_,j)=>`<i style="left:${10+j*15}%;top:${20+((j*37)%40)}%;width:${28-j*2}%;aspect-ratio:.8;background:${['#E8B48A','#D96B4B','#F4D9B8','#B9C7A8','#141414'][j]};transform:rotate(${j*17-30}deg)"></i>`).join('');return inner};
 const cls=it=>it.css?' t-'+it.css:'';
 const content=it=>it.css=='type'?'Aa<small>g</small>':it.css=='neon'?'open':'';
 let h='';for(let by=-1;by<=1;by++)for(let bx=-1;bx<=1;bx++)items.forEach((it,i)=>{const [x,y,hh]=pos[i];h+=`<div class="tile${cls(it)}" data-i="${i}" style="left:${bx*BW+x}px;top:${by*BH+y}px;width:${CW}px;height:${hh}px">${tileHTML(it,i)}${content(it)}<div class="cap">${it.t}<span>${it.k}</span></div></div>`});
 w.innerHTML=h;
 let ox=-(BW-innerWidth)/2,oy=-60,vx=0,vy=0,dn=false,lx=0,ly=0,mv=0,tx=0,ty=0;
 pg.addEventListener('pointerdown',e=>{dn=true;mv=0;lx=e.clientX;ly=e.clientY;vx=vy=0;pg.setPointerCapture(e.pointerId)});
 pg.addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;ox+=dx;oy+=dy;vx=dx;vy=dy;mv+=Math.abs(dx)+Math.abs(dy)});
 pg.addEventListener('pointerup',e=>{dn=false;if(mv<6){const t=document.elementFromPoint(e.clientX,e.clientY);const tile=t&&t.closest('.tile');if(tile)open(+tile.dataset.i)}});
 pg.addEventListener('wheel',e=>{e.preventDefault();ox-=e.deltaX;oy-=e.deltaY},{passive:false});
 const loop=()=>{if(!dn){ox+=vx;oy+=vy;vx*=.94;vy*=.94;if(Math.abs(vx)+Math.abs(vy)<.05){ox-=.25}}
  const mx=((ox%BW)+BW)%BW-BW,my=((oy%BH)+BH)%BH-BH;w.style.transform=`translate(${mx+BW}px,${my+BH}px)`;requestAnimationFrame(loop)};loop();
 const lb=$('#lb');const open=i=>{const it=items[i];$('.im',lb).innerHTML=it.img?`<img src="${it.img}" alt="${it.t}">`:`<div class="tile t-${it.css}" style="position:absolute;inset:0;width:100%;height:100%">${tileHTML(it)}${content(it)}</div>`;$('.ft2',lb).innerHTML=`<span>${it.t}</span><span class="lab">${it.k}</span>`;lb.classList.add('on')};
 lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key=='Escape')lb.classList.remove('on')});
 $('#pcnt').innerHTML=items.length+'<i> explorations</i>';
}
if(P=='contact'){
 const pick=(id,multi)=>$$('#'+id+' button').forEach(b=>b.onclick=()=>{if(multi)b.classList.toggle('on');else $$('#'+id+' button').forEach(x=>x.classList.toggle('on',x==b))});
 pick('need',1);pick('when',0);
 const r=$('#bud'),v=$('#budv');const f=()=>{const n=+r.value;v.textContent='€'+(n>=60?'60k+':n+'k')};r.oninput=f;f();
 D.clock($('#cclk'));
 $('#bf').onsubmit=e=>{e.preventDefault();const fm=e.target;if(!fm.checkValidity()){fm.reportValidity();return}fm.style.display='none';$('#okm').classList.add('on')};
 $('#cpy').onclick=e=>{e.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(D.email).catch(()=>{});D.toast('Email copied')};
}
D.observe();
})();
