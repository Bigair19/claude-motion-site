/* Halden One · inner pages */
(()=>{
const D=window.HA,$=D.$,$$=D.$$,page=document.body.dataset.page,U=D.units,F=D.floors;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=el=>el.style.setProperty('--v',((el.value-el.min)/(el.max-el.min)*100)+'%');
const ST={Available:'av',Reserved:'rs',Sold:'sd'};
/* a simple plan for each residence type, shared by the list and the detail page */
const ROOMS={one:[['Living',20,20,250,170],['Bedroom',270,20,170,170],['Bath',270,190,170,90],['Kitchen',20,190,250,90]],two:[['Living',20,20,230,190],['Bedroom',250,20,190,130],['Bedroom',250,150,190,130],['Kitchen',20,210,130,70],['Bath',150,210,100,70]],three:[['Living',20,20,210,200],['Suite',230,20,210,110],['Bedroom',230,130,210,80],['Bedroom',230,210,210,70],['Kitchen',20,220,210,60]],pent:[['Salon',20,20,260,170],['Suite',280,20,160,170],['Bedroom',280,190,160,90],['Dining',20,190,260,90]]};

if(page==='residences'){
 let types=new Set(D.q('type')?[D.q('type')]:D.types.map(t=>t.id)),only=true,minF=3;
 if(D.q('floor')){minF=Math.max(3,+D.q('floor'));$('#ff').value=minF}
 $('#ft').innerHTML=D.types.map(t=>`<button data-t="${t.id}" class="${types.has(t.id)?'on':''}">${t.name}</button>`).join('');
 let rows='';for(let f=F;f>=3;f--){const us=U.filter(u=>u.floor===f);rows+=`<div class="srow"><span>${String(f).padStart(2,'0')}</span><div class="su">${us.map(u=>`<a href="residence.html?u=${u.id}" style="flex:${u.size}" class="${ST[u.status]}" data-u="${u.id}" aria-label="Residence ${u.id}, ${u.status}"></a>`).join('')}</div></div>`}
 $('#stack').innerHTML=rows;
 const tip=document.createElement('div');tip.className='tipu';document.body.appendChild(tip);
 $('#stack').addEventListener('pointermove',e=>{const a=e.target.closest('a');if(!a){tip.style.opacity=0;return}const u=U.find(x=>x.id===a.dataset.u),t=D.type(u.type);tip.innerHTML=`<b>Residence ${u.id}</b>${t.name} · ${u.size} m²<br>${u.status==='Sold'?'Sold':D.money(u.price)}`;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';tip.style.opacity=1});
 $('#stack').addEventListener('pointerleave',()=>tip.style.opacity=0);
 const apply=()=>{minF=+$('#ff').value;rng($('#ff'));$('#fv').textContent=minF+' and up';only=$('#fa').checked;
  const ok=u=>types.has(u.type)&&u.floor>=minF&&(!only||u.status==='Available');
  $$('#stack a').forEach(a=>{const u=U.find(x=>x.id===a.dataset.u);a.classList.toggle('dim',!ok(u))});
  const L=U.filter(ok).sort((a,b)=>b.floor-a.floor);$('#cnt').textContent=`${L.length} ${L.length===1?'residence':'residences'}`;
  $('#ulist').innerHTML=L.slice(0,60).map(u=>{const t=D.type(u.type);return `<a class="uc" href="residence.html?u=${u.id}"><span class="no">${u.id}</span><div>${t.name}<small>${u.size} m² · ${u.view}</small></div><div class="p">${u.status==='Sold'?'Sold':D.short(u.price)}<i class="st ${u.status}">${u.status}</i></div></a>`}).join('')};
 $('#ft').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;if(types.has(t)&&types.size>1)types.delete(t);else types.add(t);b.classList.toggle('on',types.has(t));apply()};
 $('#ff').addEventListener('input',apply);$('#fa').addEventListener('change',apply);apply();
 /* the stacking plan fills in floor by floor on load */
 $$('#stack .srow').reverse().forEach((r,i)=>{r.style.opacity=0;r.style.transform='translateY(8px)';r.style.transition='opacity .5s, transform .6s var(--e)';setTimeout(()=>{r.style.opacity=1;r.style.transform='none'},300+i*35)});
}

if(page==='residence'){
 const u=U.find(x=>x.id===D.q('u'))||U.find(x=>x.status==='Available'),t=D.type(u.type);document.title=`Residence ${u.id} · ${D.tower}`;
 $('#rlab').textContent=`${t.name} · Floor ${u.floor} · ${u.view} view`;$('#rname').innerHTML=`Residence <em>${u.id}</em>`;$('#rprice').textContent=u.status==='Sold'?'Sold':D.money(u.price);$('#rst').textContent=u.status;$('#rst').className='st '+u.status;
 const R=ROOMS[u.type];
 $('#planbox').innerHTML=`<svg viewBox="0 0 460 360"><rect class="w dr" x="20" y="20" width="420" height="260"/>${R.map(r=>`<rect class="rm" x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}"><title>${r[0]}</title></rect><text x="${r[1]+12}" y="${r[2]+22}">${r[0]}</text>`).join('')}<path class="bal" d="M20 290 Q230 350 440 290"/><text x="200" y="322">Balcony</text></svg>`;
 $('#rspecs').innerHTML=[['Interior',u.size+' m²'],['Bedrooms',t.beds],['Floor',u.floor],['Price per m²',u.status==='Sold'?'—':D.money(u.price/u.size)]].map(s=>`<div><span>${s[0]}</span><b>${s[1]}</b></div>`).join('');
 const k=(u.floor-3)/(F-3);$('#rv').style.transform=`translateY(${(-41.2+k*41.2).toFixed(2)}%) scale(${1+(1-k)*.18})`;$('#rvl').textContent=`The view from floor ${u.floor}`;
 const PAY=[[10,'On reservation',0],[20,'On signing',0],[20,'Structure complete',3],[20,'Facade complete',4],[30,'On handover',5]];
 $('#sched').innerHTML=PAY.map(p=>{const st=p[2]<D.stageNow?'done':p[2]===D.stageNow?'now':'';return `<div class="sr ${st}"><div><b>${p[1]}</b><br><small>${p[2]?D.stages[p[2]][1]:'Today'}</small></div><span>${u.status==='Sold'?'—':D.money(u.price*p[0]/100)}</span><span class="pc">${p[0]}%</span></div>`}).join('');
 $('#hf').onsubmit=e=>{e.preventDefault();$('#hok').textContent=`Thank you. An advisor will call about residence ${u.id} within one working day.`;e.target.reset()};
}

if(page==='building'){
 $('#f3').innerHTML=[['Curved balconies','Every floor has a deep curved balcony that shades the glass below and breaks the wind.'],['Stone and bronze','Warm white stone fins, bronze-tinted glass and brushed bronze details inside and out.'],['A lit crown','The top four floors are wrapped in a crown that glows softly over the bay at night.']].map((f,i)=>`<div class="rv d${i}"><em>0${i+1}</em><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('');
 $('#am').innerHTML=D.amen.map((a,i)=>`<a class="rv d${i}"><img src="${a[2]}" alt="${a[0]}" loading="lazy"><div><h3>${a[0]}</h3><p>${a[1]}</p></div></a>`).join('');
 $('#tl').innerHTML='<span class="fl2" id="fl2"></span>'+D.stages.map((s,i)=>`<div class="${i<=D.stageNow?'on':''} ${i===D.stageNow?'now':''}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$('#fl2').style.width=(D.stageNow/(D.stages.length-1)*100)+'%'}},{threshold:.4}).observe($('#tl'));
}

if(page==='neighbourhood'){
 /* walking-time radar: rings at 5, 10 and 20 minutes */
 const P=D.places,cx=800,cy=400,sc=17;let s=`<svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice">`;
 [5,10,20].forEach(m=>s+=`<circle class="rg" cx="${cx}" cy="${cy}" r="${m*sc}"/><text class="rl" x="${cx+m*sc+6}" y="${cy-4}">${m} min</text>`);
 s+=`<path class="sw" d="M${cx} ${cy} L${cx+360} ${cy} A360 360 0 0 0 ${cx+311} ${cy-180} Z" fill="url(#rg2)"/><defs><linearGradient id="rg2" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient></defs>`;
 P.forEach((p,i)=>{const a=-Math.PI/2+i*(Math.PI*2/P.length)+.4,r=p[1]*sc*(p[2]==='drive'?.9:1),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;s+=`<g class="pt"><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6"/><text x="${(x+12).toFixed(0)}" y="${(y+5).toFixed(0)}">${p[0]} · ${p[1]} min</text></g>`});
 s+=`<g class="home"><circle cx="${cx}" cy="${cy}" r="9"/><text x="${cx+14}" y="${cy+26}" fill="#fff" font-size="14">${D.tower}</text></g></svg>`;$('#radar').innerHTML=s;
 $('#plist').innerHTML=P.filter(p=>p[3]).map((p,i)=>`<div class="pc2 rv d${i}"><div class="ph"><img src="${p[3]}" alt="${p[0]}" loading="lazy"></div><div class="t"><em>${p[1]} min ${p[2]==='walk'?'on foot':'by car'}</em><h3>${p[0]}</h3><p>${p[4]}</p></div></div>`).join('');
}

if(page==='journal'){
 $('#arts').innerHTML=D.posts.map((p,i)=>`<article class="art rv" id="${p.slug}"><div class="ph"><img src="${p.img}" alt="" loading="lazy"></div><div class="t"><div class="m"><b>${p.cat}</b><span>${D.fmt(p.date)}</span><span>· ${p.min} min</span></div><h2>${p.t}</h2><div class="bd"><div>${p.body.map(b=>`<p>${b}</p>`).join('')}</div></div><button class="btn ol" aria-expanded="false">Read the story</button></div></article>`).join('');
 $('#arts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.closest('.art'),o=a.classList.toggle('on');b.textContent=o?'Close':'Read the story';b.setAttribute('aria-expanded',o)};
 const h=location.hash.slice(1);if(h&&$('#'+h)){$('#'+h).classList.add('on');$('#'+h+' button').textContent='Close'}
}

if(page==='contact'){
 const pre=(D.q('types')||'').split(',');$('#ctp').innerHTML=D.types.map((t,i)=>`<button type="button" data-t="${t.id}" class="${pre.includes(t.id)||(!pre[0]&&i===1)?'on':''}">${t.name}</button>`).join('');
 [$('#ctp')].forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(b){b.classList.toggle('on');match()}});
 $('#ctm').onclick=e=>{const b=e.target.closest('button');if(b)$$('#ctm button').forEach(x=>x.classList.toggle('on',x===b))};
 const match=()=>{const b=+$('#cb').value;rng($('#cb'));$('#cbv').textContent=D.short(b);const ts=$$('#ctp .on').map(x=>x.dataset.t),n=U.filter(u=>u.status==='Available'&&ts.includes(u.type)&&u.price<=b).length;$('#cmatch').textContent=ts.length?`${n} available ${n===1?'residence matches':'residences match'} right now.`:''};
 $('#cb').addEventListener('input',match);match();
 $('#caddr').textContent=D.addr;$('#cmail').textContent=D.email;$('#cmail').href='mailto:'+D.email;$('#cphone').textContent=D.phone;
 const tk=()=>{const t=new Date(),s=t.toLocaleTimeString('en-GB',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit'}),h=+s.slice(0,2);$('#ctime').textContent=s;$('#copen').textContent=h>=10&&h<18?'The sales gallery is open now.':'The sales gallery opens at 10:00.'};tk();setInterval(tk,20000);
 $('#cf').onsubmit=e=>{e.preventDefault();const f=e.target,bad=[...f.querySelectorAll('[required]')].filter(x=>!x.checkValidity());$('#cerr').textContent=bad.length?'Please add your name and a valid email.':'';if(bad.length){bad[0].focus();return}$('#sent').hidden=false;f.reset()};
 $('#sx').onclick=()=>$('#sent').hidden=true;
}

if(page==='404'){let n=32;const el=$('#lfn');const iv=setInterval(()=>{n--;el.textContent=n<1?'L':n;if(n<1)clearInterval(iv)},90)}
D.arrows();D.reveal();
})();
