/* ASCII effect · plain-JS port of the Componentry "ascii-effect" component (flow variant).
   Same props, same sampling, dithering, flow drift and mouse ripple. The luminance field is built once per resize
   (the image does not change), and characters are drawn in colour batches, so it stays light on the CPU. */
(()=>{
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const hex=c=>{const m=/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c);return m?[1,2,3].map(i=>parseInt(m[i],16)):null};
const grad=(cols,t)=>{if(cols.length<2)return cols[0]||'#fff';const p=clamp(t)*(cols.length-1),i=Math.min(Math.floor(p),cols.length-2),k=p-i,a=hex(cols[i]),b=hex(cols[i+1]);
 return a&&b?`rgb(${a.map((c,j)=>Math.round(c+(b[j]-c)*k)).join(',')})`:cols[Math.round(p)]};

function AsciiEffect(el,opts){
 const o=Object.assign({variant:'flow',chars:' .:-=+*#%@',fontSize:9,fontFamily:'Arial, Helvetica, sans-serif',fontWeight:400,lineHeight:1,characterSpacing:1,
  brightnessBoost:2.2,contrast:1.1,threshold:.06,posterize:32,dither:'floyd-steinberg',ditherStrength:.8,flowSpeed:.22,flowDirection:0,flowStrength:12,
  flowFrequency:.018,mouseRadius:150,mouseStrength:22,mouseWaveSpeed:1.2,scale:1.15,fit:'cover',colors:['#f4f4f5','#a1a1aa'],backgroundColor:'#07090d',invert:false},opts);
 const cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label',o.alt||'ASCII rendering');cv.style.cssText='display:block;width:100%;height:100%';el.appendChild(cv);
 const ctx=cv.getContext('2d'),sc=document.createElement('canvas'),sx=sc.getContext('2d',{willReadFrequently:true});
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,ptr={x:0,y:0,tx:0,ty:0,active:false};
 const img=new Image();let W=0,H=0,loaded=false,raf=0,visible=true,cw=0,ch=0,cols=0,rows=0,field=null;
 const LV=48,palette=Array.from({length:LV},(_,i)=>grad(o.colors,i/(LV-1))),buckets=Array.from({length:LV},()=>[]);

 const build=()=>{ // luminance field, once per size
  ch=Math.max(4,o.fontSize*Math.max(.5,o.lineHeight));ctx.font=`${o.fontWeight} ${o.fontSize}px ${o.fontFamily}`;
  cw=Math.max(2,ctx.measureText('M').width*Math.max(.5,o.characterSpacing));cols=Math.ceil(W/cw)+2;rows=Math.ceil(H/ch)+2;sc.width=cols;sc.height=rows;
  const s=o.fit==='stretch'?1:(o.fit==='contain'?Math.min(W/img.naturalWidth,H/img.naturalHeight):Math.max(W/img.naturalWidth,H/img.naturalHeight))*Math.max(.1,o.scale);
  const dw=o.fit==='stretch'?cols:img.naturalWidth*s/cw,dh=o.fit==='stretch'?rows:img.naturalHeight*s/ch;
  sx.clearRect(0,0,cols,rows);sx.drawImage(img,(cols-dw)/2,(rows-dh)/2,dw,dh);
  const px=sx.getImageData(0,0,cols,rows).data,steps=Math.max(2,Math.round(o.posterize));field=new Float32Array(cols*rows);
  for(let i=0;i<field.length;i++){const p=i*4,a=px[p+3]/255;let l=(px[p]*.2126+px[p+1]*.7152+px[p+2]*.0722)/255;l=clamp((l-.5)*Math.max(0,o.contrast)+.5);l=clamp(l*o.brightnessBoost*a);
   field[i]=l<=o.threshold?0:(l-o.threshold)/Math.max(.001,1-o.threshold)}
  if(o.dither==='floyd-steinberg'){for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,ov=clamp(field[i]),q=Math.round(ov*(steps-1))/(steps-1),v=ov+(q-ov)*clamp(o.ditherStrength),e=ov-v;field[i]=v;
    if(c+1<cols)field[i+1]+=e*7/16;if(r+1<rows){if(c>0)field[i+cols-1]+=e*3/16;field[i+cols]+=e*5/16;if(c+1<cols)field[i+cols+1]+=e/16}}}
  else if(o.dither==='bayer'){const m=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c;field[i]=clamp(field[i]+(m[(r%4)*4+c%4]/16-.5)*clamp(o.ditherStrength)/4)}}
  else for(let i=0;i<field.length;i++)field[i]=Math.round(clamp(field[i])*(steps-1))/(steps-1)};

 const draw=now=>{if(!loaded||!W||!H)return;ptr.x+=(ptr.tx-ptr.x)*.08;ptr.y+=(ptr.ty-ptr.y)*.08;
  const rad=o.flowDirection*Math.PI/180,dX=Math.cos(rad),dY=Math.sin(rad),n=o.chars.length,flow=o.variant==='flow'&&!reduce;
  for(const b of buckets)b.length=0;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){let scx=c,scy=r,mi=0;
   if(flow){const x=c*cw,y=r*ch,ph=(x*dX+y*dY)*o.flowFrequency+now*o.flowSpeed*Math.PI*.002,cp=(-x*dY+y*dX)*o.flowFrequency*.65,drift=(Math.sin(ph)+Math.sin(ph*.61+cp)*.45)*o.flowStrength;
    if(ptr.active&&o.mouseRadius>0){const mx=x-ptr.x,my=y-ptr.y,d=Math.hypot(mx,my);mi=clamp(1-d/o.mouseRadius);
     if(d>0&&mi>0){const md=mi*mi*o.mouseStrength*Math.sin(d*.055-now*o.mouseWaveSpeed*Math.PI*.002);scx-=mx/d*md/cw;scy-=my/d*md/ch}}
    scx-=dX*drift/cw;scy-=dY*drift/ch}
   const si=Math.round(clamp(scy,0,rows-1))*cols+Math.round(clamp(scx,0,cols-1));let l=clamp(field[si]+mi*.08);if(o.invert)l=1-l;
   const ci=Math.min(n-1,Math.floor(l*(n-1)));if(o.chars[ci]===' ')continue;buckets[Math.round(l*(LV-1))].push(ci,c*cw-cw,r*ch-ch)}
  ctx.fillStyle=o.backgroundColor;ctx.fillRect(0,0,W,H);ctx.textBaseline='top';ctx.font=`${o.fontWeight} ${o.fontSize}px ${o.fontFamily}`;
  for(let b=0;b<LV;b++){const a=buckets[b];if(!a.length)continue;ctx.fillStyle=palette[b];for(let i=0;i<a.length;i+=3)ctx.fillText(o.chars[a[i]],a[i+1],a[i+2])}};

 const loop=now=>{draw(now);raf=visible&&!reduce&&o.variant!=='image'?requestAnimationFrame(loop):0};
 const resize=()=>{const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);W=Math.max(1,r.width);H=Math.max(1,r.height);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(loaded){build();draw(performance.now())}};
 const start=()=>{if(loaded)return;loaded=true;resize();if(!reduce&&o.variant!=='image')raf=requestAnimationFrame(loop)};
 img.onload=start;img.src=o.imageSrc;if(img.complete&&img.naturalWidth)start();
 new ResizeObserver(resize).observe(el);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!raf&&loaded&&!reduce&&o.variant!=='image')raf=requestAnimationFrame(loop)}).observe(el);
 const track=e=>{if(o.variant!=='flow')return;const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!ptr.active){ptr.x=x;ptr.y=y}ptr.active=true;ptr.tx=x;ptr.ty=y};
 el.addEventListener('pointermove',track);el.addEventListener('pointerdown',track);
 el.addEventListener('pointerleave',()=>ptr.active=false);el.addEventListener('pointercancel',()=>ptr.active=false);
 el.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')ptr.active=false});
 return{el,canvas:cv}}
window.AsciiEffect=AsciiEffect;
})();
