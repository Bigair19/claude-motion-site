/* Mollo · landing page */
(()=>{
const D=ML,$=ML.$,$$=ML.$$;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FINE=matchMedia('(pointer:fine)').matches;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/* buttons written as empty shells get their rolling letters and arrow */
$$('.roll[aria-label]:empty').forEach(r=>r.outerHTML=ML.roll(r.getAttribute('aria-label')));
$$('.btn .ic:empty').forEach(i=>i.innerHTML=ML.ARROW);

/* ---------- hero: stir the foam of a real cappuccino ---------- */
const cv=$('#lat'),wrap=$('#cupw');
/* foam circle inside the photo, as fractions of the image */
const FOAM={x:.54,y:.519,rx:.29,ry:.28,r:.29};
const img=new Image();img.src='img/hero.webp';
const N=72;let gl=null,uvB,uvs,base,off,vel,pg,W=0,H=0,dpr=1,ready=false;
function glInit(){gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true});if(!gl)return false;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 u;varying vec2 v;void main(){v=u;gl_Position=vec4(p*2.-1.,0.,1.);gl_Position.y*=-1.;}'));
 gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}'));gl.linkProgram(pg);gl.useProgram(pg);
 const pos=new Float32Array((N+1)*(N+1)*2);base=new Float32Array(pos.length);off=new Float32Array(pos.length);vel=new Float32Array(pos.length);uvs=new Float32Array(pos.length);
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const k=(j*(N+1)+i)*2;pos[k]=i/N;pos[k+1]=j/N;base[k]=i/N;base[k+1]=j/N}
 const idx=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;idx.push(a,b,c,b,d,c)}
 const pb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,pos,gl.STATIC_DRAW);const pl=gl.getAttribLocation(pg,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
 uvB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,uvB);gl.bufferData(gl.ARRAY_BUFFER,base,gl.DYNAMIC_DRAW);const ul=gl.getAttribLocation(pg,'u');gl.enableVertexAttribArray(ul);gl.vertexAttribPointer(ul,2,gl.FLOAT,false,0,0);
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);gl.idxN=idx.length;
 const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true}
function size(){dpr=Math.min(devicePixelRatio||1,2);W=wrap.clientWidth;H=wrap.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(gl)gl.viewport(0,0,cv.width,cv.height)}
let c2=null;
img.onload=()=>{size();if(!glInit()){c2=cv.getContext('2d')}ready=true};addEventListener('resize',size);
/* how strongly the foam at a point can move: full in the middle, none at the rim */
const free=(x,y)=>{const d=Math.hypot((x-FOAM.x)/FOAM.rx,(y-FOAM.y)/FOAM.ry);return d>=1?0:1-Math.pow(d,6)};
let lx=null,ly=null,stirred=false;
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 if(lx!==null&&off){const vx=x-lx,vy=y-ly,sp=Math.hypot(vx,vy);if(sp>0&&sp<.2&&free(x,y)>0){const R=.075;
   for(let k=0;k<off.length;k+=2){const bx=base[k],by=base[k+1],d=Math.hypot(bx-x,by-y);if(d>R*2.2)continue;const f=Math.exp(-(d*d)/(R*R))*free(bx,by);vel[k]+=vx*f*.9;vel[k+1]+=vy*f*.9}
   if(!stirred&&sp>.004){stirred=true;wrap.classList.add('stirred')}}}
 lx=x;ly=y});
cv.addEventListener('pointerleave',()=>{lx=null});
function stir(){if(!ready)return;
 if(gl){for(let k=0;k<off.length;k+=2){const f=free(base[k],base[k+1]);if(!f){uvs[k]=base[k];uvs[k+1]=base[k+1];continue}
   off[k]+=vel[k];off[k+1]+=vel[k+1];vel[k]*=.86;vel[k+1]*=.86;off[k]*=.9965;off[k+1]*=.9965;
   const m=Math.hypot(off[k],off[k+1]),mx=FOAM.r*.55;if(m>mx){off[k]*=mx/m;off[k+1]*=mx/m}
   uvs[k]=base[k]-off[k]*f;uvs[k+1]=base[k+1]-off[k+1]*f}
  gl.bindBuffer(gl.ARRAY_BUFFER,uvB);gl.bufferSubData(gl.ARRAY_BUFFER,0,uvs);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,gl.idxN,gl.UNSIGNED_SHORT,0)}
 else if(c2){c2.clearRect(0,0,cv.width,cv.height);c2.drawImage(img,0,0,cv.width,cv.height)}}

/* ---------- stickers you can peel off and move ---------- */
$$('.stk').forEach(s=>{let x=0,y=0,r=+s.dataset.r,vr=0,tr=r,dn=false,sx=0,sy=0,lx2=0;
 const set=()=>s.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;set();
 s.addEventListener('pointerdown',e=>{dn=true;sx=e.clientX-x;sy=e.clientY-y;lx2=e.clientX;s.setPointerCapture(e.pointerId);s.classList.add('drag');s.style.zIndex=20});
 s.addEventListener('pointermove',e=>{if(!dn)return;x=e.clientX-sx;y=e.clientY-sy;vr+=(e.clientX-lx2)*.15;lx2=e.clientX});
 const up=()=>{dn=false;s.classList.remove('drag')};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
 (function sp(){vr+=(tr-r)*.08;vr*=.82;r+=vr;set();requestAnimationFrame(sp)})()});

/* ---------- real beans pour into the hero ---------- */
const hero=$('#hero');
const hc=()=>{const H=hero.getBoundingClientRect(),o=[];[...hero.querySelectorAll('h1 .hd,h1 .tag,.ctas .btn')].forEach(el=>{const r=el.getBoundingClientRect();o.push({t:'r',x:r.left-H.left,y:r.top-H.top+6,w:r.width,h:r.height-6})});
 const c=wrap.getBoundingClientRect();o.push({t:'c',x:c.left-H.left+c.width*.5,y:c.top-H.top+c.height*.5,r:c.width*.47});return o};
let BN=null;const startBeans=()=>{if(BN)return;BN=ML.beans(hero,{colliders:hc})};
if(document.readyState==='complete')setTimeout(startBeans,500);else addEventListener('load',()=>setTimeout(startBeans,400));
$('#refill').onclick=()=>BN&&BN.refill();
ML.shot($('#shotw'));

/* ---------- ticker ---------- */
const TK=['Roasted this week','Oat milk ok','Baked at 5 am','Order ahead','Slow mornings welcome'];
$('#tick').innerHTML=[...TK,...TK,...TK,...TK].map((t,i)=>`<span>${t}<img src="img/bean${i%8+1}.webp" alt="" style="width:26px;transform:rotate(${i*47%180}deg)"></span>`).join('');

/* ---------- about: beans, glass and badge move with scroll ---------- */
$$('.bean').forEach((b,i)=>b.innerHTML=`<img src="img/${['bean2','bean5','beanblur','bean7'][i%4]}.webp" alt="">`);
const beans=$$('.bean'),ab=$('#about'),glass=$('#glass'),badge=$('#badge svg');let lastY=scrollY,bv=0,brot=0;

/* ---------- mood dial ---------- */
const MO=D.moods,dial=$('#dial'),knob=$('#knob'),arc=$('#arc'),rec=$('#rec');const CX=260,CY=300,R=220,AL=Math.PI*R;
$('#lbls').innerHTML=MO.map((m,i)=>{const a=Math.PI-(i/(MO.length-1))*Math.PI,x=CX+Math.cos(a)*(R-92),y=CY-Math.sin(a)*(R-92)+10;return `<text class="lbl" data-i="${i}" x="${x}" y="${y}" text-anchor="middle">${m[0]}</text>`}).join('');
let ang=Math.PI*.75,tgt=ang,mi=-1,ddn=false;
function setMood(i){if(i===mi)return;mi=i;$$('.lbl').forEach((l,k)=>l.classList.toggle('on',k===i));const m=D.menu.find(x=>x.id===MO[i][1]);
 const draw=()=>{rec.innerHTML=`<img src="${m.img}" alt="${m.n}"><div><span class="lab">Feeling ${MO[i][0].toLowerCase()}?</span><h3 class="tx">${m.n}</h3><p>${MO[i][2]}</p><div class="pr">${ML.money(m.sz[0][1])}</div><button class="btn sm" id="recadd">${ML.roll('Add to order')}<span class="ic">${ML.ARROW}</span></button></div>`;$('#recadd').onclick=()=>ML.add(m,0,rec.querySelector('img'));rec.classList.remove('sw')};
 if(rec.innerHTML){rec.classList.add('sw');setTimeout(draw,260)}else draw()}
const pa=e=>{const r=dial.querySelector('svg').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*520,y=(e.clientY-r.top)/r.height*320;let a=Math.atan2(CY-y,x-CX);if(a<0)a=x<CX?Math.PI:0;return cl(a,0,Math.PI)};
dial.addEventListener('pointerdown',e=>{ddn=true;dial.setPointerCapture(e.pointerId);tgt=pa(e)});
dial.addEventListener('pointermove',e=>{if(ddn)tgt=pa(e)});
const dup=()=>{if(!ddn)return;ddn=false;const st=Math.PI/(MO.length-1);tgt=Math.round(tgt/st)*st};dial.addEventListener('pointerup',dup);dial.addEventListener('pointercancel',dup);
$('#lbls').addEventListener('click',e=>{const l=e.target.closest('.lbl');if(l)tgt=Math.PI-(+l.dataset.i/(MO.length-1))*Math.PI});
function dialFrame(){ang+=(tgt-ang)*.18;knob.setAttribute('transform',`translate(${CX+Math.cos(ang)*R},${CY-Math.sin(ang)*R})`);const p=1-ang/Math.PI;arc.setAttribute('stroke-dasharray',`${p*AL} 1000`);setMood(Math.round(p*(MO.length-1)))}

/* ---------- menu on a turning counter ---------- */
const TT=['americano','croissant','iced-latte','oat-latte','cinnamon','matcha','cappuccino','banana','cold-brew','flat-white','cocoa'].map(id=>D.menu.find(m=>m.id===id)).filter(Boolean),stage=$('#stage'),ttp=$('#ttp');
stage.insertAdjacentHTML('beforeend',TT.map(m=>`<div class="it"><img src="${m.img}" alt="${m.n}" loading="lazy"></div>`).join(''));
const its=[...stage.querySelectorAll('.it')],NT=TT.length,STEP=Math.PI*2/NT;let rot=0,rtar=0,rv=0,tdn=false,tlx=0,tmv=0,cur=-1,tsz=0,idle=0;
function choose(i){if(i===cur)return;cur=i;const m=TT[i];ttp.classList.add('chg');tsz=0;setTimeout(()=>{$('#tc').textContent=m.c;$('#tn').textContent=m.n;$('#td').textContent=m.d;
 $('#to').innerHTML=m.sz.length>1?m.sz.map((z,k)=>`<button class="${k?'':'on'}">${z[0]}</button>`).join(''):'';$('#to').style.display=m.sz.length>1?'flex':'none';$('#tp').textContent=ML.money(m.sz[0][1]);ttp.classList.remove('chg')},220)}
$('#to').onclick=e=>{const b=e.target.closest('button');if(!b)return;tsz=[...$('#to').children].indexOf(b);[...$('#to').children].forEach(x=>x.classList.toggle('on',x===b));$('#tp').textContent=ML.money(TT[cur].sz[tsz][1])};
$('#ta').innerHTML=ML.roll('Add to order')+`<span class="ic">${ML.ARROW}</span>`;$('#ta').onclick=()=>ML.add(TT[cur],tsz,its[cur].querySelector('img'));
stage.addEventListener('pointerdown',e=>{tdn=true;tlx=e.clientX;tmv=0;rv=0;stage.setPointerCapture(e.pointerId);stage.classList.add('drag')});
stage.addEventListener('pointermove',e=>{if(!tdn)return;const dx=e.clientX-tlx;tlx=e.clientX;tmv+=Math.abs(dx);rot+=dx*.006;rtar=rot;rv=dx*.006});
const tup=e=>{if(!tdn)return;tdn=false;stage.classList.remove('drag');rtar=Math.round((rot+rv*8)/STEP)*STEP;idle=performance.now()};stage.addEventListener('pointerup',tup);stage.addEventListener('pointercancel',tup);
its.forEach((it,i)=>it.addEventListener('click',()=>{if(tmv>6)return;let d=(-i*STEP)-rtar;d=Math.atan2(Math.sin(d),Math.cos(d));rtar+=d;idle=performance.now()}));
$('#tl').onclick=()=>{rtar=Math.round(rtar/STEP)*STEP+STEP;idle=performance.now()};$('#tr').onclick=()=>{rtar=Math.round(rtar/STEP)*STEP-STEP;idle=performance.now()};
function ttFrame(now){if(!tdn){if(now-idle>5000&&!RM){rtar-=STEP;idle=now}rot+=(rtar-rot)*.08}
 const M=innerWidth<760,R=Math.min(stage.clientWidth*(M?.5:.42),470);let best=0,bz=-9;
 its.forEach((it,i)=>{const a=i*STEP+rot,x=Math.sin(a)*R,z=Math.cos(a),y=-(1-z)*(M?30:44),q=(z+1)/2,s=M?.25+.75*q**6:.5+.5*q;it.style.opacity=M?Math.max(0,Math.min(1,(z-.3)*2.6)).toFixed(2):'';it.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`;it.style.zIndex=Math.round(z*100)+100;it.style.filter=`brightness(${(.75+.25*(z+1)/2).toFixed(2)}) blur(${((1-z)*1.2).toFixed(2)}px)`;if(z>bz){bz=z;best=i}});
 choose(best)}
/* ---------- stamped words ---------- */
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();$$('.wd').forEach((w,i)=>setTimeout(()=>w.classList.add('in'),i*320))},{rootMargin:'0px 0px -20% 0px'}).observe($('#words'));

/* ---------- photo stack ---------- */
const PH=[['img/p1.webp','Window seats, 8 am'],['img/p2.webp','The morning pour'],['img/p3.webp','Out of the oven'],['img/p4.webp','Sunday regulars']];
const stack=$('#stack');stack.insertAdjacentHTML('afterbegin',PH.map((p,i)=>`<figure class="pol" style="--r:${[-6,4,-2,7][i]}deg;z-index:${PH.length-i}"><img src="${p[0]}" alt="${p[1]}" loading="lazy"><span>${p[1]}</span></figure>`).join(''));
let order=$$('.pol');stack.onclick=()=>{const top=order[0];top.classList.add('out');setTimeout(()=>{order.push(order.shift());order.forEach((p,i)=>p.style.zIndex=order.length-i);top.classList.remove('out')},380)};

/* ---------- punch card ---------- */
const CUP='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const holes=$('#holes');holes.innerHTML=Array.from({length:10},(_,i)=>i<9?`<button class="hole" aria-label="Stamp ${i+1}">${CUP}</button>`:`<button class="hole free" aria-label="Free cup">Free</button>`).join('');
const hs=[...holes.children];
holes.onclick=e=>{const h=e.target.closest('.hole');if(!h)return;const n=hs.filter(x=>x.classList.contains('p')).length;
 if(h.classList.contains('free')){if(n<9){$('#pmsg').textContent=`${9-n} more stamp${9-n>1?'s':''} until the free one.`;return}
  if(h.classList.contains('p')){hs.forEach(x=>x.classList.remove('p'));$('#pmsg').textContent='Fresh card. Go again!';return}
  h.classList.add('p');$('#pmsg').textContent='Your next cup is on us. Show this at the counter.';confetti(h);return}
 const next=hs[n];if(n<9){next.classList.add('p');$('#pmsg').textContent=n+1<9?`${n+1} of 9 stamps`:'Card full. Tap FREE!'}};
function confetti(from){const p=$('.punch'),r=p.getBoundingClientRect(),f=from.getBoundingClientRect();
 for(let i=0;i<26;i++){const c=document.createElement('span');c.className='conf';c.innerHTML=`<img src="img/bean${i%8+1}.webp" alt="" style="width:100%">`;p.appendChild(c);let x=f.left-r.left+f.width/2,y=f.top-r.top+f.height/2,vx=(Math.random()-.5)*14,vy=-8-Math.random()*10,rot=Math.random()*360,vr=(Math.random()-.5)*30,t=0;
  (function fr(){t++;vy+=.55;x+=vx;y+=vy;rot+=vr;c.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`;c.style.opacity=Math.max(0,1-t/90);if(t<90)requestAnimationFrame(fr);else c.remove()})()}}

/* ---------- receipt printer ---------- */
const RV=D.reviews,paper=$('#paper');let ri=0,typing=null;
function print(i){ri=(i+RV.length)%RV.length;const r=RV[ri];clearInterval(typing);
 paper.style.transition='none';paper.style.transform='translateY(-102%)';
 paper.innerHTML=`<div class="c">${D.brand}</div><div class="m">${new Date().toLocaleDateString('en-GB')} · Table ${3+ri*2} · Guest review</div><div class="ln"><span>${r.item}</span><span>$${r.total}</span></div><q id="rq"></q><div class="who">${r.n}<span>${r.w}</span></div><div class="ln" style="margin-top:14px"><span>Rating</span><span>★★★★★</span></div><div class="bc"></div>`;
 void paper.offsetWidth;paper.style.transition='transform 1.8s steps(14)';paper.style.transform='translateY(0)';
 const q=$('#rq'),txt='“'+r.q+'”';let k=0;setTimeout(()=>{typing=setInterval(()=>{q.textContent=txt.slice(0,++k);if(k>=txt.length)clearInterval(typing)},RM?0:18)},900)}
$('#rnx').onclick=()=>print(ri+1);$('#rpv').onclick=()=>print(ri-1);
let printed=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!printed){printed=true;print(0)}},{rootMargin:'0px 0px -25% 0px'}).observe($('.printer'));

/* ---------- journal, faq, cafés ---------- */
$('#bgrid').innerHTML=D.posts.map((p,i)=>`<a class="bc2 rv d${i%3}" href="post.html?id=${p.id}"><div class="im"><img src="${p.img}" alt="" loading="lazy"></div><span class="ring"></span><div class="mt"><span>${p.c}</span><span>${p.d}</span></div><h3 class="tx">${p.t}</h3></a>`).join('');
$('#faq').innerHTML=D.faq.map((q,i)=>`<div class="qa rv${i===0?' open':''}"><button aria-expanded="${i===0}">${q[0]}<span class="pl">+</span></button><div class="a"><div><p>${q[1]}</p></div></div></div>`).join('');
$('#faq').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.parentElement,o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
$('#spots').innerHTML=D.spots.map(s=>{const st=ML.status(s);return `<span class="open${st[0]?'':' no'}"><i></i>${s.name.split('/ ')[1]} · ${st[1]}</span>`}).join('');
ML.reveal();

/* ---------- the splash behind the cup drifts with the cursor and the scroll ---------- */
const spl=$('#splash');let smx=0,smy=0,stx=0,sty=0;addEventListener('pointermove',e=>{stx=e.clientX/innerWidth-.5;sty=e.clientY/innerHeight-.5},{passive:true});
function splashFrame(now){if(scrollY>innerHeight*1.2)return;smx+=(stx-smx)*.05;smy+=(sty-smy)*.05;const t=now/1000;spl.style.transform=`translate(${(-smx*34).toFixed(1)}px,${(-smy*24+Math.sin(t*.8)*9+scrollY*.12).toFixed(1)}px) rotate(${(Math.sin(t*.5)*1.4+smx*3).toFixed(2)}deg)`}

/* ---------- one loop ---------- */
const fill=$('#fill'),fh=$('#fill .hd');
function loop(){requestAnimationFrame(loop);
 stir();dialFrame();ttFrame(performance.now());if(!RM)splashFrame(performance.now());
 const vh=innerHeight,y=scrollY,dy=y-lastY;lastY=y;bv+=(dy-bv)*.1;
 {const r=ab.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=(vh-r.top)/(vh+r.height);beans.forEach(b=>{const k=+b.dataset.p;b.style.transform=`translateY(${(p-.5)*k*320}px) rotate(${p*k*180}deg)`});
   glass.style.transform=`translateY(${(.5-p)*(innerWidth<640?50:160)}px) rotate(${(p-.5)*-10}deg)`;brot+=1+Math.abs(bv)*.6;badge.style.transform=`rotate(${brot*.4}deg)`}}
 {const r=fill.getBoundingClientRect();const p=cl((vh*.85-r.top)/(r.height*.75));fh.style.setProperty('--f',(p*100).toFixed(1)+'%')}
 if(FINE&&!RM){/* the cup leans a little toward the cursor */}
}
requestAnimationFrame(loop);
})();
