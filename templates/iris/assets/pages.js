/* Iris Novak · inner pages */
(()=>{
const D=window.IR,$=D.$,$$=D.$$,page=document.body.dataset.page;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* loupe: a full-screen viewer with zoom and arrow keys */
const loupe=(list)=>{const L=$('#loupe');if(!L)return()=>{};let i=0;const im=L.querySelector('img'),cap=L.querySelector('figcaption');
 const show=k=>{i=(k+list.length)%list.length;im.classList.remove('z');im.style.transform='';im.src=list[i][0];cap.textContent=list[i][1]};
 const open=k=>{show(k);L.hidden=false;requestAnimationFrame(()=>L.classList.add('on'));document.body.style.overflow='hidden';D.snd('tick')};
 const close=()=>{L.classList.remove('on');setTimeout(()=>{L.hidden=true},400);document.body.style.overflow=''};
 L.querySelector('.x').onclick=close;L.querySelector('.p').onclick=()=>show(i-1);L.querySelector('.n').onclick=()=>show(i+1);
 L.onclick=e=>{if(e.target===L)close()};
 im.onclick=e=>{const r=im.getBoundingClientRect();if(im.classList.toggle('z')){im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;im.style.transform='scale(2.2)'}else im.style.transform=''};
 im.onpointermove=e=>{if(!im.classList.contains('z'))return;const r=im.getBoundingClientRect();im.style.transformOrigin=`${clamp((e.clientX-r.left)/r.width*100*2.2-60,0,100)}% ${clamp((e.clientY-r.top)/r.height*100*2.2-60,0,100)}%`};
 addEventListener('keydown',e=>{if(L.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
 return open};
const segInd=seg=>{const i=seg.querySelector('i'),b=seg.querySelector('button.on');i.style.left=b.offsetLeft+'px';i.style.width=b.offsetWidth+'px'};

if(page==='portfolio'){
 const CATS=['All',...new Set(D.projects.map(p=>p.cat))];let cur=D.q('c')&&CATS.includes(D.q('c'))?D.q('c'):'All';
 $('#cats').innerHTML=CATS.map(c=>`<button class="${c===cur?'on':''}">${c}</button>`).join('');
 $('#plist').innerHTML=D.projects.map((p,i)=>D.pc(p,i)).join('');
 const apply=()=>{$$('#plist .pc').forEach((el,i)=>el.classList.toggle('hide',cur!=='All'&&D.projects[i].cat!==cur));$$('#cats button').forEach(b=>b.classList.toggle('on',b.textContent===cur))};apply();
 $('#cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;cur=b.textContent;apply();D.snd('tick')};
 let n=0;const all=[];
 $('#sheet').innerHTML=D.projects.map(p=>`<div><div class="lab"><span>${p.t.toUpperCase()} · ${p.date.slice(0,4)}</span><a href="project.html?p=${p.slug}">Open project →</a></div><div class="strip"><div class="fr">${p.img.map((s,k)=>{all.push([s,`${p.t} · frame ${n+1}`]);const idx=n++;return `<button data-i="${idx}" aria-label="${p.t}, frame ${idx+1}"><img src="${s}" alt="" loading="lazy"><span class="no">${idx+1}A ▸</span>${k===0?'<span class="sel"></span>':''}</button>`}).join('')}</div></div></div>`).join('');
 const open=loupe(all);$('#sheet').onclick=e=>{const b=e.target.closest('button[data-i]');if(b)open(+b.dataset.i)};
 const seg=$('#view');requestAnimationFrame(()=>segInd(seg));addEventListener('resize',()=>segInd(seg));
 seg.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#view button').forEach(x=>x.classList.toggle('on',x===b));segInd(seg);const sh=b.dataset.v==='sheet';$('#sheet').hidden=!sh;$('#plist').hidden=sh;$('#cats').style.visibility=sh?'hidden':'';D.snd('tick')};
}

if(page==='project'){
 const P=D.projects,k=Math.max(0,P.findIndex(p=>p.slug===D.q('p'))),p=P[k],nx=P[(k+1)%P.length];
 document.title=`${p.t} · ${D.brand}`;$('#pcat').textContent=p.cat;$('#pt').textContent=p.t;$('#psum').textContent=p.sum;
 const hi=$('#phero img');hi.src=p.img[0];hi.alt=p.t;$('#pexif').innerHTML=p.cam.split(' · ').map(s=>`<span>${s}</span>`).join('')+'<span>RAW</span>';
 $('#pmeta').innerHTML=[['Client',p.client],['Category',p.cat],['Date',D.fmt(p.date)],['Location',p.loc]].map(m=>`<div><small>${m[0]}</small>${m[1]}</div>`).join('');
 $('#pbody').innerHTML=p.body.map(t=>`<p>${t}</p>`).join('');
 const gal=[p.img[1],p.img[2]];$('#pgal').innerHTML=gal.map((s,i)=>`<button class="rv d${i}" data-i="${i}" aria-label="Open photo ${i+1}"><img src="${s}" alt="${p.t}, photo ${i+2}" loading="lazy"></button>`).join('');
 const open=loupe([p.img[0],...gal].map((s,i)=>[s,`${p.t} · ${i+1} of 3`]));$('#pgal').onclick=e=>{const b=e.target.closest('button');if(b)open(+b.dataset.i+1)};$('#phero').onclick=()=>open(0);$('#phero').style.cursor='zoom-in';
 $('#pnext').href=`project.html?p=${nx.slug}`;$('#pnext b').textContent=nx.t;$('#pnext img').src=nx.img[0];
 addEventListener('scroll',()=>{const r=$('#phero').getBoundingClientRect();hi.style.transform=`translateY(${clamp(-r.top*.12,-80,0)-0}px)`},{passive:true});
}

if(page==='blog'){
 const CATS=['All',...new Set(D.posts.map(p=>p.cat))];let cur='All';
 $('#bcats').innerHTML=CATS.map(c=>`<button class="${c===cur?'on':''}">${c}</button>`).join('');
 $('#blist').innerHTML=D.posts.map((p,i)=>D.bc(p,i)).join('');
 $('#bcats').onclick=e=>{const b=e.target.closest('button');if(!b)return;cur=b.textContent;$$('#bcats button').forEach(x=>x.classList.toggle('on',x===b));$$('#blist .bc').forEach((el,i)=>el.classList.toggle('hide',cur!=='All'&&D.posts[i].cat!==cur))};
}

if(page==='post'){
 const b=D.posts.find(x=>x.slug===D.q('p'))||D.posts[0];document.title=`${b.t} · ${D.brand}`;
 $('#bmeta').innerHTML=`<span class="pill">${b.cat}</span><span>${D.fmt(b.date)}</span><span>· ${Math.max(2,Math.round(b.body.join(' ').split(' ').length/200))} min read</span>`;
 $('#bt').textContent=b.t;$('#bex').textContent=b.ex;$('#bcov img').src=b.img;$('#btext').innerHTML=b.body.map((t,i)=>`<p class="rv">${t}</p>`).join('');
 $('#bmore').innerHTML=D.posts.filter(x=>x!==b).slice(0,3).map((p,i)=>D.bc(p,i)).join('');
 addEventListener('scroll',()=>{const a=$('.post'),r=a.getBoundingClientRect();$('#pprog').style.width=clamp(-r.top/(r.height-innerHeight)*100,0,100)+'%'},{passive:true});
}

if(page==='about'){
 const S=[[parseInt(D.stats.years),'+','years behind the camera'],[parseInt(D.stats.brands),'+','brands and creatives'],[parseInt(D.stats.turn),'','day gallery delivery']];
 $('#abs').innerHTML=S.map(s=>`<div><b data-n="${s[0]}" data-s="${s[1]}">0</b><small>${s[2]}</small></div>`).join('');
 new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();$$('#abs b').forEach(b=>{const n=+b.dataset.n,t0=performance.now();(function f(t){const u=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-u,3)));b.textContent=v+(u===1?b.dataset.s:'');if(u<1)requestAnimationFrame(f)})(t0)})},{threshold:.4}).observe($('#abs'));
 const IC={cam:'<path d="M6 14h7l3-4h14l3 4h9v24H6z"/><circle cx="23" cy="26" r="8"/><circle cx="23" cy="26" r="3.5"/>',lens:'<rect x="10" y="8" width="26" height="30" rx="4"/><path d="M10 16h26M10 21h26M10 30h26"/><ellipse cx="23" cy="38" rx="13" ry="3"/>',light:'<path d="M23 6 6 22h34z"/><path d="M23 22v20M15 42h16"/>',meter:'<rect x="12" y="6" width="22" height="34" rx="5"/><rect x="16" y="11" width="14" height="9" rx="2"/><circle cx="23" cy="30" r="4"/>'};
 const K=[['cam','Two mirrorless bodies','Full-frame, quiet shutters, always a spare on set.'],['lens','Fast primes','35, 50 and 85mm. Most of my work is made with these three.'],['light','Portable strobes','Two battery heads, big modifiers, works anywhere.'],['meter','Light meter','Old habits. It still gets skin tones right faster than anything.']];
 $('#bag').innerHTML=K.map((k,i)=>`<div class="kit rv d${i%3}"><svg class="ic" viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="1.6">${IC[k[0]]}</svg><div><h3>${k[1]}</h3><p>${k[2]}</p></div></div>`).join('');
 const T=[['2015','Assistant in a commercial studio','Four years of lighting other people’s pictures and learning how a set runs.'],['2019','First magazine commission','A twelve-page fashion story that paid for my first proper lens.'],['2021','Opened Studio 4','A daylight studio in Copenhagen’s meatpacking district.'],['Today','Fashion, brand and portrait','Working with designers, product brands and magazines across Europe.']];
 $('#tl').innerHTML='<i class="pr" id="tlp"></i>'+T.map(t=>`<div class="it"><span class="y">${t[0]}</span><div><h3>${t[1]}</h3><p>${t[2]}</p></div></div>`).join('');
 addEventListener('scroll',()=>{const tl=$('#tl'),r=tl.getBoundingClientRect(),p=clamp((innerHeight*.6-r.top)/r.height,0,1);$('#tlp').style.height=(p*(r.height-12))+'px';$$('#tl .it').forEach(it=>{it.classList.toggle('on',it.getBoundingClientRect().top<innerHeight*.6)})},{passive:true});
}

if(page==='contact'){
 $('#cmail').textContent=D.email;$('#cmail').href='mailto:'+D.email;$('#cphone').textContent=D.phone;$('#cstud').textContent=D.studio;
 $('#ktype').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#ktype button').forEach(x=>x.classList.toggle('on',x===b));D.snd('tick')};
 const L=['Two hours','Half day','Full day','Several days'],len=$('#len');const lu=()=>{$('#hrs').textContent=L[len.value-1];len.style.setProperty('--v',((len.value-1)/3*100)+'%')};len.oninput=lu;lu();
 const tick=()=>{const t=new Date(),s=t.toLocaleTimeString('en-GB',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit'}),d=t.toLocaleDateString('en-GB',{timeZone:'Europe/Copenhagen',weekday:'short'}),h=+s.slice(0,2);$('#ctime').textContent=s;$('#copen').textContent=(!['Sat','Sun'].includes(d)&&h>=9&&h<18)?'The studio is open. Replies today.':'The studio is closed. Replies next working day.'};tick();setInterval(tick,20000);
 $('#cform').onsubmit=e=>{e.preventDefault();const f=e.target,bad=[...f.querySelectorAll('[required]')].filter(x=>!x.checkValidity());$('#cerr').textContent=bad.length?'Please add your name, a valid email and a few words about the project.':'';if(bad.length){bad[0].focus();return}
  D.snd('shutter');$('#sent').hidden=false;develop();f.reset();lu()};
 $('#sentx').onclick=()=>$('#sent').hidden=true;
 /* the thank-you print develops like an instant photo */
 const develop=()=>{const c=$('#sentc'),x=c.getContext('2d'),im=new Image();im.src=D.projects[Math.floor(Math.random()*4)].img[0];
  im.onload=()=>{const t0=performance.now(),s=Math.max(c.width/im.width,c.height/im.height),w=im.width*s,h=im.height*s;(function f(t){const u=Math.min(1,(t-t0)/3200);x.filter=`brightness(${.15+u*.85}) saturate(${u}) sepia(${(1-u)*.6}) blur(${(1-u)*3}px)`;x.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);x.filter='none';if(u<1)requestAnimationFrame(f)})(t0)}};
}

if(page==='404'){
 const h=$('#nft');h.innerHTML=[...h.textContent].map(ch=>`<span>${ch===' '?'&nbsp;':ch}</span>`).join('');const sp=[...h.children];
 const set=(x,y)=>sp.forEach(s=>{const r=s.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-x,r.top+r.height/2-y);s.style.filter=`blur(${clamp((d-60)/22,0,12).toFixed(1)}px)`});
 set(-999,-999);addEventListener('pointermove',e=>set(e.clientX,e.clientY));
 if(!matchMedia('(pointer:fine)').matches){let t=0;setInterval(()=>{const r=h.getBoundingClientRect();t+=.05;set(r.left+r.width*(.5+.5*Math.sin(t)),r.top+r.height/2)},50)}
}
D.reveal();
})();
