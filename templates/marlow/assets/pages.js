(function(){
const D=window.MW,{$,$$}=D,P=document.body.dataset.page,Q=new URLSearchParams(location.search),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wi=(p,i)=>`<a class="wi rv" data-cat="${p.tags.join('|')}" href="case.html?id=${p.id}" style="transition-delay:${(i%2)*.08}s"><div class="im"><img src="${p.img}" alt="${p.n} website" loading="lazy" decoding="async"><div class="ph"><img src="${p.mob}" alt="" loading="lazy"></div></div><div class="row"><h3>${p.n}</h3><span class="lab">${p.cat} · ${p.y}</span></div><p class="mut">${p.x}</p></a>`;
const tilt=el=>{if(!matchMedia('(hover:hover)').matches)return;el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(1000px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});el.addEventListener('mouseleave',()=>el.style.transform='')};
const faq=[['How long does a website take?','Most sites take five to eight weeks from first call to launch. A one-page site can be done in three.'],['Do you build the site too?','Yes. I design and build, usually in Framer or Webflow, so your team can edit it without a developer.'],['What do you need from me?','A short brief, access to your brand files, and one person who can make decisions quickly.'],['Can you work with my developers?','Of course. I hand over files, motion specs and a component library they can build from.'],['How do payments work?','Half to start and half at launch. Retainers are billed monthly.']];
const faqH=()=>faq.map(q=>`<details class="qa"><summary>${q[0]}<i>+</i></summary><div class="fa"><div><p>${q[1]}</p></div></div></details>`).join('');
const qa=r=>$$('details.qa',r).forEach(d=>$('summary',d).addEventListener('click',e=>{e.preventDefault();if(d.open){d.classList.remove('op');setTimeout(()=>d.open=false,500)}else{d.open=true;requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('op')))}}));
if(P=='work'){
 const cats=['All','Web design','Interface','Build','Motion','Direction'];$('#wf').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
 $('#wg').innerHTML=D.projects.map(wi).join('');$$('.wi .im').forEach(tilt);
 $$('#wf button').forEach(b=>b.onclick=()=>{$$('#wf button').forEach(x=>x.classList.toggle('on',x==b));$$('.wi').forEach(w=>{const on=b.textContent=='All'||w.dataset.cat.split('|').includes(b.textContent);w.classList.toggle('hide',!on);if(on)w.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'})})});
}
if(P=='case'){
 const p=D.p(Q.get('id'));document.title=p.n+' · '+D.name;const i=D.projects.indexOf(p);
 $('#cl').textContent=`(${String(i+1).padStart(2,'0')}) ${p.cat} · ${p.y}`;$('#cn').textContent=p.n;$('#cx').textContent=p.x;
 $('#cfx').innerHTML=[['Client',p.client],['Role',p.role],['Timeline',p.len],['Year',p.y]].map(f=>`<div><span class="lab">${f[0]}</span><b>${f[1]}</b></div>`).join('');
 const img=$('#cimg');img.src=p.long;img.alt='Full scroll of the '+p.n+' website';
 const vp=$('#cvp');let ty=0,cur=0;const mx=()=>Math.max(0,img.offsetHeight-vp.offsetHeight);
 vp.addEventListener('mousemove',e=>{const r=vp.getBoundingClientRect();ty=clamp((e.clientY-r.top)/r.height,0,1)*mx()});
 vp.addEventListener('wheel',e=>{const m=mx();if((e.deltaY>0&&ty<m)||(e.deltaY<0&&ty>0)){e.preventDefault();ty=clamp(ty+e.deltaY,0,m)}},{passive:false});
 let ts=0;vp.addEventListener('touchstart',e=>ts=e.touches[0].clientY,{passive:true});vp.addEventListener('touchmove',e=>{const y=e.touches[0].clientY;ty=clamp(ty+(ts-y)*1.5,0,mx());ts=y},{passive:true});
 const lp=()=>{cur+=(ty-cur)*.12;img.style.transform=`translateY(${-cur}px)`;requestAnimationFrame(lp)};lp();
 $('#cs').innerHTML=[['The challenge',p.ch],['The approach',p.ap],['The result',p.rs]].map(s=>`<div class="csec rv"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
 const dec=String(p.m[0]).includes('.')?1:0;$('#cm').innerHTML=`<b class="num" data-to="${p.m[0]}" data-dec="${dec}" data-suf="${p.m[1]}">0</b><span>${p.m[2]}</span>`;D.counters($('#cm'));
 const others=D.projects.filter(x=>x!==p);$('#mobs').innerHTML=[p,...others.slice(0,2)].map((x,j)=>`<div class="rv" style="transition-delay:${j*.08}s"><img src="${j==1?p.mob:x.mob}" alt="" loading="lazy"></div>`).join('');
 $('#mobs').innerHTML=`<div class="rv"><img src="${p.mob}" alt="${p.n} on a phone" loading="lazy"></div><div class="rv" style="transition-delay:.08s"><img src="${p.img}" alt="" loading="lazy" style="aspect-ratio:600/1300;object-position:left top"></div><div class="rv" style="transition-delay:.16s"><img src="${p.mob}" alt="" loading="lazy" style="object-position:bottom"></div>`;
 const n=D.projects[(i+1)%D.projects.length];$('#nxt').href='case.html?id='+n.id;$('#nxt').innerHTML=`<div><span class="lab">Next project</span><h2 class="h2" style="margin:12px 0">${n.n}</h2><p class="mut">${n.x}</p></div><div class="im"><img src="${n.img}" alt="" loading="lazy"></div>`;
}
if(P=='about'){
 $('#exp').innerHTML=D.exp.map(e=>`<div class="rv"><span class="lab">${e[0]}</span><div><b>${e[1]}</b><span class="mut">${e[2]}</span></div></div>`).join('');
 $('#tools').innerHTML=D.tools.map(t=>`<span>${t}</span>`).join('');
 $('#ast').innerHTML=D.stats.map((s,i)=>`<div class="rv" style="transition-delay:${i*.08}s"><b class="num" data-to="${s[0]}" data-suf="${s[1]}">0</b><span>${s[2]}</span></div>`).join('');D.counters($('#ast'));
}
if(P=='services'){
 $('#sgx').innerHTML=D.services.map((s,i)=>`<div class="sx rv" style="transition-delay:${(i%2)*.08}s"><span class="n">0${i+1}</span><h3>${s.n}</h3><p class="mut" style="max-width:36ch">${s.x}</p><ul>${s.d.map(d=>`<li>${d}</li>`).join('')}</ul><div class="fr"><span class="lab">From</span><b>${s.from}</b></div></div>`).join('');
 $('#fq').innerHTML=faqH();qa($('#fq'));
}
if(P=='blog'){
 const cats=['All',...new Set(D.posts.map(p=>p.cat))];$('#bf').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
 const draw=c=>{$('#bl').innerHTML=D.posts.filter(p=>c=='All'||p.cat==c).map((p,i)=>`<a href="post.html?id=${p.id}" style="animation:fi .7s ${i*.05}s both cubic-bezier(.16,1,.3,1)"><span class="th"><img src="${p.img}" alt="" loading="lazy"></span><div><span class="lab">${p.cat} · ${p.min} min</span><h3 style="margin-top:6px">${p.t}</h3></div><span class="lab">${D.date(p.d)}</span></a>`).join('')};draw('All');
 $$('#bf button').forEach(b=>b.onclick=()=>{$$('#bf button').forEach(x=>x.classList.toggle('on',x==b));draw(b.textContent)});
 const s=document.createElement('style');s.textContent='@keyframes fi{from{opacity:0;transform:translateY(20px)}}';document.head.append(s);
}
if(P=='post'){
 const p=D.post(Q.get('id'));document.title=p.t+' · '+D.name;
 $('#pt').textContent=p.t;$('#pm').textContent=`${p.cat} · ${D.date(p.d)} · ${p.min} min read`;$('#pi').src=p.img;
 const B={type:['Before colours, before layouts, I pick the typeface. It decides how loud the site can be and how much it can say at once.','A condensed face lets you set big words without wrapping. A wide one slows the reader down. Neither is better, but they make different sites.','Choose the type first and half the other decisions make themselves.'],motion:['Good motion answers a question the reader has not asked yet: where did that come from, and where should I look next?','If an animation does not help someone read, compare or find something, it is decoration. Decoration is fine in small doses.','Every move should have a job. If you cannot name it, cut it.'],mobile:['Most visitors will see your site on a phone first. So I design that version first, then let the desktop breathe.','Starting small forces the hard choices early: what matters, what can wait, and what can go.','A layout that works in 390 pixels will almost always work at 1440.'],brief:['A good brief fits on one page. It says who the site is for, what it must make them do, and what it must never look like.','I send clients five questions before the first call. The answers save weeks of back and forth later.','If you cannot say what success looks like, the design will never be finished.'],hero:['The top of the page has three jobs: say what you do, show why it is different, and give one clear next step.','Everything else, from the animation to the photo, should serve those three jobs or get out of the way.','A hero that is beautiful but unclear is a very expensive way to lose people.'],price:['I show starting prices on my site. It saves both of us a call when the budget does not fit.','A fixed price per project means you know the cost before we start, and I have a reason to keep things focused.','Clear prices attract clients who are ready to decide.']}[p.id];
 $('#pb').innerHTML=`<p>${B[0]}</p><p>${B[1]}</p><blockquote>${B[2]}</blockquote><h2>Try it on your own site</h2><ul><li>Open your homepage on your phone.</li><li>Ask whether a stranger would know what you do in five seconds.</li><li>Fix the first thing that gets in the way.</li></ul><p>If you would like a second pair of eyes, I am happy to take a look.</p>`;
 const rp=$('.rp');addEventListener('scroll',()=>{const a=$('.art'),r=a.getBoundingClientRect();rp.style.transform=`scaleX(${clamp(-r.top/(r.height-innerHeight*.6),0,1)})`},{passive:true});
 $('#cp').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{});D.toast('Link copied')};
}
if(P=='contact'){
 const groups={svc:D.services.map(s=>s.n),bud:['Under €5k','€5k to €10k','€10k to €20k','€20k+'],when:['As soon as possible','In 1 to 2 months','Later this year']};
 Object.entries(groups).forEach(([k,v])=>{$('#'+k).innerHTML=v.map(x=>`<button type="button">${x}</button>`).join('');$$('#'+k+' button').forEach(b=>b.onclick=()=>{if(k=='svc')b.classList.toggle('on');else $$('#'+k+' button').forEach(x=>x.classList.toggle('on',x==b));est()})});
 const est=()=>{const n=$$('#svc button.on').length;const b=$('#bud button.on');$('#est').textContent=n?`${n} service${n>1?'s':''} picked · usually ${3+n*2} to ${5+n*2} weeks`:'Pick what you need and I will estimate the timeline.'};est();
 $('#cclk').textContent='';D.clock($('#cclk'));
 $('#cform').onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){f.reportValidity();return}f.style.display='none';$('#ok').classList.add('on')};
 $('#cmail').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(D.email).catch(()=>{});D.toast('Email copied')};
}
D.observe();
})();
