(function(){
const D=window.VL,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
const page=document.body.dataset.page||'home',light=document.body.dataset.light=='1';
D.LOGO='<svg viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="7" fill="currentColor"/><path d="M7 8l6 10 6-10" fill="none" stroke="'+(light?'#F5F5F3':'#0B0B0C')+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const hd=document.createElement('header');hd.className='hd'+(light?' lt':'');
hd.innerHTML=`<a class="logo" href="index.html" aria-label="Vale Partners home">${D.LOGO}${D.brand}</a><div class="hr"><a class="btn${light?' dk':''}" href="contact.html">Book a call</a><button class="mbtn" aria-label="Open menu" aria-expanded="false"><i><b></b><b></b></i>Menu</button></div>`;
document.body.prepend(hd);
const NAV=[['Home','index.html'],['Services','services.html'],['Work','work.html'],['Pricing','pricing.html'],['About','about.html'],['Insights','insights.html'],['Careers','careers.html'],['Contact','contact.html']];
const menu=document.createElement('nav');menu.className='menu';menu.setAttribute('aria-label','Main');
menu.innerHTML=`<div class="ml">${NAV.map((n,i)=>`<a href="${n[1]}" style="transition-delay:${.05+i*.04}s">${n[0]}<sup class="num">0${i+1}</sup></a>`).join('')}</div>
<div class="mr"><div><h4>Services</h4>${D.services.map(s=>`<a class="s" href="service.html?id=${s.id}"><i style="background:${s.c}"></i>${s.n}</a>`).join('')}</div><div><h4>${D.slots}</h4><a class="btn" href="contact.html" style="width:100%">Book a call</a></div><div class="mut" style="font-size:14px">${D.email}<br>${D.phone}</div></div>`;
document.body.append(menu);
const mb=$('.mbtn',hd);mb.onclick=()=>{const on=!menu.classList.contains('on');menu.classList.toggle('on',on);mb.classList.toggle('on',on);mb.setAttribute('aria-expanded',on);hd.classList.toggle('lt',on?false:light);document.documentElement.style.overflow=on?'hidden':''};
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('on'))mb.click()});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>40);hd.classList.toggle('up',y>ly&&y>500&&!menu.classList.contains('on'));ly=y},{passive:true});
// footer
const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="wrap"><div class="fg"><div><a class="logo" href="index.html" style="color:var(--ink)">${D.LOGO.replace('#0B0B0C','#fff')}${D.brand}</a><p class="mut" style="margin-top:12px;max-width:34ch">Strategy and operations consulting for companies between 50 and 1,000 people.</p><p style="margin-top:22px;font-weight:500;font-size:15px">Notes from Vale, once a month</p><form class="nl" onsubmit="event.preventDefault();this.innerHTML='<p style=&quot;padding:12px 0&quot;>Thank you. You are on the list.</p>'"><input type="email" required placeholder="Work email" aria-label="Work email"><button class="btn dk" type="submit">Subscribe</button></form></div>
<div class="fl"><h4>Company</h4><a href="about.html">About</a><a href="work.html">Work</a><a href="insights.html">Insights</a><a href="careers.html">Careers</a></div>
<div class="fl"><h4>Services</h4>${D.services.slice(0,5).map(s=>`<a href="service.html?id=${s.id}">${s.n}</a>`).join('')}</div>
<div class="fl"><h4>Contact</h4><a href="mailto:${D.email}">${D.email}</a><a href="tel:${D.phone.replace(/\s/g,'')}">${D.phone}</a><a href="#">LinkedIn</a><p class="mut" style="font-size:14px;margin-top:8px">${D.addr}</p></div></div>
<div class="wm" aria-hidden="true">${[...D.brand].map((c,i)=>`<span style="transition-delay:${i*.07}s">${c}</span>`).join('')}</div>
<div class="fb"><span>© ${new Date().getFullYear()} ${D.full}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div></div>`;
document.body.append(ft);
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.wm',ft).classList.add('in');o.disconnect()}},{threshold:.3}).observe($('.wm',ft));
// helpers
D.split=el=>{if(el.dataset.sp)return;el.dataset.sp=1;const f=document.createDocumentFragment();el.textContent.split(/\s+/).filter(Boolean).forEach((w,i,a)=>{const s=document.createElement('span');s.className='w';s.innerHTML=`<span style="transition-delay:${i*.04}s">${w}</span>`;f.append(s);if(i<a.length-1)f.append(' ')});el.textContent='';el.append(f);el.classList.add('ws')};
$$('[data-split]').forEach(D.split);
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>$$('.rv:not(.in),.ws:not(.in)').forEach(e=>D.io.observe(e));
D.count=(el,from,to,dur=1600,dec=0,suf='')=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur),v=1-Math.pow(1-k,4);el.textContent=(from+(to-from)*v).toFixed(dec)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
D.qa=root=>$$('details.qa',root).forEach(d=>{$('summary',d).addEventListener('click',e=>{e.preventDefault();if(d.open){d.classList.remove('op');setTimeout(()=>d.open=false,550)}else{d.open=true;requestAnimationFrame(()=>d.classList.add('op'))}})});
const t=document.createElement('div');t.className='toast';document.body.append(t);let tt;D.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3400)};
D.clock=el=>{const f=()=>{const n=new Date(),h=+n.toLocaleString('en-GB',{timeZone:D.tz,hour:'2-digit',hour12:false}),d=n.toLocaleString('en-GB',{timeZone:D.tz,weekday:'short'}),on=h>=9&&h<18&&!['Sat','Sun'].includes(d);el.textContent=`${n.toLocaleTimeString('en-GB',{timeZone:D.tz,hour:'2-digit',minute:'2-digit'})} in ${D.city} · ${on?'Partners are in today':'We reply first thing tomorrow'}`};f();setInterval(f,30000)};
document.body.classList.add('ready');requestAnimationFrame(()=>{D.observe()});
})();
