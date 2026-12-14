/* Mollo · real coffee beans with physics.
   ML.beans(host,{count,colliders()}) pours photographed beans into a box. They bounce, roll, pile up,
   get pushed by the cursor and can be grabbed and thrown. */
(()=>{
const SPR=[1,2,3,4,5,6,7,8].map(i=>'img/bean'+i+'.webp');
const imgs=SPR.map(s=>{const i=new Image();i.src=s;return i});
/* soft contact shadow, drawn once */
const SH=document.createElement('canvas');SH.width=SH.height=64;{const g=SH.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(43,22,11,.3)');r.addColorStop(.6,'rgba(43,22,11,.12)');r.addColorStop(1,'rgba(43,22,11,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
ML.beans=(host,opt={})=>{
 const cv=document.createElement('canvas');cv.className='beancv';cv.setAttribute('aria-hidden','true');host.appendChild(cv);
 const cx=cv.getContext('2d');let W=0,H=0,dpr=1;
 const mob=innerWidth<700,N=opt.count||(mob?22:40),S=mob?.78:1;
 const B=[];
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=host.clientWidth;H=host.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px'};
 size();addEventListener('resize',size);
 const spawn=i=>{const len=(56+Math.random()*22)*S;return {x:W*(.12+Math.random()*.76),y:-60-i*22-Math.random()*80,vx:(Math.random()-.5)*120,vy:Math.random()*80,a:Math.random()*6.28,w:(Math.random()-.5)*1.2,r:len*.42,len,k:i%SPR.length,held:false}};
 for(let i=0;i<N;i++)B.push(spawn(i));
 /* cursor: moving through the pile pushes beans, pressing on one picks it up */
 let mx=-999,my=-999,pvx=0,pvy=0,lt=0,grab=null;
 const rel=e=>{const r=host.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 host.addEventListener('pointermove',e=>{const [x,y]=rel(e),now=performance.now(),dt=Math.max(8,now-lt)/1000;pvx=(x-mx)/dt;pvy=(y-my)/dt;if(Math.abs(pvx)>4000||mx<-900){pvx=pvy=0}mx=x;my=y;lt=now});
 host.addEventListener('pointerleave',()=>{mx=my=-999});
 host.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,canvas#lat,.stk'))return;const [x,y]=rel(e);let best=null,bd=1e9;for(const b of B){const d=Math.hypot(b.x-x,b.y-y);if(d<b.r*1.6&&d<bd){bd=d;best=b}}if(best){grab=best;best.held=true;host.classList.add('grabbing')}});
 addEventListener('pointerup',()=>{if(grab){grab.vx=Math.max(-2400,Math.min(2400,pvx));grab.vy=Math.max(-2400,Math.min(2400,pvy));grab.w=Math.max(-3,Math.min(3,pvx/900));grab.held=false;grab=null;host.classList.remove('grabbing')}});
 let last=performance.now(),inView=true,shake=0;
 new IntersectionObserver(e=>inView=e[0].isIntersecting).observe(host);
 ML.beanShake=v=>{shake=Math.min(1,shake+v)};
 const G=1500,REST=.18,FR=.86;
 /* beans settle lying flat, long side down, instead of spinning */
 const flat=a=>{const t=Math.round((a-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;return t-a};
 function step(dt){const cols=opt.colliders?opt.colliders():[];
  for(const b of B){if(b.held){const nx=mx,ny=my;b.vx=(nx-b.x)/dt;b.vy=(ny-b.y)/dt;b.x=nx;b.y=ny;b.w*=.9;continue}
   b.vy+=G*dt;if(shake>0){b.vy-=Math.random()*shake*900;b.vx+=(Math.random()-.5)*shake*600}
   /* cursor push */
   const dx=b.x-mx,dy=b.y-my,d=Math.hypot(dx,dy),R=60*S;if(d<R&&d>0){const f=(1-d/R);b.vx+=dx/d*f*900*dt*60*.05+pvx*f*.04;b.vy+=dy/d*f*900*dt*60*.05+pvy*f*.04;b.w+=(Math.random()-.5)*f*.5}
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;b.vx*=.998;b.w*=.955;b.w=Math.max(-4,Math.min(4,b.w))}
  shake*=.9;
  for(const b of B){if(!b.held&&Math.hypot(b.vx,b.vy)<60)b.w+=flat(b.a)*.12}
  for(let it=0;it<3;it++){
   for(let i=0;i<B.length;i++){const p=B[i];
    for(let j=i+1;j<B.length;j++){const q=B[j],dx=q.x-p.x,dy=q.y-p.y,rr=p.r+q.r;if(Math.abs(dx)>rr||Math.abs(dy)>rr)continue;const d=Math.hypot(dx,dy)||.01;if(d>=rr)continue;
     const nx=dx/d,ny=dy/d,ov=(rr-d)/2;if(!p.held){p.x-=nx*ov;p.y-=ny*ov}if(!q.held){q.x+=nx*ov;q.y+=ny*ov}
     const rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(rv<0){const im=-(1+REST)*rv/2;if(!p.held){p.vx-=im*nx;p.vy-=im*ny}if(!q.held){q.vx+=im*nx;q.vy+=im*ny}
      const tv=(q.vx-p.vx)*-ny+(q.vy-p.vy)*nx;p.w+=tv*.0012;q.w-=tv*.0012}}
    /* walls and floor */
    if(p.x<p.r){p.x=p.r;p.vx=Math.abs(p.vx)*REST}if(p.x>W-p.r){p.x=W-p.r;p.vx=-Math.abs(p.vx)*REST}
    if(p.y>H-p.r){p.y=H-p.r;if(p.vy>0)p.vy=-p.vy*REST;p.vx*=FR;p.w=p.w*.85+(p.vx/p.r)*.06;if(Math.abs(p.vy)<80)p.w+=flat(p.a)*.35}
    /* page shapes the beans land on: rectangles and circles */
    for(const c of cols){if(c.t==='c'){const dx=p.x-c.x,dy=p.y-c.y,d=Math.hypot(dx,dy),rr=c.r+p.r;if(d<rr&&d>0){const nx=dx/d,ny=dy/d;p.x=c.x+nx*rr;p.y=c.y+ny*rr;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=(1+REST)*vn*nx;p.vy-=(1+REST)*vn*ny;p.vx*=FR;p.w+=(p.vx*-ny+p.vy*nx)/p.r*.03}}}
     else{const qx=Math.max(c.x,Math.min(p.x,c.x+c.w)),qy=Math.max(c.y,Math.min(p.y,c.y+c.h)),dx=p.x-qx,dy=p.y-qy,d=Math.hypot(dx,dy);
      if(d<p.r){if(d>0){const nx=dx/d,ny=dy/d;p.x=qx+nx*p.r;p.y=qy+ny*p.r;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=(1+REST)*vn*nx;p.vy-=(1+REST)*vn*ny;p.vx*=FR;p.w=p.w*.85+(p.vx/p.r)*.06;if(Math.abs(p.vy)<80)p.w+=flat(p.a)*.35}}
       else{p.y=c.y-p.r;p.vy=Math.min(0,p.vy)}}}}}}}
 function draw(){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  for(const b of B){const im=imgs[b.k];if(!im.complete||!im.naturalWidth)continue;const h=b.len,w=h*im.naturalWidth/im.naturalHeight;
   cx.save();cx.translate(b.x+3,b.y+6);cx.rotate(b.a);cx.drawImage(SH,-w*.62,-h*.62,w*1.24,h*1.24);cx.restore();
   cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);if(b.held)cx.scale(1.12,1.12);cx.drawImage(im,-w/2,-h/2,w,h);cx.restore()}}
 (function loop(now){requestAnimationFrame(loop);if(!inView){last=now;return}let dt=Math.min(.06,(now-last)/1000);last=now;const sub=Math.max(2,Math.ceil(dt/.009));for(let s=0;s<sub;s++)step(dt/sub);draw()})(last);
 return {refill(){B.forEach((b,i)=>Object.assign(b,spawn(i)))}};
};
})();
