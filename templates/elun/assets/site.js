(function(){
const D=window.EL,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];D.$=$;D.$$=$$;
const page=document.body.dataset.page||'home';
D.MARK='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="16" cy="16" r="3" fill="#F2542D"/></svg>';
const inv=document.body.dataset.inv=='1';
const hdr=document.createElement('header');hdr.className='hdr'+(inv?' inv':'');
hdr.innerHTML=`<a class="who" href="index.html"><span style="width:30px;height:30px;display:block">${D.MARK}</span><div><b>${D.brand}</b><span>Skin Lab, London</span></div></a><a class="mark" href="index.html" aria-label="Home">${D.MARK}</a><div class="hr"><button class="bagb" id="bagb" aria-label="Open bag">Bag <i id="bagn">0</i></button><a class="btn" href="index.html#builder">Build my routine</a></div>`;
document.body.prepend(hdr);
// dock nav, like Iris
const NAV=[['Home','index.html','home'],['Shop','shop.html','shop'],['Science','science.html','science'],['Journal','journal.html','journal'],['Contact','contact.html','contact']];
const dock=document.createElement('nav');dock.className='dock';dock.setAttribute('aria-label','Main');
dock.innerHTML=`<span class="ap" style="color:#fff">${D.MARK}</span><span class="hl"></span>${NAV.map(n=>`<a href="${n[1]}" class="${n[2]==page||(page=='product'&&n[2]=='shop')||(page=='post'&&n[2]=='journal')?'cur':''}">${n[0]}</a>`).join('')}`;
document.body.append(dock);
const hl=$('.hl',dock),links=$$('a',dock);const mv=a=>{hl.style.left=a.offsetLeft+'px';hl.style.width=a.offsetWidth+'px';hl.style.opacity=1};
links.forEach(a=>a.addEventListener('pointerenter',()=>mv(a)));dock.addEventListener('pointerleave',()=>{const c=$('a.cur',dock);c?mv(c):hl.style.opacity=0});
const showDock=()=>{dock.classList.toggle('on',scrollY>innerHeight*.35||page!='home');const c=$('a.cur',dock);if(c&&!dock.matches(':hover'))mv(c)};addEventListener('scroll',showDock,{passive:true});setTimeout(showDock,400);
// ---------- bag
let cart=[];try{cart=JSON.parse(localStorage.getItem('el_cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('el_cart',JSON.stringify(cart))}catch(e){}};
const scrim=document.createElement('div');scrim.className='scrim';const bag=document.createElement('aside');bag.className='bag';bag.setAttribute('aria-label','Your bag');
bag.innerHTML=`<div class="bh"><b>Your bag</b><button class="x" aria-label="Close bag">×</button></div><div class="ship" id="ship"></div><div class="items" id="items"></div><div class="bf"><div class="tot"><span>Subtotal</span><b class="mono" id="btot2">£0</b></div><button class="btn" id="chk">Checkout</button><p style="text-align:center;margin-top:10px;font-size:12px;color:var(--mut)">Free returns within 30 days.</p></div>`;
document.body.append(scrim,bag);
D.openBag=()=>{bag.classList.add('on');scrim.classList.add('on')};const close=()=>{bag.classList.remove('on');scrim.classList.remove('on')};
scrim.onclick=close;$('.x',bag).onclick=close;$('#bagb').onclick=D.openBag;addEventListener('keydown',e=>{if(e.key=='Escape')close()});
const draw=()=>{const n=cart.reduce((a,c)=>a+c.q,0),tot=cart.reduce((a,c)=>a+c.q*D.prod(c.id).p,0);$('#bagn').textContent=n;$('#btot2').textContent=D.fmt(tot);
 const left=40-tot;$('#ship').innerHTML=(left>0?`Add <b>${D.fmt(left)}</b> for free UK delivery`:'You have free UK delivery')+`<div class="bar"><i style="width:${Math.min(100,tot/40*100)}%"></i></div>`;
 $('#items').innerHTML=cart.length?cart.map((c,i)=>{const p=D.prod(c.id);return `<div class="it"><div class="ti"><img src="${p.img}" alt=""></div><div><b>${p.n}</b><span class="mono">${p.code} · ${p.size}</span><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Less">−</button><em>${c.q}</em><button data-i="${i}" data-d="1" aria-label="More">+</button></div></div><div class="pr mono">${D.fmt(p.p*c.q)}<button class="rm" data-r="${i}">Remove</button></div></div>`}).join(''):'<p class="empty">Your bag is empty.</p>';
 $$('#items [data-d]').forEach(b=>b.onclick=()=>{const c=cart[b.dataset.i];c.q=Math.max(1,c.q+ +b.dataset.d);save();draw()});
 $$('#items [data-r]').forEach(b=>b.onclick=()=>{cart.splice(b.dataset.r,1);save();draw()})};
D.add=(id,q=1,from,quiet)=>{const ex=cart.find(c=>c.id==id);if(ex)ex.q+=q;else cart.push({id,q});save();draw();const b=$('#bagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');if(!quiet)D.toast(D.prod(id).n+' added','View bag',D.openBag)};
$('#chk').onclick=()=>D.toast('This is a template. Connect your shop to enable checkout.');
draw();
// ---------- toast
const t=document.createElement('div');t.className='toast';document.body.append(t);let tt;
D.toast=(msg,btn,fn)=>{t.innerHTML=`<span>${msg}</span>${btn?`<button>${btn}</button>`:''}`;if(btn)$('button',t).onclick=()=>{fn&&fn();t.classList.remove('on')};t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)};
// ---------- footer
const ft=document.createElement('footer');ft.className='ftr';
ft.innerHTML=`<div class="wrap"><div class="fg"><div><h4>Lab notes</h4><h3 style="max-width:18ch">New research and launches, once a month.</h3><form class="nl" onsubmit="event.preventDefault();this.innerHTML='<span style=&quot;display:flex;align-items:center;padding:0 16px&quot;>Thank you. You are on the list.</span>'"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn" type="submit">Join</button></form></div>
<div class="fl"><h4>Shop</h4>${D.products.map(p=>`<a href="product.html?id=${p.id}">${p.code} ${p.short}</a>`).join('')}</div>
<div class="fl"><h4>ELUN</h4><a href="science.html">Science</a><a href="journal.html">Journal</a><a href="contact.html">Contact</a><a href="#">Stockists</a></div>
<div class="fl"><h4>Contact</h4><a href="mailto:${D.email}">${D.email}</a><a href="#">Instagram</a><a href="#">TikTok</a><span style="font-size:13px;color:var(--mut);display:block;margin-top:6px">${D.addr}</span></div></div>
<div class="big" aria-hidden="true">${D.brand}</div><div class="fb"><span>© ${new Date().getFullYear()} ${D.full}. Fragrance free. Never tested on animals.</span><span><a href="#">Terms</a> · <a href="#">Privacy</a></span></div></div>`;
document.body.append(ft);
// ---------- helpers
D.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');D.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.observe=()=>$$('.rv:not(.in)').forEach(e=>D.io.observe(e));
D.count=(el,to,dur=1600,pre='',suf='')=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur),v=1-Math.pow(1-k,4);el.textContent=pre+Math.round(to*v)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){D.count(e.target,+e.target.dataset.count);cio.unobserve(e.target)}}),{threshold:.5});
D.counters=()=>$$('[data-count]').forEach(e=>cio.observe(e));
D.qa=root=>$$('details.qa',root).forEach(d=>{$('summary',d).addEventListener('click',e=>{e.preventDefault();if(d.open){d.classList.remove('op');setTimeout(()=>d.open=false,550)}else{d.open=true;requestAnimationFrame(()=>d.classList.add('op'))}})});
document.body.classList.add('ready');requestAnimationFrame(()=>{D.observe();D.counters()});
})();

/* smooth wheel scrolling; phones keep native momentum */
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.Lenis)return;document.querySelectorAll('.items,[data-scroll]').forEach(e=>e.setAttribute('data-lenis-prevent',''));const l=new Lenis({lerp:.085,wheelMultiplier:.9,smoothWheel:true,syncTouch:false});window.__lenis=l;(function r(t){l.raf(t);requestAnimationFrame(r)})(0)})();
