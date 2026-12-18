/* Zinnia · page behaviour. Products and copy live in assets/data.js */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=window.Z,P=D.products,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));const money=n=>'$'+n.toLocaleString('en-US');
let VW=innerWidth,VH=innerHeight,coarse=matchMedia('(pointer: coarse)').matches;

let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.1,wheelMultiplier:1,smoothWheel:true,syncTouch:false});const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-60}):t.scrollIntoView({behavior:'smooth'})}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});
$$('.blurin').forEach(h=>{h.querySelectorAll('span').forEach((s,i)=>s.style.transitionDelay=(i*.09)+'s');io.observe(h)});

/* ---------- bag with flying scoop ---------- */
const bag=$('#bag'),bagB=$('#bag b'),fly=$('#fly');let items=0;
function addToBag(n=1,from){items+=n;const b=bag.getBoundingClientRect();
 if(from&&!reduce){const f=from.getBoundingClientRect();const sx=f.left+f.width/2,sy=f.top+f.height/2,ex=b.left+b.width-20,ey=b.top+b.height/2;
  fly.animate([{transform:`translate(${sx}px,${sy}px) scale(1)`,opacity:1},{transform:`translate(${(sx+ex)/2}px,${Math.min(sy,ey)-120}px) scale(1.4)`,opacity:1,offset:.5},{transform:`translate(${ex}px,${ey}px) scale(.5)`,opacity:.9}],{duration:700,easing:'cubic-bezier(.45,0,.55,1)'}).onfinish=()=>bump()}else bump()}
function bump(){bagB.textContent=items;bag.classList.remove('bump');void bag.offsetWidth;bag.classList.add('bump')}

/* ---------- hero: jelly spotlight with an orbit of candy products ---------- */
const l2=$('#l2');l2.innerHTML=[...l2.textContent].map(c=>c===' '?' ':`<i>${c}</i>`).join('');const LT=$$('#l2 i');
const SW=['var(--ink)','var(--acc)','#FF9EC7','#9BD3F2','var(--ink)'];
LT.forEach((l,i)=>l.addEventListener('pointerenter',()=>{if(reduce)return;l.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-18%) scale(1.12,.9)'},{transform:'translateY(4%) scale(.94,1.08)'},{transform:'translateY(0) scale(1)'}],{duration:650,easing:'cubic-bezier(.34,1.56,.64,1)'});l.style.color=SW[(i+Date.now())%SW.length]}));
const orbit=$('#orbit'),blob=$('#blob'),bimgs=[$('#bimg'),$('#bimg2')];let cur=-1,front=0,lastSwap=0,hoverStage=false;
orbit.innerHTML=P.map((p,i)=>`<button class="candy" type="button" style="--c:${p.bg}" aria-label="Show ${p.name} ${p.type}"><img src="${p.img}" alt="" draggable="false"></button>`).join('');
const candies=$$('.candy');
function spotlight(i,t=performance.now()){if(i===cur)return;cur=i;lastSwap=t;const p=P[i];front^=1;const img=bimgs[front],old=bimgs[front^1];
 img.src=p.img;img.alt=`${p.name} ${p.type}`;img.style.zIndex=2;old.style.zIndex=1;img.classList.remove('in');void img.offsetWidth;img.classList.add('in');
 $('#sname').textContent=p.name;$('#stype').textContent=p.type;$('#sprice').textContent=money(p.price);
 const st=$('#sticker');st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop');candies.forEach((c,j)=>c.classList.toggle('on',j===i))}
candies.forEach((c,i)=>c.addEventListener('click',()=>spotlight(i)));
$('#sadd').addEventListener('click',e=>addToBag(1,blob));
const stage=$('#stage');stage.addEventListener('pointerenter',()=>hoverStage=true);stage.addEventListener('pointerleave',()=>hoverStage=false);
spotlight(0);
let ang=0,lt=0,mx=0,my=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/VW-.5;my=e.clientY/VH-.5}},{passive:true});
const hero=$('.hero'),ht=$('.ht');let heroVis=true;new IntersectionObserver(([e])=>heroVis=e.isIntersecting).observe(hero);
function heroFrame(t){const dt=Math.min(50,t-(lt||t));lt=t;if(!heroVis)return;const p=clamp(scrollY/VH);
 if(!reduce&&!hoverStage)ang+=dt*.00022;
 if(!hoverStage&&t-lastSwap>3400)spotlight((cur+1)%P.length,t);
 const R=Math.min(VW*(VW<640?.43:.38),520),ry=R*(VW<640?.4:.27);
 candies.forEach((c,i)=>{const a=ang+i/P.length*Math.PI*2,x=Math.cos(a)*R,y=Math.sin(a)*ry,depth=(Math.sin(a)+1)/2,s=.7+depth*.45;
  c.style.transform=`translate3d(${x.toFixed(1)}px,${(y-p*VH*.15).toFixed(1)}px,0) scale(${s.toFixed(3)})`;c.style.zIndex=depth>.5?7:2;c.style.opacity=(.55+depth*.45).toFixed(2)});
 blob.style.transform=`translate(-50%,-50%) translate3d(${(mx*16).toFixed(1)}px,${(my*12-p*VH*.12).toFixed(1)}px,0) rotate(${(mx*6).toFixed(2)}deg) scale(${(1-p*.12).toFixed(3)})`;
 ht.style.transform=`translate3d(0,${(-p*VH*.18).toFixed(1)}px,0)`}

/* ---------- band ---------- */
const bh=D.band.map(b=>`<span>${b}</span>`).join('');$('#band').innerHTML=bh+bh;

/* ---------- drop grid ---------- */
$('#grid').innerHTML=P.map((p,i)=>`<article class="pc" style="--c:${p.bg}"><div class="im"><img src="${p.img}" alt="${p.name} ${p.type}" loading="lazy"><button class="quick" type="button" aria-label="Add ${p.name} to bag" data-i="${i}">+</button></div><div class="row"><h3>${p.name}</h3><span class="pr">${money(p.price)}</span></div><p class="ty">${p.type}</p><div class="sw">${p.sw.map((c,j)=>`<button type="button" aria-label="Colour ${j+1}" style="background:${c}"${j?'':' class="on"'}></button>`).join('')}</div></article>`).join('');
$$('.quick').forEach(b=>b.addEventListener('click',()=>addToBag(1,b)));
$$('.pc').forEach(pc=>{const im=pc.querySelector('img'),sw=[...pc.querySelectorAll('.sw button')];sw.forEach((b,j)=>b.addEventListener('click',()=>{sw.forEach(x=>x.classList.toggle('on',x===b));im.style.filter=j?`hue-rotate(${j*120}deg) saturate(1.1)`:''}))});

/* ---------- shop the room ---------- */
const rimg=$('#rimg'),lrows=$('#lrows'),ltot=$('#ltot');const picked=new Set();
rimg.insertAdjacentHTML('beforeend',D.room.map((r,i)=>`<button class="rtag" type="button" style="--x:${r.x}%;--y:${r.y}%" data-i="${i}" aria-pressed="false"><i>+</i><span>${r.name} · ${money(r.price)}</span></button>`).join(''));
function renderLook(){const arr=[...picked].map(i=>D.room[i]);lrows.innerHTML=arr.length?arr.map(r=>`<div class="lr"><span>${r.name}</span><b>${money(r.price)}</b></div>`).join(''):'<p class="empty">Your look is empty. Tap a tag.</p>';ltot.textContent=money(arr.reduce((a,r)=>a+r.price,0))}
$$('.rtag').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;picked.has(i)?picked.delete(i):picked.add(i);b.classList.toggle('on',picked.has(i));b.setAttribute('aria-pressed',picked.has(i));renderLook()}));
$('#lookAdd').addEventListener('click',e=>{if(!picked.size){D.room.forEach((r,i)=>picked.add(i));$$('.rtag').forEach(b=>b.classList.add('on'));renderLook()}addToBag(picked.size,e.currentTarget)});

/* ---------- flavours re-theme the shop ---------- */
const root=document.documentElement;
$('#scoops').innerHTML=D.flavours.map((f,i)=>`<button class="scoop${i?'':' on'}" type="button" style="--c:${f.bg}"><i class="ball"></i><span>${f.name}</span></button>`).join('');
$$('.scoop').forEach((s,i)=>s.addEventListener('click',()=>{const f=D.flavours[i];$$('.scoop').forEach(x=>x.classList.toggle('on',x===s));root.style.setProperty('--bg',f.bg);root.style.setProperty('--ink',f.ink);root.style.setProperty('--acc',f.acc);root.style.setProperty('--pop',f.pop);document.querySelector('meta[name=theme-color]').content=f.bg}));

/* ---------- gift card ---------- */
const amt=$('#amt'),amtv=$('#amtv'),cv=$('#cv'),card=$('#card3d'),gs=$('#gstage');
amt.addEventListener('input',()=>{const v='$'+amt.value;amtv.textContent=v;cv.textContent=v;cv.style.transform='scale(1.15)';setTimeout(()=>cv.style.transform='',180)});
gs.addEventListener('pointermove',e=>{const r=gs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateY(${(x*24).toFixed(1)}deg) rotateX(${(-y*18).toFixed(1)}deg)`});
gs.addEventListener('pointerleave',()=>card.style.transform='');
function giftIdle(t){if(coarse&&!reduce)card.style.transform=`rotateY(${(Math.sin(t/1300)*12).toFixed(1)}deg) rotateX(${(Math.cos(t/1700)*6).toFixed(1)}deg)`}

addEventListener('resize',()=>{VW=innerWidth;VH=innerHeight;coarse=matchMedia('(pointer: coarse)').matches});
function loop(t){heroFrame(t);giftIdle(t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
