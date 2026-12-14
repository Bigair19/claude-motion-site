(function(){
const D=window.OD,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
D.$=$;D.$$=$$;
const AR='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11 11 3M5 3h6v6"/></svg>';
D.AR=AR;
D.btn=(label,href,cls='')=>`<a class="btn ${cls}" href="${href}"><span class="t"><i>${label}</i><i>${label}</i></span><span class="ar">${AR}${AR}</span></a>`;
const page=document.body.dataset.page||'home';
const NAV=[['Studio','studio.html','studio'],['Projects','projects.html','projects',String(D.projects.length).padStart(2,'0')],['Blog','blog.html','blog'],['Contact','contact.html','contact']];
// header
const hd=document.createElement('header');hd.className='hd';
hd.innerHTML=`<a class="logo" href="index.html" aria-label="${D.full} home">${D.brand}<sup>®</sup></a>
<nav class="nav">${NAV.map(n=>`<a href="${n[1]}" class="${n[2]==page?'on':''}">${n[0]}${n[3]?`<sup>${n[3]}</sup>`:''}</a>`).join('')}</nav>
${D.btn("Let's talk",'contact.html')}<button class="burg" aria-label="Menu"><i></i><i></i></button>`;
document.body.prepend(hd);
const menu=document.createElement('div');menu.className='menu';
menu.innerHTML=`<div>${[['Home','index.html']].concat(NAV).map((n,i)=>`<a class="m" href="${n[1]}"><span style="transition-delay:${.1+i*.05}s">${n[0]}</span></a>`).join('')}</div>
<div class="mf"><div><span class="lab">Write to us</span><b>${D.email}</b></div><div class="lab">${D.phone}</div></div>`;
document.body.append(menu);
const bg=$('.burg',hd);bg.onclick=()=>{bg.classList.toggle('on');menu.classList.toggle('on');document.documentElement.style.overflow=menu.classList.contains('on')?'hidden':''};
let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('up',y>ly&&y>300&&!menu.classList.contains('on'));ly=y},{passive:true});
// footer
const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="fg"><div><h4>Newsletter</h4><div class="h3">One useful email a month.<br>No fluff.</div>
<form class="nl" onsubmit="event.preventDefault();this.innerHTML='<span style=&quot;padding:0 16px;display:flex;align-items:center;font-weight:600&quot;>You are on the list. Thank you.</span>'"><input type="email" required placeholder="Your email" aria-label="Email">${'<button class="btn" type="submit"><span class="t"><i>Subscribe</i><i>Subscribe</i></span><span class="ar">'+AR+AR+'</span></button>'}</form></div>
<div class="fl"><h4>Navigation</h4>${[['Home','index.html']].concat(NAV).map(n=>`<a href="${n[1]}">${n[0]}</a>`).join('')}</div>
<div class="fl"><h4>Social</h4><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">Dribbble</a><a href="#">X</a></div>
<div><h4>Contact</h4><a href="tel:${D.phone.replace(/\s/g,'')}" style="font-weight:600">${D.phone}</a><br><a class="mail" href="mailto:${D.email}">${D.email}</a><p class="lab" style="margin-top:10px">${D.addr}</p></div></div>
<div class="big" aria-hidden="true">${[...D.brand].map((c,i)=>`<span style="transition-delay:${i*.06}s">${c}</span>`).join('')}<sup>®</sup></div>
<div class="fb"><span>© ${new Date().getFullYear()} ${D.full}</span><span><a href="#">Privacy policy</a> &nbsp;·&nbsp; <a href="#">Terms of service</a></span></div>`;
document.body.append(ft);
const bigs=$$('.big span',ft);bigs.forEach(s=>s.style.transform='translateY(60%)');
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){bigs.forEach(s=>s.style.transform='');o.disconnect()}},{threshold:.2}).observe($('.big',ft));
// split words
D.split=el=>{if(el.dataset.sp)return;el.dataset.sp=1;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='w';s.innerHTML='<span>'+w+'</span>';f.append(s)});c.replaceWith(f)}else if(c.nodeType==1&&!c.classList.contains('n'))walk(c)})};walk(el);el.classList.add('ws');$$('.w>span',el).forEach((s,i)=>s.style.transitionDelay=(i*.04)+'s')};
$$('[data-split]').forEach(D.split);
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>$$('.rv:not(.in),.ws:not(.in)').forEach(e=>D.io.observe(e));
// counters
D.count=(el,to,dur=1600,suf='')=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur),v=1-Math.pow(1-k,4);el.textContent=Math.round(to*v).toLocaleString('en-US')+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){D.count(e.target,+e.target.dataset.count,1600,e.target.dataset.suf||'');cio.unobserve(e.target)}}),{threshold:.5});
D.counters=()=>$$('[data-count]').forEach(e=>cio.observe(e));
// cursor tag
const ct=document.createElement('div');ct.className='ctag';document.body.append(ct);
let cx=0,cy=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
(function lp(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;ct.style.left=cx+'px';ct.style.top=cy+'px';requestAnimationFrame(lp)})();
D.tag=(el,txt)=>{el.addEventListener('pointerenter',()=>{ct.innerHTML=(typeof txt=='function'?txt(el):txt);ct.classList.add('on')});el.addEventListener('pointerleave',()=>ct.classList.remove('on'))};
// modal
D.modal=(title,text)=>{let m=$('.modal');if(!m){m=document.createElement('div');m.className='modal';document.body.append(m);m.onclick=e=>{if(e.target==m||e.target.closest('[data-x]'))m.classList.remove('on')}}
m.innerHTML=`<div class="mb"><div class="tick"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#0A0A0A" stroke-width="2.4"><path d="M6 13.5 11 18.5 20 8"/></svg></div><div class="h3">${title}</div><p class="p" style="margin:10px auto 22px">${text}</p><button class="btn" data-x><span class="t"><i>Close</i><i>Close</i></span><span class="ar">${AR}${AR}</span></button></div>`;requestAnimationFrame(()=>m.classList.add('on'))};
// loader
const ld=document.createElement('div');ld.className='ld';
let seen=false;try{seen=sessionStorage.getItem('od_seen')}catch(e){}
const start=()=>{document.body.classList.add('ready');document.dispatchEvent(new Event('od:ready'));D.observe();D.counters()};
if(seen||page!='home'){start()}else{
ld.innerHTML=`<div class="lt"><span>${D.full}</span><span>${D.city}</span></div><div><div class="lt"><span class="ln mono">000</span><span>Websites · Brands · Growth</span></div><div class="lbar"><i></i></div><div class="lw" style="margin-top:20px">${[...D.brand].map((c,i)=>`<span style="transition-delay:${i*.06}s">${c}</span>`).join('')}</div></div>`;
document.body.append(ld);document.documentElement.style.overflow='hidden';
requestAnimationFrame(()=>ld.classList.add('go'));const n=$('.ln',ld),bar=$('.lbar i',ld),t0=performance.now(),T=1500;
const f=t=>{const k=Math.min(1,(t-t0)/T),v=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;n.textContent=String(Math.round(v*100)).padStart(3,'0');bar.style.transform=`scaleX(${v})`;if(k<1)requestAnimationFrame(f);else{setTimeout(()=>{ld.classList.add('out');document.documentElement.style.overflow='';try{sessionStorage.setItem('od_seen',1)}catch(e){}start();setTimeout(()=>ld.remove(),1100)},250)}};requestAnimationFrame(f)}
})();
