/* Everything that changes day to day lives here: hours, prices, menu, reviews.
   Each menu item has a stable id, so an ordering system can use this file (or an
   API that returns the same shape) without touching the page.

   price: number in NZD, or null when the price is only on the board in store
   channel: "store" = price from the cafe's printed card
            "delivery" = price from the cafe's Uber Eats listing */

window.PETTAH = {
  timezone: "Pacific/Auckland",

  // 0 = Sunday. 24 hour clock.
  hours: {
    0: ["08:00", "16:00"], 1: ["07:00", "16:00"], 2: ["07:00", "16:00"], 3: ["07:00", "16:00"],
    4: ["07:00", "16:00"], 5: ["07:00", "16:00"], 6: ["08:00", "16:00"]
  },

  // Dates that differ from the normal week. Use null for closed.
  special: {
    "2026-12-21": ["08:00", "16:00"], "2026-12-22": ["08:00", "16:00"], "2026-12-23": ["08:00", "16:00"],
    "2026-12-24": ["08:00", "16:00"], "2026-12-25": ["08:00", "16:00"], "2026-12-26": ["08:00", "16:00"],
    "2026-12-27": ["08:00", "16:00"]
  },

  // Shown in the Visit section until the end of the "until" date.
  notice: {
    until: "2026-12-27",
    title: "Open through Christmas week",
    text: "8am to 4pm every day, Christmas Day included. No holiday surcharge."
  },

  email: "pettahstreetnz@gmail.com",

  menu: [
    {
      id: "breakfast", name: "All-day breakfast",
      groups: [{ items: [
        { id: "smashed-avocado", name: "Smashed Avocado", price: 25, img: "avocado", desc: "Sourdough, avocado, edamame, dukkah, poached eggs, feta, hummus" },
        { id: "creamy-mushrooms", name: "Creamy Mushrooms", price: 27, img: "mushrooms", desc: "Sourdough, sausage, hash potato, mushroom, creamy sauce, parmesan, poached egg" },
        { id: "eggs-benedict", name: "Eggs Benedict", price: 23, img: "benedict", desc: "Ciabatta, spinach, poached eggs, hollandaise. Add bacon $7, salmon $8 or mushroom $7",
          options: [{ name: "Bacon", price: 7 }, { name: "Salmon", price: 8 }, { name: "Mushroom", price: 7 }] },
        { id: "big-street", name: "The Big Street", price: 32, img: "bigstreet", desc: "Sourdough, sausage, bacon, hash potato, spinach, mushroom, eggs" },
        { id: "pancakes", name: "Pancakes", price: 25, img: "pancakes", desc: "Bacon, banana, maple flavoured syrup, whipped cream" },
        { id: "pancakes-sweet", name: "Sweet Pancakes", price: null, desc: "Berry compote, mascarpone, maple flavoured syrup" },
        { id: "eggs-your-way", name: "Eggs Your Way", price: null, desc: "Free range eggs, sourdough, balsamic glaze" },
        { id: "granola", name: "House Made Granola", price: null, desc: "Fruits, Greek yoghurt" },
        { id: "toast", name: "Toast and Butter", price: null, desc: "Sourdough, jam, butter, vegemite" }
      ] }]
    },
    {
      id: "lunch", name: "Lunch",
      note: "Served every day, 11am to 2pm.",
      groups: [
        { items: [
          { id: "rip-n-dip", name: "Rip n Dip", price: 17, desc: "Ciabatta, herb butter, nacho cheese sauce" },
          { id: "halloumi-salad", name: "Golden Halloumi Salad", price: 24, tags: ["Gluten free"], desc: "Candied walnuts, orange segments, toasted pistachios, balsamic vinaigrette" },
          { id: "carbonara", name: "Creamy Carbonara", price: 22, desc: "Crispy bacon, parmesan, torched yolk" },
          { id: "chicken-waffles", name: "Chicken and Waffles", price: 25, tags: ["Gluten free option"], desc: "Fried chicken tenderloins, buttermilk waffle, white bbq sauce" }
        ] },
        { name: "Dessert", items: [
          { id: "waffle-sundae", name: "Waffle Sundae", price: 17, tags: ["Gluten free"], desc: "Whipped cream, ice cream, berries, chocolate and caramel sauce" }
        ] }
      ]
    },
    {
      id: "cabinet", name: "Cabinet and bakery", channel: "delivery",
      note: "The cabinet is made fresh every morning, so it changes daily. Prices shown are our Uber Eats prices. In-store prices are on the cabinet.",
      groups: [
        { name: "Savoury", items: [
          { id: "seeni-sambol-pastry", name: "Seeni Sambol Pastry", price: null, img: "../sambol/72", tags: ["New"], desc: "Flaky triangle pastry, slow-cooked Sri Lankan onion sambol" },
          { id: "cheese-scone", name: "Cheese Scone", price: 8.5, img: "scone" },
          { id: "cheese-roll", name: "Cheese Roll", price: 8.5, img: "cheese_roll" },
          { id: "sausage-roll", name: "Sausage Roll", price: 19, img: "sausage_roll" },
          { id: "spinach-feta-roll", name: "Spinach and Feta Roll", price: 15.5 },
          { id: "pie-steak-mushroom", name: "Steak and Mushroom Pie", price: 10.5, img: "pie" },
          { id: "pie-mince-cheese", name: "Mince and Cheese Pie", price: 10.5, img: "pie" },
          { id: "pie-steak-pepper", name: "Steak and Pepper Pie", price: 10.5, img: "pie" },
          { id: "chicken-panini", name: "Smoked Chicken Panini", price: 17 },
          { id: "ham-cheese-toastie", name: "Ham and Cheese Toastie", price: 15.5 },
          { id: "chicken-croissant", name: "Creamy Chicken Croissant", price: null, img: "croissant_chicken" },
          { id: "quiche", name: "Quiche", price: null, img: "quiche" },
          { id: "chicken-wrap", name: "Chicken Wrap", price: null, img: "wrap" },
          { id: "bagel", name: "Filled Bagel", price: null, img: "bagel" },
          { id: "breakfast-burger", name: "Cabinet Burger", price: null, img: "burger" },
          { id: "pocket", name: "Ham, Cheese and Tomato Pocket", price: null, img: "pocket" }
        ] },
        { name: "Sweet", items: [
          { id: "almond-croissant", name: "Almond Croissant", price: 16.5, img: "almond" },
          { id: "cinnamon-scroll", name: "Cinnamon Scroll", price: 12.5, img: "scroll" },
          { id: "chocolate-danish", name: "Chocolate Danish", price: 10.5, img: "danish" },
          { id: "apple-danish", name: "Apple Custard Danish", price: 12.5 },
          { id: "berry-danish", name: "Berry Custard Danish", price: 12.5 },
          { id: "muffin", name: "Muffin of the Day", price: 8.5, img: "muffin_berry" },
          { id: "friand", name: "Friand", price: 8.5, img: "friand" },
          { id: "brownie", name: "Chocolate Brownie", price: 7.5 },
          { id: "carrot-cake", name: "Carrot Cake", price: null, img: "carrot" },
          { id: "lamington", name: "Lamington", price: null, img: "lamington" },
          { id: "doughnut", name: "Doughnut", price: null, img: "doughnut" },
          { id: "macaron", name: "Macaron", price: null, img: "macaron" },
          { id: "raspberry-slice", name: "Raspberry Slice", price: null, img: "slice" },
          { id: "choc-chip-cookie", name: "Choc Chip Cookie", price: null, img: "cookie" },
          { id: "fruit-mince-pie", name: "Fruit Mince Pie", price: null, img: "mince" }
        ] },
        { name: "Hot sides", items: [
          { id: "wedges", name: "Seasoned Wedges", price: 19 },
          { id: "fries", name: "Fries", price: 19 },
          { id: "curly-fries", name: "Curly Fries", price: 19 }
        ] }
      ]
    },
    {
      id: "coffee", name: "Coffee and tea", channel: "delivery",
      note: "In the café, each one comes with a little homemade cookie. Prices shown are our Uber Eats prices. In-store prices are on the board.",
      groups: [
        { name: "Coffee", items: [
          { id: "flat-white", name: "Flat White", price: 9.5, img: "flatwhite" },
          { id: "latte", name: "Latte", price: 9.5, img: "latte" },
          { id: "cappuccino", name: "Cappuccino", price: 9.5, img: "cappuccino" },
          { id: "mochaccino", name: "Mochaccino", price: 10.5 },
          { id: "long-black", name: "Long Black", price: 5.5 },
          { id: "americano", name: "Americano", price: 5.5 },
          { id: "short-black", name: "Short Black", price: 5.5, img: "shot" },
          { id: "macchiato", name: "Macchiato, long or short", price: 5.5 }
        ] },
        { name: "Chocolate and chai", items: [
          { id: "hot-chocolate", name: "Hot Chocolate", price: 9.5, img: "chocolate" },
          { id: "vanilla-chai", name: "Vanilla Chai", price: 9.5 },
          { id: "spiced-chai", name: "Spiced Chai", price: 9.5 }
        ] },
        { name: "Tea", items: [
          { id: "english-breakfast", name: "English Breakfast", price: 5.5, img: "tea" },
          { id: "earl-grey", name: "Earl Grey", price: 5.5, img: "tea" },
          { id: "green-lemon", name: "Green Lemon", price: 5.5, img: "tea" },
          { id: "lemon-honey-ginger", name: "Lemon, Honey and Ginger", price: 5.5, img: "tea" }
        ] }
      ]
    },
    {
      id: "cold", name: "Cold drinks", channel: "delivery",
      note: "Prices shown are our Uber Eats prices. In-store prices are on the board.",
      groups: [
        { name: "Smoothies and shakes", items: [
          { id: "smoothie-banana", name: "Banana and Salted Caramel", price: 12.5 },
          { id: "smoothie-berry", name: "Mixed Berry", price: 12.5 },
          { id: "smoothie-tropical", name: "Tropical Blast", price: 12.5 },
          { id: "shake-chocolate", name: "Chocolate Milkshake", price: 12.5 }
        ] },
        { name: "Bottles", items: [
          { id: "most-aom", name: "Most Apple, Orange and Mango", price: 8, desc: "275ml" },
          { id: "most-sparkling", name: "Most Sparkling Apple and Blackcurrant", price: 8, desc: "275ml" },
          { id: "coke", name: "Coca-Cola Classic", price: 7, desc: "420ml" },
          { id: "coke-zero", name: "Coca-Cola Zero", price: 7, desc: "420ml" }
        ] }
      ]
    }
  ],

  // Short excerpts from public Google reviews.
  reviews: [
    { text: "He knows everyone by name and is genuine", by: "Luke Koia" },
    { text: "One of the absolute best cheese scones I've ever had", by: "Lance Truman" },
    { text: "The almond croissant was to die for", by: "Anna Campbell" },
    { text: "He smashes it out the park everytime", by: "Zoey Tomlinson, on the coffee" },
    { text: "If I lived locally it would be my spot", by: "Scott Miranda" },
    { text: "What a great wee cafe!", by: "Sarah Evans" },
    { text: "Malith is a great host", by: "Neil Barton" }
  ]
};
