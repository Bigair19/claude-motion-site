/* Velours shared: data, theme, header, menu, bag, search, toast. Edit LOOKS to change the collection. */
window.V=(()=>{
const LOOKS=[
 {img:'s1',name:'Camel hour',d:'Long camel wool over a cream knit dress.',p:[['Double-faced camel coat',890,'Coats'],['Cream rib knit dress',340,'Knitwear'],['Brown leather loafers',290,'Shoes']]},
 {img:'s2',name:'Charcoal evening',d:'A double-breasted suit softened by a knit polo.',p:[['Charcoal double-breasted jacket',720,'Tailoring'],['Pleated suit trousers',320,'Trousers & skirts'],['Black knit polo',190,'Knitwear']]},
 {img:'s3',name:'Midnight slip',d:'Black silk under a borrowed blazer.',p:[['Oversized black blazer',640,'Tailoring'],['Silk slip dress',420,'Dresses'],['Strappy heels',380,'Shoes']]},
 {img:'s4',name:'Navy library',d:'A shawl cardigan, a crisp shirt, cream wool.',p:[['Navy shawl cardigan',460,'Knitwear'],['Poplin shirt',180,'Shirts'],['Cream wool trousers',290,'Trousers & skirts']]},
 {img:'s5',name:'Bordeaux',d:'Burgundy rib and long charcoal pleats.',p:[['Burgundy turtleneck',240,'Knitwear'],['Pleated wool skirt',380,'Trousers & skirts'],['Leather ankle boots',420,'Shoes']]},
 {img:'s6',name:'Olive weekend',d:'An overshirt, a white tee, ecru trousers.',p:[['Olive wool overshirt',390,'Coats'],['Heavy white tee',90,'Shirts'],['Ecru trousers',260,'Trousers & skirts']]},
 {img:'s7',name:'Ivory trench',d:'A belted trench and polished boots.',p:[['Belted ivory trench',780,'Coats'],['Fine knit top',210,'Knitwear'],['Black riding boots',520,'Shoes']]},
 {img:'s8',name:'Leather night',d:'Black leather, white shirt, black trousers.',p:[['Lamb leather jacket',980,'Coats'],['White oxford shirt',170,'Shirts'],['Slim black trousers',260,'Trousers & skirts']]},
 {img:'m1',name:'Powder stripe',d:'Stripes and lilac pleats for daylight.',p:[['Striped cotton shirt',160,'Shirts'],['Lilac pleat trousers',240,'Trousers & skirts'],['Canvas trainers',140,'Shoes']]},
 {img:'m2',name:'Mint swing',d:'A butter polo over swishing mint pleats.',p:[['Butter knit polo',170,'Knitwear'],['Mint pleat midi',260,'Trousers & skirts'],['Cord bucket hat',90,'Accessories']]},
 {img:'m3',name:'Washed denim',d:'Light denim over sage cargos.',p:[['Washed denim jacket',290,'Coats'],['Heavy white tee',90,'Shirts'],['Sage cargo trousers',220,'Trousers & skirts']]},
 {img:'m4',name:'Sky crew',d:'A clear blue crewneck and easy cargos.',p:[['Sky crewneck',180,'Knitwear'],['Sage cargo trousers',220,'Trousers & skirts'],['Canvas trainers',140,'Shoes']]},
 {img:'m5',name:'Cloud knit',d:'A chunky cable over lilac wide legs.',p:[['Cable cardigan',320,'Knitwear'],['Heavy white tee',90,'Shirts'],['Lilac wide trousers',240,'Trousers & skirts']]},
 {img:'m6',name:'Fog line',d:'A long grey coat over soft blue.',p:[['Fog wool coat',690,'Coats'],['Oxford shirt',170,'Shirts'],['Sage trousers',220,'Trousers & skirts']]},
];
const IMG=k=>`img/${k}.webp`;
const MONEY=n=>'€'+n.toLocaleString('en-US');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const total=L=>L.p.reduce((a,b)=>a+b[1],0);
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}};const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const root=document.documentElement;
/* theme first, to avoid a flash */
const applyTheme=t=>{root.classList.toggle('light',t==='light');set('velours-theme',t);document.dispatchEvent(new CustomEvent('theme',{detail:t}))};
root.classList.toggle('light',get('velours-theme','dark')==='light');
const page=document.body.dataset.page||'salon';
const NAV=[['collection','Collection','collection.html'],['journal','Journal','journal.html']];
const SMALL=[['search','Search',null],['care','Client care','care.html'],['stores','Stores','care.html#stores']];
document.body.insertAdjacentHTML('afterbegin',`
<div class="top" id="vTop"><button class="menuB" id="vMenu"><i></i>Menu</button><button class="bagB" id="vBagB">Bag <b id="vBagN">0</b></button></div>
<a class="mark" href="index.html" aria-label="Velours, back to the salon">Velours</a>`);
document.body.insertAdjacentHTML('beforeend',`
<div class="ov" id="vOv" aria-hidden="true"><div class="bgd"></div><div class="in">
 <button class="cl" id="vClose"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>Close</button>
 <nav class="big" aria-label="Main">${NAV.map(([k,t,h])=>`<a href="${h}" class="${page===k?'cur':''}" ${page===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
 <div class="small">${SMALL.map(([k,t,h])=>h?`<a href="${h}" class="${page===k||(page==='care'&&k==='care')?'cur':''}">${t}</a>`:`<button data-search>${t}</button>`).join('')}<a href="index.html" class="${page==='salon'?'cur':''}">The salon</a></div>
 <div class="prefs"><div class="row"><span class="serif">Language</span><select id="vLang" aria-label="Language"><option>English</option><option>Français</option><option>Italiano</option></select></div>
 <div class="row"><span class="serif">Appearance</span><div class="seg" id="vSeg"><button data-t="dark">Dark</button><button data-t="light">Light</button></div></div></div>
</div></div>
<div class="scrim" id="vScrim"></div>
<aside class="sheet" id="vBag" aria-label="Bag"><h3>Your bag</h3><button class="x" data-vclose aria-label="Close">✕</button><div class="body" id="vBagBody"></div><div class="tot"><span>Total</span><span id="vSub">€0</span></div><button class="btn" id="vCheckout">Checkout</button></aside>
<div class="srch" id="vSrch"><button class="x" data-vclose aria-label="Close search">✕</button><input id="vQ" placeholder="Search looks and pieces" aria-label="Search"><div class="res" id="vRes"></div></div>
<div class="toast" id="vToast"></div>`);
const $=id=>document.getElementById(id);
/* menu */
const seg=()=>[...$('vSeg').children].forEach(b=>b.classList.toggle('on',b.dataset.t===(root.classList.contains('light')?'light':'dark')));seg();
$('vSeg').onclick=e=>{const b=e.target.closest('[data-t]');if(b){applyTheme(b.dataset.t);seg()}};
$('vLang').value=get('velours-lang','English');$('vLang').onchange=e=>{set('velours-lang',e.target.value);toast('Language saved: '+e.target.value)};
const openMenu=()=>{$('vOv').classList.add('on');$('vOv').setAttribute('aria-hidden','false')};const closeMenu=()=>{$('vOv').classList.remove('on');$('vOv').setAttribute('aria-hidden','true')};
$('vMenu').onclick=openMenu;$('vClose').onclick=closeMenu;
/* bag: entries {L} for a whole look, {L,i} for one piece */
let BAG=[];try{BAG=JSON.parse(get('velours-bag','[]')).filter(b=>LOOKS[b.L])}catch(e){}
const save=()=>set('velours-bag',JSON.stringify(BAG));
const price=b=>b.i==null?total(LOOKS[b.L]):LOOKS[b.L].p[b.i][1];
function renderBag(){$('vBagN').textContent=BAG.length;$('vSub').textContent=MONEY(BAG.reduce((a,b)=>a+price(b),0));
 $('vBagBody').innerHTML=BAG.length?BAG.map((b,k)=>{const L=LOOKS[b.L];const t=b.i==null?L.name+' (full look)':L.p[b.i][0];const sub=b.i==null?L.p.map(p=>esc(p[0])).join(' · '):'From '+esc(L.name);
  return `<div class="bl"><div>${esc(t)}<small>${sub}</small></div><div style="text-align:right">${MONEY(price(b))}<br><button data-rm="${k}" aria-label="Remove">×</button></div></div>`}).join(''):'<p style="color:var(--mute)">Your bag is empty.</p>'}
$('vBagBody').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){BAG.splice(+b.dataset.rm,1);save();renderBag()}};
const add=(L,i)=>{BAG.push(i==null?{L}:{L,i});save();renderBag();toast((i==null?LOOKS[L].name:LOOKS[L].p[i][0])+' added to your bag')};
$('vCheckout').onclick=()=>toast(BAG.length?'Connect your checkout to take orders':'Your bag is empty');
/* search */
function renderSearch(){const q=$('vQ').value.trim().toLowerCase();const out=[];
 LOOKS.forEach((L,i)=>{if(!q||L.name.toLowerCase().includes(q))out.push(`<a href="index.html#look-${i+1}">${esc(L.name)}<span>Look ${String(i+1).padStart(2,'0')}</span></a>`);
  L.p.forEach(p=>{if(q&&p[0].toLowerCase().includes(q))out.push(`<a href="collection.html#${encodeURIComponent(p[0])}">${esc(p[0])}<span>${MONEY(p[1])}</span></a>`)})});
 $('vRes').innerHTML=out.slice(0,30).join('')||'<p style="color:var(--mute)">Nothing found. Try "coat" or "knit".</p>'}
const openSearch=()=>{closeMenu();$('vSrch').classList.add('on');renderSearch();setTimeout(()=>$('vQ').focus(),100)};
$('vQ').oninput=renderSearch;document.querySelectorAll('[data-search]').forEach(b=>b.onclick=openSearch);
/* shared open/close */
const open=id=>{$(id).classList.add('on');$('vScrim').classList.add('on')};
const close=()=>{['vBag'].forEach(i=>$(i).classList.remove('on'));$('vSrch').classList.remove('on');$('vScrim').classList.remove('on')};
$('vBagB').onclick=()=>open('vBag');$('vScrim').onclick=close;document.querySelectorAll('[data-vclose]').forEach(b=>b.onclick=close);
addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();close()}});
let tt;function toast(m){$('vToast').textContent=m;$('vToast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('vToast').classList.remove('on'),2200)}
/* reveal on scroll for content pages */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.1});
const reveal=()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
addEventListener('scroll',()=>$('vTop').classList.toggle('solid',scrollY>30&&page!=='salon'),{passive:true});
renderBag();
return {LOOKS,IMG,MONEY,esc,total,add,toast,open,close,openMenu,reveal,isOpen:()=>$('vOv').classList.contains('on')||document.querySelector('.sheet.on,.srch.on')};
})();
