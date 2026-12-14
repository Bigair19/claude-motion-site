(function(){
const D=window.VD,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
const page=document.body.dataset.page||'home';
D.LOGO='<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="currentColor"/><path d="M16 24.5c-4.6-1.2-7.2-5-7-10.6 4.8.6 7.4 3.6 7.6 8.2.6-5.4 3.2-9.2 8.4-11.2.6 7.2-2.6 12.4-9 13.6Z" fill="#F8F5F0"/></svg>';
const NAV=[['Shop','index.html#order','shop'],['About','about.html','about'],['Journal','journal.html','journal'],['Support','support.html','support']];
const hd=document.createElement('header');hd.className='hd';
hd.innerHTML=`<a class="logo gl" href="index.html" aria-label="Velde home">${D.LOGO}<span style="margin-left:7px">${D.brand}</span><sup>™</sup></a>
<nav class="nav gl">${NAV.map(n=>`<a href="${n[1]}" class="${n[2]==page?'on':''}">${n[0]}</a>`).join('')}</nav>
<div class="hr"><button class="bagb gl" id="bagb" aria-label="Open bag"><span>Bag</span><i id="bagn">0</i></button><a class="btn" href="index.html#order">Add to bag</a><button class="burg gl" aria-label="Menu"><i></i><i></i></button></div>`;
document.body.prepend(hd);
const menu=document.createElement('div');menu.className='menu';
menu.innerHTML=`<div>${[['Home','index.html']].concat(NAV).map(n=>`<a class="m" href="${n[1]}">${n[0]}</a>`).join('')}</div><div class="lab m">${D.email}<br>${D.addr}</div>`;document.body.append(menu);
const bg=$('.burg',hd);bg.onclick=()=>{bg.classList.toggle('on');menu.classList.toggle('on')};$$('a',menu).forEach(a=>a.onclick=()=>{bg.classList.remove('on');menu.classList.remove('on')});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('up',y>ly&&y>400&&!menu.classList.contains('on'));ly=y},{passive:true});
// ---------- bag
let cart=[];try{cart=JSON.parse(localStorage.getItem('vd_cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('vd_cart',JSON.stringify(cart))}catch(e){}};
const scrim=document.createElement('div');scrim.className='scrim';const bag=document.createElement('aside');bag.className='bag';bag.setAttribute('aria-label','Your bag');
bag.innerHTML=`<div class="bh"><b>Your bag</b><button class="x" aria-label="Close bag">×</button></div><div class="ship" id="ship"></div><div class="items" id="items"></div><div class="bf"><div class="tot"><span>Subtotal</span><b class="num" id="btot">€0</b></div><button class="btn" id="chk">Checkout</button><p class="lab m" style="text-align:center;margin-top:10px">Taxes included. Shipping calculated at checkout.</p></div>`;
document.body.append(scrim,bag);
D.openBag=()=>{bag.classList.add('on');scrim.classList.add('on')};const close=()=>{bag.classList.remove('on');scrim.classList.remove('on')};
scrim.onclick=close;$('.x',bag).onclick=close;$('#bagb').onclick=D.openBag;addEventListener('keydown',e=>{if(e.key=='Escape')close()});
const draw=()=>{const n=cart.reduce((a,c)=>a+c.q,0),tot=cart.reduce((a,c)=>a+c.q*c.p,0);$('#bagn').textContent=n;$('#btot').textContent=D.fmt(tot);
 const left=60-tot;$('#ship').innerHTML=(left>0?`Add <b>${D.fmt(left)}</b> for free shipping`:'You have free shipping')+`<div class="bar"><i style="width:${Math.min(100,tot/60*100)}%"></i></div>`;
 $('#items').innerHTML=cart.length?cart.map((c,i)=>`<div class="it"><div class="ti"><img src="img/jar.webp" alt=""></div><div><b>${D.prod}</b><span>${c.s} · ${c.t=='sub'?'Subscribe, every '+c.f:'One-time'}</span><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Less">−</button><em>${c.q}</em><button data-i="${i}" data-d="1" aria-label="More">+</button></div></div><div class="pr num">${D.fmt(c.p*c.q)}<button class="rm" data-r="${i}">Remove</button></div></div>`).join(''):'<p class="empty">Your bag is empty.</p>';
 $$('#items [data-d]').forEach(b=>b.onclick=()=>{const c=cart[b.dataset.i];c.q=Math.max(1,c.q+ +b.dataset.d);save();draw()});
 $$('#items [data-r]').forEach(b=>b.onclick=()=>{cart.splice(b.dataset.r,1);save();draw()})};
D.add=(it)=>{const k=it.s+it.t+(it.f||'');const ex=cart.find(c=>c.k==k);if(ex)ex.q+=it.q;else cart.push({...it,k});save();draw();const b=$('#bagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')};
$('#chk').onclick=()=>{D.toast('This is a template. Connect your shop to enable checkout.')};
draw();
// ---------- toast
const t=document.createElement('div');t.className='toast';document.body.append(t);let tt;
D.toast=(msg,btn,fn)=>{t.innerHTML=`<span>${msg}</span>${btn?`<button>${btn}</button>`:''}`;if(btn)$('button',t).onclick=()=>{fn&&fn();t.classList.remove('on')};t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)};
// ---------- footer
const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="fg"><div><h4>Newsletter</h4><div class="h3" style="max-width:20ch">Skin notes, refills and nothing else. Once a month.</div><form class="nl" onsubmit="event.preventDefault();this.innerHTML='<span style=&quot;display:flex;align-items:center;padding:0 16px&quot;>Thank you. See you next month.</span>'"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn" type="submit">Subscribe</button></form></div>
<div class="fl"><h4>Menu</h4><a href="index.html#order">Shop</a><a href="about.html">About</a><a href="journal.html">Journal</a><a href="support.html">Support</a></div>
<div class="fl"><h4>Socials</h4><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">Pinterest</a></div></div>
<div class="big" aria-hidden="true">${[...D.brand].map((c,i)=>`<span style="transition-delay:${i*.06}s">${c}</span>`).join('')}<sup>™</sup></div>
<div class="fb"><span>© ${new Date().getFullYear()} Velde Skin AG · ${D.addr}</span><span><a href="#">Terms</a> · <a href="#">Privacy</a> · <a href="#">Payment methods</a></span></div>`;
document.body.append(ft);
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$('.big',ft).classList.add('in');o.disconnect()}},{threshold:.2}).observe($('.big',ft));
// ---------- reveal & split
D.split=el=>{if(el.dataset.sp)return;el.dataset.sp=1;const f=document.createDocumentFragment();el.textContent.split(/\s+/).filter(Boolean).forEach((w,i,a)=>{const s=document.createElement('span');s.className='w';s.innerHTML=`<span style="transition-delay:${i*.05}s">${w}</span>`;f.append(s);if(i<a.length-1)f.append(' ')});el.textContent='';el.append(f);el.classList.add('ws')};
$$('[data-split]').forEach(D.split);
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>$$('.rv:not(.in),.ws:not(.in)').forEach(e=>D.io.observe(e));
D.count=(el,to,dur=1600)=>{const t0=performance.now(),dec=to%1?1:0;const f=t=>{const k=Math.min(1,(t-t0)/dur),v=1-Math.pow(1-k,4);el.textContent=(to*v).toFixed(dec);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){D.count(e.target,+e.target.dataset.count);cio.unobserve(e.target)}}),{threshold:.5});
D.counters=()=>$$('[data-count]').forEach(e=>cio.observe(e));
D.qa=root=>$$('details.qa',root).forEach(d=>{$('summary',d).addEventListener('click',e=>{e.preventDefault();if(d.open){d.classList.remove('op');setTimeout(()=>d.open=false,550)}else{d.open=true;requestAnimationFrame(()=>d.classList.add('op'))}})});
requestAnimationFrame(()=>{document.body.classList.add('ready');D.observe();D.counters();D.qa(document)});
})();
