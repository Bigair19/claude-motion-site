/* Oriva · inner pages */
(()=>{
const D=window.OR,$=D.$,$$=D.$$,page=document.body.dataset.page;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* shared dotted map */
D.mapSVG=(props)=>{const L=[[[-9.3,43.2],[-8,43.7],[-1.8,43.4],[-1.5,46],[7,46],[13,46],[13.7,45.6],[15,44.5],[17,43],[19.4,41.8],[19.4,40.3],[20.2,39.6],[21.1,38.3],[21.7,36.8],[22.5,36.4],[23.2,37.4],[23.2,38.2],[24,38.2],[22.9,39.4],[23.4,40.2],[24.4,40.9],[26,40.8],[26.2,41.7],[28,41.6],[28,46],[13.6,46],[12.4,44.2],[13.6,43.5],[14.8,42],[16.2,41.4],[18.5,40.1],[17,39],[16.6,38.4],[15.6,38],[15.8,39.6],[14.9,40.3],[13.7,41.2],[12.4,41.6],[11,42.6],[10.1,43.9],[8.8,44.4],[7.5,43.8],[6.6,43.1],[5,43.3],[4,43.5],[3.2,43.1],[3.2,41.9],[0.9,41],[0,39.9],[-0.3,39.4],[0.2,38.7],[-0.7,37.6],[-2.1,36.7],[-4.4,36.7],[-5.6,36],[-6.4,36.8],[-7.4,37.2],[-8.9,37],[-8.8,38.7],[-9.5,38.8],[-8.7,40.6],[-8.9,42]],[[-11,30],[-9.6,30.4],[-9.8,32],[-6.8,34],[-5.9,35.8],[-2,35.1],[1,36.5],[5,36.8],[9.8,37.3],[11,36.9],[10.3,35],[11.2,33.2],[15.2,32.3],[19.9,30.9],[20,32.2],[23,32.6],[25,31.7],[28,31],[28,30]],[[2.3,39.6],[3,39.95],[3.5,39.7],[3.2,39.3],[2.6,39.4]],[[1.2,38.9],[1.6,39.1],[1.6,38.85],[1.3,38.8]],[[8.6,41.4],[9.6,41.4],[9.5,43],[8.6,42.4]],[[8.2,39],[9.8,39.1],[9.8,41.2],[8.2,40.9]],[[12.4,38],[15.6,38.3],[15.1,36.7],[12.4,37.6]],[[23.5,35.3],[26.3,35.2],[26,35],[23.6,35.1]],[[26.2,40],[26.2,38.3],[27.2,37],[28,36.7],[28,41]],[[25,37],[25.3,37.2],[25.3,36.9]]];
 const inP=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c};
 const X0=-11,X1=28,Y0=30,Y1=46.5,VW=1200,VH=Math.round(VW*(Y1-Y0)/(X1-X0)*1.25),px=l=>(l-X0)/(X1-X0)*VW,py=l=>(Y1-l)/(Y1-Y0)*VH;let d='';
 for(let la=Y0+.2;la<Y1;la+=.42)for(let lo=X0+.2;lo<X1;lo+=.36)if(L.some(p=>inP(lo,la,p)))d+=`<circle class="dot" cx="${px(lo).toFixed(1)}" cy="${py(la).toFixed(1)}" r="3"/>`;
 return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Map of homes">${d}${props.map(p=>`<g class="pin" data-id="${p.id}" transform="translate(${px(p.lon).toFixed(1)},${py(p.lat).toFixed(1)})"><circle class="r" r="10"/><circle class="c" r="7"/><text x="13" y="4">${p.loc.split(',')[0]}</text></g>`).join('')}</svg><a class="mcard" id="mcard"></a>`};
D.mapHover=(box)=>{const mc=box.querySelector('#mcard');box.addEventListener('pointerover',e=>{const g=e.target.closest('.pin');if(!g)return;const p=D.get(g.dataset.id),r=box.getBoundingClientRect(),b=g.getBoundingClientRect();mc.href=`property.html?id=${p.id}`;mc.innerHTML=`<img src="${p.img[0]}" alt=""><div><b>${p.name}</b><small>${p.loc} · ${D.short(p.price)}</small></div>`;mc.style.left=clamp(b.left-r.left-120,10,r.width-260)+'px';mc.style.top=clamp(b.top-r.top-220,10,r.height-230)+'px';mc.classList.add('on')});box.addEventListener('pointerleave',()=>mc.classList.remove('on'));box.addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)location.href=`property.html?id=${g.dataset.id}`})};

if(page==='properties'){
 const P=D.props,cs=[...new Set(P.map(p=>p.country))];let c=D.q('c')||'';
 $('#fc').innerHTML=`<button data-c="">All</button>`+cs.map(x=>`<button data-c="${x}">${x}</button>`).join('');
 if(D.q('b'))$('#fb').value=D.q('b');if(D.q('n'))$('#fn').value=D.q('n');if(D.q('saved'))$('#fsv').checked=true;
 $('#grid').innerHTML=P.map((p,i)=>D.card(p,i)).join('');$('#pmap').innerHTML=D.mapSVG(P);D.mapHover($('#pmap'));
 const apply=()=>{const b=+$('#fb').value,n=+$('#fn').value,so=$('#fs').value,sv=$('#fsv').checked,saved=D.saved();
  let ids=P.map((p,i)=>i).filter(i=>(!c||P[i].country===c)&&P[i].price<=b&&P[i].beds>=n&&(!sv||saved.includes(P[i].id)));
  if(so==='lo')ids.sort((a,b)=>P[a].price-P[b].price);if(so==='hi')ids.sort((a,b)=>P[b].price-P[a].price);
  const cards=$$('#grid .card');cards.forEach(x=>x.classList.add('out'));ids.forEach((i,k)=>{cards[i].classList.remove('out');cards[i].style.order=k});
  $$('#pmap .pin').forEach(g=>g.classList.toggle('off',!ids.some(i=>P[i].id===g.dataset.id)));
  $$('#fc button').forEach(x=>x.classList.toggle('on',x.dataset.c===c));$('#cnt').textContent=`${ids.length} ${ids.length===1?'home':'homes'}`;$('#none').hidden=ids.length>0};
 $('#fc').onclick=e=>{const x=e.target.closest('button');if(x){c=x.dataset.c;apply()}};['fb','fn','fs','fsv'].forEach(id=>$('#'+id).addEventListener('change',apply));
 document.addEventListener('click',e=>{if(e.target.closest('[data-save]'))setTimeout(apply,0)});
 $('#vw').onclick=e=>{const x=e.target.closest('button');if(!x)return;$$('#vw button').forEach(y=>y.classList.toggle('on',y===x));const m=x.dataset.v==='m';$('#pmap').hidden=!m;$('#grid').hidden=m};
 if(D.q('saved')){$$('#vw button')[1].click()}apply();
}

if(page==='property'){
 const p=D.get(D.q('id'))||D.props[0];document.title=`${p.name} · ${D.brand}`;
 const imgs=p.img.length>=3?p.img:[...p.img,'img/in1.webp'];
 $('#gal').innerHTML=imgs.slice(0,3).map((s,i)=>`<button data-i="${i}" aria-label="Open photo ${i+1}"><img src="${s}" alt="${p.name}, photo ${i+1}"></button>`).join('');
 $('#pn').innerHTML=p.name.replace(/(\S+)$/,'<span class="l">$1</span>');$('#pl').textContent=`${p.loc}, ${p.country}`;
 $('#pf').innerHTML=[[p.beds,'Bedrooms'],[p.baths,'Bathrooms'],[p.size.toLocaleString('en-US')+' m²','Interior'],[(p.plot/10000).toFixed(1)+' ha','Land']].map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('');
 $('#ps').textContent=p.sum;$('#pt').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');
 const all=[...new Set([...imgs,'img/in1.webp','img/in2.webp','img/in3.webp'])];
 $('#pgr').innerHTML=all.slice(1,5).map((s,i)=>`<button class="rv d${i%2}" data-s="${s}" aria-label="Open photo"><img src="${s}" alt="" loading="lazy"></button>`).join('');
 $('#pp').textContent=D.eur(p.price);$('#ph').dataset.save=p.id;$('#ph').innerHTML=D.HEART;D.syncSaved();
 /* lightbox */
 let li=0;const lb=$('#lb'),show=i=>{li=(i+all.length)%all.length;$('#lbi').src=all[li]};
 document.addEventListener('click',e=>{const b=e.target.closest('#gal button,#pgr button');if(!b)return;show(b.dataset.s?all.indexOf(b.dataset.s):+b.dataset.i);lb.hidden=false});
 $('#lbx').onclick=()=>lb.hidden=true;$('#lbp').onclick=()=>show(li-1);$('#lbn').onclick=()=>show(li+1);
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});
 /* tour calendar: the next 14 days, Sundays closed */
 const t=new Date();t.setHours(0,0,0,0);const start=new Date(t);start.setDate(t.getDate()+1);const off=(start.getDay()+6)%7;
 let cal=['M','T','W','T','F','S','S'].map(d=>`<span class="h">${d}</span>`).join('')+'<span></span>'.repeat(off);
 for(let k=0;k<14;k++){const d=new Date(start);d.setDate(start.getDate()+k);cal+=`<button data-d="${d.toDateString()}" ${d.getDay()===0?'disabled':''}>${d.getDate()}</button>`}
 $('#cal').innerHTML=cal;$('#slots').innerHTML=['10:00','11:30','15:00','17:30'].map((s,i)=>`<button class="${i?'':'on'}">${s}</button>`).join('');
 const first=$('#cal button:not(:disabled)');first.classList.add('on');
 $('#cal').onclick=e=>{const b=e.target.closest('button:not(:disabled)');if(b)$$('#cal button').forEach(x=>x.classList.toggle('on',x===b))};
 $('#slots').onclick=e=>{const b=e.target.closest('button');if(b)$$('#slots button').forEach(x=>x.classList.toggle('on',x===b))};
 $('#tb').onclick=()=>$('#cal').scrollIntoView({behavior:'smooth',block:'center'});
 $('#tf').onsubmit=e=>{e.preventDefault();const d=new Date($('#cal .on').dataset.d).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});$('#tok').textContent=`Requested for ${d} at ${$('#slots .on').textContent}. We will confirm by email.`;e.target.reset()};
 $('#more').innerHTML=D.props.filter(x=>x!==p).slice(0,3).map((x,i)=>D.card(x,i)).join('');D.syncSaved();
}

if(page==='stories'){
 $('#sg').innerHTML=D.cases.map((c,i)=>{const p=D.get(c.prop);return `<a class="card rv d${i%2}" href="story.html?id=${c.id}"><div class="ph" style="aspect-ratio:4/3.2"><img src="${c.img}" alt="" loading="lazy"><span class="pr">Closed in ${c.days} days</span><div class="tx"><h3>“${c.q.split('.')[0]}.”</h3><div class="lc">${c.n} · ${c.r}</div></div></div></a>`}).join('');
}

if(page==='story'){
 const c=D.cases.find(x=>x.id===D.q('id'))||D.cases[0],p=D.get(c.prop);document.title=`${c.n} · ${D.brand}`;
 $('#se').textContent=`${p.name} · ${p.loc}`;$('#sq').innerHTML=`<q>${c.q}</q>`;$('#sw').innerHTML=`<b>${c.n}</b><span class="mut">${c.r}</span> <span class="stars" style="color:#B99A6B">★★★★★</span>`;$('#si').src=c.img;$('#sp').href=`property.html?id=${p.id}`;
 const v=Math.round(c.days*.15),o=Math.round(c.days*.45);
 const S=[['Day 1','First call','We listened, then sent a short list of homes that matched.'],[`Day ${v}`,'Private viewing',`A tour of ${p.name} in person, with the architect’s plans.`],[`Day ${o}`,'Offer agreed','Clear advice on price and terms, and a fast, quiet negotiation.'],[`Day ${c.days}`,'Keys','Lawyers, notary and handover arranged in one place.']];
 $('#tl').innerHTML='<span class="fl" id="fl"></span>'+S.map((s,i)=>`<div class="s rv d${i%3}" data-d="${s[0]}"><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$('#fl').style.width='100%'}},{threshold:.4}).observe($('#tl'));
}

if(page==='about'){
 $('#vals').innerHTML=[['Fewer, better homes','We say no to most listings so we can do right by the ones we take.'],['One advisor, start to finish','The person you meet first is the person who hands you the keys.'],['Local by choice','Our advisors live on the coasts they sell.']].map((v,i)=>`<div class="rv d${i}"><b>${v[0]}</b><span>${v[1]}</span></div>`).join('');
 $('#ast').innerHTML=D.stats.map(s=>`<div class="rv"><b data-n="${s[0]}">${s[0]}</b><span>${s[1]}</span></div>`).join('');D.count($('#ast'));
}

if(page==='contact'){
 $('#cie').textContent=D.email;$('#cie').href='mailto:'+D.email;$('#cip').textContent=D.phone;$('#cio').textContent=D.city;
 const sv=D.saved();if(D.q('saved')&&sv.length){$('#csv').innerHTML=sv.map(id=>{const p=D.get(id);return `<span><img src="${p.img[0]}" alt="">${p.name}</span>`}).join('');$('#cm').value=`I would like to know more about ${sv.map(id=>D.get(id).name).join(', ')}.`}
 if(D.q('tour')){$('#ch').innerHTML='Book a <span class="l">private tour.</span>';$$('#cw button').forEach((b,i)=>b.classList.toggle('on',i===2))}
 $('#cw').onclick=e=>{const b=e.target.closest('button');if(b)$$('#cw button').forEach(x=>x.classList.toggle('on',x===b))};
 const tk=()=>{const t=new Date(),s=t.toLocaleTimeString('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'}),h=+s.slice(0,2),d=t.toLocaleDateString('en-GB',{timeZone:'Europe/Madrid',weekday:'short'});$('#cit').textContent=s;$('#cis').textContent=(!['Sun'].includes(d)&&h>=9&&h<19)?'The office is open. Expect a reply today.':'The office is closed. Expect a reply tomorrow morning.'};tk();setInterval(tk,20000);
 $('#cf').onsubmit=e=>{e.preventDefault();const f=e.target,bad=[...f.querySelectorAll('[required]')].filter(x=>!x.checkValidity());$('#cerr').textContent=bad.length?'Please add your name, a valid email and a short message.':'';if(bad.length){bad[0].focus();return}$('#sent').hidden=false;f.reset()};
 $('#sx').onclick=()=>$('#sent').hidden=true;
}

if(page==='404'){const w=$('#wv');let t=0;(function f(){t+=.02;let d='M0 60';for(let x=0;x<=1200;x+=20)d+=` L${x} ${(60+Math.sin(x/90+t)*16+Math.sin(x/37-t*1.6)*6).toFixed(1)}`;w.setAttribute('d',d);requestAnimationFrame(f)})()}
D.syncSaved();D.reveal();
})();
