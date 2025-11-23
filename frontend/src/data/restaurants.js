// src/data/restaurants.js
const restaurants = [
  {
    id: 1,
    name: "Burger King",
    address: "123 Main St, Chhindwara",
    rating: 4.3,
    cuisine: "American, Burgers",
    time: "30-40 mins",
    price: "₹59",
    img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [
        { name: "Chicken Nuggets", tags: ["non-veg", "snack"] },
        { name: "Onion Rings", tags: ["veg", "snack"] }
      ],
      main: [
        { name: "Whopper", tags: ["non-veg", "burger"] },
        { name: "Double Whopper", tags: ["non-veg", "burger"] }
      ],
      snacks: [
        { name: "Fries", tags: ["veg", "snack"] }
      ],
      beverages: [
        { name: "Milkshake", tags: ["veg", "sweet", "dairy"] },
        { name: "Soft Drink", tags: ["veg", "beverage"] }
      ]
    }
  },
  {
    id: 2,
    name: "Domino's Pizza",
    address: "456 Pizza Lane, Chhindwara",
    rating: 4.1,
    cuisine: "Pizza, Italian",
    time: "35-45 mins",
    price: "₹99",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [
        { name: "Garlic Bread", tags: ["veg", "starter"] },
        { name: "Chicken Wings", tags: ["non-veg", "spicy"] }
      ],
      main: [
        { name: "Margherita Pizza", tags: ["veg", "cheese"] },
        { name: "Pepperoni Pizza", tags: ["non-veg", "meat"] },
        { name: "Veggie Pizza", tags: ["veg", "healthy"] }
      ],
      snacks: [],
      beverages: [
        { name: "Soft Drink", tags: ["veg", "beverage"] }
      ]
    }
  },
  {
    id: 3,
    name: "Taco Bell",
    address: "789 Taco Blvd, Chhindwara",
    rating: 4.0,
    cuisine: "Mexican, Tex-Mex",
    time: "25-35 mins",
    price: "₹79",
    img: "https://images.unsplash.com/photo-1550355215-2c420926e5ab?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [
        { name: "Nachos", tags: ["veg", "snack"] }
      ],
      main: [
        { name: "Taco", tags: ["non-veg", "mexican"] },
        { name: "Burrito", tags: ["non-veg", "mexican"] },
        { name: "Quesadilla", tags: ["veg", "cheesy"] },
        { name: "Chalupa", tags: ["non-veg", "crunchy"] }
      ],
      snacks: [],
      beverages: []
    }
  },
  {
    id: 4,
    name: "Starbucks",
    address: "101 Coffee St, Chhindwara",
    rating: 4.5,
    cuisine: "Coffee, Desserts",
    time: "20-30 mins",
    price: "₹129",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [
        { name: "Croissant", tags: ["veg", "pastry", "dairy"] },
        { name: "Muffin", tags: ["veg", "sweet", "dairy"] }
      ],
      main: [
        { name: "Sandwich", tags: ["veg", "light-meal"] }
      ],
      snacks: [],
      beverages: [
        { name: "Latte", tags: ["veg", "coffee", "dairy"] },
        { name: "Cappuccino", tags: ["veg", "coffee", "dairy"] }
      ]
    }
  },
  {
    id: 5,
    name: "Faasos",
    address: "202 Wrap Ave, Chhindwara",
    rating: 4.2,
    cuisine: "Wraps, Indian Street Food",
    time: "30 mins",
    price: "₹59",
    img: "https://images.unsplash.com/photo-1605124965319-5f9acdc5e8fa?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [],
      main: [
        { name: "Chicken Wrap", tags: ["non-veg", "wrap"] },
        { name: "Paneer Wrap", tags: ["veg", "wrap"] },
        { name: "Veggie Wrap", tags: ["veg", "healthy", "wrap"] }
      ],
      snacks: [
        { name: "Fries", tags: ["veg", "snack"] }
      ],
      beverages: [
        { name: "Cold Drink", tags: ["veg", "beverage"] }
      ]
    }
  },
  {
    id: 6,
    name: "Behrouz Biryani",
    address: "303 Biryani Rd, Chhindwara",
    rating: 4.4,
    cuisine: "Biryani, Mughlai",
    time: "45 mins",
    price: "₹149",
    img: "https://www.cookwithnabeela.com/wp-content/uploads/2025/01/ChickenBiryani.webp",
    menu: {
      starters: [
        { name: "Raita", tags: ["veg", "cooling", "dairy"] },
        { name: "Salad", tags: ["veg", "healthy"] }
      ],
      main: [
        { name: "Chicken Biryani", tags: ["non-veg", "spicy"] },
        { name: "Mutton Biryani", tags: ["non-veg", "rich"] },
        { name: "Veg Biryani", tags: ["veg", "aromatic"] }
      ],
      snacks: [],
      beverages: []
    }
  },
  {
    id: 7,
    name: "Sweet Truth",
    address: "404 Dessert Ln, Chhindwara",
    rating: 4.6,
    cuisine: "Cakes, Desserts",
    time: "25 mins",
    price: "₹89",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [],
      main: [
        { name: "Chocolate Cake", tags: ["veg", "sweet", "dairy"] },
        { name: "Vanilla Cake", tags: ["veg", "sweet", "dairy"] },
        { name: "Cupcake", tags: ["veg", "sweet", "dairy"] },
        { name: "Brownie", tags: ["veg", "sweet", "dairy"] }
      ],
      snacks: [],
      beverages: [
        { name: "Ice Cream", tags: ["veg", "sweet", "dairy", "cold"] }
      ]
    }
  },
  {
    id: 8,
    name: "Oven Story Pizza",
    address: "505 Artisan St, Chhindwara",
    rating: 4.3,
    cuisine: "Artisan Pizza",
    time: "40 mins",
    price: "₹199",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/1280px-Pizza-3007395.jpg",
    menu: {
      starters: [
        { name: "Garlic Knots", tags: ["veg", "starter"] }
      ],
      main: [
        { name: "Cheese Pizza", tags: ["veg", "cheesy"] },
        { name: "Veggie Pizza", tags: ["veg", "healthy"] },
        { name: "BBQ Chicken Pizza", tags: ["non-veg", "american"] }
      ],
      snacks: [],
      beverages: [
        { name: "Salad", tags: ["veg", "healthy"] }
      ]
    }
  },
  {
    id: 9,
    name: "Apni Chopati",
    address: "Rautha Wada, Chhindwara",
    rating: 4.3,
    cuisine: "Snacks, Burgers, Pizzas, Fast Food",
    time: "50-60 mins",
    price: "₹49",
    img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [],
      main: [
        { name: "Burger", tags: ["non-veg", "fast-food"] },
        { name: "Pizza", tags: ["veg", "fast-food"] },
        { name: "Sandwich", tags: ["veg", "light-meal"] }
      ],
      snacks: [
        { name: "Fries", tags: ["veg", "snack"] }
      ],
      beverages: [
        { name: "Cold Drink", tags: ["veg", "beverage"] }
      ]
    }
  },
  {
    id: 10,
    name: "Spice Station",
    address: "Chhindwara City",
    rating: 3.9,
    cuisine: "North Indian",
    time: "45-55 mins",
    price: "₹89",
    img: "https://c.ndtvimg.com/2020-10/l9nhjf4o_chicken-65_625x300_06_October_20.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886",
    menu: {
      starters: [],
      main: [
        { name: "Butter Chicken", tags: ["non-veg", "creamy"] },
        { name: "Paneer Butter Masala", tags: ["veg", "creamy"] },
        { name: "Dal Makhani", tags: ["veg", "protein"] },
        { name: "Naan", tags: ["veg", "bread"] },
        { name: "Rice", tags: ["veg", "staple"] }
      ],
      snacks: [],
      beverages: []
    }
  },
  {
    id: 11,
    name: "The Bread N Bite Club",
    address: "Chhindwara City",
    rating: 4.2,
    cuisine: "Pizzas",
    time: "45-55 mins",
    price: "₹129",
    img: "https://images.unsplash.com/photo-1624818833526-c76b9d3c2b2a?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [
        { name: "Garlic Bread", tags: ["veg", "starter"] }
      ],
      main: [
        { name: "Margherita Pizza", tags: ["veg", "classic"] },
        { name: "Pepperoni Pizza", tags: ["non-veg", "meat-lover"] },
        { name: "Cheese Pizza", tags: ["veg", "simple"] },
        { name: "Pasta", tags: ["veg", "italian"] }
      ],
      snacks: [],
      beverages: []
    }
  },
  {
    id: 12,
    name: "Chopati Junction",
    address: "Main Market, Chhindwara",
    rating: 4.0,
    cuisine: "Street Food, Chaat",
    time: "35-45 mins",
    price: "₹59",
    img: "https://images.unsplash.com/photo-1579599988873-03d5e9b0e0e0?auto=format&fit=crop&w=400&q=80",
    menu: {
      starters: [],
      main: [
        { name: "Pani Puri", tags: ["veg", "street-food", "spicy"] },
        { name: "Bhel Puri", tags: ["veg", "street-food", "tangy"] },
        { name: "Sev Puri", tags: ["veg", "street-food", "crunchy"] },
        { name: "Chivda", tags: ["veg", "snack", "spicy"] },
        { name: "Samosa", tags: ["veg", "snack", "fried"] }
      ],
      snacks: [],
      beverages: []
    }
  }
];

export default restaurants;