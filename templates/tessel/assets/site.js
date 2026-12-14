(function(){
const D=window.TS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
D.LOGO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="10" height="10" rx="3" fill="currentColor"/><rect x="13" y="1" width="10" height="10" rx="5" fill="currentColor"/><rect x="7" y="13" width="10" height="10" rx="3" fill="currentColor"/></svg>';
const hd=document.createElement('header');hd.className='hd';
hd.innerHTML=`<a class="logo" href="index.html" aria-label="${D.full} home">${D.LOGO}${D.brand}</a><div class="hr"><a class="btn ol" href="contact.html">Book a call</a><button class="mbtn" aria-expanded="false" aria-label="Open menu"><span class="bars"><i></i><i></i></span><span class="ml">Menu</span></button></div>`;
document.body.prepend(hd);
const NAV=[['Home','index.html'],['Services','services.html'],['Work','work.html'],['Pricing','pricing.html'],['About','about.html'],['Insights','insights.html'],['Careers','careers.html'],['Contact','contact.html']];
const menu=document.createElement('nav');menu.className='menu';menu.setAttribute('aria-label','Main');
menu.innerHTML=`<div class="ml">${NAV.map((n,i)=>`<a href="${n[1]}" style="transition-delay:${.08+i*.04}s">${n[0]}<sup class="num">0${i+1}</sup></a>`).join('')}</div><div class="mr"><div><h4>Services</h4>${D.services.map(s=>`<a class="s" href="service.html?id=${s.id}"><i style="background:${s.c}"></i>${s.n}</a>`).join('')}</div><div><span class="pill"><i></i>${D.slots}</span><p class="mut" style="margin-top:14px">${D.email}<br>${D.phone}</p></div></div>`;
document.body.append(menu);
const mb=$('.mbtn',hd);mb.onclick=()=>{const on=!menu.classList.contains('on');menu.classList.toggle('on',on);mb.classList.toggle('on',on);mb.setAttribute('aria-expanded',on);$('.ml',mb).textContent=on?'Close':'Menu';document.body.classList.toggle('lock',on);hd.classList.remove('up')};
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('on'))mb.click()});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>30);hd.classList.toggle('up',y>ly&&y>600&&!menu.classList.contains('on'));ly=y},{passive:true});
const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="wrap"><div class="fg"><div><a class="logo" href="index.html">${D.LOGO}${D.brand}</a><p class="mut" style="margin-top:12px;max-width:34ch">Strategy and operations advice for companies between 50 and 1,000 people. ${D.city}.</p><p style="margin-top:26px;font-weight:500">Notes from ${D.brand}, once a month</p><form class="nl" novalidate><input type="email" required placeholder="Work email" aria-label="Work email"><button class="btn">Subscribe</button></form></div>
<div class="fl"><h4>Company</h4><a href="about.html">About</a><a href="work.html">Work</a><a href="insights.html">Insights</a><a href="careers.html">Careers</a><a href="pricing.html">Pricing</a></div>
<div class="fl"><h4>Services</h4>${D.services.map(s=>`<a href="service.html?id=${s.id}">${s.n}</a>`).join('')}</div>
<div class="fl"><h4>Contact</h4><a href="mailto:${D.email}">${D.email}</a><a href="tel:${D.phone.replace(/\s/g,'')}">${D.phone}</a><a href="#">LinkedIn</a><p class="mut" style="font-size:14px;margin-top:8px;max-width:22ch">${D.addr}</p></div></div>
<div class="wm" aria-hidden="true">${[...D.brand.toLowerCase()].map((c,i)=>`<span style="transition-delay:${i*.06}s">${c}</span>`).join('')}</div>
<div class="fb"><span>© ${new Date().getFullYear()} ${D.full}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div></div>`;
document.body.append(ft);
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.wm',ft).classList.add('in');o.disconnect()}},{threshold:.3}).observe($('.wm',ft));
const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t);let tt;D.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)};
$('.nl',ft).onsubmit=e=>{e.preventDefault();const i=$('input',e.target);if(!i.checkValidity()){D.toast('Please enter a valid email');return}i.value='';D.toast('Thanks. The next note arrives on the first Monday.')};
D.split=el=>{if(el.dataset.sp)return;el.dataset.sp=1;const ws=el.textContent.split(/\s+/).filter(Boolean);el.innerHTML=ws.map((w,i)=>`<span class="w"><span style="transition-delay:${i*.04}s">${w}</span></span>`).join(' ')};
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>{$$('[data-split]').forEach(D.split);$$('.rv:not(.in),[data-split]:not(.in)').forEach(e=>D.io.observe(e))};
D.count=(el,from,to,dur=1600,dec=0,fmt)=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur),v=1-Math.pow(1-k,4),x=from+(to-from)*v;el.textContent=fmt?fmt(x):x.toFixed(dec);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
D.qa=root=>$$('details.qa',root).forEach(d=>{$('summary',d).addEventListener('click',e=>{e.preventDefault();if(d.open){d.classList.remove('op');setTimeout(()=>d.open=false,500)}else{d.open=true;requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('op')))}})});
D.clock=el=>{const f=()=>{const n=new Date(),h=+n.toLocaleString('en-GB',{timeZone:D.tz,hour:'2-digit',hour12:false}),d=n.toLocaleString('en-GB',{timeZone:D.tz,weekday:'short'}),on=h>=9&&h<18&&!['Sat','Sun'].includes(d);el.textContent=n.toLocaleTimeString('en-GB',{timeZone:D.tz,hour:'2-digit',minute:'2-digit'})+' in '+D.city+(on?' · Partners are in':' · We reply in the morning')};f();setInterval(f,30000)};
document.body.classList.add('ready');requestAnimationFrame(()=>D.observe());
})();
