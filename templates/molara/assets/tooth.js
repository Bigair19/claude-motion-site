/* Molara — real-time ray-marched molar (WebGL 1, no libraries).
   new ToothGL(canvas, {mode:0, auto:true}) · .mode(i) 0 enamel · 1 x-ray · 2 scan · .shade(0..1) */
(()=>{
const FS=`precision highp float;
uniform vec2 R;uniform float T;uniform vec2 A;uniform vec3 W;uniform float SH;uniform float SC;uniform float Z;
mat3 rY(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 rX(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float sdE(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float sdC(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
mat3 RM;
float tooth(vec3 p){
 float d=sdE(p-vec3(0,.52,0),vec3(.8,.5,.7));
 float c=length(p-vec3(.37,.9,.31))-.34;
 c=min(c,length(p-vec3(-.37,.88,.31))-.33);
 c=min(c,length(p-vec3(.37,.88,-.3))-.33);
 c=min(c,length(p-vec3(-.36,.92,-.29))-.35);
 d=smin(d,c,.22);
 float g=min(sdC(p,vec3(-.55,1.15,.02),vec3(.55,1.13,0),.11,.11),sdC(p,vec3(.02,1.15,-.5),vec3(0,1.15,.5),.1,.1));
 d=smax(d,-g,.13);
 d=smin(d,sdE(p-vec3(0,.1,0),vec3(.6,.36,.53)),.22);
 float r=sdC(p,vec3(-.3,.05,.18),vec3(-.44,-1.25,.27),.27,.07);
 r=min(r,sdC(p,vec3(.3,.05,.18),vec3(.42,-1.2,.32),.26,.07));
 r=min(r,sdC(p,vec3(0,.05,-.25),vec3(.03,-1.12,-.45),.28,.08));
 return smin(d,r,.3);}
float pulp(vec3 p){
 float d=sdE(p-vec3(0,.48,0),vec3(.36,.22,.3));
 d=smin(d,length(p-vec3(.25,.66,.2))-.08,.12);d=smin(d,length(p-vec3(-.25,.66,-.2))-.08,.12);
 float r=sdC(p,vec3(-.2,.4,.13),vec3(-.41,-1.12,.25),.07,.018);
 r=min(r,sdC(p,vec3(.2,.4,.13),vec3(.39,-1.08,.3),.07,.018));
 r=min(r,sdC(p,vec3(0,.4,-.17),vec3(.03,-1.,-.42),.08,.018));
 return smin(d,r,.14);}
float map(vec3 p){return tooth(RM*p);}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 sky(vec3 r){return mix(vec3(.96,.98,1.),vec3(.42,.64,.96),clamp(r.y*1.2,0.,1.))+vec3(1.)*pow(max(dot(r,normalize(vec3(.4,.7,.6))),0.),24.)*.8;}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
 RM=rX(A.y)*rY(A.x);
 vec3 ro=vec3(0,.05,Z),rd=normalize(vec3(uv,-2.05));
 float b=dot(ro,rd),h=b*b-(dot(ro,ro)-3.7);
 if(h<0.){gl_FragColor=vec4(0);return;}
 h=sqrt(h);float t=max(-b-h,0.),tm=-b+h,d;bool hit=false;
 for(int i=0;i<96;i++){d=map(ro+rd*t);if(d<.0012){hit=true;break;}t+=d*.92;if(t>tm)break;}
 if(!hit){gl_FragColor=vec4(0);return;}
 vec3 p=ro+rd*t,n=nor(p),lp=RM*p;
 vec3 L=normalize(vec3(.55,.75,.65));
 float dif=clamp(dot(n,L)*.62+.38,0.,1.);float rim=pow(1.-clamp(dot(n,-rd),0.,1.),2.)*clamp(dot(n,normalize(vec3(-.7,.3,-.4)))+.4,0.,1.);
 float fr=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
 float sp=pow(max(dot(n,normalize(L-rd)),0.),70.);
 float ao=clamp(1.-3.*( .05-map(p+n*.05))-1.5*(.15-map(p+n*.15)),.3,1.);
 vec3 ref=reflect(rd,n);
 vec3 col=vec3(0);float al=0.;
 if(W.x>.002){
  vec3 base=mix(vec3(.88,.79,.6),vec3(.985,.98,.965),SH);
  base=mix(base*vec3(.97,.92,.84),base,smoothstep(-.1,.35,lp.y));
  float sss=pow(clamp(dot(rd,-L)*.5+.5,0.,1.),2.)*.18;
  vec3 sh=mix(vec3(.55,.62,.75),vec3(1.),dif);vec3 c=base*sh*(.28+.72*dif)*ao+sky(ref)*fr*.38+vec3(1.)*sp*1.0+vec3(.75,.85,1.)*rim*.35+base*sss;c*=mix(1.,.72,smoothstep(.25,.9,fr));c=mix(c,c*vec3(.86,.9,1.),.35*(1.-dif));
  col+=c*W.x;al+=W.x;}
 if(W.y>.002){
  float pg=0.;vec3 q=p;float s=0.;
  for(int i=0;i<36;i++){float dp=pulp(RM*q);if(dp<.004){pg=1.;break;}q+=rd*max(dp,.012);s+=max(dp,.012);if(s>2.2)break;}
  float th=clamp(1.-fr,0.,1.);
  vec3 c=vec3(.55,.82,1.)*(.12+fr*1.25)+vec3(.35,.6,1.)*th*.18+vec3(1.,.42,.55)*pg*(.55+.25*sin(T*3.));
  c+=vec3(.7,.9,1.)*sp*.6;
  float a=clamp(.28+fr*.9+pg*.5,0.,1.);
  col+=c*W.y;al+=a*W.y;}
 if(W.z>.002){
  float band=exp(-pow((lp.y-SC)*26.,2.));
  float cap=smoothstep(SC-.02,SC+.02,lp.y);
  float ln=smoothstep(.43,.48,abs(fract(lp.y*13.)-.5))+smoothstep(.44,.49,abs(fract(atan(lp.z,lp.x)*3.183)-.5))*.7;
  vec3 c=mix(vec3(.82,.88,.96)*(.35+.6*dif),vec3(.93,.95,.99)*(.3+.7*dif)*ao+sky(ref)*fr*.4,cap);
  c=mix(c,vec3(.12,.42,.98),ln*cap*.75)+vec3(.35,.75,1.)*band*1.4+vec3(1.)*sp*.5*cap;
  float a=mix(.22+fr*.4,1.,cap)+band;
  col+=c*W.z;al+=clamp(a,0.,1.)*W.z;}
 al=clamp(al,0.,1.);
 gl_FragColor=vec4(col*(W.x>.5?1.:al)+col*(W.x>.5?0.:0.),al);
}`;
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}';
class ToothGL{
 constructor(cv,o={}){
  this.cv=cv;const gl=this.gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false,alpha:true,powerPreference:'high-performance'});
  if(!gl){cv.dataset.fail=1;return}
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(x));return x};
  const pr=this.pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  this.u={};['R','T','A','W','SH','SC','Z'].forEach(k=>this.u[k]=gl.getUniformLocation(pr,k));
  this.w=[1,0,0];this.tw=[1,0,0];if(o.mode)this.mode(o.mode,true);
  this.sh=o.shade??1;this.tsh=this.sh;this.auto=o.auto!==false;this.yaw=o.yaw||.6;this.vyaw=0;this.tilt=.34;this.mx=0;this.my=0;this.px=0;this.py=0;this.z=o.z||6.4;
  this.scale=o.scale||Math.min(1.5,devicePixelRatio||1);this.t0=performance.now();this.vis=false;this.run=false;this.last=0;
  this.resize();new ResizeObserver(()=>this.resize()).observe(cv);
  new IntersectionObserver(([e])=>{this.vis=e.isIntersecting;if(this.vis)this.kick()},{rootMargin:'80px'}).observe(cv);
  let dn=false,lx=0;
  cv.addEventListener('pointerdown',e=>{dn=true;lx=e.clientX;cv.setPointerCapture(e.pointerId);this.auto=false;clearTimeout(this.at)});
  cv.addEventListener('pointermove',e=>{if(dn){this.vyaw=(e.clientX-lx)*.012;this.yaw+=this.vyaw;lx=e.clientX;this.kick()}});
  const up=()=>{if(!dn)return;dn=false;this.at=setTimeout(()=>{this.auto=true;this.kick()},2500)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 }
 look(x,y){this.mx=x;this.my=y;this.kick()}
 mode(i,now){this.tw=[0,0,0];this.tw[i]=1;this.m=i;if(now)this.w=[...this.tw];this.kick()}
 shade(v){this.tsh=v;this.kick()}
 resize(){const r=this.cv.getBoundingClientRect(),k=this.scale;const w=Math.max(2,Math.round(r.width*k)),h=Math.max(2,Math.round(r.height*k));if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h;this.gl&&this.gl.viewport(0,0,w,h)}this.kick()}
 kick(){if(!this.gl||this.run||!this.vis)return;this.run=true;this.last=performance.now();requestAnimationFrame(t=>this.frame(t))}
 frame(now){
  const dt=Math.min(.05,(now-this.last)/1000);this.last=now;const t=(now-this.t0)/1000;
  if(this.auto)this.yaw+=dt*.35;else{this.vyaw*=.92;}
  this.px+=(this.mx-this.px)*.08;this.py+=(this.my-this.py)*.08;
  let moving=this.auto||Math.abs(this.mx-this.px)+Math.abs(this.my-this.py)>.001;
  for(let i=0;i<3;i++){this.w[i]+=(this.tw[i]-this.w[i])*Math.min(1,dt*6);if(Math.abs(this.tw[i]-this.w[i])>.003)moving=true;else this.w[i]=this.tw[i]}
  this.sh+=(this.tsh-this.sh)*Math.min(1,dt*7);if(Math.abs(this.tsh-this.sh)>.002)moving=true;
  if(this.w[2]>0)moving=true;
  const gl=this.gl,u=this.u;
  gl.uniform2f(u.R,this.cv.width,this.cv.height);gl.uniform1f(u.T,t);gl.uniform2f(u.A,this.yaw+this.px*.9,this.tilt+this.py*.45);
  gl.uniform3f(u.W,...this.w);gl.uniform1f(u.SH,this.sh);gl.uniform1f(u.SC,1.35-Math.min(((t*.22)%1)*1.25,1)*2.75);gl.uniform1f(u.Z,this.z);
  gl.drawArrays(gl.TRIANGLES,0,3);
  this.onframe&&this.onframe(t,this);
  if(moving&&this.vis)requestAnimationFrame(t=>this.frame(t));else this.run=false;
 }
}
window.ToothGL=ToothGL;
})();
