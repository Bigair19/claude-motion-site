/* Yuelan: every editable piece of content lives here */
window.Y = {
  name: "Yuelan",
  seal: "月兰",
  dishes: [
    { id: "duck", img: "img/d-duck.webp", t: "Lacquered Duck", p: "$48", d: "Three days of air-drying, roasted over lychee wood, carved at the table with thin pancakes and plum sauce." },
    { id: "xlb", img: "img/d-xlb.webp", t: "Crab Soup Dumplings", p: "$16", d: "Eighteen folds, a spoon of hot broth inside, finished with black vinegar and ginger threads." },
    { id: "mapo", img: "img/d-mapo.webp", t: "Mapo Tofu", p: "$19", d: "Silken tofu in a slow chilli bean sauce with numbing Sichuan pepper and crisp minced beef." },
    { id: "noodle", img: "img/d-noodle.webp", t: "Hand-Pulled Noodles", p: "$21", d: "Pulled to order, tossed with chilli oil, black vinegar, spring onion and braised beef shin." }
  ],
  reviews: [
    { q: "The duck alone is worth the trip. Carved at the table, crisp as glass, and gone in minutes.", who: "Amelia R." },
    { q: "Soup dumplings exactly like the ones I grew up with, in a room that feels like a lantern festival.", who: "Wen L." },
    { q: "We booked the moon room for my father's birthday. Every course was a small celebration.", who: "Daniel K." }
  ],
  menu: [
    { id: "dim", t: "Dim Sum", sub: "Steamed, folded and fried to order.", items: [
      ["Har Gow", "$12", "Crystal prawn dumplings, four pleats, sweet and snappy."],
      ["Siu Mai", "$11", "Pork and prawn, topped with flying fish roe."],
      ["Crab Soup Dumplings", "$16", "Hot broth inside, black vinegar on the side."],
      ["Char Siu Bao", "$10", "Fluffy buns filled with honey-roast pork."],
      ["Turnip Cake", "$9", "Pan-crisped with dried shrimp and lap cheong."],
      ["Egg Tarts", "$8", "Flaky shell, wobbly custard, served warm."]
    ]},
    { id: "wok", t: "From the Wok", sub: "Big heat, quick hands, wok hei in every bite.", items: [
      ["Kung Pao Chicken", "$22", "Dried chillies, peanuts and a glossy sweet sour sauce."],
      ["Dry-Fried Green Beans", "$15", "Blistered beans, pork mince and preserved greens."],
      ["Black Pepper Beef", "$28", "Wagyu cubes, onions and cracked black pepper."],
      ["Mapo Tofu", "$19", "Silken tofu, chilli bean sauce, numbing pepper."],
      ["Salt and Pepper Squid", "$18", "Feather-light batter, garlic, fresh chilli."],
      ["Yangzhou Fried Rice", "$14", "Prawn, char siu, egg and spring onion."]
    ]},
    { id: "roast", t: "Roast and Clay Pot", sub: "Slow, smoky and meant to share.", items: [
      ["Lacquered Duck", "$48", "Half bird, pancakes, cucumber and plum sauce."],
      ["Crispy Pork Belly", "$26", "Crackling skin, five-spice, hot mustard."],
      ["Red-Braised Pork", "$24", "Shaoxing wine, rock sugar, star anise."],
      ["Clay Pot Chicken Rice", "$25", "Crispy rice crust, mushrooms, sweet soy."],
      ["Lion's Head Meatballs", "$22", "Soft pork meatballs braised with napa cabbage."],
      ["Steamed Sea Bass", "$38", "Ginger, spring onion and sizzling oil."]
    ]},
    { id: "noodles", t: "Noodles and Soup", sub: "Pulled, slurped, and very comforting.", items: [
      ["Hand-Pulled Noodles", "$21", "Chilli oil, black vinegar, braised beef shin."],
      ["Dan Dan Noodles", "$17", "Sesame, chilli and crispy pork."],
      ["Wonton Soup", "$15", "Prawn wontons in a clear golden broth."],
      ["Hot and Sour Soup", "$11", "Tofu, wood ear mushroom, white pepper."],
      ["Beef Ho Fun", "$20", "Wide rice noodles, smoky from the wok."],
      ["Longevity Noodles", "$19", "One long noodle, for birthdays and good luck."]
    ]},
    { id: "tea", t: "Tea and Sweets", sub: "A slow finish.", items: [
      ["Jasmine Pearl Tea", "$9", "Hand-rolled pearls that open in the pot."],
      ["Aged Pu'er", "$12", "Earthy, deep, poured gongfu style."],
      ["Mango Pomelo Sago", "$10", "Chilled, silky and bright."],
      ["Sesame Balls", "$8", "Crisp outside, molten black sesame inside."],
      ["Osmanthus Jelly", "$9", "Floral, golden and just sweet enough."],
      ["Lychee Sorbet", "$9", "With a splash of rose."]
    ]}
  ],
  experiences: [
    { img: "img/x-dimsum.webp", meta: "Sat and Sun · 11 am to 3 pm", t: "Weekend Dim Sum", d: "Steamer carts, endless tea and the whole family at one round table." },
    { img: "img/x-room.webp", meta: "Moon Room · 8 to 16 guests", t: "Private Banquets", d: "A lantern-lit room with its own lazy Susan for birthdays, weddings and big news." },
    { img: "img/x-tea.webp", meta: "Thu to Sat · 5 to 7 pm", t: "Tea and Small Plates", d: "A guided gongfu tea flight with three small plates, at the bar." }
  ],
  hours: [["Tue to Thu", "5 to 10 pm"], ["Fri and Sat", "5 to 11 pm"], ["Sat and Sun brunch", "11 am to 3 pm"], ["Monday", "Closed"]],
  address: ["42 Lantern Street", "Vancouver, BC V6A 1B1"],
  phone: "(604) 555 0188",
  email: "hello@yuelan.example"
};
