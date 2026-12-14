/* Wayfern · content for every page. Edit here, the pages read from it. */
window.WF={
brand:'WAYFERN',
email:'hello@wayfern.example',phone:'+1 (555) 014-2290',city:'Portland, Oregon',
tours:[
 {id:'lofoten-light',name:'Lofoten Light Trek',country:'Norway',dest:'norway',days:7,group:'6–10',price:2350,img:'img/h1.webp',lat:68.2,lon:13.6,diff:'Moderate',
  date:'2027-06-14',seats:10,taken:7,code:'NO-07',
  blurb:'Ridge walks above fjords, fishing villages and the midnight sun that never quite sets.',
  prof:[30,120,380,520,410,640,300,90,260,480,360,120],
  days_:[['Arrival in Svolvær','Meet the group, harbour walk and a welcome dinner of fresh cod.'],['Into the ridges','Our first summit with views over the Vestfjord.'],['Village to village','A coastal path linking red fishing cabins.'],['Midnight sun','A late hike timed for the sun that stays up all night.'],['A moment to remember','A slow morning, a sea swim for the brave and the farewell supper.']]},
 {id:'kumano-kodo',name:'Kumano Kodo Pilgrim Walk',country:'Japan',dest:'japan',days:8,group:'6–10',price:2780,img:'img/h2.webp',lat:33.8,lon:135.8,diff:'Moderate',
  date:'2027-04-06',seats:10,taken:4,code:'JP-08',
  blurb:'Cedar forests, mossy stone stairs and nights in family-run inns on a thousand-year-old trail.',
  prof:[80,210,340,300,450,520,380,260,330,200,120,60],
  days_:[['Arrival in Tanabe','Welcome tea ceremony and a short walk to the old town.'],['Into the cedars','The first stage of the trail through quiet forest.'],['Onsen evening','Soak in a riverside hot spring after the climb.'],['Shrine to shrine','The grand shrine of Hongū and the paths around it.'],['A moment to remember','Sunrise over the falls and a last shared breakfast.']]},
 {id:'patagonia-w',name:'Patagonia W Circuit',country:'Chile',dest:'chile',days:9,group:'8–12',price:3150,img:'img/h3.webp',lat:-50.9,lon:-73.0,diff:'Challenging',
  date:'2027-02-02',seats:12,taken:9,code:'CL-09',
  blurb:'Granite towers, glacier lakes and wind you will talk about for years.',
  prof:[60,140,420,880,620,300,240,500,700,380,180,90],
  days_:[['Arrival in Puerto Natales','Gear check, briefing and a lamb asado.'],['Base of the towers','The classic climb to the granite towers at first light.'],['French Valley','Hanging glaciers and avalanches you can hear before you see.'],['Grey Glacier','Lakeside walking to the blue ice wall.'],['A moment to remember','A boat back across the lake and a toast at the refugio.']]},
 {id:'faroe-cliffs',name:'Faroe Cliffs & Villages',country:'Faroe Islands',dest:'faroe',days:6,group:'6–10',price:2190,img:'img/h4.webp',lat:62.0,lon:-6.9,diff:'Easy–Moderate',
  date:'2027-07-09',seats:10,taken:3,code:'FO-06',
  blurb:'Grass-roofed villages, waterfalls into the sea and puffins on the cliffs.',
  prof:[20,160,300,240,90,340,410,200,120,260,180,40],
  days_:[['Arrival in Tórshavn','Old town walk and dinner by the harbour.'],['Waterfall coast','The cliff path to the falls that drop into the ocean.'],['Island hopping','A short ferry to a puffin island.'],['Grass roofs','Village to village across green hills.'],['A moment to remember','A slow walk on the lake above the sea and a farewell lunch.']]},
 {id:'dolomites-huts',name:'Dolomites Hut to Hut',country:'Italy',dest:'italy',days:7,group:'8–12',price:2490,img:'img/h5.webp',lat:46.5,lon:11.9,diff:'Moderate',
  date:'2027-07-21',seats:12,taken:8,code:'IT-07',
  blurb:'Pale peaks, meadow trails and long dinners in mountain huts.',
  prof:[140,300,520,660,580,720,640,480,560,420,300,180],
  days_:[['Arrival in Cortina','Espresso, kit check and an evening stroll.'],['Into the meadows','Wildflower paths to our first hut.'],['Hut life','Polenta, local wine and stars from the terrace.'],['The high pass','A big day over a limestone saddle.'],['A moment to remember','Sunrise on the peaks and the walk down to the valley.']]},
 {id:'atlas-valleys',name:'High Atlas Valleys',country:'Morocco',dest:'morocco',days:8,group:'6–10',price:1890,img:'img/h6.webp',lat:31.1,lon:-7.9,diff:'Moderate',
  date:'2027-04-18',seats:10,taken:5,code:'MA-08',
  blurb:'Terraced valleys, Berber villages and mint tea under snowy peaks.',
  prof:[160,280,360,540,620,500,420,560,380,300,220,140],
  days_:[['Arrival in Imlil','Meet our muleteers and settle into the guesthouse.'],['Walnut valleys','Terraces and orchards between earthen villages.'],['Local kitchens','Bread, tagine and stories with a village family.'],['The high col','A long climb with views to the Sahara side.'],['A moment to remember','Breakfast on the roof and the drive back to Marrakech.']]}
],
dests:[
 {id:'norway',name:'Norway',img:'img/h1.webp',tz:'Europe/Oslo',season:[5,6,7,8],line:'Fjords, ridges and the midnight sun.',lat:68.2,lon:13.6},
 {id:'japan',name:'Japan',img:'img/h2.webp',tz:'Asia/Tokyo',season:[3,4,5,10,11],line:'Ancient trails, cedar forests and hot springs.',lat:33.8,lon:135.8},
 {id:'chile',name:'Chile',img:'img/h3.webp',tz:'America/Punta_Arenas',season:[11,12,1,2,3],line:'Granite towers and glacier lakes in Patagonia.',lat:-50.9,lon:-73.0},
 {id:'faroe',name:'Faroe Islands',img:'img/h4.webp',tz:'Atlantic/Faroe',season:[5,6,7,8],line:'Sea cliffs, waterfalls and grass-roofed villages.',lat:62.0,lon:-6.9},
 {id:'italy',name:'Italy',img:'img/h5.webp',tz:'Europe/Rome',season:[6,7,8,9],line:'Dolomite peaks and long dinners in mountain huts.',lat:46.5,lon:11.9},
 {id:'morocco',name:'Morocco',img:'img/h6.webp',tz:'Africa/Casablanca',season:[3,4,5,9,10],line:'Atlas valleys, Berber villages and mint tea.',lat:31.1,lon:-7.9}
],
guides:[
 {id:'erik',name:'Erik Lindqvist',where:'Norway',img:'img/g1.webp',langs:'Norwegian · English · German',years:14,note:'The best view is usually one ridge further than people want to walk.',bio:'Mountain leader and former fisherman from Lofoten. Knows every ridge, cabin and cod recipe on the islands.'},
 {id:'aiko',name:'Aiko Tanaka',where:'Japan',img:'img/g2.webp',langs:'Japanese · English',years:11,note:'Walk slowly enough to hear the forest breathe.',bio:'Grew up near the Kumano trails. Tea, temples and the quiet art of walking without hurry.'},
 {id:'mateo',name:'Mateo Rojas',where:'Chile',img:'img/g3.webp',langs:'Spanish · English',years:12,note:'Patagonia decides the plan. We just bring good boots.',bio:'Patagonian guide and climber. Reads the wind like a weather report and cooks a mean asado.'}
],
reviews:[
 {n:'Claire Dubois',c:'France',t:'Lofoten Light Trek',q:'Small group, perfect pace and a guide who knew everyone in every village. I still dream about the midnight hike.'},
 {n:'Hannah Becker',c:'Germany',t:'Dolomites Hut to Hut',q:'Every hut felt like a reward. Planning was invisible, which is exactly what I wanted.'},
 {n:'James Whitfield',c:'United Kingdom',t:'Patagonia W Circuit',q:'Hard days, huge views and a team that made the wind feel like part of the fun.'},
 {n:'Sofia Lindgren',c:'Sweden',t:'Kumano Kodo Pilgrim Walk',q:'The inns, the food, the forest. It was the calmest I have felt in years.'},
 {n:'Ethan Brooks',c:'United States',t:'High Atlas Valleys',q:'Lunch with a village family was the highlight of my year. Thoughtful in every detail.'},
 {n:'Mia Novak',c:'Czechia',t:'Faroe Cliffs & Villages',q:'Waterfalls into the sea and puffins at arm’s length. Unreal, and so well organised.'}
],
posts:[
 {id:'pack-light',t:'How to pack for nine days with one small bag',d:'Nov 18, 2026',c:'Guides',img:'img/j1.webp',x:'Our guides share the list they actually use, and the three things they never leave behind.'},
 {id:'slow-mornings',t:'In praise of slow mornings on the trail',d:'Oct 02, 2026',c:'Stories',img:'img/j2.webp',x:'Why we start later than you think, and how it changes the whole day.'},
 {id:'coast-paths',t:'Five coastal paths that feel like the end of the world',d:'Aug 21, 2026',c:'Destinations',img:'img/j3.webp',x:'Cliffs, wind and long views to the horizon from five of our favourite routes.'}
],
why:[
 ['Thoughtfully curated','Every route is walked by our team before a single traveller books it.','<path d="M4 20 10 8l4 7 3-4 3 9z"/>'],
 ['Local connections','Village kitchens, family inns and people who call these places home.','<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 20c1-4 4-5 5-5s4 1 5 5M11 20c1-4 4-5 5-5s4 1 5 5"/>'],
 ['Small groups','Never more than twelve travellers, so every trail stays quiet.','<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8"/>'],
 ['Experienced guides','Certified mountain leaders with years on the routes they lead.','<path d="M12 3 4 7v6c0 4 3 7 8 8 5-1 8-4 8-8V7z"/><path d="m9 12 2 2 4-4"/>']
]
};
