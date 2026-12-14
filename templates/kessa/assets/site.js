(function(){
const D=window.KS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
const page=document.body.dataset.page;
D.LOGO='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="9" y="1" width="6" height="8" rx="3"/><rect x="9" y="15" width="6" height="8" rx="3"/><rect x="1" y="9" width="8" height="6" rx="3"/><rect x="15" y="9" width="8" height="6" rx="3"/><circle cx="12" cy="12" r="2"/></svg>';
const NAV=[['Work','index.html','home'],['About','about.html','about'],['Playground','playground.html','playground'],['Contact','contact.html','contact']];
const hd=document.createElement('header');hd.className='hd';
hd.innerHTML=`<a class="logo" href="index.html" aria-label="${D.full} home">${D.LOGO}${D.brand}</a><nav class="nav" aria-label="Main">${NAV.map(n=>`<a class="l${n[2]==page||(page=='project'&&n[2]=='home')?' on':''}" href="${n[1]}">${n[0]}</a>`).join('')}<a class="btn" href="contact.html">Book a call <span class="ar">↗</span></a><button class="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></nav>`;
document.body.prepend(hd);
const mm=document.createElement('div');mm.className='mm';mm.innerHTML=`<div>${NAV.map((n,i)=>`<a class="big" href="${n[1]}"><span style="transition-delay:${.1+i*.06}s">${n[0]}</span></a>`).join('')}</div><div class="lab" style="display:flex;justify-content:space-between"><a href="mailto:${D.email}">${D.email}</a><span>${D.city}, ${D.country}</span></div>`;document.body.append(mm);
const bg=$('.burger',hd);bg.onclick=()=>{const on=!mm.classList.contains('on');mm.classList.toggle('on',on);bg.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);document.body.classList.toggle('lock',on)};
let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>30);hd.classList.toggle('hide',y>ly&&y>600&&!mm.classList.contains('on'));ly=y},{passive:true});
if(page!='home'&&page!='playground'){const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="wrap"><div class="fg"><div><a class="logo" href="index.html">${D.LOGO}${D.brand}</a><p class="mut" style="margin-top:12px;max-width:32ch">An independent studio shaping brands and digital products through motion, clarity and craft.</p></div>
<div class="fl"><p class="lab" style="margin-bottom:10px">Studio</p>${NAV.map(n=>`<a href="${n[1]}">${n[0]}</a>`).join('')}</div>
<div class="fl"><p class="lab" style="margin-bottom:10px">Social</p><a href="#">Instagram</a><a href="#">Behance</a><a href="#">LinkedIn</a></div>
<div class="fl"><p class="lab" style="margin-bottom:10px">Contact</p><a href="mailto:${D.email}">${D.email}</a><a href="tel:${D.phone.replace(/\s/g,'')}">${D.phone}</a><p class="mut" style="margin-top:6px">${D.city}, ${D.country}</p></div></div>
<div class="wm" aria-hidden="true">${['Kes','sa'].map((c,i)=>`<span style="transition-delay:${i*.1}s">${c}</span>`).join('')}</div>
<div class="fb lab"><span>© ${new Date().getFullYear()} ${D.full}</span><span id="fclk"></span><span>${D.city}, ${D.country}</span></div></div>`;
document.body.append(ft);new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.wm',ft).classList.add('in');o.disconnect()}},{threshold:.25}).observe($('.wm',ft));}
// page transition
const pt=document.createElement('div');pt.className='pt';document.body.append(pt);
addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(!h||h.startsWith('#')||h.startsWith('mailto')||h.startsWith('tel')||/^https?:/.test(h))return;e.preventDefault();pt.classList.remove('out');pt.classList.add('on');setTimeout(()=>location.href=h,520)});
addEventListener('pageshow',()=>{pt.classList.remove('on')});
const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t);let tt;D.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3000)};
D.clock=el=>{if(!el)return;const f=()=>{el.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:D.tz,hour:'2-digit',minute:'2-digit'})+' in '+D.city};f();setInterval(f,30000)};D.clock($('#fclk'));
$$('.btn').forEach(b=>b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')}));
D.split=el=>{if(el.dataset.sp)return;el.dataset.sp=1;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o)});c.replaceWith(f)}else walk(c)})};walk(el);$$('.w>span',el).forEach((s,i)=>s.style.transitionDelay=i*.05+'s')};
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>{$$('[data-split]').forEach(D.split);$$('.rv:not(.in),[data-split]:not(.in)').forEach(e=>D.io.observe(e))};
D.count=(el,to,dur=1600)=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent=String(Math.round(to*(1-Math.pow(1-k,4)))).padStart(2,'0');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
document.body.classList.add('ready');requestAnimationFrame(()=>D.observe());
})();
