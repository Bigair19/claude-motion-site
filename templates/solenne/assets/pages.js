/* Solenne · inner pages */
(()=>{
const D=window.SO,$=D.$,$$=D.$$,page=document.body.dataset.page;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=el=>el.style.setProperty('--v',((el.value-el.min)/(el.max-el.min)*100)+'%');
const live=(tz)=>new Date().toLocaleTimeString('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit'});
const isOpen=tz=>{const t=new Date(),h=+t.toLocaleTimeString('en-GB',{timeZone:tz,hour:'2-digit',hour12:false}),d=t.toLocaleDateString('en-GB',{timeZone:tz,weekday:'short'});return !['Sat','Sun'].includes(d)&&h>=9&&h<19};
const jc=(p,i=0)=>`<a class="jc rv d${i%3}" href="post.html?p=${p.slug}"><div class="ph"><img src="${p.img}" alt="" loading="lazy"></div><div class="m"><b>${p.cat}</b><span>${D.fmt(p.date)}</span><span>· ${p.min} min</span></div><h3>${p.t}</h3></a>`;

if(page==='properties'){
 const P=D.properties;let city='all',sel=[];
 $('#fcity').innerHTML=`<button class="on" data-c="all">All cities</button>`+D.cities.map(c=>`<button data-c="${c.id}">${c.name}</button>`).join('');
 $('#plist').innerHTML=P.map((p,i)=>D.pcard(p,i)).join('');
 $$('#plist .pcard').forEach((a,i)=>{a.dataset.i=i;a.querySelector('.ph').insertAdjacentHTML('beforeend',`<button class="cmpk" data-i="${i}" aria-pressed="false"><i></i>Compare</button>`)});
 const apply=()=>{const bed=+$('#fbed').value,max=+$('#fmax').value,so=$('#fsort').value;$('#fmaxv').textContent=D.money(max);rng($('#fmax'));
  const ids=P.map((p,i)=>i).filter(i=>(city==='all'||P[i].city===city)&&P[i].beds>=bed&&P[i].price<=max);
  if(so==='lo')ids.sort((a,b)=>P[a].price-P[b].price);if(so==='hi')ids.sort((a,b)=>P[b].price-P[a].price);if(so==='size')ids.sort((a,b)=>P[b].int-P[a].int);
  const cards=$$('#plist .pcard');cards.forEach(c=>c.classList.add('out'));ids.forEach((i,k)=>{const c=cards[i];c.classList.remove('out');c.style.order=k});
  $('#fcnt').textContent=`${ids.length} ${ids.length===1?'home':'homes'}`;$('#fnone').hidden=ids.length>0};
 $('#fcity').onclick=e=>{const b=e.target.closest('button');if(!b)return;city=b.dataset.c;$$('#fcity button').forEach(x=>x.classList.toggle('on',x===b));apply()};
 ['fbed','fmax','fsort'].forEach(id=>$('#'+id).addEventListener('input',apply));apply();
 const bar=()=>{$('#cmpbar').classList.toggle('on',sel.length>0);$('#cmptx').textContent=`${sel.length} of 3 selected`;$$('.cmpk').forEach(b=>{const on=sel.includes(+b.dataset.i);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('i').textContent=on?'✓':''})};
 $('#plist').addEventListener('click',e=>{const b=e.target.closest('.cmpk');if(!b)return;e.preventDefault();const i=+b.dataset.i;if(sel.includes(i))sel=sel.filter(x=>x!==i);else{if(sel.length>=3)sel.shift();sel.push(i)}bar()});
 $('#cmpx').onclick=()=>{sel=[];bar()};
 $('#cmpgo').onclick=()=>{const L=sel.map(i=>P[i]);const best=(k,lo)=>{const v=L.map(p=>p[k]);return lo?Math.min(...v):Math.max(...v)};
  const row=(lab,f,k,lo)=>`<div class="r" style="--n:${L.length}"><span>${lab}</span>${L.map(p=>`<span class="${k&&L.length>1&&p[k]===best(k,lo)?'best':''}">${f(p)}</span>`).join('')}</div>`;
  $('#cmpt').innerHTML=`<div class="r" style="--n:${L.length}"><span></span>${L.map(p=>`<a href="property.html?id=${p.id}"><img src="${p.img[0]}" alt=""><div style="margin-top:8px">${p.name}</div></a>`).join('')}</div>`+
   row('City',p=>D.city(p.city).name)+row('Price',p=>D.money(p.price),'price',1)+row('Bedrooms',p=>p.beds,'beds')+row('Bathrooms',p=>p.baths,'baths')+row('Interior',p=>p.int+' m²','int')+row('Terrace',p=>p.ter+' m²','ter')+row('Price per m²',p=>D.money(p.price/p.int))+row('Status',p=>p.status);
  $('#cmp').hidden=false};
 $('#cmpc').onclick=()=>$('#cmp').hidden=true;$('#cmp').onclick=e=>{if(e.target.id==='cmp')$('#cmp').hidden=true};
}

if(page==='property'){
 const P=D.properties.find(p=>p.id===D.q('id'))||D.properties[0],c=D.city(P.city);document.title=`${P.name} · ${D.brand}`;
 $('#plab').textContent=`${P.status} · ${P.area}, ${c.name}`;$('#pname').innerHTML=P.name.replace(/(\S+)$/,'<em>$1</em>');$('#pprice').textContent=D.money(P.price);$('#psum').textContent=P.sum;
 const imgs=P.feat?['img/h-day.webp','img/h-dusk.webp','img/h-night.webp',...P.img.slice(1)]:P.img;
 $('#gmain').innerHTML=imgs.map((s,i)=>`<img src="${s}" alt="${P.name}, photo ${i+1}" class="${i?'':'on'}" ${i?'loading="lazy"':''}>`).join('');
 $('#gth').innerHTML=imgs.map((s,i)=>`<button class="${i?'':'on'}" data-i="${i}" aria-label="Photo ${i+1}"><img src="${s}" alt="" loading="lazy"></button>`).join('');
 let gi=0;const gset=i=>{const ims=$$('#gmain img');ims.forEach((im,j)=>{im.classList.toggle('was',j===gi);im.classList.toggle('on',j===i)});gi=i;$$('#gth button').forEach((b,j)=>b.classList.toggle('on',j===i))};
 $('#gth').onclick=e=>{const b=e.target.closest('button');if(b&&+b.dataset.i!==gi)gset(+b.dataset.i)};
 let gt=setInterval(()=>gset((gi+1)%imgs.length),4500);$('#gal').addEventListener('pointerenter',()=>clearInterval(gt));
 $('#pspecs').innerHTML=[['Bedrooms',P.beds],['Bathrooms',P.baths],['Interior',P.int+' m²'],['Terrace',P.ter+' m²'],['Price / m²',D.money(P.price/P.int)],['Completion',P.done]].map(s=>`<div><span>${s[0]}</span><b>${s[1]}</b></div>`).join('');
 const calc=()=>{const dep=+$('#cdep').value,yr=+$('#cterm').value,r=+$('#crate').value;['cdep','cterm','crate'].forEach(id=>rng($('#'+id)));
  const loan=P.price*(1-dep/100),i=r/100/12,n=yr*12,m=i?loan*i/(1-Math.pow(1+i,-n)):loan/n;
  $('#cdv').textContent=dep+'%';$('#ctv').textContent=yr+' years';$('#crv').textContent=r.toFixed(1)+'%';$('#cmo').textContent=D.money(m);$('#cdo').textContent=D.money(P.price*dep/100);$('#clo').textContent=D.money(loan)};
 ['cdep','cterm','crate'].forEach(id=>$('#'+id).addEventListener('input',calc));calc();
 const days=[];for(let k=1;days.length<5;k++){const d=new Date();d.setDate(d.getDate()+k);if(d.getDay()!==0)days.push(d)}
 $('#days').innerHTML=days.map((d,i)=>`<button class="${i?'':'on'}">${d.toLocaleDateString('en-US',{weekday:'short'})}<b>${d.getDate()}</b></button>`).join('');
 $('#days').onclick=e=>{const b=e.target.closest('button');if(b)$$('#days button').forEach(x=>x.classList.toggle('on',x===b))};
 $('#slots').onclick=e=>{const b=e.target.closest('button');if(b)$$('#slots button').forEach(x=>x.classList.toggle('on',x===b))};
 const ADV={lisbon:'Marta Reis',marrakech:'Yasmine Alaoui',capetown:'Daniel Hart',athens:'Elena Pappas'}[P.city];$('#aname').textContent=ADV+' · '+c.name;$('#amono').textContent=ADV.split(' ').map(w=>w[0]).join('');
 $('#vform').onsubmit=e=>{e.preventDefault();const d=$('#days .on').textContent.replace(/(\D+)(\d+)/,'$1 $2'),s=$('#slots .on').textContent;$('#vok').textContent=`Requested for ${d} at ${s}. ${ADV.split(' ')[0]} will confirm by email.`;e.target.reset()};
 $('#more').innerHTML=D.properties.filter(p=>p!==P).slice(0,3).map((p,i)=>D.pcard(p,i)).join('');
}

if(page==='developments'){
 const ST=['Design','Permits','Structure','Facade','Interiors','Handover'];
 $('#dlist').innerHTML=D.devs.map((d,i)=>{const c=D.city(d.city),k=d.progress>=100?6:Math.floor(d.progress/100*6);return `<div class="drow" id="${d.id}"><div class="im wipe"><img src="${d.img}" alt="${d.name}" loading="lazy"></div><div>
<div class="lab mut rv">${d.stage}</div><h2 class="rv d1">${d.name}</h2><p class="lead rv d2">${d.sum}</p>
<div class="tl rv" data-p="${d.progress}"><span class="fill"></span>${ST.map((s,j)=>`<div class="${j<k||d.progress>=100?'on':''}${j===k&&d.progress<100?' on now':''}">${s}</div>`).join('')}</div>
<div class="dfacts rv"><div><b>${D.money(d.from)}</b>From</div><div><b>${d.units}</b>Homes</div><div><b>${d.floors}</b>Floors</div><div><b>${d.deliver}</b>Delivery</div></div>
<div class="plan3 rv"><div style="flex:3"><b>30%</b>On reservation</div><div style="flex:4"><b>40%</b>During construction</div><div style="flex:3"><b>30%</b>On handover</div></div>
<a class="btn rv" href="contact.html?brief=${encodeURIComponent('Interested in '+d.name+', '+c.name)}">Register interest <i></i></a></div></div>`}).join('');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);const p=+e.target.dataset.p;e.target.querySelector('.fill').style.width=Math.min(100,p)+'%'}}),{threshold:.5});$$('.tl').forEach(t=>io.observe(t));
}

if(page==='locations'){
 $('#llist').innerHTML=D.cities.map((c,i)=>{const n=D.properties.filter(p=>p.city===c.id).length;return `<div class="lrow" id="${c.id}"><div class="im wipe"><img src="${c.img}" alt="${c.name}" loading="lazy"></div><div>
<div class="lab mut rv">${c.country} · ${c.yoy} YoY</div><h2 class="rv d1">${c.name}</h2><p class="lead rv d2">${c.blurb}</p>
<div class="clock rv" data-c="${c.id}"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="52" fill="none" stroke="rgba(14,14,12,.15)"/>${Array.from({length:12},(_,k)=>`<line x1="55" y1="6" x2="55" y2="${k%3?10:14}" stroke="var(--ink)" stroke-width="${k%3?1:1.6}" transform="rotate(${k*30} 55 55)"/>`).join('')}<line class="hh" x1="55" y1="55" x2="55" y2="30" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><line class="mm" x1="55" y1="55" x2="55" y2="16" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><circle cx="55" cy="55" r="3" fill="var(--b2)"/></svg><div><b class="tm"></b><span class="mut op"></span></div></div>
<div class="sunbar"><i class="sb"></i></div><div class="sunlab"><span class="r"></span><span>Daylight today</span><span class="s"></span></div>
<div class="dfacts rv" style="margin-top:26px"><div><b>${n}</b>Homes listed</div><div><b>${c.office}</b>Office</div></div><a class="btn rv" href="properties.html">See homes in ${c.name} <i></i></a></div></div>`}).join('');
 const tick=()=>$$('.clock').forEach(el=>{const c=D.city(el.dataset.c),t=new Date(),[h,m]=t.toLocaleTimeString('en-GB',{timeZone:c.tz,hour:'2-digit',minute:'2-digit'}).split(':').map(Number);
  el.querySelector('.hh').setAttribute('transform',`rotate(${(h%12)*30+m/2} 55 55)`);el.querySelector('.mm').setAttribute('transform',`rotate(${m*6} 55 55)`);el.querySelector('.tm').textContent=live(c.tz);el.querySelector('.op').textContent=isOpen(c.tz)?'Office open now':'Office closed, replies next morning';
  const row=el.closest('.lrow'),s=D.sun(c.lat,c.lon);row.querySelector('.sb').style.left=(clamp(s.u,0,1)*100)+'%';row.querySelector('.r').textContent='Sunrise '+D.utcToLocal(s.rise,c.tz);row.querySelector('.s').textContent='Sunset '+D.utcToLocal(s.set,c.tz)});
 tick();setInterval(tick,20000);
}

if(page==='journal'){$('#jlist').innerHTML=D.posts.map(jc).join('')}
if(page==='post'){
 const p=D.posts.find(x=>x.slug===D.q('p'))||D.posts[0];document.title=`${p.t} · ${D.brand}`;
 $('#pm').innerHTML=`<b>${p.cat}</b><span>${D.fmt(p.date)}</span><span>· ${p.min} min read</span>`;$('#pt').textContent=p.t;$('#pc').src=p.img;$('#ptx').innerHTML=p.body.map(t=>`<p class="rv">${t}</p>`).join('');
 $('#jmore').innerHTML=D.posts.filter(x=>x!==p).map(jc).join('');
 addEventListener('scroll',()=>{const a=$('.post'),r=a.getBoundingClientRect();$('#prg').style.width=clamp(-r.top/(r.height-innerHeight)*100,0,100)+'%'},{passive:true});
}

if(page==='about'){
 $('#ast').innerHTML=D.stats.map((s,i)=>`<div class="rv d${i%3}"><b data-n="${s[0]}">${s[0]}</b><span>${s[1]}</span></div>`).join('');D.count($('#ast'));
 const T=[['Marta Reis','Lisbon'],['Yasmine Alaoui','Marrakech'],['Daniel Hart','Cape Town'],['Elena Pappas','Athens']];
 $('#tm').innerHTML=T.map((t,i)=>`<div class="tmc rv d${i%3}"><span class="mono">${t[0].split(' ').map(w=>w[0]).join('')}</span><div><b>${t[0]}</b><small>Advisor, ${t[1]}</small></div></div>`).join('');
}

if(page==='contact'){
 const b=D.q('brief');if(b)$('#cbrief').value=b.charAt(0).toUpperCase()+b.slice(1)+'.';
 $('#ccity').innerHTML=D.cities.map((c,i)=>`<button type="button" class="${i?'':'on'}">${c.name}</button>`).join('');
 [$('#ccity'),$('#crole')].forEach(g=>g.onclick=e=>{const x=e.target.closest('button');if(x)g.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x))});
 const offs=()=>{$('#offs').innerHTML=D.cities.map(c=>`<div class="oc"><div><h3>${c.name}</h3><small>${c.office}</small></div><div><b>${live(c.tz)}</b><div class="st ${isOpen(c.tz)?'op':''}">${isOpen(c.tz)?'Open now':'Closed'}</div></div></div>`).join('')};offs();setInterval(offs,20000);
 $('#cf').onsubmit=e=>{e.preventDefault();const f=e.target,bad=[...f.querySelectorAll('[required]')].filter(x=>!x.checkValidity());$('#cerr').textContent=bad.length?'Please add a short brief, your name and a valid email.':'';if(bad.length){bad[0].focus();return}$('#sent').hidden=false;f.reset()};
 $('#sentx').onclick=()=>$('#sent').hidden=true;
}
D.arrows();D.reveal();
})();
