// Uncle K Confectionary - Complete Official Menu Items Data
// Updated with Khenny's official WhatsApp price list
export const MENU_ITEMS = [
  // ─── FAST FOOD & GRILL ───
  {
    id: "shawarma",
    name: "Shawarma Double Sausage",
    category: "fastfood",
    price: 3000,
    priceDisplay: "₦3,000",
    desc: "Signature wrap loaded with spiced chicken/beef, double juicy sausages, cabbage, carrots, and rich creamy house garlic sauce.",
    img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&q=80",
    badge: "Best Seller",
    options: {
      protein: [
        { label: "Spiced Chicken (Double Sausage)", extra: 0, default: true },
        { label: "Seasoned Beef (Double Sausage)", extra: 300 },
        { label: "Double Protein Mix (Chicken + Beef)", extra: 1000 }
      ],
      spice: [
        { label: "Medium Pepper", extra: 0, default: true },
        { label: "Mild / No Pepper", extra: 0 },
        { label: "Extra Spicy (Hot Naija Pepper)", extra: 0 }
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
    name: "Crispy Chicken & Chips",
    category: "fastfood",
    price: 5500,
    priceDisplay: "₦5,500",
    desc: "Crispy, deep golden fried seasoned chicken served with hot salted french fries and chef's signature dipping sauce.",
    img: "/src/assets/images/crispy_chicken_chips_1789881396797.jpg",
    badge: "Customer Fave",
    options: {
      flavor: [
        { label: "Classic Golden Crispy", extra: 0, default: true },
        { label: "Peppered Glaze", extra: 300 },
        { label: "Smoky BBQ Glaze", extra: 400 }
      ],
      addons: [
        { label: "Extra French Fries", extra: 1200 },
        { label: "Creamy Coleslaw", extra: 800 },
        { label: "Extra Dip", extra: 300 }
      ]
    }
  },
  {
    id: "stir-fried-pasta",
    name: "Stir-Fried Pasta with Chicken",
    category: "fastfood",
    price: 6000,
    priceDisplay: "₦6,000",
    desc: "Wok-tossed spaghetti pasta with succulent diced chicken, bell peppers, carrots, sweet corn, and aromatic savory herbs.",
    img: "/src/assets/images/stir_fried_pasta_1789881329202.jpg",
    badge: "Chef Special",
    options: {
      spice: [
        { label: "Medium Spicy", extra: 0, default: true },
        { label: "Mild", extra: 0 },
        { label: "Extra Hot", extra: 0 }
      ],
      addons: [
        { label: "Extra Fried Plantain (Dodo)", extra: 1000 },
        { label: "Extra Spiced Sausage", extra: 500 }
      ]
    }
  },
  {
    id: "stir-fried-noodles",
    name: "Stir-Fried Noodles with Chicken",
    category: "fastfood",
    price: 5500,
    priceDisplay: "₦5,500",
    desc: "Wok-seared Indomie-style noodles loaded with tender seasoned chicken, scrambled eggs, mixed veggies, and signature spices.",
    img: "/src/assets/images/stir_fried_noodles_1789881459492.jpg",
    badge: "Chef's Choice",
    options: {
      spice: [
        { label: "Naija Pepper Level", extra: 0, default: true },
        { label: "Mild", extra: 0 },
        { label: "Fire Hot", extra: 0 }
      ],
      addons: [
        { label: "Fried Plantain (Dodo)", extra: 1000 },
        { label: "Boiled Egg", extra: 400 },
        { label: "Extra Sausage", extra: 500 }
      ]
    }
  },
  {
    id: "cheesesteak",
    name: "Cheesesteak",
    category: "fastfood",
    price: 6000,
    priceDisplay: "₦6,000",
    desc: "Tender thinly shaved steak grilled with sautéed onions and sweet bell peppers, smothered in melted gooey cheese on a toasted artisan roll.",
    img: "/src/assets/images/philly_cheesesteak_1789881308604.jpg",
    options: {
      cheese: [
        { label: "Classic Melted Cheese", extra: 0, default: true },
        { label: "Double Cheese Whiz", extra: 600 }
      ],
      addons: [
        { label: "Caramelized Onions & Mushrooms", extra: 500 },
        { label: "Spicy Jalapeños", extra: 300 }
      ]
    }
  },
  {
    id: "burgers",
    name: "Burger",
    category: "fastfood",
    price: 5000,
    priceDisplay: "₦5,000",
    desc: "Juicy handcrafted beef or chicken patty stacked with melted cheddar cheese, fresh lettuce, sliced tomatoes, and house sauce on a toasted brioche bun.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    badge: "Top Pick",
    options: {
      patty: [
        { label: "Juicy Beef Burger", extra: 0, default: true },
        { label: "Crispy Chicken Burger", extra: 0 },
        { label: "Double Beef Patty Beast", extra: 2000 }
      ],
      addons: [
        { label: "Extra Cheddar Slice", extra: 500 },
        { label: "Side of Hot French Fries", extra: 1200 },
        { label: "Fried Egg Topping", extra: 400 }
      ]
    }
  },
  {
    id: "club-sandwich",
    name: "Club Sandwich",
    category: "fastfood",
    price: 1500,
    priceDisplay: "₦1,500",
    desc: "Multi-layered toasted sandwich with shredded chicken, boiled egg slices, crisp cucumber, lettuce, and flavorful tangy dressing.",
    img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80",
    options: {
      toast: [
        { label: "Toasted Golden White", extra: 0, default: true },
        { label: "Toasted Wheat Bread", extra: 0 }
      ],
      addons: [
        { label: "Extra Egg & Mayo Layer", extra: 400 },
        { label: "Cheddar Cheese Slice", extra: 400 }
      ]
    }
  },
  {
    id: "toast-bread",
    name: "Toast Bread",
    category: "fastfood",
    price: 1200,
    priceDisplay: "₦1,200",
    desc: "Golden toasted artisan bread with buttery crisp crust, savory seasoned egg filling, and fresh vegetables.",
    img: "/src/assets/images/golden_toast_bread_1789881435372.jpg",
    options: {
      filling: [
        { label: "Classic Seasoned Egg & Veggies", extra: 0, default: true },
        { label: "Egg & Melted Cheese", extra: 400 },
        { label: "Egg, Corned Beef & Cheese", extra: 800 }
      ]
    }
  },
  {
    id: "pancakes",
    name: "Pancakes",
    category: "fastfood",
    price: 5000,
    priceDisplay: "₦5,000",
    desc: "Stack of thick, golden, fluffy pancakes served hot with rich maple syrup, whipped cream butter, and sweet fruit toppings.",
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80",
    options: {
      toppings: [
        { label: "Maple Syrup & Sweet Butter", extra: 0, default: true },
        { label: "Chocolate Drizzle & Sprinkles", extra: 500 },
        { label: "Honey & Banana Slices", extra: 500 }
      ]
    }
  },
  {
    id: "grilled-chicken",
    name: "Grilled Chicken",
    category: "fastfood",
    price: 4000,
    priceDisplay: "₦4,000",
    desc: "Flame-grilled chicken steeped in Uncle K's secret barbecue pepper marinade, juicy inside with a smoky char.",
    img: "/src/assets/images/grilled_barbecue_1789881295743.jpg",
    badge: "Hot Grill",
    options: {
      flavor: [
        { label: "Spicy Pepper Sauce", extra: 0, default: true },
        { label: "Sweet Smoky BBQ Sauce", extra: 0 }
      ],
      addons: [
        { label: "Side of Crispy Fries", extra: 1200 },
        { label: "Side of Fried Plantain (Dodo)", extra: 1000 }
      ]
    }
  },
  {
    id: "catfish-bbq",
    name: "Catfish Barbecue & Fries",
    category: "fastfood",
    price: 10000,
    priceDisplay: "₦10,000",
    desc: "Whole fresh Point & Kill Catfish slow-roasted on charcoal grill, richly basted with authentic spicy pepper sauce, served with seasoned hot fries.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80",
    badge: "Barbecue Feast",
    options: {
      spice: [
        { label: "Naija Spicy Pepper Glaze", extra: 0, default: true },
        { label: "Mild Pepper Blend", extra: 0 },
        { label: "Extra Hot (Pepper Soup style heat)", extra: 0 }
      ],
      side: [
        { label: "Golden French Fries", extra: 0, default: true },
        { label: "Roasted Irish Potatoes", extra: 0 },
        { label: "Fried Sweet Plantain (Dodo)", extra: 300 }
      ]
    }
  },
  {
    id: "croaker-bbq",
    name: "Croaker Fish Barbecue & Fries",
    category: "fastfood",
    price: 12000,
    priceDisplay: "₦12,000",
    desc: "Jumbo ocean Croaker fish grilled to succulent perfection over coals, coated in savory aromatic chili glaze and served with a mountain of fries.",
    img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80",
    badge: "Premium Grill",
    options: {
      spice: [
        { label: "Chef's Signature Fish Pepper Sauce", extra: 0, default: true },
        { label: "Mild Garlic Herb Glaze", extra: 0 }
      ],
      side: [
        { label: "Golden French Fries", extra: 0, default: true },
        { label: "Fried Plantain (Dodo)", extra: 300 },
        { label: "Fries & Dodo Combo", extra: 800 }
      ]
    }
  },
  {
    id: "small-chops",
    name: "Small Chops Platter",
    category: "fastfood",
    price: 10000,
    priceDisplay: "₦10,000",
    desc: "Party-size platter of crispy spring rolls, savory samosas, spicy peppered gizzard, golden puff puff, and mini sausages with sweet chili dip.",
    img: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=500&q=80",
    badge: "Party Platter",
    options: {
      spice: [
        { label: "Sweet Chili & Mild Pepper", extra: 0, default: true },
        { label: "Extra Spicy Pepper Sauce", extra: 0 }
      ]
    }
  },
  {
    id: "popcorn",
    name: "Popcorn",
    category: "fastfood",
    price: 500,
    priceDisplay: "₦500",
    desc: "Crisp, airy, golden gourmet popcorn popped fresh in sweet butter. The ultimate snack for anytime munching.",
    img: "/src/assets/images/gourmet_popcorn_1789881279845.jpg",
    options: {
      flavor: [
        { label: "Sweet Butter Popcorn", extra: 0, default: true },
        { label: "Caramel Glaze", extra: 200 }
      ]
    }
  },

  // ─── DESSERTS & SWEET TREATS ───
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "desserts",
    price: 1000,
    priceDisplay: "₦1,000",
    desc: "Silky, creamy ice cream scoops in rich vanilla, strawberry, and chocolate flavors.",
    img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500&q=80",
    options: {
      size: [
        { label: "Regular Cup (₦1,000)", extra: 0, default: true },
        { label: "Big Cup (₦3,000)", extra: 2000 }
      ],
      flavor: [
        { label: "Madagascar Vanilla & Chocolate", extra: 0, default: true },
        { label: "Strawberry Swirl", extra: 0 },
        { label: "Cookies & Cream", extra: 200 }
      ],
      toppings: [
        { label: "Chocolate Syrup Drizzle", extra: 200 },
        { label: "Rainbow Sprinkles", extra: 100 }
      ]
    }
  },
  {
    id: "ice-cream-big",
    name: "Ice Cream Big Cup",
    category: "desserts",
    price: 3000,
    priceDisplay: "₦3,000",
    desc: "Generous jumbo cup packed with multiple rich scoops of artisan ice cream, topped with decadent syrup and sprinkles.",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&q=80",
    badge: "Big Cup",
    options: {
      flavor: [
        { label: "Vanilla, Chocolate & Strawberry Trio", extra: 0, default: true },
        { label: "Double Chocolate & Oreo Crunch", extra: 0 },
        { label: "Caramel Vanilla Swirl", extra: 0 }
      ],
      toppings: [
        { label: "Chocolate Drizzle & Peanuts", extra: 300 },
        { label: "Caramel & Waffle Crisp", extra: 300 }
      ]
    }
  },
  {
    id: "fruit-parfait",
    name: "Fruit Parfait",
    category: "desserts",
    price: 4500,
    priceDisplay: "₦4,500",
    desc: "Tall cup layered with velvety Greek yogurt, freshly cut grapes, apples, bananas, kiwi, toasted honey granola, and chia seeds.",
    img: "/src/assets/images/fresh_fruit_parfait_1789881447883.jpg",
    badge: "Healthy Fave",
    options: {
      yogurt: [
        { label: "Sweetened Vanilla Greek Yogurt", extra: 0, default: true },
        { label: "Unsweetened Plain Greek Yogurt", extra: 0 }
      ],
      addons: [
        { label: "Extra Granola Crunch", extra: 300 },
        { label: "Extra Drizzle of Pure Honey", extra: 200 }
      ]
    }
  },

  // ─── DRINKS, SMOOTHIES & REFRESHMENTS ───
  {
    id: "zobo",
    name: "Zobo Drink",
    category: "drinks",
    price: 1000,
    priceDisplay: "₦1,000",
    desc: "Chilled natural hibiscus blossom brew steeped with spicy organic ginger, aromatic cloves, and sweet pineapple nectar.",
    img: "/src/assets/images/zobo_hibiscus_drink_1789881341759.jpg",
    badge: "Heritage Drink",
    options: {
      flavor: [
        { label: "Pineapple & Ginger Infused", extra: 0, default: true },
        { label: "Extra Ginger Kick", extra: 0 },
        { label: "Pure Low-Sugar Hibiscus", extra: 0 }
      ]
    }
  },
  {
    id: "chapman",
    name: "Chapman",
    category: "drinks",
    price: 2500,
    priceDisplay: "₦2,500",
    desc: "Nigeria's iconic party cooler: bubbly sparkling citrus blend with Angostura-style bitters, freshly sliced cucumbers, lemons, and oranges.",
    img: "/src/assets/images/chapman_drink_1789881319818.jpg",
    badge: "Iconic Drink",
    options: {
      style: [
        { label: "Classic Bitters & Citrus Garnish", extra: 0, default: true },
        { label: "Extra Sweet Tropical Style", extra: 0 }
      ]
    }
  },
  {
    id: "smoothies",
    name: "Smoothie",
    category: "drinks",
    price: 3500,
    priceDisplay: "₦3,500",
    desc: "Thick, 100% freshly blended tropical whole fruits (mango, banana, pineapple, strawberries) without artificial sweeteners.",
    img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&q=80",
    options: {
      blend: [
        { label: "Tropical Blend (Mango, Banana, Pineapple)", extra: 0, default: true },
        { label: "Berry Delight (Strawberry, Apple, Banana)", extra: 0 },
        { label: "Green Energy (Avocado, Apple, Spinach)", extra: 200 }
      ]
    }
  },
  {
    id: "cocktails",
    name: "Cocktails",
    category: "drinks",
    price: 5000,
    priceDisplay: "₦5,000",
    desc: "Expertly mixed craft cocktail with premium spirits, fresh lime, mint, and balanced syrups shaken ice-cold.",
    img: "https://images.unsplash.com/photo-1609951651556-5334e2706168?w=500&q=80",
    options: {
      variety: [
        { label: "Mojito (Rum, Mint, Lime, Soda)", extra: 0, default: true },
        { label: "Lagos Sunset (Gin & Tropical Citrus)", extra: 0 },
        { label: "Long Island Iced Tea", extra: 1000 }
      ]
    }
  },
  {
    id: "mocktails",
    name: "Mocktails",
    category: "drinks",
    price: 6000,
    priceDisplay: "₦6,000",
    desc: "Exquisite alcohol-free craft cooler with sparkling botanicals, fresh tropical fruit purées, crushed mint, and citrus twists.",
    img: "/src/assets/images/tropical_mocktail_1789881422828.jpg",
    options: {
      flavor: [
        { label: "Virgin Mojito (Mint & Fresh Lime)", extra: 0, default: true },
        { label: "Passionfruit & Mango Spritz", extra: 0 },
        { label: "Watermelon Berry Fizz", extra: 0 }
      ]
    }
  }
];
