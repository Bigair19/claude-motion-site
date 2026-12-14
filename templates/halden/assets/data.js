/* Halden One · all site content lives here. Edit text, prices, units and images in this one file. */
window.HA={
brand:'Halden',tower:'Halden One',tag:'A waterfront residence in 32 storeys',
email:'residences@haldenone.com',phone:'+1 305 000 0000',addr:'1100 Bayshore Drive, Miami, FL',
floors:32,
types:[
 {id:'one',name:'One Bedroom',beds:1,size:78,from:690000,lo:3,hi:14,img:'img/r1.webp'},
 {id:'two',name:'Two Bedroom',beds:2,size:118,from:1150000,lo:3,hi:22,img:'img/r2.webp'},
 {id:'three',name:'Three Bedroom',beds:3,size:176,from:1890000,lo:10,hi:28,img:'img/r3.webp'},
 {id:'pent',name:'Sky Penthouse',beds:4,size:410,from:6400000,lo:29,hi:32,img:'img/r1.webp'}],
amen:[
 ['Sky pool','A 25-metre pool on the 31st floor, open to the bay.','img/a1.webp'],
 ['The lobby','Double-height stone lobby with a 24-hour concierge.','img/a2.webp'],
 ['Wellness floor','Gym, hammam and treatment rooms on level 2.','img/a3.webp']],
stages:[['Design','2023'],['Permits','2024'],['Foundations','Q1 2025'],['Structure','Q3 2026'],['Facade','Q2 2027'],['Handover','Q4 2027']],
stageNow:3,
places:[
 ['Bayfront promenade',2,'walk','img/n1.webp','Two kilometres of palms and water, right outside the door.'],
 ['Café street',6,'walk','img/n2.webp','Bakeries, galleries and morning coffee a few blocks inland.'],
 ['The marina',9,'walk','img/n3.webp','Private berths for residents, by arrangement.'],
 ['Airport',20,'drive','',''],['Design district',12,'drive','','']],
materials:[
 ['Travertine','Honed Italian travertine floors in living rooms and baths.','#D9CBB5','#C8B79C'],
 ['Smoked oak','Wide oak boards and joinery in every bedroom.','#7A5B43','#5E4433'],
 ['Bronze','Brushed bronze handles, taps and window frames.','#9C7A4B','#6F5531'],
 ['Linen glass','Fluted glass partitions that soften the light.','#E8EEF2','#C9D4DC']],
posts:[
 {slug:'why-curved-balconies',t:'Why every floor has a curved balcony',cat:'Architecture',date:'2026-10-02',min:5,img:'img/hero.webp',body:['The curve is not decoration. It shades the glass below from the high summer sun and gives each home a deeper outdoor room.','It also breaks the wind on the upper floors, so you can actually sit outside at the 28th floor.']},
 {slug:'building-the-crown',t:'Building the crown: notes from the 30th floor',cat:'Construction',date:'2026-09-15',min:4,img:'img/site.webp',body:['The last six floors are the hardest. Cranes are slower, the wind is stronger and every panel has to be lifted in a narrow window of calm.','The crown that lights the top of the tower at night goes in during the facade stage next year.']},
 {slug:'living-on-the-bay',t:'A day on the bay: what living here feels like',cat:'Neighbourhood',date:'2026-08-30',min:6,img:'img/n1.webp',body:['Mornings start on the promenade, before the heat. By ten the café street is busy and the water is full of paddle boards.','Evenings belong to the sky pool, with the city lights coming on across the bay.']}],
};
/* the residences: generated from the types above, so every floor has its own list */
(()=>{const H=window.HA,st=['Available','Available','Reserved','Available','Sold','Available','Reserved','Sold'];let k=0;H.units=[];
 for(let f=3;f<=H.floors;f++){const ts=H.types.filter(t=>f>=t.lo&&f<=t.hi);ts.forEach((t,i)=>{const n=t.id==='pent'?1:(t.id==='one'?2:1);for(let j=0;j<n;j++){const id=`${f}${String.fromCharCode(65+H.units.filter(u=>u.floor===f).length)}`;
  H.units.push({id,floor:f,type:t.id,price:Math.round(t.from*(1+(f-t.lo)*0.012)/5000)*5000,size:t.size+(j*3),view:f>20?'Bay and city':f>10?'Bay':'Garden and bay',status:st[(k++*5+f)%st.length]})}})}})();
