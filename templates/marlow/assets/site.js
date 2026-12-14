(function(){
const D=window.MW,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
D.LOGO='<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M9 2 3 11l6 9M17 2l6 9-6 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const hd=document.createElement('header');hd.className='hd';
hd.innerHTML=`<a class="logo" href="index.html" aria-label="${D.brand} home">${D.LOGO}${D.brand}</a><button class="mbtn" aria-expanded="false"><span class="ml">Menu</span><span class="bars"><i></i><i></i></span></button>`;
document.body.prepend(hd);
const NAV=[['Home','index.html'],['Work','work.html'],['About','about.html'],['Services','services.html'],['Notes','blog.html'],['Contact','contact.html']];
const menu=document.createElement('nav');menu.className='menu';menu.setAttribute('aria-label','Main');
menu.innerHTML=`<div class="ml">${NAV.map((n,i)=>`<a href="${n[1]}"><span style="transition-delay:${.15+i*.05}s">${n[0]}</span><sup>0${i+1}</sup></a>`).join('')}</div><div class="mr"><span class="dot" style="box-shadow:inset 0 0 0 1px rgba(90,12,20,.35);width:max-content"><i style="background:var(--bg)"></i>${D.avail}</span><a href="mailto:${D.email}">${D.email}</a><span>${D.city}</span></div>`;
document.body.append(menu);
const mb=$('.mbtn',hd);mb.onclick=()=>{const on=!menu.classList.contains('on');menu.classList.toggle('on',on);mb.classList.toggle('on',on);mb.setAttribute('aria-expanded',on);$('.ml',mb).textContent=on?'Close':'Menu';hd.classList.toggle('mo',on);document.body.classList.toggle('lock',on)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('on'))mb.click()});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>30);hd.classList.toggle('hide',y>ly&&y>700&&!menu.classList.contains('on'));ly=y},{passive:true});
const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="wrap"><div class="fg"><div><a class="logo" href="index.html">${D.LOGO}${D.brand}</a><p class="mut" style="margin-top:12px;max-width:34ch">Independent web and interface designer in ${D.city}, working with brands that want a site people remember.</p><a class="btn" href="contact.html" style="margin-top:24px">Start a project</a></div>
<div class="fl"><p class="lab" style="margin-bottom:10px">Pages</p>${NAV.map(n=>`<a href="${n[1]}">${n[0]}</a>`).join('')}</div>
<div class="fl"><p class="lab" style="margin-bottom:10px">Social</p><a href="#">Instagram</a><a href="#">Dribbble</a><a href="#">LinkedIn</a><a href="#">Behance</a></div>
<div class="fl"><p class="lab" style="margin-bottom:10px">Contact</p><a href="mailto:${D.email}">${D.email}</a><a href="tel:${D.phone.replace(/\s/g,'')}">${D.phone}</a><p class="mut" style="margin-top:6px">${D.city}, Portugal</p></div></div>
<div class="wm" aria-hidden="true">${[...D.brand].map((c,i)=>`<span style="transition-delay:${i*.06}s">${c}</span>`).join('')}</div>
<div class="fb"><span>© ${new Date().getFullYear()} ${D.name}</span><span id="ftclk"></span><a href="#" onclick="scrollTo({top:0,behavior:'smooth'});return false">Back to top ↑</a></div></div>`;
document.body.append(ft);
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.wm',ft).classList.add('in');o.disconnect()}},{threshold:.25}).observe($('.wm',ft));
const g=document.createElement('div');g.className='grain';document.body.append(g);
const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t);let tt;D.toast=m=>{t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3000)};
D.clock=el=>{const f=()=>{el.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:D.tz,hour:'2-digit',minute:'2-digit'})+' in '+D.city};f();setInterval(f,30000)};D.clock($('#ftclk'));
D.split=el=>{if(el.dataset.sp)return;el.dataset.sp=1;el.innerHTML=el.textContent.split(/\s+/).filter(Boolean).map((w,i)=>`<span class="w"><span style="transition-delay:${i*.05}s">${w}</span></span>`).join(' ')};
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>{$$('[data-split]').forEach(D.split);$$('.rv:not(.in),[data-split]:not(.in)').forEach(e=>D.io.observe(e))};
D.count=(el,to,dec=0,suf='',dur=1600)=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur),v=1-Math.pow(1-k,4);el.textContent=(to*v).toFixed(dec)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
D.counters=root=>$$('[data-to]',root||document).forEach(el=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();D.count(el,+el.dataset.to,+(el.dataset.dec||0),el.dataset.suf||'')}},{threshold:.5}).observe(el));
D.roll=txt=>`<span class="roll"><span>${txt}</span><span aria-hidden="true">${txt}</span></span>`;
D.magnet=el=>{if(!matchMedia('(hover:hover)').matches)return;el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.3}px)`});el.addEventListener('mouseleave',()=>el.style.transform='')};
$$('.btn[data-roll]').forEach(b=>b.innerHTML=D.roll(b.textContent.trim()));
document.body.classList.add('ready');requestAnimationFrame(()=>D.observe());
})();
