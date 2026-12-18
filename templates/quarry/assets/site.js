/* Quarry · page behaviour. Content comes from data.js */
(()=>{
const Q=window.Q,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),DPR=Math.min(2,devicePixelRatio||1);
const vis=(el,fn,t=0)=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting)),{threshold:t});io.observe(el)};
const GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+=-/<>:.';const rg=()=>GL[Math.random()*GL.length|0];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const MONO='GeistMono, ui-monospace, Menlo, monospace';

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!RM){lenis=new Lenis({lerp:.09,wheelMultiplier:.95,smoothWheel:true,syncTouch:false});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const goTo=t=>lenis?lenis.scrollTo(t,{offset:-100,duration:1.4}):t.scrollIntoView({behavior:'smooth'});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const t=$(id);if(!t)return;e.preventDefault();closeSheet();goTo(t)}));
['#tree','#code','#tlog','#plist'].forEach(s=>$(s).setAttribute('data-lenis-prevent',''));

/* nav, menu, ticker */
const nav=$('#nav'),burger=$('#burger'),sheet=$('#sheet');
function closeSheet(){sheet.classList.remove('on');burger.setAttribute('aria-expanded','false')}
burger.onclick=()=>{const o=!sheet.classList.contains('on');sheet.classList.toggle('on',o);burger.setAttribute('aria-expanded',o)};
const tick=$('#tick');tick.innerHTML=('<span>'+Q.ticker+'</span>').repeat(6);let tx=0,tHalf=0;const tm=()=>tHalf=tick.scrollWidth/2;tm();addEventListener('resize',tm);
$('#mail').textContent=Q.email;$('#mail').href='mailto:'+Q.email;
const links=$$('.links a'),secs=links.map(a=>$(a.getAttribute('href')));

/* reveal */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>rio.observe(el));
requestAnimationFrame(()=>setTimeout(()=>document.documentElement.classList.add('ready'),80));

/* ---------- hero: a sphere made of the kit's words, drag to spin ---------- */
const orb=$('#orb'),ow=$('#orbwrap'),oc=orb.getContext('2d');
let OW=0,OR=0,rings=[],yaw=0,vy=.0028,tilt=-.32,drag=null,orbOn=true,mx=-9999,my=-9999;
const STR=(Q.words.join(' · ')+' · ').repeat(40);
const orbLay=()=>{OW=ow.offsetWidth;orb.width=OW*DPR;orb.height=OW*DPR;OR=OW*.44;rings=[];let k=0;const small=OW<700;const step=small?.11:.085;
 for(let lat=-1.38;lat<=1.38;lat+=step){const r=Math.cos(lat),n=Math.max(4,Math.floor(2*Math.PI*r*OR/(small?11:12.5)));const cs=[];for(let i=0;i<n;i++){cs.push([i/n*Math.PI*2,STR[k++%STR.length]])}rings.push([lat,cs])}};
const orbDraw=()=>{const c=oc,W=OW;c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,W);const cx=W/2,cy=W/2,st=Math.sin(tilt),ct=Math.cos(tilt);c.textAlign='center';c.textBaseline='middle';
 const fs=OW<700?10:11.5;c.font=`500 ${fs}px ${MONO}`;
 for(const [lat,cs] of rings){const sl=Math.sin(lat),cl=Math.cos(lat);for(const [lon,ch] of cs){if(ch===' ')continue;const a=lon+yaw,x=cl*Math.sin(a),z0=cl*Math.cos(a),y=sl*ct-z0*st,z=sl*st+z0*ct;if(z<-.15)continue;
  const px=cx+x*OR,py=cy+y*OR,d=Math.hypot(px-mx,py-my);const near=d<70;
  c.globalAlpha=clamp((z+.15)*.95,0,1)*(near?1:.85);c.fillStyle=near?'#2B4BFF':'#161616';c.fillText(ch,px,py)}}
 c.globalAlpha=1};
orbLay();addEventListener('resize',()=>{orbLay()});
ow.addEventListener('pointerdown',e=>{drag=[e.clientX,yaw,performance.now()];ow.setPointerCapture(e.pointerId);ow.classList.add('dg')});
ow.addEventListener('pointermove',e=>{const r=orb.getBoundingClientRect();mx=(e.clientX-r.left)*OW/r.width;my=(e.clientY-r.top)*OW/r.height;if(drag){const ny=drag[1]+(e.clientX-drag[0])*.006;vy=(ny-yaw)*.6;yaw=ny}});
const odu=()=>{drag=null;ow.classList.remove('dg')};ow.addEventListener('pointerup',odu);ow.addEventListener('pointercancel',odu);ow.addEventListener('pointerleave',()=>{mx=my=-9999});
vis(ow,v=>orbOn=v);

/* ---------- receipt that prints as you scroll, then gets voided ---------- */
const cost=$('#cost'),rlines=$('#rlines'),hrs=$('#hrs'),stamp=$('#stamp');
rlines.innerHTML=Q.receipt.map(d=>`<div class="rday"><h4><span>${d[0]}</span><span>${d[1]}</span></h4>${d[2].map(l=>`<div class="rl"><span>${l[0]}</span><i></i><span>${l[1]}</span></div>`).join('')}</div>`).join('');
const days=$$('.rday',rlines),rls=$$('.rl',rlines);let lastP=-1;
const costF=()=>{const r=cost.getBoundingClientRect(),p=clamp((innerHeight*.75-r.top)/(r.height*.8),0,1);if(Math.abs(p-lastP)<.004)return;lastP=p;
 const nd=Math.ceil(p*1.25*days.length);days.forEach((d,i)=>d.classList.toggle('on',i<nd||RM));
 const hi=Math.min(rls.length-1,Math.floor(p*1.15*rls.length));rls.forEach((l,i)=>l.classList.toggle('hot',i===hi&&p<.9));
 hrs.textContent='~'+Math.round(clamp(p*1.2,0,1)*38);stamp.classList.toggle('on',p>.88)};

/* ---------- glyph sand: letters fall and pile into the headline ---------- */
const sc=$('#sandc'),sx=sc.getContext('2d');let S=null,sandOn=false,sandT0=0;
const SW=['AUTH','BILLING','EMAILS','I18N','ADMIN','DEPLOY','SKILLS','DECIDED'].join('·');
const sandLay=()=>{const W=sc.parentElement.clientWidth-(innerWidth<640?32:40),small=W<640;const cell=small?7:10,lines=small?['Every','decision,','already','made.']:['Every decision,','already made.'];
 const cols=Math.floor(Math.min(W,1300)/cell),fsz=small?cols*.2:cols*.105,rows=Math.ceil(fsz*1.02*lines.length*.8)+2;
 const oc2=document.createElement('canvas');oc2.width=cols;oc2.height=rows;const g=oc2.getContext('2d');g.fillStyle='#fff';g.textBaseline='top';g.font=`800 ${fsz}px Geist, system-ui, sans-serif`;g.setTransform(1,0,0,.8,0,0);g.textAlign='center';lines.forEach((l,i)=>g.fillText(l,cols/2,1+i*fsz*1.02));
 const d=g.getImageData(0,0,cols,rows).data,P=[];let k=0;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){if(d[(y*cols+x)*4+3]>110){P.push({x,y,ch:SW[k++%SW.length],c:rg(),dl:(rows-y)*28+Math.random()*420+x*1.2,y0:-Math.random()*rows*.6-6,done:false})}}
 sc.width=cols*cell*DPR;sc.height=rows*cell*1.25*DPR;sc.style.width=cols*cell+'px';sc.style.height=rows*cell*1.25+'px';S={P,cols,rows,cell,ch:cell*1.25,done:false};if(RM)P.forEach(p=>p.done=true)};
const sandDraw=t=>{if(!S)return;const {P,cell,ch}=S,c=sx;c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,S.cols*cell,S.rows*ch);c.font=`500 ${cell*1.12}px ${MONO}`;c.textAlign='center';c.textBaseline='middle';
 const el=t-sandT0;let all=true;
 for(const p of P){let y,f;if(p.done){y=p.y;f=1}else{const k=(el-p.dl)/900;if(k<0){all=false;continue}if(k>=1){p.done=true;y=p.y;f=1}else{all=false;const e=k*k;y=p.y0+(p.y-p.y0)*e;f=0;if(Math.random()<.3)p.c=rg()}}
  if(f){c.fillStyle='#E8E5DE';c.fillRect(p.x*cell,y*ch,cell+.4,ch+.4);c.fillStyle='#121212';c.fillText(p.ch,p.x*cell+cell/2,y*ch+ch/2)}else{c.fillStyle='#7E92FF';c.fillText(p.c,p.x*cell+cell/2,y*ch+ch/2)}}
 if(all&&!S.done){S.done=true}};
document.fonts?document.fonts.ready.then(sandLay):sandLay();addEventListener('resize',()=>{const w=innerWidth;if(Math.abs(w-(sandLay.w||0))>40){sandLay.w=w;sandLay();if(S&&sandT0){S.P.forEach(p=>p.done=true);S.done=false}}});sandLay.w=innerWidth;
vis($('#decided'),v=>{sandOn=v;if(v&&!sandT0)sandT0=performance.now()},.25);

/* ---------- features: each one draws itself as letter art ---------- */
const flist=$('#flist');flist.innerHTML=Q.features.map((f,i)=>`<article class="fi"><h3><em>${String(i+1).padStart(3,'0')}</em> / ${f[0]}</h3><p>${f[1]}</p></article>`).join('');
const fis=$$('.fi',flist),art=$('#art'),ax=art.getContext('2d');let AC=64,AR=30,grid=[],target=[],flip=[],artOn=false,cur=-1,aT=0;
const RAMP=' .:-=+*#%@';
const SH={
 robot:g=>{g.fillRect(28,30,44,36);g.clearRect(36,40,9,9);g.clearRect(55,40,9,9);g.clearRect(40,55,20,4);g.fillRect(48,16,4,14);g.beginPath();g.arc(50,14,5,0,7);g.fill();g.fillRect(20,42,8,14);g.fillRect(72,42,8,14);g.globalAlpha=.5;g.fillRect(34,70,32,16);g.globalAlpha=1},
 shield:g=>{g.beginPath();g.moveTo(50,12);g.lineTo(78,22);g.lineTo(76,50);g.quadraticCurveTo(70,74,50,88);g.quadraticCurveTo(30,74,24,50);g.lineTo(22,22);g.closePath();g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=7;g.beginPath();g.moveTo(37,50);g.lineTo(47,60);g.lineTo(64,40);g.stroke();g.globalCompositeOperation='source-over'},
 card:g=>{g.beginPath();g.roundRect(14,26,72,48,7);g.fill();g.clearRect(14,36,72,9);g.globalAlpha=.45;g.fillRect(22,56,14,10);g.globalAlpha=.7;g.fillRect(44,60,34,4);g.globalAlpha=1},
 mail:g=>{g.beginPath();g.roundRect(16,28,68,46,4);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=5;g.beginPath();g.moveTo(18,31);g.lineTo(50,56);g.lineTo(82,31);g.stroke();g.globalCompositeOperation='source-over'},
 globe:g=>{g.lineWidth=4;g.beginPath();g.arc(50,50,34,0,7);g.stroke();g.beginPath();g.ellipse(50,50,14,34,0,0,7);g.stroke();g.beginPath();g.moveTo(16,50);g.lineTo(84,50);g.stroke();g.beginPath();g.moveTo(22,32);g.lineTo(78,32);g.moveTo(22,68);g.lineTo(78,68);g.stroke();g.globalAlpha=.25;g.beginPath();g.arc(50,50,34,0,7);g.fill();g.globalAlpha=1},
 bars:g=>{[[18,58,12,28],[36,40,12,46],[54,26,12,60],[72,14,12,72]].forEach(([x,y,w,h],i)=>{g.globalAlpha=.4+i*.2;g.fillRect(x,y,w,h)});g.globalAlpha=1;g.fillRect(12,88,76,3)},
 gear:g=>{g.save();g.translate(50,50);for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillRect(-6,-40,12,14)}g.restore();g.beginPath();g.arc(50,50,28,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(50,50,11,0,7);g.fill();g.globalCompositeOperation='source-over'},
 lock:g=>{g.lineWidth=8;g.beginPath();g.arc(50,42,16,Math.PI,0);g.lineTo(66,48);g.moveTo(34,48);g.lineTo(34,42);g.stroke();g.beginPath();g.roundRect(24,46,52,40,6);g.fill();g.clearRect(47,58,6,14)},
 stack:g=>{[70,52,34].forEach((y,i)=>{g.globalAlpha=.45+i*.27;g.beginPath();g.ellipse(50,y,32,10,0,0,7);g.fill();g.fillRect(18,y,64,10);g.beginPath();g.ellipse(50,y+10,32,10,0,0,7);g.fill()});g.globalAlpha=1},
 rocket:g=>{g.beginPath();g.moveTo(50,10);g.quadraticCurveTo(68,30,64,68);g.lineTo(36,68);g.quadraticCurveTo(32,30,50,10);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(50,38,7,0,7);g.fill();g.globalCompositeOperation='source-over';g.beginPath();g.moveTo(36,52);g.lineTo(24,74);g.lineTo(37,68);g.moveTo(64,52);g.lineTo(76,74);g.lineTo(63,68);g.fill();g.globalAlpha=.5;g.fillRect(42,72,16,6);g.globalAlpha=.3;g.fillRect(44,80,12,8);g.globalAlpha=1}};
const shapeGrid=name=>{const oc3=document.createElement('canvas');oc3.width=AC;oc3.height=AR;const g=oc3.getContext('2d');g.fillStyle='#fff';g.strokeStyle='#fff';const s=Math.min(AC/100,AR*2.05/100);g.setTransform(s,0,0,s/2.05,(AC-100*s)/2,(AR-100*s/2.05)/2);SH[name](g);
 const d=g.getImageData(0,0,AC,AR).data,out=[];for(let i=0;i<AC*AR;i++){const a=d[i*4+3]/255;out.push(a<.06?' ':RAMP[Math.min(RAMP.length-1,1+Math.floor(a*(RAMP.length-1)))])}return out};
const artLay=()=>{const w=art.clientWidth,h=art.clientHeight;art.width=w*DPR;art.height=h*DPR;const cw=w<500?8.4:10.5;AC=Math.floor(w/cw);AR=Math.floor(h/(cw*1.7));grid=new Array(AC*AR).fill(' ');target=grid.slice();flip=new Array(AC*AR).fill(0);if(cur>=0){const c=cur;cur=-1;setArt(c)}};
const setArt=i=>{if(i===cur)return;cur=i;fis.forEach((f,j)=>f.classList.toggle('on',j===i));$('#artn').textContent=String(i+1).padStart(3,'0');$('#artt').textContent=Q.features[i][0];
 target=shapeGrid(Q.features[i][2]);const t=performance.now();for(let k=0;k<flip.length;k++)flip[k]=t+Math.random()*650};
const artDraw=t=>{const w=art.width/DPR,h=art.height/DPR,c=ax;c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,w,h);const cw=w/AC,chh=h/AR;c.font=`500 ${cw*1.18}px ${MONO}`;c.textAlign='center';c.textBaseline='middle';
 for(let y=0;y<AR;y++)for(let x=0;x<AC;x++){const k=y*AC+x;let g=grid[k];
  if(flip[k]){if(t>=flip[k]){g=grid[k]=target[k];flip[k]=0}else if(t>flip[k]-260){g=(target[k]!==' '||grid[k]!==' ')?rg():' '}}
  else if(g!==' '&&Math.random()<.0015){flip[k]=t+120}
  if(g===' ')continue;const r=RAMP.indexOf(g);c.fillStyle=r>6?'#E8E5DE':r>3?'#9AA6FF':'#5C5A55';c.fillText(g,x*cw+cw/2,y*chh+chh/2)}};
artLay();addEventListener('resize',artLay);setArt(0);
vis($('#features'),v=>artOn=v);
const featF=()=>{const mid=innerHeight*(innerWidth<1000?.62:.5);let best=0,bd=1e9;fis.forEach((f,i)=>{const r=f.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;best=i}});setArt(best)};

/* ---------- the repo: file tree, code view, terminal, search ---------- */
const tree=$('#tree'),code=$('#code'),ctab=$('#ctab'),tlog=$('#tlog'),tinp=$('#tinp'),pal=$('#pal'),pin2=$('#pin2'),plist=$('#plist');
const allFiles=[];const ext=f=>f.split('.').pop();
const mkTree=(items,base='')=>items.map(([n,v])=>{if(Array.isArray(v)){return `<button class="dir op" data-d="${base+n}">${n}</button><div class="kids op">${mkTree(v,base+n)}</div>`}const p=base+n;allFiles.push(p);return `<button class="f" data-f="${p}"><i class="${v}"></i>${n.split('/').pop()}</button>`}).join('');
tree.innerHTML=mkTree(Q.tree);
const KW=/\b(import|export|from|const|let|return|await|async|function|default|as|if|new)\b/g;
const hl=(src,f)=>src.split('\n').map(line=>{let h;const e=ext(f);
 if(e==='md'){h=/^#/.test(line)?`<span class="tk-h">${esc(line)}</span>`:/^\s*(\d+\.|-)/.test(line)?esc(line).replace(/^(\s*)(\d+\.|-)/,'$1<span class="tk-k">$2</span>'):esc(line);h=h.replace(/(#\s[^<]*$)/,m=>m)}
 else{const ci=line.indexOf('//');let body=ci>=0?line.slice(0,ci):line,cm=ci>=0?line.slice(ci):'';
  const parts=body.split(/("[^"]*")/g);h=parts.map(p=>/^"/.test(p)?`<span class="tk-s">${esc(p)}</span>`:esc(p).replace(KW,'<span class="tk-k">$1</span>').replace(/\b(\d+)\b/g,'<span class="tk-n">$1</span>')).join('')+(cm?`<span class="tk-c">${esc(cm)}</span>`:'')}
 return `<span class="l">${h||' '}</span>`}).join('');
const openFile=f=>{if(!Q.files[f])return false;code.innerHTML=hl(Q.files[f],f);ctab.textContent=f;code.scrollTop=0;$$('.f',tree).forEach(b=>b.classList.toggle('on',b.dataset.f===f));return true};
tree.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.f)openFile(b.dataset.f);else{b.classList.toggle('op');b.nextElementSibling.classList.toggle('op')}});
openFile('README.md');
const out=(h,cls='')=>{tlog.insertAdjacentHTML('beforeend',`<div class="${cls}">${h}</div>`);tlog.scrollTop=tlog.scrollHeight};
const treeTxt=(items,pre='')=>items.map(([n,v],i)=>{const last=i===items.length-1,br=pre+(last?'└── ':'├── ');return Array.isArray(v)?br+n+'\n'+treeTxt(v.map(([a,b])=>[a,b]),pre+(last?'    ':'│   ')):br+n+'\n'}).join('');
const CMD={
 help:()=>out('commands: <span class="ac">ls</span>, <span class="ac">tree</span>, <span class="ac">cat &lt;file&gt;</span>, <span class="ac">open &lt;file&gt;</span>, <span class="ac">git log</span>, <span class="ac">get-access</span>, <span class="ac">clear</span>'),
 ls:()=>out(Q.tree.map(t=>t[0]).join('   ')),
 tree:()=>out(esc('.\n'+treeTxt(Q.tree))),
 cat:a=>{const f=findF(a);if(!f)return out(`cat: ${esc(a||'')}: no such file. try <span class="ac">ls</span>`);out(esc(Q.files[f]))},
 open:a=>{const f=findF(a);if(!f)return out(`open: ${esc(a||'')}: no such file`);openFile(f);out('opened '+esc(f))},
 git:a=>{if(a!=='log')return out('try: git log');out(Q.commits.map(c=>`<span class="ac">${c[0]}</span> ${esc(c[3])} <span style="color:#6E6A62">(${esc(c[1])})</span>`).join('\n'))},
 'get-access':()=>{out('<span class="ac">€'+Q.plans.solo.p+'</span> one-time · opening pricing');setTimeout(()=>goTo($('#pricing')),500)},
 clear:()=>tlog.innerHTML='',pwd:()=>out('~/'+Q.repo),whoami:()=>out('a builder with better things to do than auth')};
const findF=a=>{if(!a)return null;a=a.trim();return allFiles.find(f=>f===a)||allFiles.find(f=>f.toLowerCase().endsWith(a.toLowerCase()))};
const run=v=>{v=v.trim();if(!v)return;out(`<span class="cmd"><b>~/${Q.repo} &gt;</b> ${esc(v)}</span>`);const [c,...r]=v.split(/\s+/);(CMD[c.toLowerCase()]||(()=>out(`command not found: ${esc(c)}. try <span class="ac">help</span>`)))(r.join(' '))};
out(`<span class="cmd"><b>~/${Q.repo} &gt;</b> get-access</span> <span style="color:#6E6A62"># €${Q.plans.solo.p} · was €${Q.plans.solo.was} · one-time</span>`);
const hist=[];let hi=0;
tinp.addEventListener('keydown',e=>{if(e.key==='Enter'){hist.push(tinp.value);hi=hist.length;run(tinp.value);tinp.value=''}else if(e.key==='ArrowUp'&&hist.length){hi=Math.max(0,hi-1);tinp.value=hist[hi];e.preventDefault()}else if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);tinp.value=hist[hi]||''}});
let pi=0,pres=[];
const palRender=()=>{const q=pin2.value.toLowerCase();pres=allFiles.filter(f=>f.toLowerCase().includes(q));pi=clamp(pi,0,Math.max(0,pres.length-1));plist.innerHTML=pres.map((f,i)=>`<li data-f="${f}" class="${i===pi?'on':''}">${esc(f)}</li>`).join('')||'<li>No files</li>'};
const palOpen=o=>{pal.classList.toggle('on',o);pal.setAttribute('aria-hidden',!o);if(o){pin2.value='';pi=0;palRender();setTimeout(()=>pin2.focus({preventScroll:true}),30)}};
pin2.addEventListener('input',()=>{pi=0;palRender()});
pin2.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){pi++;palRender();e.preventDefault()}else if(e.key==='ArrowUp'){pi--;palRender();e.preventDefault()}else if(e.key==='Enter'){if(pres[pi]){openFile(pres[pi]);palOpen(false)}}else if(e.key==='Escape')palOpen(false)});
plist.addEventListener('click',e=>{const l=e.target.closest('li');if(l&&l.dataset.f){openFile(l.dataset.f);palOpen(false)}});
pal.addEventListener('click',e=>{if(e.target===pal)palOpen(false)});
$('#kbtn').onclick=()=>palOpen(true);$('#jbtn').onclick=()=>tinp.focus({preventScroll:true});
const winEl=$('#win');let winIn=false;vis(winEl,v=>winIn=v,.3);
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey))return;const k=e.key.toLowerCase();if(k==='k'&&winIn){e.preventDefault();palOpen(!pal.classList.contains('on'))}if(k==='j'&&winIn){e.preventDefault();tinp.focus({preventScroll:true})}});

/* ---------- work list with a preview that follows the cursor ---------- */
const wl=$('#wl'),peek=$('#peek'),pimg=$('#peekimg');
wl.innerHTML=Q.work.map((w,i)=>`<li><a href="#" data-i="${i}"><span class="n">${String(i+1).padStart(2,'0')}</span><span class="t">${w[0]}</span><span class="c">${w[1]}</span><span class="y">${w[2]}</span><span class="aw">${w[3]}</span><span class="th"><img src="${w[4]}" alt="${w[0]} website" loading="lazy"></span></a></li>`).join('');
Q.work.forEach(w=>{const i=new Image();i.src=w[4]});
let px=0,py=0,tpx=0,tpy=0,peekOn=false;
{wl.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tpx=e.clientX;tpy=e.clientY;const a=e.target.closest('a');if(a){const s=Q.work[+a.dataset.i][4];if(pimg.getAttribute('src')!==s)pimg.src=s;$$('a',wl).forEach(x=>x.classList.toggle('hv',x===a));if(!peekOn){peekOn=true;px=tpx;py=tpy;peek.classList.add('on')}}});wl.addEventListener('pointerleave',()=>{peekOn=false;peek.classList.remove('on');$$('a',wl).forEach(x=>x.classList.remove('hv'))})}
wl.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});

/* ---------- git log reviews ---------- */
$('#glog').innerHTML=Q.commits.map((c,i)=>`<div class="cm"><div class="h">commit <b>${c[0]}</b>${i===0?' (HEAD -&gt; main)':''}</div><div class="a">Author: ${c[1]} · ${c[2]}</div><p>${c[3]}</p></div>`).join('');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');cio.unobserve(e.target)}}),{threshold:.4});$$('.cm').forEach((c,i)=>{c.style.transitionDelay=(i%2)*.08+'s';cio.observe(c)});

/* ---------- pricing ---------- */
const ed=$('#ed'),edi=$('i',ed),pnum=$('#pnow').parentElement;
const fillPlan=(k,anim)=>{const p=Q.plans[k];$('#tkn').textContent=p.n;$('#pwas').textContent='€'+p.was;$('#pfeat').innerHTML=p.f.map(f=>`<li>${f}</li>`).join('');
 const old=$('span:last-child',pnum);if(!anim){old.textContent=p.p;return}if(old.textContent==String(p.p))return;const nu=document.createElement('span');nu.textContent=p.p;nu.className='i1';pnum.appendChild(nu);old.className='o1';requestAnimationFrame(()=>requestAnimationFrame(()=>nu.className=''));setTimeout(()=>old.remove(),650)};
const edTo=b=>{edi.style.width=b.offsetWidth+'px';edi.style.transform=`translateX(${b.offsetLeft-4}px)`};
ed.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',ed).forEach(x=>x.classList.toggle('on',x===b));edTo(b);fillPlan(b.dataset.e,true)};
fillPlan('solo',false);const edInit=()=>edTo($('button.on',ed));edInit();addEventListener('resize',edInit);document.fonts&&document.fonts.ready.then(edInit);

/* ---------- FAQ ---------- */
$('#qa').innerHTML=Q.faq.map((q,i)=>`<div class="qi"><button aria-expanded="false"><span class="qn">Q.${String(i+1).padStart(3,'0')}</span><span class="qt">${q[0]}</span><i class="qx"></i></button><div class="an"><div><p>${q[1]}</p></div></div></div>`).join('');
$$('.qi button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=!q.classList.contains('on');q.classList.toggle('on',o);b.setAttribute('aria-expanded',o)});

/* ---------- footer: the name drawn in characters, scrambles on hover ---------- */
const fbig=$('#fbig');let FB=null;
const fbLay=()=>{const cols=120,rows=18,oc4=document.createElement('canvas');oc4.width=cols;oc4.height=rows;const g=oc4.getContext('2d');g.fillStyle='#fff';g.textBaseline='middle';g.font=`800 ${rows*1.15}px Geist, system-ui, sans-serif`;const tw=g.measureText('QUARRY').width,sxx=cols*.94/tw*.55;g.setTransform(sxx/.55*.55/ .55*.55,0,0,1,0,0);g.setTransform(cols*.94/tw,0,0,.92,cols*.03,0);g.fillText('QUARRY',0,rows/2/.92);
 const d=g.getImageData(0,0,cols,rows).data,M=[];for(let y=0;y<rows;y++){const r=[];for(let x=0;x<cols;x++)r.push(d[(y*cols+x)*4+3]>110);M.push(r)}FB={M,cols,rows};fbDraw(0)};
const fbDraw=n=>{if(!FB)return;let k=0;fbig.innerHTML=FB.M.map(r=>r.map(on=>on?`<b>${n&&Math.random()<n?rg():'QUARRY'[k++%6]}</b>`:(n&&Math.random()<n*.15?rg():'·')).join('')).join('\n')};
document.fonts?document.fonts.ready.then(fbLay):fbLay();
let fbT=0;$('.foot').addEventListener('pointerenter',()=>{if(RM)return;let i=0;clearInterval(fbT);fbT=setInterval(()=>{i++;fbDraw(Math.max(0,.5-i*.05));if(i>10){clearInterval(fbT);fbDraw(0)}},55)});

/* ---------- one loop ---------- */
let sy=-1,lastY=0,navH=false;
const loop=t=>{requestAnimationFrame(loop);
 if(scrollY!==sy){const y=scrollY;sy=y;costF();if(artOn)featF();
  if(y>lastY+6&&y>400&&!navH){nav.classList.add('hid');navH=true;closeSheet()}else if(y<lastY-6&&navH){nav.classList.remove('hid');navH=false}lastY=y;
  let a=-1;secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*.4&&r.bottom>innerHeight*.4)a=i});links.forEach((l,i)=>l.classList.toggle('on',i===a))}
 if(!navH&&tHalf){tx-=.5;if(tx<=-tHalf)tx+=tHalf;tick.style.transform=`translate3d(${tx.toFixed(1)}px,0,0)`}
 if(orbOn){if(!drag){yaw+=vy;vy+=(.0028-vy)*.02}orbDraw()}
 if(sandOn&&S&&!S.done)sandDraw(t);
 if(artOn)artDraw(t);
 if(peekOn){px+=(tpx-px)*.18;py+=(tpy-py)*.18;const pw=peek.offsetWidth,ph=peek.offsetHeight,lx=clamp(px+28,12,innerWidth-pw-12),ly=clamp(py-ph/2,90,innerHeight-ph-12);peek.style.transform=`translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,0) rotate(${clamp((tpx-px)*.04,-6,6).toFixed(2)}deg)`}};
costF();requestAnimationFrame(loop);
})();
