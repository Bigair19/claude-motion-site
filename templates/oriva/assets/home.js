/* Oriva · home page */
(()=>{
const D=window.OR,$=D.$,$$=D.$$,RM=D.RM;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
$('#yes').innerHTML=D.HEART;$('#rl').innerHTML=D.ARR;$('#rr').innerHTML=D.ARR;
/* ---------- hero: parallax and a live search ---------- */
const hbg=$('#hbg');let mx=0,my=0;
$('#hero').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
(function hl(){const s=scrollY;if(s<innerHeight){hbg.style.transform=`translate(${(-mx*14).toFixed(1)}px,${(s*.3-my*10).toFixed(1)}px) scale(${document.documentElement.classList.contains('ready')?1.04:1.12})`}requestAnimationFrame(hl)})();
const coasts=[...new Set(D.props.map(p=>p.country))];$('#sl').insertAdjacentHTML('beforeend',coasts.map(c=>`<option value="${c}">${c}</option>`).join(''));
const match=()=>{const c=$('#sl').value,b=+$('#sb').value,n=+$('#sbd').value;return D.props.filter(p=>(!c||p.country===c)&&p.price<=b&&p.beds>=n)};
const draw=()=>{const m=match();$('#res').innerHTML=`<div class="hd"><span>${m.length} ${m.length===1?'home matches':'homes match'}</span><span>Live</span></div>`+(m.length?m.map(p=>`<a href="property.html?id=${p.id}"><img src="${p.img[0]}" alt=""><div><b>${p.name}</b><small>${p.loc} · ${p.beds} bed</small></div><span>${D.short(p.price)}</span></a>`).join(''):'<div class="hd">Nothing yet. Try a wider budget, or ask us about off-market homes.</div>')};
['sl','sb','sbd'].forEach(id=>$('#'+id).addEventListener('change',()=>{draw();$('#srch').classList.add('open')}));draw();
document.addEventListener('click',e=>{if(!e.target.closest('#srch'))$('#srch').classList.remove('open')});
$('#srch').onsubmit=e=>{e.preventDefault();location.href=`properties.html?c=${encodeURIComponent($('#sl').value)}&b=${$('#sb').value}&n=${$('#sbd').value}`};
/* ---------- featured rail: drag, momentum and a gentle tilt ---------- */
const rail=$('#rail');rail.innerHTML=D.props.filter(p=>!p.week).map((p,i)=>D.card(p,i)).join('');
let down=false,sx=0,sl=0,vx=0,lx=0,moved=false;
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=lx=e.clientX;sl=rail.scrollLeft;rail.classList.add('drag')});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4)moved=true;vx=e.clientX-lx;lx=e.clientX;rail.scrollLeft=sl-dx});
addEventListener('pointerup',()=>{if(!down)return;down=false;rail.classList.remove('drag');let v=-vx*1.4;(function mo(){if(Math.abs(v)<.5)return;rail.scrollLeft+=v;v*=.93;requestAnimationFrame(mo)})()});
rail.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
const step=()=>rail.querySelector('.card').offsetWidth+16;$('#rl').onclick=()=>rail.scrollBy({left:-step(),behavior:'smooth'});$('#rr').onclick=()=>rail.scrollBy({left:step(),behavior:'smooth'});
let lastSL=0;(function rt(){const max=rail.scrollWidth-rail.clientWidth,p=max?rail.scrollLeft/max:0;$('#rb').style.width=(20+p*80)+'%';const v=rail.scrollLeft-lastSL;lastSL=rail.scrollLeft;rail.style.setProperty('--ry',clamp(-v*.6,-12,12).toFixed(1)+'deg');$$('#rail .ph').forEach(ph=>ph.style.setProperty('--ry',clamp(-v*.6,-12,12).toFixed(1)+'deg'));requestAnimationFrame(rt)})();
/* ---------- philosophy: a weight wave runs through the words ---------- */
const wave=$('#wave');wave.innerHTML=wave.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const ws=[...wave.children],N=ws.length;
const philo=wave.closest('section');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$('#pim').classList.add('in')}},{threshold:.3}).observe($('#pim'));
/* ---------- more than a home: the photo opens to full width as you scroll ---------- */
const mth=$('#mth'),mbox=$('#mbox');
const onScroll=()=>{const r=philo.getBoundingClientRect(),p=clamp((innerHeight*.85-r.top)/(innerHeight*.9),0,1),c=p*(N+1.2);
 ws.forEach((w,i)=>{const d=c-i,g=Math.exp(-(d-.5)*(d-.5)/.5),base=d>1?(i%2?320:600):220;w.style.fontWeight=Math.round(clamp(base+(700-base)*g,200,700))});
 const m=mth.getBoundingClientRect(),q=clamp(-m.top/(m.height-innerHeight),0,1),k=1-q;mbox.style.clipPath=`inset(${(k*14).toFixed(2)}% ${(k*16).toFixed(2)}% ${(k*14).toFixed(2)}% ${(k*16).toFixed(2)}% round ${(k*28).toFixed(1)}px)`;mbox.querySelector('img').style.transform=`scale(${1+k*.18})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* ---------- swipe to shortlist ---------- */
const deck=D.props.filter(p=>!p.week);let order=[...deck];
const stack=$('#stack');
const build=()=>{stack.innerHTML=order.slice(0,3).reverse().map(p=>`<div class="sc" data-id="${p.id}"><img src="${p.img[0]}" alt="${p.name}"><span class="st y">SAVE</span><span class="st n">PASS</span><div class="t"><h3>${p.name}</h3><small>${p.loc} · ${D.short(p.price)} · ${p.beds} bed</small></div></div>`).join('');lay()};
const lay=()=>{const cs=[...stack.children].reverse();cs.forEach((c,i)=>{c.style.transform=`translateY(${i*16}px) scale(${1-i*.05})`;c.style.zIndex=10-i;c.style.opacity=i>2?0:1})};
const swl=$('#swl');let saved=0;
const fling=(dir)=>{const top=stack.lastElementChild;if(!top)return;const id=top.dataset.id;top.style.transition='transform .7s var(--e),opacity .7s';top.style.transform=`translate(${dir*600}px,-40px) rotate(${dir*24}deg)`;top.style.opacity=0;
 if(dir>0&&!D.isSaved(id)){D.toggle(id);saved++}swl.textContent=dir>0?`Saved ${D.get(id).name}. ${saved} on your shortlist.`:`Passed on ${D.get(id).name}.`;
 setTimeout(()=>{order.shift();if(!order.length){stack.innerHTML='<div class="sc" style="display:grid;place-items:center;cursor:default;background:#fff"><div style="text-align:center;padding:30px;color:var(--ink)"><h3>That’s everything.</h3><p class="lead" style="margin:10px auto 18px">Open the heart at the top to see your shortlist.</p><button class="btn" id="again">Start again</button></div></div>';$('#again').onclick=reset}else build()},420)};
const reset=()=>{order=[...deck];saved=0;swl.textContent='';build()};
$('#yes').onclick=()=>fling(1);$('#no').onclick=()=>fling(-1);$('#undo').onclick=reset;
let dg=null;stack.addEventListener('pointerdown',e=>{const top=stack.lastElementChild;if(!top||!top.dataset.id||e.target!==top&&!top.contains(e.target))return;dg={x:e.clientX,y:e.clientY,el:top};top.setPointerCapture(e.pointerId);top.style.transition='none'});
stack.addEventListener('pointermove',e=>{if(!dg)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.dx=dx;dg.el.style.transform=`translate(${dx}px,${dy*.3}px) rotate(${dx/18}deg)`;dg.el.querySelector('.st.y').style.opacity=clamp(dx/110,0,1);dg.el.querySelector('.st.n').style.opacity=clamp(-dx/110,0,1)});
stack.addEventListener('pointerup',()=>{if(!dg)return;const dx=dg.dx||0,el=dg.el;dg=null;if(Math.abs(dx)>110)fling(Math.sign(dx));else{el.style.transition='transform .6s var(--e)';lay();el.querySelectorAll('.st').forEach(s=>s.style.opacity=0)}});
build();
/* ---------- home of the week with a live countdown to the next pick ---------- */
const W=D.props.find(p=>p.week);
$('#pwc').innerHTML=`<div class="eyebrow">Picked this Monday</div><h3>${W.name}</h3><div class="mut">${W.loc}, ${W.country}</div><div class="pr">${D.eur(W.price)}</div><ul><li><b>${W.beds}</b>Bedrooms</li><li><b>${W.baths}</b>Bathrooms</li><li><b>${W.size.toLocaleString('en-US')} m²</b>Interior</li><li><b>${(W.plot/10000).toFixed(1)} ha</b>Land</li></ul><div style="display:flex;gap:6px;flex-wrap:wrap">${W.tags.map(t=>`<span style="font-size:12px;padding:6px 10px;border-radius:8px;background:var(--bg)">${t}</span>`).join('')}</div><div style="display:flex;gap:10px;margin-top:auto"><a class="btn" style="flex:1" href="property.html?id=${W.id}">Explore the home</a><button class="heart" data-save="${W.id}" style="position:static;background:var(--bg);color:var(--ink);border-color:var(--line);width:48px;height:48px">${D.HEART}</button></div>`;
const pwg=$('#pwg');pwg.innerHTML=W.img.map((s,i)=>`<img src="${s}" alt="${W.name}, photo ${i+1}" class="${i?'':'on'}" loading="lazy">`).join('')+`<div class="dots">${W.img.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div><div class="nv"><button aria-label="Previous" id="pwp">←</button><button aria-label="Next" id="pwn">→</button></div>`;
let pi=0,pt;const pset=i=>{pi=(i+W.img.length)%W.img.length;$$('#pwg img').forEach((im,j)=>im.classList.toggle('on',j===pi));$$('#pwg .dots i').forEach((d,j)=>{d.classList.remove('on');if(j===pi){void d.offsetWidth;d.classList.add('on')}});clearTimeout(pt);pt=setTimeout(()=>pset(pi+1),5000)};
$('#pwp').onclick=()=>pset(pi-1);$('#pwn').onclick=()=>pset(pi+1);pt=setTimeout(()=>pset(1),5000);
const cd=()=>{const n=new Date(),t=new Date(n);t.setHours(0,0,0,0);t.setDate(t.getDate()+((8-t.getDay())%7||7));let s=Math.floor((t-n)/1000);const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60,p=v=>String(v).padStart(2,'0');$('#cd').innerHTML=`Next pick in <b>${d}d</b><b>${p(h)}h</b><b>${p(m)}m</b><b>${p(sec)}s</b>`};cd();setInterval(cd,1000);
D.count($('.dark'));
/* ---------- hotspots ---------- */
const hs=$('#hs'),tip=$('#tip');D.hotspots.forEach((h,i)=>{const b=document.createElement('button');b.className='hp';b.style.left=h[0]+'%';b.style.top=h[1]+'%';b.textContent='+';b.setAttribute('aria-label',h[2]);b.dataset.i=i;hs.appendChild(b)});
const show=i=>{const h=D.hotspots[i],b=hs.querySelectorAll('.hp')[i];hs.querySelectorAll('.hp').forEach(x=>x.classList.toggle('on',x===b));tip.innerHTML=`<b>${h[2]}</b><span>${h[3]}</span>`;const W=hs.clientWidth,x=h[0]/100*W,y=h[1]/100*hs.clientHeight;tip.style.left=clamp(x+24,8,W-tip.offsetWidth-8)+'px';tip.style.top=clamp(y-30,8,hs.clientHeight-tip.offsetHeight-8)+'px';tip.classList.add('on')};
hs.addEventListener('pointerover',e=>{const b=e.target.closest('.hp');if(b)show(+b.dataset.i)});hs.addEventListener('click',e=>{const b=e.target.closest('.hp');if(b)show(+b.dataset.i)});
let hi=0,ht=setInterval(()=>{if(hs.matches(':hover'))return;const r=hs.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)show(hi++%D.hotspots.length)},2600);
/* ---------- dotted map of the coasts ---------- */
const L=[[[-9.3,43.2],[-8,43.7],[-1.8,43.4],[-1.5,46],[7,46],[13,46],[13.7,45.6],[15,44.5],[17,43],[19.4,41.8],[19.4,40.3],[20.2,39.6],[21.1,38.3],[21.7,36.8],[22.5,36.4],[23.2,37.4],[23.2,38.2],[24,38.2],[22.9,39.4],[23.4,40.2],[24.4,40.9],[26,40.8],[26.2,41.7],[28,41.6],[28,46],[13.6,46],[12.4,44.2],[13.6,43.5],[14.8,42],[16.2,41.4],[18.5,40.1],[17,39],[16.6,38.4],[15.6,38],[15.8,39.6],[14.9,40.3],[13.7,41.2],[12.4,41.6],[11,42.6],[10.1,43.9],[8.8,44.4],[7.5,43.8],[6.6,43.1],[5,43.3],[4,43.5],[3.2,43.1],[3.2,41.9],[0.9,41],[0,39.9],[-0.3,39.4],[0.2,38.7],[-0.7,37.6],[-2.1,36.7],[-4.4,36.7],[-5.6,36],[-6.4,36.8],[-7.4,37.2],[-8.9,37],[-8.8,38.7],[-9.5,38.8],[-8.7,40.6],[-8.9,42]],
 [[-11,30],[-9.6,30.4],[-9.8,32],[-6.8,34],[-5.9,35.8],[-2,35.1],[1,36.5],[5,36.8],[9.8,37.3],[11,36.9],[10.3,35],[11.2,33.2],[15.2,32.3],[19.9,30.9],[20,32.2],[23,32.6],[25,31.7],[28,31],[28,30]],
 [[2.3,39.6],[3,39.95],[3.5,39.7],[3.2,39.3],[2.6,39.4]],[[1.2,38.9],[1.6,39.1],[1.6,38.85],[1.3,38.8]],[[8.6,41.4],[9.6,41.4],[9.5,43],[8.6,42.4]],[[8.2,39],[9.8,39.1],[9.8,41.2],[8.2,40.9]],[[12.4,38],[15.6,38.3],[15.1,36.7],[12.4,37.6]],[[23.5,35.3],[26.3,35.2],[26,35],[23.6,35.1]],[[26.2,40],[26.2,38.3],[27.2,37],[28,36.7],[28,41]],[[25,37],[25.3,37.2],[25.3,36.9]]];
const inP=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c};
const X0=-11,X1=28,Y0=30,Y1=46.5,VW=1200,VH=Math.round(VW*(Y1-Y0)/(X1-X0)*1.25),px=lon=>(lon-X0)/(X1-X0)*VW,py=lat=>(Y1-lat)/(Y1-Y0)*VH;
let dots='';for(let lat=Y0+.2;lat<Y1;lat+=.42)for(let lon=X0+.2;lon<X1;lon+=.36){if(L.some(p=>inP(lon,lat,p)))dots+=`<circle class="dot" cx="${px(lon).toFixed(1)}" cy="${py(lat).toFixed(1)}" r="3"/>`}
const pins=D.props.map((p,i)=>`<g class="pin" data-id="${p.id}" transform="translate(${px(p.lon).toFixed(1)},${py(p.lat).toFixed(1)})"><circle class="r" r="10"/><circle class="c" r="7"/><text x="13" y="4">${p.loc.split(',')[0]}</text></g>`).join('');
$('#map').innerHTML=`<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Map of homes">${dots}${pins}</svg><a class="mcard" id="mcard"></a>`;
const mc=$('#mcard');$('#map').addEventListener('pointerover',e=>{const g=e.target.closest('.pin');if(!g)return;const p=D.get(g.dataset.id),r=$('#map').getBoundingClientRect(),b=g.getBoundingClientRect();mc.href=`property.html?id=${p.id}`;mc.innerHTML=`<img src="${p.img[0]}" alt=""><div><b>${p.name}</b><small>${p.loc} · ${D.short(p.price)}</small></div>`;mc.style.left=clamp(b.left-r.left-120,10,r.width-270)+'px';mc.style.top=clamp(b.top-r.top-230,10,r.height-240)+'px';mc.classList.add('on')});
$('#map').addEventListener('pointerleave',()=>mc.classList.remove('on'));
$('#map').addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)location.href=`property.html?id=${g.dataset.id}`});
/* ---------- stories and faq ---------- */
$('#stg').innerHTML=D.cases.map((c,i)=>{const p=D.get(c.prop);return `<a class="stc rv d${i%2}" href="story.html?id=${c.id}"><div class="ph"><img src="${c.img}" alt="${p.name}" loading="lazy"><span class="days">Closed in ${c.days} days</span></div><div class="b"><div class="eyebrow">${p.name} · ${p.loc}</div><q>${c.q}</q><div class="who"><div><b>${c.n}</b><span class="mut">${c.r}</span></div><span class="stars">★★★★★</span></div></div></a>`}).join('');
$('#faq').innerHTML=D.faq.map((q,i)=>`<div class="qa${i?'':' on'}"><button aria-expanded="${!i}">${q[0]}<i>+</i></button><div class="an"><div><p>${q[1]}</p></div></div></div>`).join('');
$('#faq').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.parentElement,o=!q.classList.contains('on');$$('#faq .qa').forEach(x=>{x.classList.remove('on');x.querySelector('button').setAttribute('aria-expanded','false')});if(o){q.classList.add('on');b.setAttribute('aria-expanded','true')}};
D.syncSaved();D.reveal();
})();
