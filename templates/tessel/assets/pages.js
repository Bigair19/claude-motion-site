(function(){
const D=window.TS,$=D.$,$$=D.$$,P=document.body.dataset.page,Q=new URLSearchParams(location.search);
const counters=root=>$$('[data-to]',root).forEach(el=>{new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();const dec=+(el.dataset.dec||0),suf=el.dataset.suf||'';D.count(el,+(el.dataset.from||0),+el.dataset.to,1600,dec,x=>x.toFixed(dec)+suf)}},{threshold:.4}).observe(el)});
const caseCard=c=>{const s=D.svc(c.svc);return `<a class="wc rv" data-svc="${c.svc}" href="case.html?id=${c.id}"><div class="im"><img src="${c.img}" alt="${c.sub}" loading="lazy" decoding="async"></div><div class="bd"><div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${s.c};margin-right:8px"></i>${s.n} · ${c.y}</span><h3>${c.n}</h3></div><div><b class="num">${c.m[0]}${c.m[1]}</b><small>${c.m[2]}</small></div></div></a>`};
const postCard=(p,i)=>`<a class="ic" href="post.html?id=${p.id}" style="animation-delay:${i*.06}s"><div class="im"><img src="${p.img}" alt="" loading="lazy" decoding="async"></div><div class="bd"><div class="m"><span>${p.cat}</span><span>${p.min} min read</span></div><h3>${p.t}</h3><span class="mut" style="margin-top:auto;font-size:14px">${D.date(p.d)}</span></div></a>`;
const faqHTML=f=>f.map(q=>`<details class="qa"><summary>${q[0]}<i>+</i></summary><div class="fa"><div><p>${q[1]}</p></div></div></details>`).join('');
const steps=[20,30,40,50,60,75,90,100,120,140,160,180,200,230,260,300,350,400,450,500,600,700,800,900,1000],ppl=v=>steps[Math.round(v/100*(steps.length-1))];
const roller=()=>{let last='';return (el,n)=>{const s=D.eur(n).replace('€',''),dg=s.replace(/,/g,'');if(last.length==s.length){$$('.d',el).forEach((d,i)=>d.style.transform=`translateY(-${dg[i]}em)`);last=s;return}last=s;el.innerHTML='€'+[...s].map(c=>/\d/.test(c)?`<span class="roll"><span class="d">${[...Array(10)].map((_,j)=>`<span>${j}</span>`).join('')}</span></span>`:c).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.d',el).forEach((d,i)=>{d.style.transitionDelay=i*.04+'s';d.style.transform=`translateY(-${dg[i]}em)`})))}};

if(P=='services'){
 $('#sg').innerHTML=D.services.map((s,i)=>`<a class="scard rv" href="service.html?id=${s.id}" style="--c:${s.c};transition-delay:${(i%2)*.08}s"><div class="top"><span class="sq"></span><span class="mut num">0${i+1}</span></div><div><h3>${s.n}</h3><p>${s.x}</p></div><div class="bt"><span>${s.mo?'Month to month':s.w[0]+' to '+s.w[1]+' weeks'}</span><span>From <b>${D.eur(s.fee)}${s.mo?'/mo':''}</b></span></div></a>`).join('');
 const syms=D.services.flatMap(s=>s.sym.map(x=>[x,s.id]));
 $('#ff').innerHTML=`<p class="mut" style="margin-bottom:12px">What feels wrong right now?</p><div class="chips">${syms.map(o=>`<button data-s="${o[1]}"><i style="background:${D.svc(o[1]).c}"></i>${o[0]}</button>`).join('')}</div><div class="ffr" id="ffr"></div>`;
 $$('#ff .chips button').forEach(b=>b.onclick=()=>{$$('#ff .chips button').forEach(x=>x.classList.toggle('on',x==b));const s=D.svc(b.dataset.s);const r=$('#ffr');r.classList.remove('on');void r.offsetWidth;r.style.setProperty('--c',s.c);r.innerHTML=`<div><span class="mut">We would start with</span><h3>${s.n}</h3><p class="mut">${s.x}</p></div><a class="btn" href="service.html?id=${s.id}">How it works <span class="ar">→</span></a>`;r.classList.add('on')});
 $('#fq').innerHTML=faqHTML(D.faq);D.qa($('#fq'));
}
if(P=='service'){
 const s=D.svc(Q.get('id'));document.title=s.n+' · '+D.full;document.body.style.setProperty('--c',s.c);
 $('#sn').textContent=s.n;$('#sx').textContent=s.x;$('#sdot').style.background=s.c;
 $('#sf').innerHTML=[['Length',s.mo?'Month to month':s.w[0]+' to '+s.w[1]+' weeks'],['Fee from',D.eur(s.fee)+(s.mo?'/mo':'')],['Team','1 partner, '+(s.id=='dd'?'2':'1 to 3')+' consultants'],['Can start','Within three weeks']].map(f=>`<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('');
 $('#syms').innerHTML=s.sym.map(x=>`<span class="pill">${x}</span>`).join('');
 $('#dlv').innerHTML=s.d.map((d,i)=>`<div class="rv" style="transition-delay:${i*.08}s"><i>Deliverable 0${i+1}</i><b>${d}</b></div>`).join('');
 const sl=$('#esl'),rl=roller();const upd=()=>{const v=+sl.value,n=ppl(v);sl.style.setProperty('--p',v+'%');$('#epp').textContent=n.toLocaleString('en-US')+' people';rl($('#eval'),D.price(s.fee,n));$('#ewk').textContent=s.mo?'per month, month to month':'fixed fee, about '+Math.round(s.w[0]+(s.w[1]-s.w[0])*v/100)+' weeks'};sl.oninput=upd;upd();
 const C=['#0B0B0C','#3E3E43','#6A6A70','#9A9AA0'];
 $('#phs').innerHTML=D.phases.map((p,i)=>`<div class="ph rv" style="--c:${C[i]};transition-delay:${i*.08}s"><span class="w"><i></i>${p[0]}</span><h3>${p[1]}</h3><p>${p[2]}</p></div>`).join('');
 const phs=$$('#phs .ph');new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();phs.forEach((p,i)=>setTimeout(()=>{phs.forEach(x=>x.classList.remove('on'));p.classList.add('on')},500+i*900))},{threshold:.4}).observe($('#phs'));
 const cs=D.cases.find(c=>c.svc==s.id)||D.cases[0];$('#rcase').innerHTML=caseCard(cs);
 $('#others').innerHTML=D.services.filter(x=>x.id!=s.id).map(x=>`<a href="service.html?id=${x.id}"><i style="background:${x.c}"></i>${x.n}<span class="ar">→</span></a>`).join('');
 $('#scta').href='contact.html?scope='+s.id;
}
if(P=='work'){
 const f=$('#wf'),used=[...new Set(D.cases.map(c=>c.svc))];
 f.innerHTML=`<button class="on" data-s="all">All work <span class="num mut">${D.cases.length}</span></button>`+used.map(id=>`<button data-s="${id}"><i style="background:${D.svc(id).c}"></i>${D.svc(id).n}</button>`).join('');
 $('#wg').innerHTML=D.cases.map(caseCard).join('');
 $$('button',f).forEach(b=>b.onclick=()=>{$$('button',f).forEach(x=>x.classList.toggle('on',x==b));$$('#wg .wc').forEach(c=>{const on=b.dataset.s=='all'||c.dataset.svc==b.dataset.s;c.classList.toggle('hide',!on);if(on)c.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'})})});
}
if(P=='case'){
 const c=D.case(Q.get('id')),s=D.svc(c.svc);document.title=c.n+' · '+D.full;
 $('#cn').textContent=c.sub;$('#ctag').innerHTML=`<i style="background:${s.c};animation:none;box-shadow:none;border-radius:3px"></i>${s.n} · ${c.n}`;
 $('#chi').src=c.img;$('#chi').alt=c.sub;
 $('#cf').innerHTML=[['Client',c.n],['Industry',c.ind],['Size',c.size],['Length',c.weeks+' weeks']].map(f=>`<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('');
 const dec=String(c.m[0]).includes('.')?1:0,mx=Math.max(c.m[0],c.m[3]);
 $('#cres').innerHTML=`<div class="rv"><span>${c.m[2]}</span><b class="num" data-from="${c.m[3]}" data-to="${c.m[0]}" data-dec="${dec}" data-suf="${c.m[1]}">${c.m[3]}${c.m[1]}</b>${c.m[3]?`<div class="cmpb"><div><span>Before</span><i style="--w:${c.m[3]/mx*100}%"></i></div><div><span>After</span><i class="a" style="--w:${c.m[0]/mx*100}%;background:${s.c}"></i></div></div>`:''}</div>`+c.m2.map((m,i)=>`<div class="rv" style="transition-delay:${(i+1)*.08}s"><span>${m[1]}</span><b>${m[0]}</b></div>`).join('');
 const T={org:['Every new route needed six signatures. Regional managers waited weeks, and the leadership team spent its Mondays approving small things.','We listed every recurring decision, agreed who should own each one and cut the approval chain to the two steps that actually added judgement.','A one-page decision map, two levels of sign-off and a monthly check while the new rules bedded in.'],pricing:['Eleven plans had grown over the years, and sales reps discounted to close almost every deal.','We studied two years of deal data, spoke with 25 customers and rebuilt the plans around the features buyers valued most.','Three clear plans, firm discount limits and a partner sitting in the weekly pipeline review for the first quarter.'],gtm:['The sales team covered five regions and every kind of buyer. Win rates were slipping and orders were getting smaller.','We interviewed buyers who chose Arden and buyers who walked away, then scored each segment on margin, fit and growth.','Three focus regions, a named account list and a message the team tested with real buyers before rollout.'],dd:['An investment committee needed a view on a B2B marketplace in four weeks, with little customer data in the data room.','We ran 38 customer interviews, rebuilt the revenue model from the bottom up and pressure-tested the growth plan.','A signed memo that flagged the one risk that mattered, which the client used to renegotiate the price.'],growth:['','',''],advisory:['','','']}[c.svc];
 $('#cb').innerHTML=[['The situation',T[0]],['What we did',T[1]],['What changed',T[2]]].map(b=>`<div class="cblk rv"><h3>${b[0]}</h3><p>${b[1]}</p></div>`).join('');
 $('#cq').innerHTML=`<q>${c.q[0]}</q><p>${c.q[1]}, ${c.q[2]}</p>`;
 const n=D.cases[(D.cases.indexOf(c)+1)%D.cases.length];$('#cnext').innerHTML=`<span class="mut">Next case</span><h2 class="h2">${n.n}</h2><p class="mut">${n.sub}</p>`;$('#cnextw').href='case.html?id='+n.id;$('#cnimg').src=n.img;
 counters(document);const cb=$('.cmpb');cb&&new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();cb.classList.add('in')}},{threshold:.5}).observe(cb);
}
if(P=='pricing'){
 let cred=false;const sl=$('#ppl'),rls=D.plans.map(()=>roller());
 $('#rt').innerHTML=['20','100','300','1,000'].map(t=>`<span>${t}</span>`).join('');
 $('#pl').innerHTML=D.plans.map((p,i)=>`<div class="pc rv${p.best?' best':''}" style="transition-delay:${i*.08}s"><div class="pt"><h3>${p.n}</h3>${p.best?'<span class="bd">Most chosen</span>':''}</div><p class="x">${p.x}</p><div class="pr">${p.from?'<small style="color:inherit">From</small>':''}<span class="pv num"></span><small>${p.per}</small></div><div class="ln"><span>Length</span><span>${p.len}</span></div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="contact.html?plan=${encodeURIComponent(p.n.toLowerCase())}">Book a call</a></div>`).join('');
 const upd=()=>{const v=+sl.value,n=ppl(v);sl.style.setProperty('--p',v+'%');$('#pplv').textContent=n.toLocaleString('en-US')+' people';const dg=D.price(D.plans[0].base,n);$$('.pc .pv').forEach((el,j)=>rls[j](el,D.price(D.plans[j].base,n)-(cred&&j==1?dg:0)));$('#crn').textContent=cred?`The ${D.eur(dg)} Diagnostic comes off your Project.`:'Starting with a Diagnostic? Its fee comes off your Project.'};
 sl.oninput=upd;upd();
 const tg=$('#cr');tg.onclick=()=>{cred=!cred;tg.classList.toggle('on',cred);tg.setAttribute('aria-checked',cred);upd()};
 const rows=[['Partner in every meeting',1,1,1],['Customer interviews','Up to 10','20 to 40','On request'],['Progress shared','At the end','Every two weeks','Monthly'],['Written recommendation',1,1,0],['Plan with owners and dates',0,1,1],['Check-ins afterwards',0,'90 days','Ongoing'],['Board and investor prep',0,0,1]];
 const cell=v=>v===1?'<span class="y">✓</span>':v===0?'<span class="mut">—</span>':v;
 $('#cmp').innerHTML=`<thead><tr><th></th>${D.plans.map(p=>`<th>${p.n}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody>`;
 $('#fq').innerHTML=faqHTML([['Is travel included?','Travel within Europe is part of the fee. Anything further we agree with you before booking.'],['How do you invoice?','Half at the start and half on delivery for Projects and Diagnostics. Partner on call is invoiced monthly.'],['What if the scope changes?','We agree any change in writing first, with the new fee, before any extra work starts.']].concat(D.faq.slice(0,2)));D.qa($('#fq'));
}
if(P=='about'){
 counters(document);
 $('#team').innerHTML=D.team.map((t,i)=>`<div class="tm rv" style="transition-delay:${i*.08}s"><img src="${t[2]}" alt="Portrait of ${t[0]}" loading="lazy" decoding="async"><div class="tn"><b>${t[0]}</b><span>${t[1]}</span></div></div>`).join('');
 D.clock($('#aclk'));
}
if(P=='insights'){
 const cats=['All',...new Set(D.posts.map(p=>p.cat))];const tp=$('#itop');tp.innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
 const draw=c=>{$('#ig').innerHTML=D.posts.filter(p=>c=='All'||p.cat==c).map(postCard).join('')};draw('All');
 $$('button',tp).forEach(b=>b.onclick=()=>{$$('button',tp).forEach(x=>x.classList.toggle('on',x==b));draw(b.textContent)});
}
if(P=='post'){
 const p=D.post(Q.get('id'));document.title=p.t+' · '+D.full;
 $('#pt').textContent=p.t;$('#pm').textContent=`${p.cat} · ${D.date(p.d)} · ${p.min} min read`;$('#pi').src=p.img;
 const B={list:['Most companies treat the price list as an admin file. It is really a statement of who you want as a customer and what you think you are worth.','Look at the gap between list price and what customers actually pay. If that gap keeps widening, your price list has stopped meaning anything.','Fewer plans, clear limits on discounts and one owner for the price list. That alone fixes most of the leak.'],three:['In most companies we work with, a handful of recurring decisions cause most of the waiting.','They are usually hiring, spending above a set amount and anything that touches a big customer. Everything else moves fine.','Write down who owns each of those three, and what they need to decide. You will free up more time than a reorganisation would.'],bets:['Growing companies rarely run out of ideas. They run out of people to deliver them.','Score every idea on size, cost and how sure you are, then fund the top two or three properly.','Saying no to a good idea is easier when the yes list is short, public and has a name next to each item.'],dd:['A data room tells you what the seller has chosen to show you.','Twenty customer calls will tell you why buyers chose the company, what would make them leave and what they would pay for next.','Ask the same five questions every time, write the answers down word for word, and look for what nobody says.'],reps:['Top sales reps are often spread across every kind of deal, including the ones that rarely close.','Give them a shorter list of the accounts you win most often and keep longest, and let the rest go to a simpler process.','Fewer deals, bigger orders and better forecasts usually follow within a quarter.'],week:['Count the meetings your leadership team sits in each week, and ask which ones end with a decision.','Cut the ones that only share updates. Send those in writing and keep the meeting for questions.','Most teams we work with get back a full day a week without losing any control.']}[p.id];
 $('#pb').innerHTML=`<p>${B[0]}</p><p>${B[1]}</p><blockquote>${B[2]}</blockquote><h2>Try this next week</h2><ul><li>Pick one decision your team keeps putting off.</li><li>Write down who should own it.</li><li>Set a date to decide, and keep it.</li></ul><p>If you want a second view, a partner is happy to talk it through. The first call costs nothing.</p>`;
 const rp=$('.rp');addEventListener('scroll',()=>{const a=$('.art'),r=a.getBoundingClientRect();rp.style.transform=`scaleX(${Math.min(1,Math.max(0,-r.top/(r.height-innerHeight*.6)))})`},{passive:true});
 $('#cp').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{});D.toast('Link copied')};
 $('#more').innerHTML=D.posts.filter(x=>x.id!=p.id).slice(0,3).map(postCard).join('');
}
if(P=='careers'){
 $('#roles').innerHTML=D.roles.map(r=>`<a href="contact.html?role=${encodeURIComponent(r[0])}" class="rv"><div><h3>${r[0]}</h3><p>${r[1]}</p></div><span>${r[2]}</span><span>${r[3]}</span><span class="btn ol">Apply <span class="ar">→</span></span></a>`).join('');
}
if(P=='contact'){
 const ch=$('#chips');const pre=Q.get('scope');
 ch.innerHTML=D.services.map(s=>`<button type="button" data-s="${s.id}" class="${pre==s.id?'on':''}"><i style="background:${s.c}"></i>${s.n}</button>`).join('');
 $$('button',ch).forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 const pl=Q.get('plan');if(pl){const o=[...$('#fplan').options].find(o=>o.value==pl);if(o)o.selected=true}
 const rl=Q.get('role');if(rl){$('#fmsg').value='I would like to apply for: '+rl+'.';$('#fh').textContent='Apply to join us'}
 const mg=Q.get('msg');if(mg)$('#fmsg').value=mg;
 if(pre&&!mg)$('#fmsg').placeholder='Tell us what you are weighing up on '+D.svc(pre).n.toLowerCase()+'.';
 D.clock($('#cclk'));
 $('#cform').onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){f.reportValidity();return}const n=$$('button.on',ch).map(b=>D.svc(b.dataset.s).n);$('#oksum').textContent=n.length?'Topics: '+n.join(', ')+'.':'';f.style.display='none';$('#ok').classList.add('on');scrollTo({top:$('#ok').getBoundingClientRect().top+scrollY-120,behavior:'smooth'})};
}
D.observe();
})();
