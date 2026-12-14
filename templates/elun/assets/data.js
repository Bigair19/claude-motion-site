window.EL={
brand:'ELUN',full:'ELUN Skin Lab',email:'lab@elun.skin',phone:'+44 00 0000 0000',addr:'00 Clerkenwell Road, London EC1M',
products:[
 {id:'e01',code:'E-01',n:'Gel Cleanser',short:'Cleanse',size:'150 ml',p:24,c:'#3FA2B7',img:'img/t1.webp',time:['AM','PM'],tex:'Clear gel that turns to a light foam',ph:'5.5',
  x:'A low-foam amino acid cleanser that lifts sunscreen and oil without stripping the barrier.',
  act:[['Amino acid surfactants','8%','Cleans without stripping',0],['Glycerin','3%','Holds water in',0],['Panthenol','1%','Calms after cleansing',1]],concern:['dry','sensitive','oily','breakouts','aging','dull']},
 {id:'e02',code:'E-02',n:'Peptide Serum',short:'Repair',size:'30 ml',p:58,c:'#F2542D',img:'img/t2.webp',time:['AM','PM'],tex:'Silky, fast-absorbing fluid',ph:'5.8',
  x:'A water-light serum with a peptide complex and niacinamide to firm, even tone and support repair.',
  act:[['Peptide complex','10%','Supports collagen',2],['Niacinamide','4%','Evens tone, calms redness',1],['Sodium hyaluronate','1.5%','Deep hydration',1]],concern:['aging','dull','sensitive']},
 {id:'e03',code:'E-03',n:'Barrier Cream',short:'Seal',size:'50 ml',p:42,c:'#0B0B0C',img:'img/t3.webp',time:['PM'],tex:'Rich cream, soft matte finish',ph:'5.5',
  x:'A ceramide cream in the 3:1:1 skin-identical ratio that rebuilds the barrier overnight.',
  act:[['Ceramide complex','3%','Rebuilds the lipid barrier',0],['Cholesterol','1%','Completes the 3:1:1 ratio',0],['Squalane','5%','Seals in moisture',0]],concern:['dry','sensitive','aging']},
 {id:'e04',code:'E-04',n:'Daily Fluid SPF 50',short:'Protect',size:'50 ml',p:36,c:'#F5C84B',img:'img/t4.webp',time:['AM'],tex:'Invisible fluid, no white cast',ph:'6.0',
  x:'A broad-spectrum UVA and UVB fluid that disappears on every skin tone and sits well under make-up.',
  act:[['UV filters','SPF 50','Broad-spectrum protection',0],['Vitamin E','0.5%','Antioxidant support',0],['Niacinamide','2%','Strengthens the barrier',1]],concern:['dry','sensitive','oily','breakouts','aging','dull']}
],
concerns:[['dry','Dryness'],['sensitive','Redness'],['oily','Oiliness'],['breakouts','Breakouts'],['aging','Fine lines'],['dull','Dull tone']],
layers:['Surface','Epidermis','Dermis'],
stats:[[94,'%','said skin felt firmer after 8 weeks'],[38,'%','average increase in hydration at 4 weeks'],[0,'','fragrances, dyes or essential oils'],[100,'%','recyclable aluminium tubes']],
reviews:[['Margaret Hale','62, dry skin','The serum is the first thing in years that made my skin look rested rather than shiny. Simple, honest products.'],['Daniel Reyes','34, oily skin','The cleanser takes off sunscreen without the tight feeling. I finally stopped double cleansing.'],['Anna Kowalski','45, sensitive','No stinging, no perfume, and the labels actually tell you what is inside and how much.'],['Yuki Sato','29, breakouts','The routine builder sent me two tubes, not ten. My skin calmed down in about three weeks.'],['Helen Brooks','58, mature skin','Barrier cream at night, SPF in the morning. My skin has never been this comfortable.'],['Omar Haddad','41, combination','Clinical without being cold. The tubes are brilliant for travel, too.']],
faq:[['Are ELUN products suitable for sensitive skin?','Yes. Every formula is fragrance free, tested on sensitive skin and kept to the actives that do the work.'],['Why tubes instead of jars?','Tubes keep air and fingers out, so actives stay stable to the last drop. Ours are aluminium and fully recyclable.'],['How do I know which products I need?','Use the routine builder on the home page. Pick your concerns and it suggests the fewest tubes that cover them.'],['Can I use the serum with retinoids or acids?','Yes. The peptide serum is gentle and pairs well. Introduce one new active at a time.'],['Do you test on animals?','Never. Our formulas are tested on human volunteers under dermatological supervision.'],['How long until I see results?','Most people feel a difference in comfort within days. Give firmness and tone eight weeks.']],
posts:[{id:'peptides',t:'Peptides, explained without the hype',d:'2026-03-02',cat:'Science',img:'img/lab.webp',x:'What signal peptides do, what they cannot do and how to read a percentage.',min:6},
 {id:'barrier',t:'The 3:1:1 rule for a stronger barrier',d:'2026-02-14',cat:'Barrier',img:'img/tex.webp',x:'Why the ratio of ceramides, cholesterol and fatty acids matters more than the total.',min:5},
 {id:'spf',t:'How much sunscreen is enough?',d:'2026-01-20',cat:'Protection',img:'img/m2.webp',x:'Two finger lengths, every morning. Here is the maths behind the rule.',min:4},
 {id:'tubes',t:'Why we put skincare in tubes',d:'2025-12-08',cat:'Design',img:'img/line.webp',x:'Air, light and fingers break down actives. A good tube stops all three.',min:3}]
};
(function(D){D.fmt=n=>'£'+(Math.round(n*100)/100).toFixed(n%1?2:0);D.prod=id=>D.products.find(p=>p.id==id)||D.products[0];D.date=s=>new Date(s+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});D.post=id=>D.posts.find(p=>p.id==id)||D.posts[0]})(window.EL);
