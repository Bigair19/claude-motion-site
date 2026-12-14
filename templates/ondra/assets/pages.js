(function(){
const D=window.OD,{$,$$}=D,pg=document.body.dataset.page,Q=new URLSearchParams(location.search),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fine=matchMedia('(pointer:fine)').matches;
const pad=n=>String(n).padStart(2,'0');
const after=()=>{$$('[data-split]').forEach(D.split);D.observe();D.counters()};
/* STUDIO */
if(pg=='studio'){
 const strip=$$('.strip img');addEventListener('scroll',()=>strip.forEach((im,i)=>{const r=im.parentNode.getBoundingClientRect(),k=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform=`translateY(${k*(i?-8:8)}%)`}),{passive:true});
 const M=[[2017,'Two people, one desk','Maya and Theo start taking freelance web projects from a shared table.'],[2018,'First brand project','A bakery rebrand turns into packaging, signage and a shop site.'],[2019,'A real studio','We move into Rua das Flores and hire our first designer.'],[2020,'Remote by default','Every client meeting moves online. Most of them stay there.'],[2021,'SEO joins the team','Search work grows from an add-on into its own service.'],[2022,'Ines arrives','Our creative director brings packaging and art direction in-house.'],[2023,'Monthly plans','Clients ask us to stay on after launch, so we build a plan for it.'],[2024,'Energy and logistics','Bigger, more technical clients. Plainer language than ever.'],[2025,'Social kits','Template systems so teams can post on brand without us.'],[2026,'Today','Four people, a short list of clients and room for two more this quarter.']];
 const tr=$('#tlt');tr.innerHTML=M.map(m=>`<div class="tlc"><span class="lab mono">${m[1]}</span><div><b class="mono">${m[0]}</b><p style="margin-top:10px">${m[2]}</p></div></div>`).join('');
 let x=0,v=0,drag=null;const max=()=>Math.max(0,tr.scrollWidth-innerWidth);const bar=$('#tlbar');
 const set=()=>{x=clamp(x,-max(),0);tr.style.transform=`translateX(${x}px)`;const k=max()?-x/max():0;bar.style.width=(20+80*k)+'%'};
 tr.addEventListener('pointerdown',e=>{drag={x0:e.clientX,s:x,t:performance.now()};tr.setPointerCapture(e.pointerId)});
 tr.addEventListener('pointermove',e=>{if(!drag)return;const nx=drag.s+(e.clientX-drag.x0);v=nx-x;x=nx;set()});
 tr.addEventListener('pointerup',()=>{drag=null;(function m(){v*=.92;x+=v;set();if(Math.abs(v)>.5)requestAnimationFrame(m)})()});
 tr.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x-=e.deltaX;set()}},{passive:false});
 // also move with page scroll
 const tl=$('.tl');addEventListener('scroll',()=>{if(drag)return;const r=tl.getBoundingClientRect(),k=clamp((innerHeight-r.top)/(innerHeight+r.height),0,1);x=-max()*clamp((k-.2)/.6,0,1);set()},{passive:true});set();
 const A=[['Best small studio website','Regional web awards','2026'],['Brand system of the year, shortlist','Independent design awards','2025'],['Site of the day','Online design gallery','2024'],['Top performing agency site','Web performance roundup','2023']];
 const imgs=['img/p1.webp','img/p3.webp','img/p2.webp','img/p6.webp'];
 $('#aw').innerHTML=`<div class="awh"><span>No.</span><span>Award</span><span>From</span><span>Year</span></div>`+A.map((a,i)=>`<div class="awr" data-i="${i}"><span class="mono">(00${i+1})</span><span class="t">${a[0]}</span><span>${a[1]}</span><span class="y mono">${a[2]}</span></div>`).join('');
 const ai=$('#awimg'),aim=$('img',ai);let ax=0,ay=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});(function l(){ax+=(tx-ax)*.15;ay+=(ty-ay)*.15;ai.style.left=ax+'px';ai.style.top=ay+'px';requestAnimationFrame(l)})();
 if(fine)$$('.awr').forEach(r=>{r.addEventListener('pointerenter',()=>{aim.src=imgs[r.dataset.i];ai.classList.add('on')});r.addEventListener('pointerleave',()=>ai.classList.remove('on'))});
 $('#vals').innerHTML=[['Talk like people','No jargon in meetings or on your site. If we cannot explain it simply, we do not understand it yet.'],['One price, written down','A fixed quote before we start. If the scope changes, you hear about it first.'],['Build for your team','Every site is handed over in a tool your people can edit on day one.'],['Measure what matters','We agree on two or three numbers that matter and report on those.']].map((v,i)=>`<div class="val rv"><i class="mono">0${i+1}</i><div><b>${v[0]}</b><p>${v[1]}</p></div></div>`).join('');
 $('#tm').innerHTML=D.team.map((t,i)=>`<div class="mem rv" style="transition-delay:${i*.08}s"><img src="${t[2]}" alt="${t[0]}, ${t[1]}" loading="lazy"><div class="mi"><span>${t[1]}</span><b>${t[0]}</b><em>Say hello →</em></div></div>`).join('');
 $('#stb').innerHTML=D.btn("Start a project",'contact.html','lime');
}
/* PROJECTS */
if(pg=='projects'){
 const inds=['All',...new Set(D.projects.map(p=>p.ind))];
 $('#fl').innerHTML=inds.map((x,i)=>`<button class="${i?'':'on'}" data-f="${x}">${x}<sup>${pad(x=='All'?D.projects.length:D.projects.filter(p=>p.ind==x).length)}</sup></button>`).join('');
 const g=$('#pgrid');g.innerHTML=D.projects.map(p=>`<a class="pcard rv" href="project.html?id=${p.id}" data-ind="${p.ind}"><div class="im"><img src="${p.img}" alt="${p.n} project" loading="lazy"><div class="sw">${p.c.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div><div class="meta"><b>${p.n}.</b><span>${p.scope.join(', ')}<br>${p.ind} / ${p.y}</span></div></a>`).join('');
 const cards=$$('.pcard',g);cards.forEach(c=>D.tag(c,'View case <b>↗</b>'));
 const flip=fn=>{const f=cards.map(c=>c.getBoundingClientRect());fn();cards.forEach((c,i)=>{if(c.hidden)return;const l=c.getBoundingClientRect(),o=f[i];if(!o.width){c.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'});return}c.animate([{transform:`translate(${o.left-l.left}px,${o.top-l.top}px) scale(${o.width/l.width})`,transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'})})};
 $$('#fl button').forEach(b=>b.onclick=()=>{$$('#fl button').forEach(x=>x.classList.toggle('on',x==b));flip(()=>cards.forEach(c=>c.hidden=!(b.dataset.f=='All'||c.dataset.ind==b.dataset.f)))});
 $$('#vt button').forEach(b=>b.onclick=()=>{$$('#vt button').forEach(x=>x.classList.toggle('on',x==b));flip(()=>g.classList.toggle('list',b.dataset.v=='list'))});
}
/* PROJECT */
if(pg=='project'){
 const p=D.proj(Q.get('id')),i=D.projects.indexOf(p),nx=D.projects[(i+1)%D.projects.length];
 document.title=`${p.n}. · Case study · ${D.full}`;
 $('#pn').textContent=p.n+'.';
 $('#pjm').innerHTML=[['Year',p.y],['Industry',p.ind],['Scope of work',p.scope.join(' / ')],['Timeline',p.weeks+' weeks']].map(m=>`<div class="rv"><span>${m[0]}</span><b>${m[1]}</b></div>`).join('');
 $('#phimg').src=p.img;$('#phimg').alt=p.n+' project';
 $('#intro').textContent=p.intro;$('#chal').innerHTML=p.chal.map(c=>`<li class="rv">${c}</li>`).join('');$('#sol').textContent=p.sol;
 const lum=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)/255};
 $('#pal').innerHTML=[...p.c,'#F5F5F5'].map((c,j)=>`<div class="rv" style="background:${c};color:${lum(c)>.6?'#0A0A0A':'#fff'};${c=='#F5F5F5'?'box-shadow:inset 0 0 0 1px #E7E7E7':''}"><span>${['Primary','Accent','Neutral'][j]}</span><b class="mono">${c.toUpperCase()}</b></div>`).join('');
 $('#pq').textContent=p.quote[0];$('#pqw').textContent=p.quote[1]+', '+p.quote[2];
 $('#nxn').textContent=nx.n+'.';$('#nximg').src=nx.img;
 const hero=$('.pjhero');addEventListener('scroll',()=>{const k=clamp(scrollY/innerHeight,0,1);hero.style.transform=`scale(${1-k*.06})`;hero.style.borderRadius=(22+k*20)+'px'},{passive:true});
 // hold to open next project
 const nxt=$('#nxt'),ring=$('#hring');let t0=0,raf=0;const go=()=>location.href='project.html?id='+nx.id;
 const down=()=>{t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/900);ring.style.strokeDashoffset=283*(1-k);if(k>=1){go();return}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 const up=()=>{cancelAnimationFrame(raf);ring.style.transition='stroke-dashoffset .4s';ring.style.strokeDashoffset=283;setTimeout(()=>ring.style.transition='',400)};
 nxt.addEventListener('pointerdown',down);nxt.addEventListener('pointerup',up);nxt.addEventListener('pointerleave',up);
 nxt.addEventListener('keydown',e=>{if(e.key=='Enter')go()});
}
/* BLOG */
if(pg=='blog'){
 const f=D.posts[0];
 $('#feat').href='post.html?id='+f.id;$('#feat').innerHTML=`<div class="im"><img src="${f.img}" alt=""></div><div class="tx"><span class="lab mono">${D.date(f.d)} · ${f.min} min read</span><div><span class="chip" style="background:var(--lime)">${f.cat}</span><h2 style="margin-top:14px">${f.t}</h2><p class="p" style="margin-top:12px">${f.x}</p></div>${'<span class="btn" style="width:max-content"><span class="t"><i>Read article</i><i>Read article</i></span><span class="ar">'+D.AR+D.AR+'</span></span>'}</div>`;
 const cats=['All',...new Set(D.posts.map(p=>p.cat))];$('#fl').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}" data-f="${c}">${c}</button>`).join('');
 const rest=D.posts.slice(1);const g=$('#bl3');
 let cat='All',q='';const draw=()=>{const L=rest.filter(p=>(cat=='All'||p.cat==cat)&&(p.t+' '+p.x).toLowerCase().includes(q));g.innerHTML=L.length?L.map((p,i)=>`<a class="bc" href="post.html?id=${p.id}" style="animation:fi .6s ${i*.06}s both"><div class="im"><img src="${p.img}" alt="" loading="lazy"></div><div class="tx"><span class="lab mono">${D.date(p.d)}</span><h3>${p.t}</h3><p>${p.x}</p><div class="ft2"><span class="chip" style="background:var(--bg)">${p.cat}</span><span class="lab mono">${p.min} min</span></div></div></a>`).join(''):`<div class="empty">Nothing matches “${q}”. Try another word.</div>`};
 const st=document.createElement('style');st.textContent='@keyframes fi{from{opacity:0;transform:translateY(20px)}}';document.head.append(st);
 draw();$$('#fl button').forEach(b=>b.onclick=()=>{$$('#fl button').forEach(x=>x.classList.toggle('on',x==b));cat=b.dataset.f;draw()});
 $('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();draw()});
}
/* POST */
if(pg=='post'){
 const p=D.post(Q.get('id')),i=D.posts.indexOf(p),nx=D.posts[(i+1)%D.posts.length];
 document.title=p.t+' · '+D.full;
 $('#pmeta').textContent=`${D.date(p.d)} · ${p.cat} · ${p.min} min read`;$('#pt').textContent=p.t;$('#pimg').src=p.img;
 const S=[['Start with the problem',[`${p.x} It sounds obvious, but most projects start with a solution someone has already picked.`,'Before anything else, we write down who the page is for, what they came to do and what would make them leave. That short list shapes every decision after it.']],
  ['What usually goes wrong',['The same few issues come up again and again:'],['Decisions made for a screenshot, not for daily use','Too many people approving small details','No owner for the site after launch','Nothing measured, so nothing improves']],
  ['A better way to work',['Keep the first version small. Ship it, watch how people use it, then improve the parts that matter. A site that changes every month beats a perfect site that never moves.'],null,'Good design is mostly a series of small, boring decisions made carefully.'],
  ['Where to begin this week',['Pick one page that matters most to your business. Read it as a stranger would. Write down every question it leaves unanswered, then answer them on the page.','If you want a second pair of eyes, send it to us. We are happy to take a look.']]];
 $('#art').innerHTML=S.map((s,j)=>`<h2 id="s${j}">${s[0]}</h2>${s[1].map(t=>`<p>${t}</p>`).join('')}${s[2]?`<ul>${s[2].map(l=>`<li>${l}</li>`).join('')}</ul>`:''}${s[3]?`<blockquote>${s[3]}</blockquote>`:''}`).join('');
 $('#toc').innerHTML=S.map((s,j)=>`<li><a href="#s${j}">${s[0]}</a></li>`).join('');
 $('#nxt').href='post.html?id='+nx.id;$('#nxtt').textContent=nx.t;
 const rp=$('#rp'),hs=$$('#art h2'),ls=$$('#toc a');
 addEventListener('scroll',()=>{const a=$('#art').getBoundingClientRect();rp.style.transform=`scaleX(${clamp(-a.top/(a.height-innerHeight*.6),0,1)})`;let on=0;hs.forEach((h,j)=>{if(h.getBoundingClientRect().top<innerHeight*.35)on=j});ls.forEach((l,j)=>l.classList.toggle('on',j==on))},{passive:true});
}
/* CONTACT */
if(pg=='contact'){
 const T=['Website','Brand','Social','SEO','Not sure yet'],W=['As soon as possible','Within 2 months','Later this year'];
 $('#ctype').innerHTML=T.map(t=>`<button type="button">${t}</button>`).join('');$('#cwhen').innerHTML=W.map(t=>`<button type="button">${t}</button>`).join('');
 const pre=Q.get('service');if(pre){const m={web:'Website',brand:'Brand',social:'Social',seo:'SEO'}[pre];$$('#ctype button').forEach(b=>{if(b.textContent==m)b.classList.add('on')})}
 const f=$('#cf'),rng=$('#bud'),bv=$('#budv');
 const B=v=>v>=40000?'€40,000+':'€'+(+v).toLocaleString('en-US');
 const rows={who:$('#b_who'),what:$('#b_what'),bud:$('#b_bud'),when:$('#b_when'),msg:$('#b_msg')};
 const set=(el,txt,ph)=>{const was=el.textContent;el.textContent=txt||ph;el.classList.toggle('empty2',!txt);if(txt&&txt!=was){el.classList.add('flash');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('flash'),500)}};
 const upd=()=>{const n=f.name.value.trim(),co=f.company.value.trim(),w=$$('#ctype .on').map(b=>b.textContent),wh=$$('#cwhen .on').map(b=>b.textContent)[0],m=f.msg.value.trim();
  bv.textContent=B(rng.value);
  set(rows.who,n?(n+(co?', '+co:'')):'','Your name');set(rows.what,w.join(', '),'Pick one or more');set(rows.bud,B(rng.value),'');set(rows.when,wh||'','Pick a timeline');set(rows.msg,m?(m.length>70?m.slice(0,70)+'…':m):'','A few lines about the project');
  const k=[n,f.email.value.trim(),w.length,wh,m].filter(Boolean).length;$('#bm').style.width=(k/5*100)+'%';$('#bk').textContent=k==5?'Ready to send':`${k} of 5 done`};
 $$('#ctype button').forEach(b=>b.onclick=()=>{b.classList.toggle('on');upd()});
 $$('#cwhen button').forEach(b=>b.onclick=()=>{$$('#cwhen button').forEach(x=>x.classList.toggle('on',x==b));upd()});
 f.addEventListener('input',upd);upd();
 f.addEventListener('submit',e=>{e.preventDefault();D.modal('Brief received.','Thank you. Maya will reply within one working day with a time for a short call.');f.reset();$$('#ctype .on,#cwhen .on').forEach(b=>b.classList.remove('on'));upd()});
}
/* 404 */
if(pg=='404'){
 $$('.nfd span').forEach(s=>{let x=0,y=0,vx=0,vy=0,dr=null;const st=()=>{s.style.transform=`translate(${x}px,${y}px) rotate(${x*.05}deg)`};
  s.addEventListener('pointerdown',e=>{dr={x0:e.clientX-x,y0:e.clientY-y};s.setPointerCapture(e.pointerId);s.style.cursor='grabbing'});
  s.addEventListener('pointermove',e=>{if(!dr)return;x=e.clientX-dr.x0;y=e.clientY-dr.y0;st()});
  s.addEventListener('pointerup',()=>{dr=null;s.style.cursor='';(function sp(){vx=(vx-x*.08)*.86;vy=(vy-y*.08)*.86;x+=vx;y+=vy;st();if(Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy)>.3)requestAnimationFrame(sp);else{x=y=0;st()}})()})});
 $('#home').innerHTML=D.btn('Go back home','index.html','lime');
}
after();
})();
