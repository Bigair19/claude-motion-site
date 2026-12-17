/* Morsel content. Edit text and numbers here; the page renders from it. */
window.M = {
  /* AR tags pinned to the hero photo. x/y = position on img/scan-xl.webp (0-1) */
  ar: [
    { name: "Banana",       kcal: 89,  x: .27, y: .446, side: "l" },
    { name: "Blueberries",  kcal: 42,  x: .39, y: .48,  side: "t" },
    { name: "Strawberries", kcal: 32,  x: .32, y: .597, side: "l" },
    { name: "Acai base",    kcal: 40,  x: .74, y: .50,  side: "t" },
    { name: "Granola",      kcal: 138, x: .58, y: .615, side: "b" },
    { name: "Coconut",      kcal: 71,  x: .76, y: .59,  side: "b" }
  ],
  /* Swipe deck. i = icon index in img/icons, yes = good pick for today */
  deck: [
    { i: 4,  name: "Salmon nigiri",  kcal: 140, yes: true,  why: "Lean protein and omega-3. You're 38 g short today." },
    { i: 2,  name: "Pepperoni pizza", kcal: 285, yes: false, why: "Saturated fat would pass today's limit." },
    { i: 6,  name: "Half avocado",   kcal: 120, yes: true,  why: "Healthy fats keep you full until dinner." },
    { i: 10, name: "Glazed donut",   kcal: 260, yes: false, why: "31 g sugar. Your afternoon slump would thank you for skipping." },
    { i: 0,  name: "Garden salad",   kcal: 110, yes: true,  why: "Fibre and greens you've barely had this week." },
    { i: 11, name: "Grilled steak",  kcal: 320, yes: true,  why: "Iron and protein. Fits if you skip the fries." },
    { i: 1,  name: "Tonkotsu ramen", kcal: 690, yes: false, why: "2,100 mg sodium, more than a whole day's worth." }
  ],
  budget: 2000, eatenSoFar: 1240,
  /* burger layers top to bottom */
  burger: [
    { name: "Brioche top",      kcal: 186, protein: 6,  fat: 4  },
    { name: "Lettuce & tomato", kcal: 14,  protein: 1,  fat: 0  },
    { name: "Cheddar slice",    kcal: 113, protein: 7,  fat: 9  },
    { name: "Beef patty",       kcal: 287, protein: 24, fat: 20 },
    { name: "Brioche base",     kcal: 142, protein: 4,  fat: 3  }
  ],
  /* a day with Morsel */
  day: [
    { t: "07:40", meal: "Breakfast", food: "Acai bowl", kcal: 412, img: "img/scan.webp", pos: "50% 52%", note: "Logged with one photo while the coffee brewed." },
    { t: "12:30", meal: "Lunch", food: "Salmon rice plate", kcal: 585, img: "img/plate-full.webp", pos: "50% 50%", note: "Built by Morsel AI around this morning's carbs." },
    { t: "16:10", meal: "Snack", food: "Dark chocolate & strawberries", kcal: 180, icons: [3, 7], note: "A nudge: two squares fit, the whole bar doesn't." },
    { t: "19:45", meal: "Dinner", food: "Cheeseburger", kcal: 742, burger: true, note: "Burger night still fits. 81 kcal to spare." }
  ],
  nudges: ["Protein is low. Lunch can fix that.", "You've walked 6,200 steps: +240 kcal.", "Burger night? You have room."],
  /* AI chef options */
  chips: ["High protein", "Under 600 kcal", "No red meat", "15 minutes"],
  plate: [
    { name: "Grilled salmon",   kcal: 236, p: 25 },
    { name: "Brown rice",       kcal: 165, p: 4  },
    { name: "Avocado fan",      kcal: 120, p: 2  },
    { name: "Edamame & greens", kcal: 64,  p: 6  }
  ],
  stories: [
    { img: "img/s1.webp", name: "Lena", city: "Copenhagen", res: "−7 kg", span: "in 14 weeks", quote: "I still eat pasta. I just know how much now.", pts: [82, 81.6, 80.9, 80.1, 79.6, 78.4, 77.9, 76.8, 76.1, 75] },
    { img: "img/s2.webp", name: "Marcus", city: "Toronto", res: "+5 kg", span: "lean mass", quote: "Hitting protein went from guessing to automatic.", pts: [71, 71.4, 72.1, 72.3, 73.2, 73.8, 74.1, 75, 75.6, 76] },
    { img: "img/s3.webp", name: "Aiko", city: "Osaka", res: "1:58", span: "half marathon", quote: "Fuelled properly for the first time in my life.", pts: [2.31, 2.27, 2.22, 2.2, 2.14, 2.09, 2.06, 2.03, 2, 1.97] }
  ],
  plans: [
    { name: "Free",  m: 0,  y: 0,  who: "For trying it out", cta: "Start free", feats: ["3 photo scans a day", "Barcode scanning", "Calorie and macro goals", "1.4M food database"] },
    { name: "Plus",  m: 9,  y: 6,  who: "For building the habit", cta: "Try Plus free for 7 days", hot: true, feats: ["Unlimited scans", "AR plate breakdown", "Morsel AI meal builder", "Weekly plans and shopping list", "Watch and wearable sync"] },
    { name: "Coach", m: 24, y: 18, who: "For a real human in your corner", cta: "Meet your coach", feats: ["Everything in Plus", "A registered dietitian", "Monthly check-in call", "Plans for allergies and conditions"] }
  ],
  faq: [
    ["How accurate are the scans?", "Morsel recognises dishes from a photo and breaks them into ingredients, then you confirm the portion with one tap. Packaged food is read straight from the barcode."],
    ["Do I have to weigh my food?", "No. Pick a portion that looks right and Morsel learns your usual servings. A kitchen scale helps if you want to be exact."],
    ["What makes the AI meal builder different?", "It plans around what you've already eaten today, so lunch knows about breakfast and leaves room for dinner."],
    ["Does it work with my watch?", "Plus syncs steps, workouts and active energy from most phones and wearables, so your target moves with your day."],
    ["Can I cancel anytime?", "Yes, in two taps from settings. You keep Plus until the end of the period you paid for."]
  ]
};
