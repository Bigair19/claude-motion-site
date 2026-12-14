(function(){
const D=window.VL,$=D.$,$$=D.$$,P=document.body.dataset.page,Q=new URLSearchParams(location.search);
const done=()=>{$$('[data-split]').forEach(D.split);D.observe()};
const counters=root=>$$('[data-to]',root).forEach(el=>{new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();D.count(el,+(el.dataset.from||0),+el.dataset.to,1600,+(el.dataset.dec||0),el.dataset.suf||'')}},{threshold:.4}).observe(el)});
const caseCard=c=>{const s=D.svc(c.svc);return `<a class="wc rv" data-svc="${c.svc}" href="case.html?id=${c.id}"><div class="im"><img src="${c.img}" alt="${c.sub}" loading="lazy" decoding="async"></div><div class="bd"><div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${s.c};margin-right:8px"></i>${s.n} · ${c.y}</span><h3>${c.n}</h3></div><div><b class="num">${c.m[0]}${c.m[1]}</b><small>${c.m[2]}</small></div></div></a>`};
const postCard=(p,i)=>`<a class="ic" data-cat="${p.cat}" href="post.html?id=${p.id}" style="animation-delay:${i*.06}s"><div class="im"><img src="${p.img}" alt="" loading="lazy" decoding="async"></div><div class="bd"><div class="m"><span>${p.cat}</span><span>${p.min} min read</span></div><h3>${p.t}</h3><span class="mut" style="margin-top:auto;font-size:14px">${D.date(p.d)}</span></div></a>`;
const faqHTML=f=>f.map(q=>`<details class="qa"><summary>${q[0]}<i>+</i></summary><div class="fa"><div><p>${q[1]}</p></div></div></details>`).join('');

if(P=='services'){
 $('#sg').innerHTML=D.services.map((s,i)=>`<a class="scard rv" href="service.html?id=${s.id}" style="--c:${s.c};transition-delay:${(i%2)*.08}s"><div class="top"><span class="sq"></span><span class="mut num">0${i+1}</span></div><div><h3>${s.n}</h3><p>${s.x}</p></div><div class="bt"><span>${s.mo?'Month to month':s.w[0]+' to '+s.w[1]+' weeks'}</span><span>From <b>${D.eur(s.fee)}${s.mo?'/mo':''}</b></span></div></a>`).join('');
 // fit finder
 const qs=[['What are you deciding?',[['Where to grow next','growth'],['What to charge','pricing'],['How we are organised','opmodel'],['Who to sell to','gtm'],['Whether to buy a company','dd'],['Many things, over time','advisory']]]];
 const ff=$('#ff');ff.innerHTML=`<p class="mut" style="margin-bottom:12px">${qs[0][0]}</p><div class="chips">${qs[0][1].map(o=>`<button data-s="${o[1]}"><i style="background:${D.svc(o[1]).c}"></i>${o[0]}</button>`).join('')}</div><div class="ffr" id="ffr"></div>`;
 $$('#ff .chips button').forEach(b=>b.onclick=()=>{$$('#ff .chips button').forEach(x=>x.classList.toggle('on',x==b));const s=D.svc(b.dataset.s);const r=$('#ffr');r.classList.remove('on');void r.offsetWidth;r.style.setProperty('--c',s.c);r.innerHTML=`<div><span class="mut">We would start with</span><h3>${s.n}</h3><p class="mut">${s.x}</p></div><a class="btn dk" href="service.html?id=${s.id}">See how it works <span class="ar">→</span></a>`;r.classList.add('on')});
 $('#fq').innerHTML=faqHTML(D.faq);D.qa($('#fq'));
}
if(P=='service'){
 const s=D.svc(Q.get('id'));document.title=s.n+' · '+D.full;document.body.style.setProperty('--c',s.c);
 $('#sn').textContent=s.n;$('#sx').textContent=s.x;$('#sdot').style.background=s.c;
 $('#sf').innerHTML=[['Length',s.mo?'Month to month':s.w[0]+' to '+s.w[1]+' weeks'],['Fee from',D.eur(s.fee)+(s.mo?'/mo':'')],['Team','1 partner, '+(s.id=='dd'?'2':'1 to 3')+' consultants'],['Start','Within three weeks']].map(f=>`<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('');
 $('#dlv').innerHTML=s.d.map((d,i)=>`<div class="rv" style="transition-delay:${i*.08}s"><i>Deliverable 0${i+1}</i><b>${d}</b></div>`).join('');
 // estimator
 const mul=[.75,1,1.45];let si=1;$('#esz').innerHTML=D.sizes.map((z,i)=>`<button class="${i==si?'on':''}" data-i="${i}">${z}</button>`).join('')+'<i></i>';
 const bs=$$('#esz button'),bi=$('#esz i');const set=i=>{si=i;bs.forEach((b,j)=>b.classList.toggle('on',j==i));const b=bs[i];bi.style.width=b.offsetWidth+'px';bi.style.transform=`translate(${b.offsetLeft-4}px,${b.offsetTop-4}px)`;D.count($('#eval'),+($('#eval').dataset.v||0),s.fee*mul[i],900,0,'');$('#eval').dataset.v=s.fee*mul[i];const wk=s.mo?0:Math.round(s.w[0]+(s.w[1]-s.w[0])*(i/2));$('#ewk').textContent=s.mo?'per month, month to month':'fixed fee, about '+wk+' weeks'};
 bs.forEach(b=>b.onclick=()=>set(+b.dataset.i));
 const oc=D.count;D.count=(el,a,b,d,dec,suf)=>{if(el.id!='eval')return oc(el,a,b,d,dec,suf);const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/d),v=1-Math.pow(1-k,4);el.textContent=D.eur(a+(b-a)*v);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 requestAnimationFrame(()=>set(1));addEventListener('resize',()=>set(si));
 $('#phs').innerHTML=D.phases.map((p,i)=>`<div class="ph rv" style="transition-delay:${i*.08}s"><span class="w">${p[0]}</span><div><h3>${p[1]}</h3><p>${p[2]}</p></div><div class="pb"><i></i></div></div>`).join('');
 const phs=$$('#phs .ph');new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();phs.forEach((p,i)=>setTimeout(()=>{phs.forEach(x=>x.classList.remove('on'));p.classList.add('on');$('i',$('.pb',p)).style.width='100%'},500+i*900))},{threshold:.4}).observe($('#phs'));
 const cs=D.cases.find(c=>c.svc==s.id)||D.cases[0];$('#rcase').innerHTML=caseCard(cs);
 $('#others').innerHTML=D.services.filter(x=>x.id!=s.id).map(x=>`<a href="service.html?id=${x.id}"><i style="background:${x.c}"></i>${x.n}<span class="ar">→</span></a>`).join('');
 $('#scta').href='contact.html?scope='+s.id;
}
if(P=='work'){
 const f=$('#wf'),used=[...new Set(D.cases.map(c=>c.svc))];
 f.innerHTML=`<button class="on" data-s="all">All work <span class="num mut">${D.cases.length}</span></button>`+used.map(id=>`<button data-s="${id}"><i style="background:${D.svc(id).c}"></i>${D.svc(id).n}</button>`).join('');
 $('#wg').innerHTML=D.cases.map(caseCard).join('');
 $$('button',f).forEach(b=>b.onclick=()=>{$$('button',f).forEach(x=>x.classList.toggle('on',x==b));$$('#wg .wc').forEach(c=>{const on=b.dataset.s=='all'||c.dataset.svc==b.dataset.s;c.classList.toggle('hide',!on);if(on){c.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'})}})});
}
if(P=='case'){
 const c=D.case(Q.get('id')),s=D.svc(c.svc);document.title=c.n+' · '+D.full;
 $('#cn').textContent=c.sub;$('#ctag').innerHTML=`<i style="background:${s.c};animation:none;box-shadow:none"></i>${s.n} · ${c.n}`;
 $('#chi').src=c.img;$('#chi').alt=c.sub;
 $('#cf').innerHTML=[['Client',c.n],['Industry',c.ind],['Size',c.size],['Length',c.weeks+' weeks']].map(f=>`<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('');
 const dec=String(c.m[0]).includes('.')?1:0;
 $('#cres').innerHTML=`<div class="rv"><span>${c.m[2]}</span><b class="num" data-from="${c.m[3]}" data-to="${c.m[0]}" data-dec="${dec}" data-suf="${c.m[1]}">${c.m[3]}${c.m[1]}</b>${c.m[3]?`<div class="cmpb"><div><span>Before</span><i style="--w:${c.m[3]&&c.m[0]?Math.min(100,c.m[3]/Math.max(c.m[0],c.m[3])*100):30}%"></i></div><div><span>After</span><i class="a" style="--w:${c.m[3]&&c.m[0]?Math.min(100,c.m[0]/Math.max(c.m[0],c.m[3])*100):100}%;background:${s.c}"></i></div></div>`:''}</div>`+c.m2.map((m,i)=>`<div class="rv" style="transition-delay:${(i+1)*.08}s"><span>${m[1]}</span><b>${m[0]}</b></div>`).join('');
 const T={pricing:['Discounts had crept up for years. Sales reps set prices deal by deal, and the best customers paid the least.','We analysed every deal from the last two years, interviewed 30 customers and rebuilt the plans around what buyers actually valued.','A new price book, clear discount limits, and a partner in the weekly pipeline meeting for the first 90 days.'],opmodel:['Every decision went up to the family board. New products waited months for approval and leaders spent their weeks in meetings.','We mapped 120 recurring decisions, agreed who should own each one and redesigned the leadership team around them.','A decision map, three approval levels instead of seven, and a monthly check-in while the new way of working settled.'],gtm:['The sales team chased every tender in four segments. Win rates were falling and contracts were getting smaller.','We interviewed buyers who chose Kestle and buyers who did not, then scored each segment on margin, fit and growth.','Two target segments, a named account list and messaging that the sales team tested with real buyers before launch.'],dd:['The investment committee had three weeks to decide on a payments company with a complex customer base.','We ran 42 customer interviews, rebuilt the revenue model from the bottom up and pressure-tested the growth plan.','A signed memo with the two risks that mattered, which the client used to agree a lower price.'],growth:['','',''],advisory:['','','']}[c.svc];
 $('#cb').innerHTML=[['The challenge',T[0]],['What we did',T[1]],['The result',T[2]]].map(b=>`<div class="cblk rv"><h3>${b[0]}</h3><p>${b[1]}</p></div>`).join('');
 $('#cq').innerHTML=`<q>${c.q[0]}</q><p>${c.q[1]}, ${c.q[2]}</p>`;
 const n=D.cases[(D.cases.indexOf(c)+1)%D.cases.length];$('#cnext').innerHTML=`<span class="mut">Next case</span><h2 class="h2">${n.n}</h2><p class="mut">${n.sub}</p>`;$('#cnextw').href='case.html?id='+n.id;$('#cnimg').src=n.img;
 counters(document);requestAnimationFrame(()=>$('.cmpb')&&new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();$('.cmpb').classList.add('in')}},{threshold:.5}).observe($('.cmpb')));
}
if(P=='pricing'){
 let si=1,cred=false;$('#sz').innerHTML=D.sizes.map((s,i)=>`<button class="${i==si?'on':''}" data-i="${i}">${s}</button>`).join('')+'<i></i>';
 const roll=(el,n)=>{const s=D.eur(n).replace('€','');el.innerHTML='€'+[...s].map(c=>/\d/.test(c)?`<span class="roll"><span class="d" data-v="${c}">${[...Array(10)].map((_,j)=>`<span>${j}</span>`).join('')}</span></span>`:c).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.d',el).forEach((d,i)=>{d.style.transitionDelay=i*.05+'s';d.style.transform=`translateY(-${d.dataset.v}em)`})))};
 $('#pl').innerHTML=D.plans.map((p,i)=>`<div class="pc rv${p.best?' best':''}" style="transition-delay:${i*.08}s"><div class="pt"><h3>${p.n}</h3>${p.best?'<span class="bd">Most chosen</span>':''}</div><p class="x">${p.x}</p><div class="pr">${p.from?'<span class="from">From</span>':''}<span class="pv num"></span><small>${p.per}</small></div><div class="ln"><span>Length</span><span>${p.len}</span></div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="contact.html?plan=${p.n.toLowerCase()}">Book a call</a></div>`).join('');
 const szb=$$('#sz button'),szi=$('#sz i');
 const upd=()=>{$$('.pc .pv').forEach((el,j)=>roll(el,D.plans[j].p[si]-(cred&&j==1?D.plans[0].p[si]:0)));$('#crn').textContent=cred?`The ${D.eur(D.plans[0].p[si])} Diagnostic fee comes off your Project.`:'Start with a Diagnostic and its fee comes off your Project.'};
 const setS=i=>{si=i;szb.forEach((b,j)=>b.classList.toggle('on',j==i));const b=szb[i];szi.style.width=b.offsetWidth+'px';szi.style.transform=`translate(${b.offsetLeft-4}px,${b.offsetTop-4}px)`;upd()};
 szb.forEach(b=>b.onclick=()=>setS(+b.dataset.i));requestAnimationFrame(()=>setS(si));addEventListener('resize',()=>setS(si));
 const tg=$('#cr');tg.onclick=()=>{cred=!cred;tg.classList.toggle('on',cred);tg.setAttribute('aria-checked',cred);upd()};
 const rows=[['Partner in every meeting',1,1,1],['Customer interviews','Up to 10','20 to 40','On request'],['Findings shared','At the end','Every two weeks','Monthly'],['Written recommendation',1,1,0],['Plan with owners and dates',0,1,1],['Check-ins after delivery',0,'90 days','Ongoing'],['Board and investor prep',0,0,1]];
 const cell=v=>v===1?'<span class="y">✓</span>':v===0?'<span class="mut">—</span>':v;
 $('#cmp').innerHTML=`<thead><tr><th></th>${D.plans.map(p=>`<th>${p.n}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody>`;
 $('#fq').innerHTML=faqHTML(D.faq.concat([['Do you charge for travel?','Travel inside Europe is included in the fee. Anything further is agreed with you before we book.'],['How do payments work?','Projects are billed in two parts: half at the start and half on delivery. Advisory is billed monthly.']]));D.qa($('#fq'));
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
 const B={raise:['Most companies wait too long to raise prices, then do it all at once. The customers who leave are rarely the ones you expected.','Start with the deals, not the list price. Look at what each customer actually pays, after discounts, and how that changed over time.','Your best customers are usually the ones who already get the most value. Talk to them first, explain what changes and give them time.'],stall:['Operating model projects start with energy. The new structure is agreed, the org chart is drawn and the announcement goes out.','Month three is when the old habits come back. Decisions drift up the chain again because nobody wrote down who owns what.','The fix is boring and it works: a decision map, a named owner for every recurring decision, and a monthly check that people are using it.'],board:['A board does not want a forty-page deck. It wants to know what you are choosing, what you are giving up and what it will cost.','Bring two or three options, not one. Show the numbers behind each and say which one you would pick and why.','End with what you need from the board: a decision, a budget or a name. Then stop talking.'],buy:['A data room shows you what the seller wants you to see. The numbers that matter are often outside it.','Check revenue by customer, not in total. Check who left in the last two years and why. Check what the top ten customers would do if the founder left.','Then call those customers yourself. Twenty calls will tell you more than two hundred pages.'],founder:['In most companies under two hundred people, the founder is still the best salesperson. That works until it does not.','The first step is writing down what the founder actually does in a sale: who they call, what they say and when they walk away.','Then hire for the role, not for a copy of the founder. Give the new lead a smaller patch and a partner who sits in on deals for the first quarter.'],offsite:['Most leadership offsites end with a long list of ideas and no owners. A month later, nothing has changed.','Pick no more than three questions before the day. Send the numbers in advance so the room spends its time deciding, not reading.','Close every session with a name and a date. Then send the decisions to the whole company within a week.']}[p.id];
 $('#pb').innerHTML=`<p>${B[0]}</p><p>${B[1]}</p><blockquote>${B[2]}</blockquote><h2>What to do next</h2><ul><li>Pick one question your team has avoided for more than a quarter.</li><li>Write down who would own the answer.</li><li>Agree a date to decide, and keep it.</li></ul><p>If you want a second opinion, a partner is happy to talk it through. The first call is free.</p>`;
 const rp=$('.rp');addEventListener('scroll',()=>{const a=$('.art'),r=a.getBoundingClientRect();rp.style.transform=`scaleX(${Math.min(1,Math.max(0,-r.top/(r.height-innerHeight*.6)))})`},{passive:true});
 $('#cp').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{});D.toast('Link copied')};
 $('#more').innerHTML=D.posts.filter(x=>x.id!=p.id).slice(0,3).map(postCard).join('');
}
if(P=='careers'){
 $('#roles').innerHTML=D.roles.map(r=>`<a href="contact.html?role=${encodeURIComponent(r[0])}" class="rv"><div><h3>${r[0]}</h3><p>${r[1]}</p></div><span>${r[2]}</span><span>${r[3]}</span><span class="btn gh">Apply <span class="ar">→</span></span></a>`).join('');
}
if(P=='contact'){
 const ch=$('#chips');const pre=Q.get('scope');
 ch.innerHTML=D.services.map(s=>`<button type="button" data-s="${s.id}" class="${pre==s.id?'on':''}"><i style="background:${s.c}"></i>${s.n}</button>`).join('');
 $$('button',ch).forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 const pl=Q.get('plan');if(pl){const o=[...$('#fplan').options].find(o=>o.value==pl);if(o)o.selected=true}
 const rl=Q.get('role');if(rl){$('#fmsg').value='I would like to apply for: '+rl+'.';$('#fh').textContent='Apply to join us'}
 if(pre){$('#fmsg').placeholder='Tell us what you are deciding about '+D.svc(pre).n.toLowerCase()+'.'}
 D.clock($('#cclk'));
 $('#cform').onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){f.reportValidity();return}const n=$$('button.on',ch).map(b=>D.svc(b.dataset.s).n);$('#oksum').textContent=n.length?'Topics: '+n.join(', ')+'.':'';f.style.display='none';$('#ok').classList.add('on');scrollTo({top:$('#ok').getBoundingClientRect().top+scrollY-120,behavior:'smooth'})};
}
done();
})();
