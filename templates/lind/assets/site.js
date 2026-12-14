(function(){
const D=window.SL,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
const page=document.body.dataset.page;let st={};try{st=JSON.parse(localStorage.getItem('sl_env')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('sl_env',JSON.stringify(st))}catch(e){}};
// environment
const env=document.createElement('div');env.className='env';env.innerHTML=D.envs.map(e=>`<img src="img/${e[0]}.webp" alt="" data-k="${e[0]}" ${e[0]==(st.e||D.envs[0][0])?'':'loading="lazy"'}>`).join('');document.body.prepend(env);
const dim=document.createElement('div');dim.className='dim';document.body.prepend(dim);
const setEnv=k=>{st.e=k;save();$$('img',env).forEach(i=>i.classList.toggle('on',i.dataset.k==k));$$('.envc .th button').forEach(b=>b.classList.toggle('on',b.dataset.k==k))};
// nav
const NAV=[['Work','index.html','home'],['About','about.html','about'],['Contact','contact.html','contact']];
const nav=document.createElement('nav');nav.className='nav gl';nav.setAttribute('aria-label','Main');
nav.innerHTML=`<span class="pill"></span><a class="me" href="index.html">${D.name}</a>${NAV.map(n=>`<a href="${n[1]}" class="${n[2]==page?'on':''}">${n[0]}</a>`).join('')}`;document.body.append(nav);
const pill=$('.pill',nav),movePill=a=>{if(!a){pill.style.width=0;return}pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px'};
const cur=$('a.on',nav);requestAnimationFrame(()=>movePill(cur));$$('a',nav).forEach(a=>{a.addEventListener('mouseenter',()=>{if(!a.classList.contains('me')){movePill(a);$$('a',nav).forEach(x=>x.classList.toggle('on',x==a))}});});nav.addEventListener('mouseleave',()=>{$$('a',nav).forEach(x=>x.classList.toggle('on',x==cur));movePill(cur)});
// env control
const ec=document.createElement('div');ec.className='envc gl';ec.innerHTML=`<div class="th" role="group" aria-label="Environment">${D.envs.map(e=>`<button data-k="${e[0]}" aria-label="${e[1]} environment" title="${e[1]}"><img src="img/${e[0]}_t.webp" alt=""></button>`).join('')}</div><label class="dial">Immersion<input type="range" min="0" max="100" value="${st.i||0}" aria-label="Immersion"></label>`;document.body.append(ec);
$$('.th button',ec).forEach(b=>b.onclick=()=>setEnv(b.dataset.k));setEnv(st.e||D.envs[0][0]);
const dl=$('.dial input',ec);const setI=v=>{st.i=v;save();dl.style.setProperty('--v',v+'%');document.documentElement.style.setProperty('--im',(v/100*.85).toFixed(2));env.style.filter=v>2?`blur(${Math.round(v/100*12)}px)`:'none'};dl.oninput=()=>setI(+dl.value);setI(+(st.i||0));
const ck=document.createElement('div');ck.className='clock gl';document.body.append(ck);const tk=()=>ck.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:D.tz,hour:'2-digit',minute:'2-digit'})+' · '+D.city;tk();setInterval(tk,30000);
// parallax
const fine=matchMedia('(hover:hover)').matches;let tx=0,ty=0,px=0,py=0;
if(fine)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;D.kick&&D.kick()},{passive:true});
D.par=[];let run=false;const loop=()=>{px+=(tx-px)*.08;py+=(ty-py)*.08;const done=Math.abs(tx-px)<.0008&&Math.abs(ty-py)<.0008;if(done){px=tx;py=ty}env.style.transform=`translate3d(${(-px*22).toFixed(1)}px,${(-py*14).toFixed(1)}px,0)`;D.par.forEach(f=>f(px,py));if(done){run=false;return}requestAnimationFrame(loop)};D.kick=()=>{if(!run){run=true;requestAnimationFrame(loop)}};D.kick();
// toast
const t=document.createElement('div');t.className='toast gl';t.setAttribute('role','status');document.body.append(t);let tt;D.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
// page veil
const v=document.createElement('div');v.className='veil';document.body.append(v);
addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey)return;const h=a.getAttribute('href');if(!h||/^(#|mailto|tel|https?:)/.test(h))return;e.preventDefault();v.classList.add('on');$$('.win').forEach(w=>{w.style.opacity=0;w.style.transform='translateZ(-200px) scale(.94)'});setTimeout(()=>location.href=h,420)});
addEventListener('pageshow',()=>v.classList.remove('on'));
// draggable windows by grab bar
D.grab=(win,handle)=>{let dn=false,sx=0,sy=0,ox=0,oy=0,x=0,y=0;handle.addEventListener('pointerdown',e=>{dn=true;sx=e.clientX;sy=e.clientY;ox=x;oy=y;handle.setPointerCapture(e.pointerId);win.style.transition='none'});
 handle.addEventListener('pointermove',e=>{if(!dn)return;x=ox+e.clientX-sx;y=oy+e.clientY-sy;win.style.transform=`translate(${x}px,${y}px) rotateY(${x/innerWidth*18}deg) rotateX(${-y/innerHeight*12}deg)`});
 const up=()=>{if(!dn)return;dn=false;win.style.transition=''};handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',up);
 handle.addEventListener('dblclick',()=>{x=y=0;win.style.transform=''})};
D.parWin=(el,k=1)=>{if(!fine)return;D.par.push((x,y)=>{if(!el.matches(':active')){const m=Math.hypot(x,y);el.style.rotate=m<.001?'none':`${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${(m*6*k).toFixed(2)}deg`}})};
document.body.classList.add('ready');
})();
