// Uncle K Confectionary - Menu Items Data
export const MENU_ITEMS = [
  // Fast Food
  {
    id: "shawarma",
    name: "Shawarma",
    category: "fastfood",
    price: 3500,
    priceDisplay: "₦3,500",
    desc: "Seasoned chicken or beef with fresh veggies, pickled cucumbers, and garlic cream sauce wrapped in warm pita bread.",
    img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&q=80",
    badge: "Best Seller",
    options: {
      protein: [
        { label: "Grilled Chicken", extra: 0, default: true },
        { label: "Spiced Beef", extra: 300 },
        { label: "Double Protein (Chicken & Beef)", extra: 1200 }
      ],
      spice: [
        { label: "Mild / No Chili", extra: 0 },
        { label: "Medium Pepper", extra: 0, default: true },
        { label: "Extra Spicy (Naija Hot)", extra: 0 }
      ],
      addons: [
        { label: "Extra Creamy Garlic Sauce", extra: 400 },
        { label: "Melted Cheddar Cheese", extra: 600 },
        { label: "Extra Sausage", extra: 500 }
      ]
    }
  },
  {
    id: "chicken-chips",
    name: "Chicken & Chips",
    category: "fastfood",
    price: 4500,
    priceDisplay: "₦4,500",
    desc: "Crispy golden fried chicken drumsticks & wings served with hot seasoned french fries and signature dip.",
    img: "/src/assets/images/crispy_chicken_chips_1789881396797.jpg",
    badge: "Customer Fave",
    options: {
      portion: [
        { label: "2 Pcs Crispy Chicken + Fries", extra: 0, default: true },
        { label: "3 Pcs Crispy Chicken + Fries", extra: 1500 },
        { label: "Jumbo Bucket (5 Pcs + Large Fries)", extra: 3800 }
      ],
      flavor: [
        { label: "Classic Golden Crunch", extra: 0, default: true },
        { label: "Spicy Peppered Glaze", extra: 300 },
        { label: "Smoky BBQ Glaze", extra: 400 }
      ],
      addons: [
        { label: "Extra French Fries", extra: 1200 },
        { label: "Creamy Coleslaw", extra: 800 },
        { label: "Sweet Chili Dip", extra: 300 }
      ]
    }
  },
  {
    id: "stir-fried-pasta",
    name: "Stir-Fried Pasta",
    category: "fastfood",
    price: 4000,
    priceDisplay: "₦4,000",
    desc: "Wok-tossed spaghetti pasta with crisp bell peppers, spring onions, diced protein, and aromatic herb stir-fry sauce.",
    img: "/src/assets/images/stir_fried_pasta_1789881329202.jpg",
    options: {
      protein: [
        { label: "Diced Chicken", extra: 0, default: true },
        { label: "Spiced Beef Strips", extra: 500 },
        { label: "Jumbo Shrimps & Chicken", extra: 1800 }
      ],
      spice: [
        { label: "Medium Spicy", extra: 0, default: true },
        { label: "Extra Hot", extra: 0 },
        { label: "Mild", extra: 0 }
      ],
      addons: [
        { label: "Sweet Corn & Carrots", extra: 400 },
        { label: "Extra Fried Plantain (Dodo)", extra: 1000 }
      ]
    }
  },
  {
    id: "stir-fried-noodles",
    name: "Stir-Fried Noodles",
    category: "fastfood",
    price: 3200,
    priceDisplay: "₦3,200",
    desc: "Perfect wok-tossed Indomie-style noodles with crisp vegetables, scrambled eggs, and diced seasoned sausage.",
    img: "/src/assets/images/stir_fried_noodles_1789881459492.jpg",
    badge: "Chef's Choice",
    options: {
      protein: [
        { label: "Boiled Egg & Fried Egg", extra: 0, default: true },
        { label: "Crispy Fried Chicken Cutlet", extra: 1500 },
        { label: "Sausage & Gizzard Mix", extra: 1200 }
      ],
      spice: [
        { label: "Naija Pepper Level", extra: 0, default: true },
        { label: "Mild", extra: 0 },
        { label: "Fire Hot", extra: 0 }
      ],
      addons: [
        { label: "Fried Plantain (Dodo)", extra: 1000 },
        { label: "Extra Sausage", extra: 500 }
      ]
    }
  },
  {
    id: "popcorn",
    name: "Popcorn",
    category: "fastfood",
    price: 1500,
    priceDisplay: "₦1,500",
    desc: "Light, fluffy gourmet popcorn with rich butter and toasted sweetness. Freshly popped in house.",
    img: "/src/assets/images/gourmet_popcorn_1789881279845.jpg",
    options: {
      size: [
        { label: "Regular Tub", extra: 0, default: true },
        { label: "Large Cinema Tub", extra: 1000 }
      ],
      flavor: [
        { label: "Sweet Butter", extra: 0, default: true },
        { label: "Caramel Glazed", extra: 500 },
        { label: "Salt & Butter Mix", extra: 0 }
      ]
    }
  },
  {
    id: "barbecue",
    name: "Barbecue",
    category: "fastfood",
    price: 5000,
    priceDisplay: "₦5,000",
    desc: "Slow charcoal-grilled chicken cuts or beef skewers marinated in our signature spicy suya glaze with sliced onions.",
    img: "/src/assets/images/grilled_barbecue_1789881295743.jpg",
    badge: "Hot Grill",
    options: {
      meat: [
        { label: "BBQ Quarter Chicken", extra: 0, default: true },
        { label: "BBQ Full Chicken", extra: 4500 },
        { label: "Charcoal Beef Skewers (Suya)", extra: 500 }
      ],
      spice: [
        { label: "Spicy Pepper Sauce", extra: 0, default: true },
        { label: "Sweet BBQ Glaze", extra: 0 }
      ],
      addons: [
        { label: "Portion of Roasted Potatoes", extra: 1200 },
        { label: "Side of Fried Plantain", extra: 1000 }
      ]
    }
  },
  {
    id: "toast-bread",
    name: "Toast Bread",
    category: "fastfood",
    price: 2200,
    priceDisplay: "₦2,200",
    desc: "Thick golden toast bread with savory egg filling, melted cheese, and fresh veggies.",
    img: "/src/assets/images/golden_toast_bread_1789881435372.jpg",
    options: {
      filling: [
        { label: "Classic Egg & Veggies", extra: 0, default: true },
        { label: "Egg, Cheese & Corned Beef", extra: 800 },
        { label: "Club Toast (Triple Decker)", extra: 1200 }
      ],
      addons: [
        { label: "Extra Cheddar Slice", extra: 400 }
      ]
    }
  },
  {
    id: "sandwiches",
    name: "Sandwiches",
    category: "fastfood",
    price: 2800,
    priceDisplay: "₦2,800",
    desc: "Loaded artisan sandwich with fresh lettuce, sliced tomatoes, grilled chicken shreds, and tangy mayo cream.",
    img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80",
    options: {
      filling: [
        { label: "Shredded Chicken Mayo", extra: 0, default: true },
        { label: "Tuna & Sweetcorn", extra: 400 },
        { label: "Egg & Smoked Beef", extra: 600 }
      ],
      bread: [
        { label: "Brioche Sub", extra: 0, default: true },
        { label: "Toasted Wheat Bread", extra: 0 }
      ]
    }
  },
  {
    id: "pancakes",
    name: "Pancakes",
    category: "fastfood",
    price: 2500,
    priceDisplay: "₦2,500",
    desc: "Fluffy stacked golden pancakes drizzled with maple syrup, whipped butter, and fresh berries.",
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80",
    options: {
      stack: [
        { label: "Stack of 3 Fluffy Pancakes", extra: 0, default: true },
        { label: "Stack of 5 Jumbo Pancakes", extra: 1200 }
      ],
      toppings: [
        { label: "Maple Syrup & Butter", extra: 0, default: true },
        { label: "Chocolate Fudge & Sprinkles", extra: 500 },
        { label: "Fresh Banana & Caramel", extra: 600 }
      ]
    }
  },
  {
    id: "cheesesteak",
    name: "Cheesesteak",
    category: "fastfood",
    price: 4800,
    priceDisplay: "₦4,800",
    desc: "Thinly sliced grilled beef with melted provolone cheese, sautéed onions, and sweet peppers on a toasted hoagie roll.",
    img: "/src/assets/images/philly_cheesesteak_1789881308604.jpg",
    options: {
      cheese: [
        { label: "Classic Provolone Melt", extra: 0, default: true },
        { label: "Double Cheese Whiz", extra: 600 }
      ],
      addons: [
        { label: "Caramelized Mushrooms", extra: 500 },
        { label: "Jalapeño Peppers", extra: 300 }
      ]
    }
  },
  {
    id: "burgers",
    name: "Burgers",
    category: "fastfood",
    price: 4200,
    priceDisplay: "₦4,200",
    desc: "Juicy smash-style beef or chicken burger with melted cheese, lettuce, tomatoes, pickles, and signature house burger sauce on a brioche bun.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    badge: "Top Pick",
    options: {
      patty: [
        { label: "Single Smash Beef Patty", extra: 0, default: true },
        { label: "Crispy Buttermilk Chicken Breast", extra: 300 },
        { label: "Double Patty Beast (Double Beef)", extra: 1800 }
      ],
      addons: [
        { label: "Extra Cheddar Slice", extra: 500 },
        { label: "Crispy Bacon / Smoked Beef", extra: 800 },
        { label: "Side of Fries", extra: 1000 }
      ]
    }
  },

  // Desserts
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "desserts",
    price: 2000,
    priceDisplay: "₦2,000",
    desc: "Premium creamy scoops in classic vanilla, Belgian chocolate, strawberry, and seasonal artisanal swirls.",
    img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500&q=80",
    options: {
      scoops: [
        { label: "2 Scoops Cup", extra: 0, default: true },
        { label: "3 Scoops Waffle Cone", extra: 900 },
        { label: "Take-Home Pint (500ml)", extra: 2800 }
      ],
      flavor: [
        { label: "Madagascar Vanilla & Belgian Chocolate", extra: 0, default: true },
        { label: "Strawberry Swirl & Vanilla", extra: 0 },
        { label: "Cookies & Cream", extra: 200 }
      ],
      toppings: [
        { label: "Chocolate Fudge Drizzle", extra: 300 },
        { label: "Crushed Roasted Peanuts", extra: 200 },
        { label: "Rainbow Sprinkles", extra: 200 }
      ]
    }
  },
  {
    id: "fruit-parfait",
    name: "Fruit Parfait",
    category: "desserts",
    price: 3000,
    priceDisplay: "₦3,000",
    desc: "Layers of velvety Greek yogurt, freshly cut seasonal fruits (grapes, apples, kiwi), honey drizzle, and crunchy toasted granola.",
    img: "/src/assets/images/fresh_fruit_parfait_1789881447883.jpg",
    badge: "Healthy Fave",
    options: {
      size: [
        { label: "Standard Parfait Glass (350ml)", extra: 0, default: true },
        { label: "Jumbo Healthy Tub (500ml)", extra: 1200 }
      ],
      base: [
        { label: "Sweet Vanilla Greek Yogurt", extra: 0, default: true },
        { label: "Unsweetened Plain Yogurt", extra: 0 }
      ],
      addons: [
        { label: "Extra Granola & Chia Seeds", extra: 400 },
        { label: "Extra Drizzle of Pure Honey", extra: 300 }
      ]
    }
  },

  // Drinks
  {
    id: "slushy",
    name: "Slushy",
    category: "drinks",
    price: 1800,
    priceDisplay: "₦1,800",
    desc: "Ice-cold blended slushy in refreshing tropical flavours — perfect thirst-quencher for hot sunny afternoons.",
    img: "/src/assets/images/slushy_drink_1789881409297.jpg",
    options: {
      flavor: [
        { label: "Blue Raspberry & Lemon", extra: 0, default: true },
        { label: "Strawberry Passion", extra: 0 },
        { label: "Green Apple & Kiwi", extra: 0 },
        { label: "Dual Twist (Mix of 2)", extra: 200 }
      ],
      size: [
        { label: "Regular (400ml)", extra: 0, default: true },
        { label: "Large (600ml)", extra: 600 }
      ]
    }
  },
  {
    id: "smoothies",
    name: "Smoothies",
    category: "drinks",
    price: 2500,
    priceDisplay: "₦2,500",
    desc: "100% natural pure blended fruits (mango, banana, pineapple, strawberry) without artificial preservatives or sugars.",
    img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&q=80",
    options: {
      blend: [
        { label: "Tropical Sunshine (Mango, Banana, Pineapple)", extra: 0, default: true },
        { label: "Berry Blast (Strawberry, Blueberry, Apple)", extra: 300 },
        { label: "Green Detox (Avocado, Spinach, Apple, Lime)", extra: 400 }
      ],
      size: [
        { label: "Standard Bottle (500ml)", extra: 0, default: true },
        { label: "Jumbo Bottle (750ml)", extra: 1000 }
      ],
      addons: [
        { label: "Add Protein Powder / Chia", extra: 600 }
      ]
    }
  },
  {
    id: "chapman",
    name: "Chapman",
    category: "drinks",
    price: 2000,
    priceDisplay: "₦2,000",
    desc: "Nigeria's authentic iconic mocktail — fruity, sparkling, subtly spiced with aromatic bitters, garnished with fresh cucumber and citrus slices.",
    img: "/src/assets/images/chapman_drink_1789881319818.jpg",
    badge: "Iconic Drink",
    options: {
      size: [
        { label: "Classic Tall Glass (450ml)", extra: 0, default: true },
        { label: "Party Pitcher / Jumbo (750ml)", extra: 1200 }
      ],
      style: [
        { label: "Traditional Bitters & Citrus", extra: 0, default: true },
        { label: "Extra Sweet & Extra Fruity", extra: 0 }
      ]
    }
  },
  {
    id: "zobo",
    name: "Zobo",
    category: "drinks",
    price: 1200,
    priceDisplay: "₦1,200",
    desc: "Steeped deep-ruby hibiscus petals infused with crushed organic ginger, clove, cloves, pineapple peel, and natural sweet notes.",
    img: "/src/assets/images/zobo_hibiscus_drink_1789881341759.jpg",
    badge: "Heritage Drink",
    options: {
      style: [
        { label: "Ginger & Pineapple Infusion (Sweetened)", extra: 0, default: true },
        { label: "Unsweetened Pure Herbal Hibiscus", extra: 0 },
        { label: "Extra Ginger Punch", extra: 0 }
      ],
      size: [
        { label: "Chilled 500ml Bottle", extra: 0, default: true },
        { label: "Family Size 1 Litre Bottle", extra: 900 }
      ]
    }
  },
  {
    id: "cocktails",
    name: "Cocktails",
    category: "drinks",
    price: 4500,
    priceDisplay: "₦4,500",
    desc: "Masterfully mixed craft cocktails with premium spirits, fresh citrus juices, aromatic syrups, and stylish garnish.",
    img: "https://images.unsplash.com/photo-1609951651556-5334e2706168?w=500&q=80",
    options: {
      mix: [
        { label: "Mojito (Rum, Mint, Lime, Soda)", extra: 0, default: true },
        { label: "Lagos Sunset (Gin, Campari, Orange)", extra: 500 },
        { label: "Long Island Iced Tea", extra: 1000 }
      ]
    }
  },
  {
    id: "mocktails",
    name: "Mocktails",
    category: "drinks",
    price: 2800,
    priceDisplay: "₦2,800",
    desc: "Vibrant alcohol-free craft beverages combining sparkling mineral water, tropical purées, fresh herbs, and citrus garnishes.",
    img: "/src/assets/images/tropical_mocktail_1789881422828.jpg",
    options: {
      mix: [
        { label: "Virgin Virgin Mojito (Mint, Lime, Soda)", extra: 0, default: true },
        { label: "Passionfruit & Mango Spritz", extra: 200 },
        { label: "Watermelon Mint Refresher", extra: 200 }
      ]
    }
  }
];
