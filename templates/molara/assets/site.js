(()=>{
const S=window.SITE,$=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)];
const page=document.body.dataset.page||'home';const IMG=n=>`assets/img/${n}.webp`;
const AR='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 6h10M7 2l4 4-4 4"/></svg>';
const btn=(t,h,c='')=>`<a class="btn ${c}" href="${h}">${t}<span class="ar">${AR}${AR}</span></a>`;
const MARK='<svg viewBox="0 0 26 26"><rect width="26" height="26" rx="8" fill="#111317"/><path d="M8 9.5c0-2 1.6-2.6 2.8-1.6.9.7 1.5.7 2.4 0 1.2-1 2.8-.4 2.8 1.6 0 2.4-.9 3.6-1.3 4.6-.4 1.4-.6 4.4-1.4 4.4s-.8-3-1.3-3-.5 3-1.3 3-1-3-1.4-4.4C8.9 13.1 8 11.9 8 9.5Z" fill="#fff"/></svg>';
const head=(n,tag,h,p)=>`<div class="sh"><span class="tg"><b>${n}</b>${tag}</span><h2 class="lns">${h.split('|').map((x,i)=>`<span class="ln${i?' sf':''}"><span>${x}</span></span>`).join('')}</h2>${p?`<p class="rv">${p}</p>`:''}</div>`;
const eur=n=>'€'+n.toLocaleString('en-US');

/* ---------- open status */
const nowIn=()=>{const f=new Intl.DateTimeFormat('en-GB',{timeZone:S.tz,weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>f.find(x=>x.type===k).value;return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:(+g('hour')%24)*60+ +g('minute')}};
const toM=s=>{const[a,b]=s.split(':');return a*60+ +b};
const status=()=>{const{d,m}=nowIn();const h=S.hours.find(([a,b])=>d>=a&&d<=b);if(h&&m>=toM(h[2])&&m<toM(h[3]))return{open:true,t:`Open now · until ${h[3]}`};
 for(let k=0;k<8;k++){const dd=(d+k)%7,hh=S.hours.find(([a,b])=>dd>=a&&dd<=b);if(!hh)continue;if(k===0&&m<toM(hh[2]))return{open:false,t:`Closed · opens ${hh[2]}`};if(k>0)return{open:false,t:`Closed · opens ${k===1?'tomorrow':['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][dd]} ${hh[2]}`}}return{open:false,t:'Closed'}};
const st=status();

/* ---------- chrome */
document.body.insertAdjacentHTML('afterbegin',`<div class="veil"></div>
<header class="nav" id="nav"><a class="lg" href="index.html">${MARK}${S.brand}</a><nav class="lk">${S.nav.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</nav><span class="st ${st.open?'':'closed'}"><i></i>${st.t}</span>${btn('Book a visit','contact.html#book','sm')}<button class="mb" id="mb" aria-label="Menu"><i></i><i></i></button></header>
<div class="sheet">${S.nav.map(([t,h],i)=>`<a class="big" href="${h}" style="transition-delay:${i*.04}s">${t}</a>`).join('')}<span class="live ${st.open?'':'closed'}" style="margin-top:16px"><i></i>${st.t}</span>${btn('Book a visit','contact.html#book')}</div>`);
const app=$('#app');

/* ---------- technical line drawings */
const TP='M60 44C58 22 78 18 90 30 96 23 104 23 110 30 122 18 142 22 140 44 141 70 134 88 128 100 124 128 120 168 112 170 104 172 104 132 100 118 96 132 96 172 88 170 80 168 76 128 72 100 66 88 59 70 60 44Z';
const SVG={
 probe:`<svg viewBox="0 0 200 200"><path class="ln-f" d="${TP}"/><path class="ln-a draw" d="${TP}"/><line class="ln-s dash" x1="40" y1="64" x2="160" y2="64"/><g class="bob"><circle class="ln-a" cx="150" cy="40" r="16"/><path class="ln-a" d="M162 52l26 30"/></g><path class="ln-a" d="M30 120h22M30 132h14" opacity=".5"/></svg>`,
 shade:`<svg viewBox="0 0 200 200"><path class="ln-a draw" d="${TP}" transform="translate(0,-12)"/>${[0,1,2,3,4].map(i=>`<rect x="${38+i*26}" y="170" width="20" height="22" rx="5" fill="hsl(${42-i*4},${50-i*10}%,${80+i*4}%)" stroke="currentColor" stroke-opacity=".3"/>`).join('')}<rect class="ln-s" x="34" y="166" width="28" height="30" rx="7"><animate attributeName="x" values="34;138;34" dur="5s" repeatCount="indefinite"/></rect></svg>`,
 crown:`<svg viewBox="0 0 200 200"><path class="ln-a draw" d="M72 110 76 150C78 170 92 172 94 150L100 132 106 150C108 172 122 170 124 150L128 110Z"/><path class="ln-f" d="M76 110h48l-4-24H80Z"/><path class="ln-a" d="M76 110h48l-4-24H80Z" stroke-dasharray="3 3"/><g class="bob"><path class="ln-s" d="M62 76C60 50 80 44 90 54 96 48 104 48 110 54 120 44 140 50 138 76Z"/><path class="ln-a" d="M100 20v18M94 32l6 6 6-6" opacity=".6"/></g></svg>`,
 implant:`<svg viewBox="0 0 200 200"><path class="ln-a" d="M66 58C64 34 84 30 94 40 98 35 102 35 106 40 116 30 136 34 134 58 134 74 126 80 100 80 74 80 66 74 66 58Z"/><rect class="ln-a" x="90" y="80" width="20" height="20" rx="3"/><path class="ln-s draw" d="M88 100h24l-4 70h-16Z"/>${[0,1,2,3,4,5].map(i=>`<path class="ln-s" d="M86 ${110+i*10}l28 -6"/>`).join('')}<path class="ln-a" d="M30 100h140" stroke-dasharray="4 5" opacity=".45"/><text x="150" y="94" font-size="9" fill="currentColor" opacity=".55">bone</text></svg>`,
 aligner:`<svg viewBox="0 0 200 200"><g>${[...Array(10)].map((_,i)=>{const a=Math.PI*(.08+i*.093),x=100-Math.cos(a)*70,y=150-Math.sin(a)*90;return `<ellipse class="ln-a" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="12" transform="rotate(${(Math.cos(a)*-60).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}).join('')}</g><path class="ln-s dash" d="M18 148C22 40 178 40 182 148"/><path class="ln-s draw" d="M42 150C46 76 154 76 158 150" opacity=".7"/></svg>`,
 canal:`<svg viewBox="0 0 200 200"><path class="ln-f" d="${TP}"/><path class="ln-a" d="${TP}"/><path class="ln-s draw" d="M86 70C84 60 96 58 100 62 104 58 116 60 114 70 112 84 100 86 100 86S88 84 86 70Z"/><path class="ln-s draw" d="M92 82 88 164M108 82 112 164"/><circle r="3" fill="var(--coral)"><animateMotion dur="3s" repeatCount="indefinite" path="M100 66 92 82 88 164"/></circle></svg>`
};
const tcard=(t,i)=>`<a class="tc rv" href="treatment.html?t=${t.id}"><span class="no"><span>0${i+1}</span><span>from ${eur(t.from)}</span></span><div class="art">${SVG[t.svg]}</div><h3>${t.t}</h3><p>${t.d}</p><div class="mt"><span class="chip">${t.min} min</span></div><span class="go"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 6h10M7 2l4 4-4 4"/></svg></span></a>`;

const R={};
R.hero=()=>`<section class="hero" id="top"><span class="sun"></span>
<div class="cl" data-d="-.25" style="left:-12vw;top:44vh;width:52vw"><img src="${IMG('cloud')}" alt=""></div>
<div class="cl" data-d="-.4" style="right:-14vw;top:30vh;width:48vw;transform:scaleX(-1)"><img src="${IMG('cloud')}" alt=""></div>
<div class="cl" data-d="-.15" style="left:30vw;top:2vh;width:26vw;opacity:.75"><img src="${IMG('cloud')}" alt=""></div>
<div class="word" id="word">${S.brand.toUpperCase()}</div>
<div class="cl" data-d="-.6" style="left:-8vw;top:62vh;width:44vw;z-index:4"><img src="${IMG('cloud')}" alt=""></div>
<div class="cl" data-d="-.7" style="right:-10vw;top:66vh;width:46vw;z-index:4"><img src="${IMG('cloud')}" alt=""></div>
<div class="tw" id="tw"><canvas id="cv"></canvas><div class="fb"></div></div>
<div class="hud l" id="hudl"></div><div class="hud r" id="hudr"></div>
<div class="modes" id="modes"><span class="ind"></span>${S.hero.modes.map((m,i)=>`<button data-m="${i}" class="${i?'':'on'}">${m.k}</button>`).join('')}</div>
<div class="drag">Drag the tooth to rotate it</div>
<div class="fade"></div>
<div class="wrap bot"><h1 class="lns">${S.hero.title.map(t=>`<span class="ln"><span>${t}</span></span>`).join('')}</h1>
<div class="rt rv"><p>${S.hero.lead}</p><div class="acts">${btn('Book your first visit','contact.html#book')}<span class="rate"><b>${S.rating.score}</b><span><span class="stars">★★★★★</span>${S.rating.count} ${S.rating.label}</span></span></div></div></div></section>`;

R.about=()=>`<section class="sec"><div class="wrap">${head('01','About '+S.brand,'Dentistry you can|<em>actually</em> see.')}
<div class="about"><div class="rv">${btn('Meet the team','about.html#team')}</div><p class="big" id="abt">${S.about.text.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')}</p></div>
<div class="stats">${S.about.stats.map(s=>`<div class="stat rv"><b class="num" data-c="${s.n}" data-d="${s.d||0}" data-s="${s.s||''}">0</b><span>${s.t}</span></div>`).join('')}</div></div></section>`;

R.treat=(all)=>`<section class="sec ${all?'':'soft'}" id="treatments"><div class="wrap">${all?'':head('02','Popular treatments','Care, drawn|to <em>scale</em>.','Every treatment is planned on screen first, so you see what will happen before it happens.')}
<div class="tgrid">${S.treatments.map(tcard).join('')}</div>
<div class="svlist">${S.services.map(([t,d],i)=>`<div class="rv"><small>0${i+1}</small><b>${t}</b><p>${d}</p></div>`).join('')}</div></div></section>`;

R.tech=()=>`<section class="sec" id="technology"><div class="wrap">${head('03','Technology','Technology you|can <em>trust</em>.','The same equipment used by leading clinics, chosen to make each visit faster, gentler and more precise.')}
<div class="tech"><div class="tlist">${S.tech.map((t,i)=>`<div class="ti" data-m="${t.mode}" data-i="${i}"><small>0${i+1} / 0${S.tech.length}</small><h3>${t.k}</h3><p>${t.d}</p><div class="sp">${t.spec.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>`).join('')}</div>
<div class="tstage m2" id="tstage"><div class="grid"></div><div class="ring"></div><canvas id="cv2"></canvas><div class="lab"><span><i></i><b id="tlab">${S.tech[0].k}</b></span><span id="tclk" class="num">00:00:00</span></div>
<div class="rd"><div><span>Points captured</span><b class="num" id="tpts">0</b></div><div class="bars" id="tbars">${'<i></i>'.repeat(18)}</div></div></div></div></div></section>`;

R.shade=()=>`<section class="sec soft" id="whitening"><div class="wrap shade"><div class="sbox rv"><canvas id="cv3"></canvas><span class="tag a">Today · <b id="sa">A3</b></span><span class="tag b">Preview · <b id="sb">B1</b></span><span class="note">Simulation for illustration. Your dentist confirms what is realistic for you.</span></div>
<div class="sctl rv"><span class="chip">04 · Whitening preview</span><h3 style="margin-top:16px">See your shade<br>before we start.</h3><p>Drag along the shade guide. We use the same scale in the chair to measure your starting shade and your result.</p>
<div class="guide" id="guide">${S.shades.map((s,i)=>{const k=i/(S.shades.length-1);return `<button data-i="${i}" class="${i===4?'on':''}"><i style="background:hsl(${42-k*20},${55-k*45}%,${76+k*21}%)"></i>${s}</button>`}).join('')}</div>
<div class="range"><input type="range" min="0" max="${S.shades.length-1}" step="0.01" value="4" id="srange" aria-label="Shade"></div>
<div class="sread"><span>Darker</span><span>Selected <b id="ssel">B1</b></span><span>Brighter</span></div></div></div></section>`;

R.visit=()=>`<section class="sec" id="visit"><div class="wrap">${head('05','Your first visit','Your first visit,|start to <em>finish</em>.','About an hour with your dentist and hygienist. No referral needed and no pressure to book anything else.')}
<div class="visit"><div class="vsum rv"><h3>Plan your visit</h3><p>Add anything you’d like looked at. We’ll reserve the right time and give you a written estimate.</p>
<div class="add" id="vadd">${S.treatments.slice(1).map(t=>`<button class="chip" data-id="${t.id}">${t.t}</button>`).join('')}</div>
<div class="tl" id="vtl"></div><div class="tot"><div><b class="num" id="vmin">60</b><span>minutes in the chair</span></div><div><b class="num" id="vcost">€95</b><span>estimated from</span></div></div>
${btn('Book this visit','contact.html#book','w')}<small>First visit includes exam, X-rays, 3D scan and a clean. Treatments are quoted in writing before you decide.</small></div>
<div class="steps" id="vsteps"></div></div></div></section>`;

R.team=()=>{const cats=['All',...new Set(S.team.map(t=>t.c))];return `<section class="sec soft" id="team"><div class="wrap">${head('06','Our team','The people|behind your <em>smile</em>.')}
<div class="tbar" id="tbar">${cats.map((c,i)=>`<button class="chip ${i?'':'on'}" data-c="${c}">${c}</button>`).join('')}</div>
<div class="team">${S.team.map(t=>`<div class="dc rv" data-c="${t.c}"><div class="ph"><img src="${IMG(t.img)}" alt="${t.n}" loading="lazy"><span class="badge">${t.c}</span></div><div class="bd"><h4>${t.n}</h4><span class="r">${t.r}</span><div class="ft"><span><b>${t.sc}</b> ★ · ${t.rv} reviews</span><span><b>${t.y}</b> yrs</span></div></div></div>`).join('')}</div></div></section>`};

R.reviews=()=>`<section class="sec" id="reviews"><div class="wrap">${head('07','Patient stories','Loved by|<em>real</em> patients.')}
<div class="rev"><div class="rscore rv"><div><span class="stars">★★★★★</span><p style="margin-top:6px;opacity:.9">${S.rating.count} ${S.rating.label}</p></div><b>${S.rating.score}</b></div>
<div><div class="rstack" id="rstack">${S.reviews.map(r=>`<div class="rc"><q>${r.q}</q><div class="who"><img src="${IMG(r.img)}" alt=""><div><b>${r.n}</b><span>Patient since ${r.since}</span></div><span class="chip s">${r.s}</span></div></div>`).join('')}</div>
<div class="rnav"><button class="a" id="rp" aria-label="Previous"><svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 5H1M5 1 1 5l4 4"/></svg></button><button class="a" id="rn" aria-label="Next"><svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 5h13M9 1l4 4-4 4"/></svg></button><span class="dots" id="rdots">${S.reviews.map(()=>'<i></i>').join('')}</span></div></div></div></div></section>`;

R.pricing=()=>`<section class="sec soft" id="pricing"><div class="wrap">${head('08','Membership','Care without|a <em>claim form</em>.','One flat rate covers your check-ups and cleans, and takes 20% off everything else.')}
<div class="ptop"><span class="chip">No insurance needed</span><div class="seg" id="seg"><span class="ind"></span><button class="on" data-b="0">Monthly</button><button data-b="1">Yearly<em>−2 months</em></button></div></div>
<div class="plans">${S.plans.map((p,i)=>`<div class="pl rv ${p.hot?'hot':''}"><div class="hd"><h3>${p.t}</h3>${p.hot?'<span class="chip" style="background:var(--sky);color:#fff">Most popular</span>':`<span>${p.s}</span>`}</div>
<div class="pz"><span class="cur">€</span><b data-p="${i}"></b><span class="per">/ month</span></div><span class="sv" data-sv="${i}"></span><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul>${btn('Choose '+p.t,'contact.html#book',p.hot?'w':'')}</div>`).join('')}</div>
<div class="pnotes">${S.planNotes.map(n=>`<span>${n}</span>`).join('')}</div></div></section>`;

R.faq=()=>{const cats=['All',...new Set(S.faq.map(f=>f[0]))];return `<section class="sec" id="faq"><div class="wrap faq"><div>${head('09','Questions','Questions,|<em>answered</em>.')}
<div class="tbar" id="fbar" style="flex-wrap:wrap">${cats.map((c,i)=>`<button class="chip ${i?'':'on'}" data-c="${c}">${c}</button>`).join('')}</div>
<div class="help rv"><h4>Still unsure?</h4><p>Our front desk usually replies within the hour.</p><div class="acts">${btn('Call us','tel:'+S.phoneHref,'sm')}<a class="chip" href="mailto:${S.email}">Email us</a></div></div></div>
<div class="qa">${S.faq.map(([c,q,a],i)=>`<div class="it ${i?'':'open'}" data-c="${c}"><button class="q">${q}<span class="pm"></span></button><div class="a"><div><p>${a}</p></div></div></div>`).join('')}</div></div></section>`};

R.contact=(full)=>`<section class="sec ${full?'':'soft'}" id="book"><div class="wrap">${full?'':head('10','Contact','Let’s talk about|your <em>smile</em>.')}
<div class="ct"><div class="cinfo rv"><span class="live ${st.open?'':'closed'}"><i></i>Front desk · ${st.t}</span>
<a class="cline" href="tel:${S.phoneHref}"><span>Call</span><b>${S.phone}</b></a><a class="cline" href="mailto:${S.email}"><span>Email</span><b>${S.email}</b></a>
<div class="hours"><small>Opening hours</small>${S.hoursText.map((h,i)=>`<div class="${[[1,2,3,4,5],[6],[0]][i].includes(nowIn().d)?'today':''}">${h}</div>`).join('')}</div></div>
<form class="form rv" id="form" novalidate><h3>Request a call back<small>Takes less than a minute</small></h3>
<label>Full name<input name="n" autocomplete="name"></label><label>Phone<input name="p" type="tel" autocomplete="tel"></label><label class="full">Email<input name="e" type="email" autocomplete="email"></label>
<label class="full">I’m interested in<span class="opts" data-g="t">${S.contactTopics.map(t=>`<button type="button" class="chip">${t}</button>`).join('')}</span></label>
<label class="full">Best time to call<span class="opts" data-one="1">${['Morning','Afternoon','Evening'].map(t=>`<button type="button" class="chip">${t}</button>`).join('')}</span></label>
<label class="full">Message (optional)<textarea name="m"></textarea></label>
<label class="ok full"><input type="checkbox" name="ok">I agree to be contacted about my enquiry.</label>
<div class="full"><button class="btn" type="submit">Send message<span class="ar">${AR}${AR}</span></button></div></form></div>
${R.map()}</div></section>`;
R.map=()=>`<div class="map rv"><svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice"><rect width="1200" height="420" fill="#EEF2F7"/><path d="M-20 300C200 260 420 330 640 290S1000 230 1220 270V440H-20Z" fill="#CFE0F7"/><path d="M-20 300C200 260 420 330 640 290S1000 230 1220 270" stroke="#B9D2F3" stroke-width="3" fill="none"/>
${[...Array(9)].map((_,i)=>`<path d="M${i*150-40} 0 L${i*150+60} 300" stroke="#fff" stroke-width="${i%3?6:12}"/>`).join('')}${[...Array(6)].map((_,i)=>`<path d="M0 ${30+i*48} L1200 ${10+i*44}" stroke="#fff" stroke-width="${i%2?5:10}"/>`).join('')}
<rect x="760" y="70" width="140" height="80" rx="10" fill="#DCEBD9"/><rect x="250" y="150" width="110" height="60" rx="10" fill="#DCEBD9"/></svg>
<div class="pin"><span>${S.brand} · ${S.address[0]}</span><i></i></div><div class="info"><span><b>Parking</b>Garage, 2 min</span><span><b>Access</b>Step-free entrance</span><span><b>Transit</b>6 min from Rotterdam Centraal</span></div>
<a class="btn w sm" href="https://maps.google.com/?q=${encodeURIComponent(S.address.join(' '))}" target="_blank" rel="noopener">Get directions<span class="ar">${AR}${AR}</span></a></div>`;

R.cta=()=>`<section class="sec" style="padding-top:0"><div class="wrap"><div class="cta rv"><div class="cl" style="left:-10%;bottom:-30%;width:50%"><img src="${IMG('cloud')}" alt=""></div><div class="cl" style="right:-12%;bottom:-36%;width:52%;transform:scaleX(-1)"><img src="${IMG('cloud')}" alt=""></div>
<h2>Your smile,<br><em>in 3D</em> first.</h2><p>Book a first visit and leave with a scan, a clear plan and a written estimate.</p>${btn('Book your first visit','contact.html#book','w')}</div></div></section>`;

R.phero=(tg,h,p)=>`<section class="wrap phero"><div class="tg rv">${tg}</div><h1 class="lns">${h.split('|').map((x,i)=>`<span class="ln${i?' sf':''}"><span>${x}</span></span>`).join('')}</h1>${p?`<p class="rv">${p}</p>`:''}</section>`;
R.tdetail=()=>{const id=new URLSearchParams(location.search).get('t');const t=S.treatments.find(x=>x.id===id)||S.treatments[0];document.title=t.t+' — '+S.brand;
 return R.phero('Treatments · '+t.t,t.t.replace(' & ','|& ').replace(/ (\S+)$/,' <em>$1</em>'),t.d)+`<section class="sec" style="padding-top:20px"><div class="wrap tdet"><div class="art tc in" style="background:var(--soft)">${SVG[t.svg]}</div>
<div><div class="facts"><div><b>${t.min} min</b><span>typical appointment</span></div><div><b>from ${eur(t.from)}</b><span>written quote first</span></div></div><h3 style="font-size:24px;font-weight:500;letter-spacing:-.03em;margin-bottom:14px">How it works</h3><ol>${t.steps.map((s,i)=>`<li><b>${i+1}</b>${s}</li>`).join('')}</ol>${btn('Book a consultation','contact.html#book')}</div></div></section>
<section class="sec soft"><div class="wrap">${head('','Other treatments','Explore more|<em>care</em>.')}<div class="tgrid">${S.treatments.filter(x=>x!==t).slice(0,3).map(tcard).join('')}</div></div></section>`};
R.story=()=>`<section class="sec" style="padding-top:10px"><div class="wrap"><div class="studio rv"><img src="${IMG('studio')}" alt="Inside the studio"></div>
<div class="vals" style="margin-top:14px">${[['Scan before we drill','Every plan starts with a 3D scan and X-rays you can see and ask about.'],['Explain every step','Plain words, on screen, with time to ask questions before anything starts.'],['Price it in writing','A written estimate before treatment, with no surprises on the day.']].map(([a,b],i)=>`<div class="rv"><span class="chip">0${i+1}</span><div><h4>${a}</h4><p>${b}</p></div></div>`).join('')}</div></div></section>`;
R.nf=()=>`<section class="nf"><div><b class="lns"><span class="ln"><span>404</span></span></b><p>This page has gone missing, like a lost filling.</p>${btn('Back to home','index.html')}</div></section>`;

const P={
 home:()=>R.hero()+R.about()+R.treat()+R.tech()+R.shade()+R.visit()+R.team()+R.reviews()+R.pricing()+R.faq()+R.contact()+R.cta(),
 treatments:()=>R.phero('Treatments & services','Care for every|kind of <em>smile</em>.','From first teeth to anxious adults and late-night toothaches, the same calm team looks after you.')+R.treat(true)+R.shade()+R.pricing()+R.cta(),
 treatment:()=>R.tdetail()+R.faq()+R.cta(),
 about:()=>R.phero('About '+S.brand,'A calm studio with|<em>precise</em> tools.','Founded in Rotterdam by dentists who wanted every patient to see their own teeth the way we do.')+R.story()+R.about()+R.team()+R.reviews()+R.cta(),
 contact:()=>R.phero('Contact','Let’s talk about|your <em>smile</em>.','Send a message and our front desk will call you back within one working day, or reach us directly.')+R.contact(true)+R.faq(),
 nf:()=>R.nf()
};
app.innerHTML=(P[page]||P.home)();
document.body.insertAdjacentHTML('beforeend',`<footer class="foot"><div class="wrap"><div class="cols"><div><a class="lg" href="index.html" style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:17px">${MARK}${S.brand}</a><p style="color:var(--g1);font-size:14px;max-width:300px;margin-top:12px">Calm, digital-first dentistry in ${S.city}.</p></div>
<div><h5>Studio</h5><a href="treatments.html">Treatments</a><a href="about.html">About</a><a href="about.html#team">Team</a><a href="contact.html">Contact</a></div>
<div><h5>Visit</h5>${S.address.map(a=>`<span>${a}</span>`).join('')}<a href="tel:${S.phoneHref}">${S.phone}</a></div>
<div><h5>Hours</h5>${S.hoursText.map(h=>`<span>${h}</span>`).join('')}</div></div>
<div class="word">${S.brand}</div><div class="bt"><span>© ${new Date().getFullYear()} ${S.brand} Dental Studio</span><span>Privacy · Terms</span></div></div></footer><div class="toast" id="toast"></div>`);

/* ---------- menu */
$('#mb').onclick=()=>document.body.classList.toggle('mopen');
$$('.sheet a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('mopen')));

/* ---------- reveal + counters */
const count=el=>{const to=+el.dataset.c,d=+el.dataset.d,s=el.dataset.s||'',t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-k,4);el.textContent=(to*e).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})+s;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');$$('[data-c]',t).forEach(x=>x.dataset.c&&!isNaN(+x.dataset.c)&&count(x));io.unobserve(t)}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv,.lns,.tc').forEach(x=>io.observe(x));

/* ---------- hero tooth */
let T1,T2,T3;
const cv=$('#cv');
if(cv&&window.ToothGL){T1=new ToothGL(cv,{mode:0,yaw:.5});
 const modes=$('#modes'),ind=$('.ind',modes),bs=$$('button',modes),hl=$('#hudl'),hr=$('#hudr');
 const hud=i=>{const m=S.hero.modes[i];[hl,hr].forEach(h=>h.classList.add('swap'));setTimeout(()=>{hl.innerHTML=`<div class="row"><i></i><span>${m.hud[0][0]}</span><b>${m.hud[0][1]}</b></div><div class="row"><i></i><span>Mode</span><b>${m.k}</b></div>`;hr.innerHTML=`<div class="row"><i></i><span>${m.hud[1][0]}</span><b>${m.hud[1][1]}</b></div><div class="row"><i></i><span>Rotation</span><b class="num" id="rot">0°</b></div>`;[hl,hr].forEach(h=>h.classList.remove('swap'))},260)};
 const place=()=>{const b=modes.querySelector('.on');ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft-5}px)`};
 let auto=true,mi=0;const set=i=>{mi=i;bs.forEach(b=>b.classList.toggle('on',+b.dataset.m===i));place();T1.mode(i);hud(i)};
 bs.forEach(b=>b.onclick=()=>{auto=false;set(+b.dataset.m)});set(0);document.fonts.ready.then(place);addEventListener('resize',place);
 setInterval(()=>{if(auto&&!document.hidden&&scrollY<innerHeight*.5)set((mi+1)%3)},5200);
 T1.onframe=(t,g)=>{const r=$('#rot');if(r)r.textContent=Math.round(((g.yaw*57.3)%360+360)%360)+'°'};
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{if(scrollY<innerHeight)T1.look(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5)},{passive:true});
}
/* tech stage */
const cv2=$('#cv2');
if(cv2&&window.ToothGL){T2=new ToothGL(cv2,{mode:2,yaw:-.4});const stg=$('#tstage'),items=$$('.ti'),lab=$('#tlab'),pts=$('#tpts'),bars=$$('#tbars i'),clk=$('#tclk');let cur=-1;
 const act=i=>{if(i===cur)return;cur=i;items.forEach((x,j)=>x.classList.toggle('on',j===i));const m=+items[i].dataset.m;T2.mode(m);stg.className='tstage m'+m;lab.textContent=S.tech[i].k};
 const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(+e.target.dataset.i)}),{rootMargin:innerWidth>900?'-45% 0px -45% 0px':'-72% 0px -22% 0px'});items.forEach(x=>tio.observe(x));act(0);
 let n=0;T2.onframe=t=>{n+=Math.round(900+Math.random()*700);if(n>2e6)n=0;pts.textContent=n.toLocaleString('en-US');if((t*10|0)%2===0)bars.forEach((b,i)=>b.style.height=(20+Math.abs(Math.sin(t*3+i*.7))*80)+'%');const s=t|0;clk.textContent=`00:${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};}
/* shade sim */
const cv3=$('#cv3');
if(cv3&&window.ToothGL){T3=new ToothGL(cv3,{mode:0,yaw:.9,shade:.66});const r=$('#srange'),gb=$$('#guide button'),N=S.shades.length-1;
 const upd=v=>{const i=Math.round(v);gb.forEach((b,j)=>b.classList.toggle('on',j===i));$('#ssel').textContent=S.shades[i];$('#sb').textContent=S.shades[i];T3.shade(Math.min(1,v/N*1.05))};
 r.addEventListener('input',()=>upd(+r.value));gb.forEach(b=>b.onclick=()=>{r.value=b.dataset.i;upd(+b.dataset.i)});$('#sa').textContent=S.shades[1];upd(+r.value);}

/* ---------- about words */
const abt=$('#abt');const words=abt?$$('.w',abt):[];

/* ---------- visit planner */
const vs=$('#vsteps');if(vs){const sel=new Set();const cols=['#2F74E8','#5B95EE','#8FB8F6','#B9D2F3','#D6E5FA','#E9738A','#F2A3B2','#F7C6D0','#2BB673','#7CD3A8','#111317'];
 const draw=()=>{const base=S.visit.map(v=>({t:v.t,d:v.d,m:v.m,x:false}));const extra=S.treatments.filter(t=>sel.has(t.id)).map(t=>({t:t.t,d:'Assessment and a written estimate for '+t.t.toLowerCase()+'.',m:Math.round(t.min/3/5)*5||10,x:true}));const all=[...base,...extra];
  vs.innerHTML=all.map((s,i)=>`<div class="step ${s.x?'x':''} rv in"><span class="n">${String(i+1).padStart(2,'0')}</span><div><h4>${s.t}</h4><p>${s.d}</p></div><span class="m">${s.m} min</span></div>`).join('');
  const tl=$('#vtl');tl.innerHTML=all.map((s,i)=>`<i style="flex-grow:${s.m};background:${s.x?'#E9738A':cols[i%5]}"></i>`).join('');
  const min=all.reduce((a,s)=>a+s.m,0);$('#vmin').textContent=min;$('#vcost').textContent=eur(S.visitPrice+S.treatments.filter(t=>sel.has(t.id)).reduce((a,t)=>a+Math.round(t.from*.1/5)*5,0))};
 $$('#vadd .chip').forEach(c=>c.onclick=()=>{const id=c.dataset.id;sel.has(id)?sel.delete(id):sel.add(id);c.classList.toggle('on');draw()});draw();}

/* ---------- filters */
const filt=(bar,items,key='c')=>{if(!bar)return;bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',bar).forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;items().forEach(it=>{const ok=c==='All'||it.dataset[key]===c;it.classList.toggle(it.classList.contains('it')?'out':'dim',!ok)})})};
filt($('#tbar'),()=>$$('.dc'));filt($('#fbar'),()=>$$('.qa .it'));
$$('.qa .q').forEach(q=>q.onclick=()=>{const it=q.parentElement;$$('.qa .it').forEach(x=>x!==it&&x.classList.remove('open'));it.classList.toggle('open')});

/* ---------- reviews stack */
const rs=$('#rstack');if(rs){const cs=$$('.rc',rs),dots=$$('#rdots i');let ri=0,rt;
 const lay=()=>{cs.forEach((c,j)=>{const k=(j-ri+cs.length)%cs.length;c.style.zIndex=10-k;c.style.opacity=k>2?0:1;c.style.transform=k===0?'none':`translateY(${-k*14}px) scale(${1-k*.05})`;c.style.background=k===0?'var(--soft)':`hsl(220,${10+k*6}%,${93-k*3}%)`});dots.forEach((d,j)=>d.classList.toggle('on',j===ri));clearTimeout(rt);rt=setTimeout(()=>go(1),6500)};
 const go=d=>{ri=(ri+d+cs.length)%cs.length;lay()};$('#rn').onclick=()=>go(1);$('#rp').onclick=()=>go(-1);lay();
 let sx=0;rs.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});rs.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(d<0?1:-1)});}

/* ---------- pricing */
const seg=$('#seg');if(seg){const ind=$('.ind',seg),bs=$$('button',seg);let yr=0;
 const roll=(el,v)=>{const s=String(v);if(el.dataset.len!=s.length){el.dataset.len=s.length;el.innerHTML=[...s].map(()=>`<span class="dg"><span>${'0123456789'.split('').map(d=>`<i>${d}</i>`).join('')}</span></span>`).join('')}[...s].forEach((c,i)=>{const col=el.children[i].firstChild;col.style.transform=`translateY(${-c}em)`;col.style.transitionDelay=i*.06+'s'})};
 const draw=()=>{S.plans.forEach((p,i)=>{const m=yr?Math.round(p.p*10/12):p.p;roll($(`[data-p="${i}"]`),m);$(`[data-sv="${i}"]`).textContent=yr?`Billed ${eur(p.p*10)} a year`:`Billed monthly · cancel anytime`})};
 const place=()=>{const b=bs[yr];ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft-4}px)`};
 bs.forEach(b=>b.onclick=()=>{yr=+b.dataset.b;bs.forEach(x=>x.classList.toggle('on',x===b));place();draw()});place();draw();document.fonts.ready.then(place);addEventListener('resize',place);}

/* ---------- form */
$$('.opts').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(g.dataset.one)$$('button',g).forEach(x=>x!==b&&x.classList.remove('on'));b.classList.toggle('on')}));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3400)};
const form=$('#form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=form.n.value.trim(),p=form.p.value.trim(),em=form.e.value.trim();
 if(!n){toast('Please add your name.');form.n.focus();return}if(!p&&!/^\S+@\S+\.\S+$/.test(em)){toast('Add a phone number or a valid email.');form.p.focus();return}if(!form.ok.checked){toast('Please tick the consent box.');return}
 toast(`Thanks ${n.split(' ')[0]}, we’ll call you back within one working day.`);form.reset();$$('.opts .on',form).forEach(b=>b.classList.remove('on'))});

/* ---------- scroll engine */
const nav=$('#nav'),word=$('#word'),cls=$$('.hero .cl');let ly=0,tk=false;
const frame=()=>{tk=false;const y=scrollY,vh=innerHeight;
 if(y>ly+4&&y>300)nav.classList.add('hide');else if(y<ly-4||y<300)nav.classList.remove('hide');ly=y;
 if(word&&y<vh*1.2){word.style.transform=`translate3d(0,${y*.35}px,0) scale(${1+y/vh*.08})`;cls.forEach(c=>c.style.translate=`0 ${y*+c.dataset.d}px`)}
 if(words.length){const r=abt.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.3)));const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n))}}};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});frame();

/* ---------- transitions */
requestAnimationFrame(()=>document.body.classList.add('ready'));
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');document.body.classList.add('ready')}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey)return;const h=a.getAttribute('href');if(!h||/^(#|mailto|tel|http)/.test(h))return;const u=new URL(h,location.href);
 if(u.pathname===location.pathname&&u.search===location.search){if(u.hash){e.preventDefault();document.body.classList.remove('mopen');document.querySelector(u.hash)?.scrollIntoView({behavior:'smooth'})}return}
 e.preventDefault();document.body.classList.remove('ready');document.body.classList.add('leaving');setTimeout(()=>location.href=h,330)});
if(location.hash)setTimeout(()=>document.querySelector(location.hash)?.scrollIntoView(),120);
})();
