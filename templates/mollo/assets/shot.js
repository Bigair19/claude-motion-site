/* Mollo · pull your own espresso shot.
   Hold the button (or the space bar): two streams run from the portafilter into the cup, the crema rises,
   and the timer tells you whether you pulled it short, perfect or burnt. Time runs 3× faster than real life. */
ML.shot=root=>{
 const $=s=>root.querySelector(s),cv=$('canvas'),cx=cv.getContext('2d'),ph=$('.shotph');
 /* positions inside the photo, as fractions of its width and height */
 const P={l:[.389,.392],r:[.646,.405],cup:[.514,.578,.19,.034],floor:.6};
 let W=0,H=0,dpr=1,on=false,t=0,flow=0,lvl=0,done=false,drips=[],rafOn=false,lastT=0;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=ph.clientWidth;H=ph.clientHeight;cv.width=W*dpr;cv.height=H*dpr};size();addEventListener('resize',size);
 const timer=$('.tm b'),gram=$('.tm small'),gauge=$('#gnd'),verdict=$('.vd'),btn=$('.pull');
 const fmt=s=>s.toFixed(1).padStart(4,'0');
 const VERD=[[0,'Ready when you are','Hold the button to start the pump.'],[.1,'Too short','Sour and thin. That shot ran away from you.'],[20,'Almost there','A little bright. Give it a few more seconds.'],[25,'Perfect shot','Sweet, syrupy, balanced. You could work here.'],[31.5,'A bit long','Starting to taste bitter. Ease off sooner.'],[40,'Burnt','Very bitter. Even we would not serve that one.']];
 const judge=s=>{let v=VERD[0];for(const x of VERD)if(s>=x[0])v=x;return v};
 function start(e){if(e){e.preventDefault()}if(done)reset();on=true;btn.classList.add('on');root.classList.add('brewing');if(!rafOn){rafOn=true;lastT=performance.now();requestAnimationFrame(loop)}}
 function stop(){if(!on)return;on=false;btn.classList.remove('on');root.classList.remove('brewing');if(t>.1){done=true;const v=judge(t);verdict.innerHTML=`<b>${v[1]}</b><span>${v[2]}</span>`;root.classList.toggle('perfect',v[1]==='Perfect shot');btn.querySelector('span').textContent='Pull another'}}
 function reset(){t=0;lvl=0;done=false;drips=[];root.classList.remove('perfect');verdict.innerHTML='<b>Ready when you are</b><span>Hold the button to start the pump.</span>';btn.querySelector('span').textContent='Hold to brew'}
 btn.addEventListener('pointerdown',start);btn.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pointerup',stop);btn.addEventListener('pointercancel',stop);
 btn.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)start(e)});btn.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')stop()});
 /* one stream: a wobbling ribbon that thins at the top and darkens to tiger-striped crema near the cup */
 function stream(x0,y0,x1,y1,w,ph2){const n=26;cx.beginPath();for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u*u+Math.sin(u*9+ph2)*1.2*u,y=y0+(y1-y0)*u;i?cx.lineTo(x-w*(.62-u*.22),y):cx.moveTo(x-w*.62,y)}
  for(let i=n;i>=0;i--){const u=i/n,x=x0+(x1-x0)*u*u+Math.sin(u*9+ph2)*1.2*u,y=y0+(y1-y0)*u;cx.lineTo(x+w*(.62-u*.22),y)}cx.closePath();
  const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(58,26,10,.95)');g.addColorStop(.5,'rgba(120,58,20,.95)');g.addColorStop(1,'rgba(176,98,40,.92)');cx.fillStyle=g;cx.fill();
  cx.globalAlpha=.35;cx.strokeStyle='#e0a060';cx.lineWidth=1;cx.beginPath();for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u*u+Math.sin(u*9+ph2)*1.2*u,y=y0+(y1-y0)*u;i?cx.lineTo(x+w*.15,y):cx.moveTo(x+w*.15,y)}cx.stroke();cx.globalAlpha=1}
 function loop(now){const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
  if(on){t+=dt*(window.SHOT_SPEED||3);flow=Math.min(1,flow+dt*2.4)}else flow=Math.max(0,flow-dt*3);
  /* the cup fills with the shot: about 36 g in 27 s */
  if(flow>0)lvl=Math.min(1.15,lvl+flow*dt*(window.SHOT_SPEED||3)/27);
  timer.textContent=fmt(t);gram.textContent=Math.round(Math.min(t,45)*1.35)+' g out';
  gauge.style.transform=`rotate(${Math.min(45,t)/45*270-135}deg)`;
  if(on){const v=judge(t);verdict.innerHTML=`<b>${t<20?'Pulling…':v[1]}</b><span>${t<20?'Watch the timer. Let go between 25 and 31 seconds.':v[2]}</span>`}
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  const [ccx,ccy,crx,cry]=P.cup,X=ccx*W,Y=ccy*H,RX=crx*W,RY=cry*H;
  /* coffee surface inside the cup mouth: starts small and deep, grows to the brim */
  if(lvl>0){const k=Math.min(1,lvl),sx=RX*(.72+.24*k),sy=RY*(.55+.4*k),sy0=Y+RY*.9*(1-k);
   cx.save();cx.beginPath();cx.ellipse(X,Y,RX*.97,RY*.95,0,0,7);cx.clip();
   const g=cx.createRadialGradient(X-sx*.2,sy0-sy*.3,2,X,sy0,sx);g.addColorStop(0,'#d9944e');g.addColorStop(.55,'#a35a22');g.addColorStop(1,'#4b2009');cx.fillStyle=g;cx.beginPath();cx.ellipse(X,sy0,sx,sy,0,0,7);cx.fill();
   /* crema speckles */
   cx.globalAlpha=.25*k;cx.fillStyle='#f2c38a';for(let i=0;i<24;i++){const a=i*2.4,r=(i%5)/5*sx*.8;cx.beginPath();cx.arc(X+Math.cos(a)*r,sy0+Math.sin(a)*r*sy/sx,1.4,0,7);cx.fill()}cx.globalAlpha=1;cx.restore()}
  if(flow>0){const k=lvl>0?Math.min(1,lvl):0,sy0=Y+RY*.9*(1-k);const w=(2.6+flow*3.4)*(W/380);
   stream(P.l[0]*W,P.l[1]*H,P.l[0]*W+RX*.12,sy0,w,now/90);stream(P.r[0]*W,P.r[1]*H,P.r[0]*W-RX*.12,sy0,w,now/80+2);
   if(Math.random()<flow*.5)drips.push({x:X+(Math.random()-.5)*RX*.4,y:sy0,v:0,r:1+Math.random()*1.5})}
  drips=drips.filter(d=>{d.r-=.04;cx.fillStyle='rgba(120,58,20,.5)';cx.beginPath();cx.arc(d.x,d.y,Math.max(0,d.r)*2,0,7);cx.fill();return d.r>0});
  if(on||flow>0||drips.length)requestAnimationFrame(loop);else rafOn=false}
 reset();
};
