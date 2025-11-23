// src/data/restaurants.js
const restaurants = [
  {
    "id": "R001",
    "name": "Punjabi Tadka House",
    "cuisine": "North Indian",
    "rating": 4.6,
    "delivery_time": "35-45 min",
    "location": "Connaught Place, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?curry",
    "menu": [
      {
        "id": "101",
        "name": "Butter Chicken",
        "category": "Main Course",
        "price": 420,
        "is_veg": false,
        "description": "Tender chicken pieces in a creamy tomato gravy.",
        "ingredients": ["Chicken", "Tomato Puree", "Cream", "Butter", "Kasuri Methi"],
        "nutrition": { "calories": 480, "protein": 28, "carbs": 12, "fat": 35 }
      },
      {
        "id": "102",
        "name": "Dal Makhani",
        "category": "Main Course",
        "price": 320,
        "is_veg": true,
        "description": "Black lentils simmered overnight with butter and cream.",
        "ingredients": ["Black Lentil", "Kidney Beans", "Butter", "Cream", "Ginger"],
        "nutrition": { "calories": 360, "protein": 14, "carbs": 40, "fat": 18 }
      },
      {
        "id": "103",
        "name": "Paneer Tikka",
        "category": "Starters",
        "price": 290,
        "is_veg": true,
        "description": "Marinated cottage cheese grilled in a tandoor.",
        "ingredients": ["Paneer", "Yogurt", "Mustard Oil", "Spices", "Capsicum"],
        "nutrition": { "calories": 280, "protein": 18, "carbs": 10, "fat": 20 }
      },
      {
        "id": "104",
        "name": "Garlic Naan",
        "category": "Breads",
        "price": 60,
        "is_veg": true,
        "description": "Soft leavened bread topped with chopped garlic.",
        "ingredients": ["Refined Flour", "Garlic", "Butter", "Yeast"],
        "nutrition": { "calories": 180, "protein": 5, "carbs": 30, "fat": 6 }
      },
      {
        "id": "105",
        "name": "Tandoori Chicken (Half)",
        "category": "Starters",
        "price": 350,
        "is_veg": false,
        "description": "Roasted chicken marinated in yogurt and spices.",
        "ingredients": ["Chicken", "Yogurt", "Red Chilli Powder", "Lemon"],
        "nutrition": { "calories": 320, "protein": 35, "carbs": 5, "fat": 15 }
      },
      {
        "id": "106",
        "name": "Sweet Lassi",
        "category": "Beverages",
        "price": 90,
        "is_veg": true,
        "description": "Traditional churned yogurt drink.",
        "ingredients": ["Yogurt", "Sugar", "Rose Water"],
        "nutrition": { "calories": 220, "protein": 8, "carbs": 35, "fat": 6 }
      },
      {
        "id": "107",
        "name": "Malai Kofta",
        "category": "Main Course",
        "price": 340,
        "is_veg": true,
        "description": "Fried dumplings of potato and paneer in rich white gravy.",
        "ingredients": ["Potato", "Paneer", "Cashews", "Cream", "Khoya"],
        "nutrition": { "calories": 450, "protein": 10, "carbs": 45, "fat": 28 }
      },
      {
        "id": "108",
        "name": "Jeera Rice",
        "category": "Main Course",
        "price": 180,
        "is_veg": true,
        "description": "Basmati rice tempered with cumin seeds.",
        "ingredients": ["Basmati Rice", "Cumin", "Ghee", "Salt"],
        "nutrition": { "calories": 250, "protein": 4, "carbs": 50, "fat": 5 }
      },
      {
        "id": "109",
        "name": "Gulab Jamun",
        "category": "Dessert",
        "price": 120,
        "is_veg": true,
        "description": "Fried milk solids soaked in sugar syrup.",
        "ingredients": ["Milk Solids", "Sugar", "Cardamom", "Rose Water"],
        "nutrition": { "calories": 300, "protein": 4, "carbs": 45, "fat": 12 }
      },
      {
        "id": "110",
        "name": "Chicken Seekh Kebab",
        "category": "Starters",
        "price": 310,
        "is_veg": false,
        "description": "Minced chicken skewers grilled over charcoal.",
        "ingredients": ["Minced Chicken", "Onion", "Green Chilli", "Spices"],
        "nutrition": { "calories": 260, "protein": 25, "carbs": 8, "fat": 14 }
      },
      {
        "id": "111",
        "name": "Masala Coke",
        "category": "Beverages",
        "price": 80,
        "is_veg": true,
        "description": "Cola spiced with chaat masala and lemon.",
        "ingredients": ["Cola", "Chaat Masala", "Lemon Juice", "Ice"],
        "nutrition": { "calories": 140, "protein": 0, "carbs": 35, "fat": 0 }
      },
      {
        "id": "112",
        "name": "Missi Roti",
        "category": "Breads",
        "price": 50,
        "is_veg": true,
        "description": "Bread made with whole wheat and gram flour.",
        "ingredients": ["Gram Flour", "Wheat Flour", "Onion", "Green Chilli"],
        "nutrition": { "calories": 160, "protein": 6, "carbs": 28, "fat": 4 }
      }
    ]
  },
  {
    "id": "R002",
    "name": "The Golden Wok",
    "cuisine": "Chinese",
    "rating": 4.3,
    "delivery_time": "40-50 min",
    "location": "Hauz Khas Village, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?noodles",
    "menu": [
      {
        "id": "201",
        "name": "Chicken Hakka Noodles",
        "category": "Main Course",
        "price": 280,
        "is_veg": false,
        "description": "Wok-tossed noodles with chicken and crunchy vegetables.",
        "ingredients": ["Noodles", "Chicken", "Cabbage", "Carrot", "Soy Sauce"],
        "nutrition": { "calories": 420, "protein": 20, "carbs": 60, "fat": 12 }
      },
      {
        "id": "202",
        "name": "Veg Manchurian Gravy",
        "category": "Main Course",
        "price": 250,
        "is_veg": true,
        "description": "Fried vegetable balls in spicy soy-garlic sauce.",
        "ingredients": ["Cabbage", "Carrot", "Corn Flour", "Soy Sauce", "Garlic"],
        "nutrition": { "calories": 300, "protein": 6, "carbs": 40, "fat": 14 }
      },
      {
        "id": "203",
        "name": "Chilli Chicken Dry",
        "category": "Starters",
        "price": 320,
        "is_veg": false,
        "description": "Spicy stir-fried chicken with bell peppers and onions.",
        "ingredients": ["Chicken", "Capsicum", "Onion", "Chilli Sauce", "Vinegar"],
        "nutrition": { "calories": 350, "protein": 28, "carbs": 15, "fat": 18 }
      },
      {
        "id": "204",
        "name": "Veg Spring Rolls",
        "category": "Starters",
        "price": 190,
        "is_veg": true,
        "description": "Crispy rolls filled with shredded vegetables.",
        "ingredients": ["Refined Flour Wrapper", "Cabbage", "Carrot", "Bean Sprouts"],
        "nutrition": { "calories": 220, "protein": 4, "carbs": 25, "fat": 10 }
      },
      {
        "id": "205",
        "name": "Dimsums (Veg)",
        "category": "Starters",
        "price": 210,
        "is_veg": true,
        "description": "Steamed dumplings stuffed with exotic veggies.",
        "ingredients": ["Flour", "Broccoli", "Mushroom", "Baby Corn"],
        "nutrition": { "calories": 150, "protein": 5, "carbs": 28, "fat": 2 }
      },
      {
        "id": "206",
        "name": "Fried Rice",
        "category": "Main Course",
        "price": 240,
        "is_veg": true,
        "description": "Rice tossed with finely chopped vegetables.",
        "ingredients": ["Rice", "Beans", "Carrot", "Spring Onion", "Oil"],
        "nutrition": { "calories": 320, "protein": 5, "carbs": 55, "fat": 8 }
      },
      {
        "id": "207",
        "name": "Kung Pao Chicken",
        "category": "Main Course",
        "price": 360,
        "is_veg": false,
        "description": "Chicken with peanuts, vegetables, and chili peppers.",
        "ingredients": ["Chicken", "Peanuts", "Dried Chilli", "Schezwan Sauce"],
        "nutrition": { "calories": 450, "protein": 30, "carbs": 20, "fat": 25 }
      },
      {
        "id": "208",
        "name": "Honey Chilli Potato",
        "category": "Starters",
        "price": 200,
        "is_veg": true,
        "description": "Crispy potato fingers glazed with honey and chilli sauce.",
        "ingredients": ["Potato", "Honey", "Sesame Seeds", "Chilli Sauce"],
        "nutrition": { "calories": 380, "protein": 3, "carbs": 65, "fat": 12 }
      },
      {
        "id": "209",
        "name": "Lemon Iced Tea",
        "category": "Beverages",
        "price": 110,
        "is_veg": true,
        "description": "Chilled tea infused with lemon zest.",
        "ingredients": ["Tea", "Lemon", "Sugar", "Mint"],
        "nutrition": { "calories": 90, "protein": 0, "carbs": 22, "fat": 0 }
      },
      {
        "id": "210",
        "name": "Manchow Soup",
        "category": "Starters",
        "price": 140,
        "is_veg": true,
        "description": "Spicy soup with crispy noodles.",
        "ingredients": ["Vegetable Stock", "Soy Sauce", "Ginger", "Garlic", "Fried Noodles"],
        "nutrition": { "calories": 100, "protein": 2, "carbs": 15, "fat": 4 }
      }
    ]
  },
  {
    "id": "R003",
    "name": "Slice of Italy",
    "cuisine": "Italian",
    "rating": 4.5,
    "delivery_time": "45-55 min",
    "location": "Greater Kailash 1, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?pizza",
    "menu": [
      {
        "id": "301",
        "name": "Margherita Pizza",
        "category": "Main Course",
        "price": 390,
        "is_veg": true,
        "description": "Classic pizza with tomato sauce and mozzarella.",
        "ingredients": ["Pizza Base", "Tomato Sauce", "Mozzarella Cheese", "Basil"],
        "nutrition": { "calories": 600, "protein": 24, "carbs": 70, "fat": 22 }
      },
      {
        "id": "302",
        "name": "Penne Arrabbiata",
        "category": "Main Course",
        "price": 350,
        "is_veg": true,
        "description": "Pasta tossed in a spicy tomato garlic sauce.",
        "ingredients": ["Penne Pasta", "Tomato", "Garlic", "Chilli Flakes", "Olive Oil"],
        "nutrition": { "calories": 400, "protein": 12, "carbs": 65, "fat": 10 }
      },
      {
        "id": "303",
        "name": "Garlic Breadsticks",
        "category": "Starters",
        "price": 180,
        "is_veg": true,
        "description": "Oven-baked bread sticks with garlic butter.",
        "ingredients": ["Bread", "Butter", "Garlic", "Parsley"],
        "nutrition": { "calories": 250, "protein": 6, "carbs": 35, "fat": 10 }
      },
      {
        "id": "304",
        "name": "Chicken Pepperoni Pizza",
        "category": "Main Course",
        "price": 550,
        "is_veg": false,
        "description": "Pizza topped with spicy chicken pepperoni slices.",
        "ingredients": ["Pizza Base", "Chicken Pepperoni", "Mozzarella", "Oregano"],
        "nutrition": { "calories": 750, "protein": 35, "carbs": 68, "fat": 32 }
      },
      {
        "id": "305",
        "name": "White Sauce Pasta",
        "category": "Main Course",
        "price": 380,
        "is_veg": true,
        "description": "Pasta in creamy cheese and béchamel sauce.",
        "ingredients": ["Penne", "Milk", "Cheese", "Butter", "Flour"],
        "nutrition": { "calories": 550, "protein": 15, "carbs": 50, "fat": 30 }
      },
      {
        "id": "306",
        "name": "Caesar Salad",
        "category": "Starters",
        "price": 290,
        "is_veg": true,
        "description": "Romaine lettuce with croutons and parmesan.",
        "ingredients": ["Lettuce", "Croutons", "Parmesan Cheese", "Caesar Dressing"],
        "nutrition": { "calories": 200, "protein": 8, "carbs": 15, "fat": 12 }
      },
      {
        "id": "307",
        "name": "Tiramisu",
        "category": "Dessert",
        "price": 250,
        "is_veg": true,
        "description": "Classic Italian coffee-flavoured dessert.",
        "ingredients": ["Mascarpone", "Coffee", "Ladyfingers", "Cocoa Powder"],
        "nutrition": { "calories": 350, "protein": 6, "carbs": 30, "fat": 22 }
      },
      {
        "id": "308",
        "name": "Mushroom Risotto",
        "category": "Main Course",
        "price": 420,
        "is_veg": true,
        "description": "Creamy rice dish cooked with broth and mushrooms.",
        "ingredients": ["Arborio Rice", "Mushrooms", "White Wine", "Butter"],
        "nutrition": { "calories": 480, "protein": 10, "carbs": 60, "fat": 18 }
      },
      {
        "id": "309",
        "name": "Coke Zero",
        "category": "Beverages",
        "price": 60,
        "is_veg": true,
        "description": "Sugar-free carbonated soft drink.",
        "ingredients": ["Carbonated Water", "Caffeine", "Sweeteners"],
        "nutrition": { "calories": 0, "protein": 0, "carbs": 0, "fat": 0 }
      },
      {
        "id": "310",
        "name": "Chicken Lasagna",
        "category": "Main Course",
        "price": 480,
        "is_veg": false,
        "description": "Layered pasta with minced chicken and cheese.",
        "ingredients": ["Pasta Sheets", "Minced Chicken", "Tomato Sauce", "Cheese"],
        "nutrition": { "calories": 650, "protein": 40, "carbs": 45, "fat": 30 }
      }
    ]
  },
  {
    "id": "R004",
    "name": "Madras Café",
    "cuisine": "South Indian",
    "rating": 4.7,
    "delivery_time": "25-35 min",
    "location": "Karol Bagh, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?dosa",
    "menu": [
      {
        "id": "401",
        "name": "Masala Dosa",
        "category": "Main Course",
        "price": 180,
        "is_veg": true,
        "description": "Crispy rice crepe filled with spiced potato mash.",
        "ingredients": ["Rice Batter", "Potato", "Onion", "Mustard Seeds", "Curry Leaves"],
        "nutrition": { "calories": 350, "protein": 8, "carbs": 60, "fat": 10 }
      },
      {
        "id": "402",
        "name": "Idli Sambhar (2 pcs)",
        "category": "Main Course",
        "price": 120,
        "is_veg": true,
        "description": "Steamed rice cakes served with lentil soup.",
        "ingredients": ["Rice", "Urad Dal", "Lentils", "Vegetables", "Tamarind"],
        "nutrition": { "calories": 180, "protein": 10, "carbs": 35, "fat": 2 }
      },
      {
        "id": "403",
        "name": "Medu Vada",
        "category": "Starters",
        "price": 140,
        "is_veg": true,
        "description": "Deep-fried lentil donuts.",
        "ingredients": ["Urad Dal", "Peppercorns", "Green Chilli", "Oil"],
        "nutrition": { "calories": 250, "protein": 12, "carbs": 20, "fat": 14 }
      },
      {
        "id": "404",
        "name": "Onion Uttapam",
        "category": "Main Course",
        "price": 190,
        "is_veg": true,
        "description": "Thick rice pancake topped with chopped onions.",
        "ingredients": ["Rice Batter", "Onion", "Tomato", "Green Chilli"],
        "nutrition": { "calories": 300, "protein": 9, "carbs": 50, "fat": 8 }
      },
      {
        "id": "405",
        "name": "Filter Coffee",
        "category": "Beverages",
        "price": 60,
        "is_veg": true,
        "description": "Strong coffee brewed with a traditional metal filter.",
        "ingredients": ["Coffee Decoction", "Milk", "Sugar"],
        "nutrition": { "calories": 120, "protein": 4, "carbs": 15, "fat": 4 }
      },
      {
        "id": "406",
        "name": "Rava Dosa",
        "category": "Main Course",
        "price": 200,
        "is_veg": true,
        "description": "Crispy crepe made from semolina batter.",
        "ingredients": ["Semolina", "Rice Flour", "Cumin", "Pepper"],
        "nutrition": { "calories": 320, "protein": 7, "carbs": 55, "fat": 9 }
      },
      {
        "id": "407",
        "name": "Chicken Chettinad",
        "category": "Main Course",
        "price": 380,
        "is_veg": false,
        "description": "Spicy chicken curry from the Chettinad region.",
        "ingredients": ["Chicken", "Coconut", "Curry Leaves", "Red Chillies", "Anise"],
        "nutrition": { "calories": 450, "protein": 32, "carbs": 10, "fat": 28 }
      },
      {
        "id": "408",
        "name": "Malabar Parotta",
        "category": "Breads",
        "price": 40,
        "is_veg": true,
        "description": "Layered flatbread made with refined flour.",
        "ingredients": ["Maida", "Oil", "Salt", "Water"],
        "nutrition": { "calories": 280, "protein": 5, "carbs": 40, "fat": 12 }
      },
      {
        "id": "409",
        "name": "Payasam",
        "category": "Dessert",
        "price": 110,
        "is_veg": true,
        "description": "Sweet pudding made with vermicelli and milk.",
        "ingredients": ["Vermicelli", "Milk", "Sugar", "Cashews", "Raisins"],
        "nutrition": { "calories": 300, "protein": 8, "carbs": 45, "fat": 10 }
      },
      {
        "id": "410",
        "name": "Buttermilk",
        "category": "Beverages",
        "price": 50,
        "is_veg": true,
        "description": "Spiced watered-down yogurt drink.",
        "ingredients": ["Yogurt", "Water", "Ginger", "Curry Leaves"],
        "nutrition": { "calories": 60, "protein": 3, "carbs": 5, "fat": 2 }
      }
    ]
  },
  {
    "id": "R005",
    "name": "Burger Junction",
    "cuisine": "Fast Food",
    "rating": 4.1,
    "delivery_time": "20-30 min",
    "location": "Lajpat Nagar, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?burger",
    "menu": [
      {
        "id": "501",
        "name": "Classic Veg Burger",
        "category": "Main Course",
        "price": 120,
        "is_veg": true,
        "description": "Potato patty with lettuce and mayo in a bun.",
        "ingredients": ["Burger Bun", "Potato Patty", "Lettuce", "Mayonnaise", "Onion"],
        "nutrition": { "calories": 380, "protein": 8, "carbs": 55, "fat": 14 }
      },
      {
        "id": "502",
        "name": "Crispy Chicken Burger",
        "category": "Main Course",
        "price": 180,
        "is_veg": false,
        "description": "Fried chicken patty with spicy sauce.",
        "ingredients": ["Burger Bun", "Chicken Patty", "Cheese Slice", "Spicy Mayo"],
        "nutrition": { "calories": 480, "protein": 22, "carbs": 45, "fat": 20 }
      },
      {
        "id": "503",
        "name": "Peri Peri Fries",
        "category": "Starters",
        "price": 110,
        "is_veg": true,
        "description": "Crispy french fries tossed in peri peri spice mix.",
        "ingredients": ["Potato", "Oil", "Peri Peri Masala", "Salt"],
        "nutrition": { "calories": 320, "protein": 4, "carbs": 40, "fat": 16 }
      },
      {
        "id": "504",
        "name": "Chicken Nuggets (6 pcs)",
        "category": "Starters",
        "price": 160,
        "is_veg": false,
        "description": "Breaded bite-sized chicken pieces.",
        "ingredients": ["Chicken", "Breadcrumbs", "Flour", "Oil"],
        "nutrition": { "calories": 290, "protein": 18, "carbs": 15, "fat": 18 }
      },
      {
        "id": "505",
        "name": "Oreo Shake",
        "category": "Beverages",
        "price": 150,
        "is_veg": true,
        "description": "Thick milkshake blended with oreo cookies.",
        "ingredients": ["Milk", "Vanilla Ice Cream", "Oreo Cookies", "Sugar"],
        "nutrition": { "calories": 450, "protein": 10, "carbs": 60, "fat": 18 }
      },
      {
        "id": "506",
        "name": "Veg Wrap",
        "category": "Main Course",
        "price": 140,
        "is_veg": true,
        "description": "Tortilla wrap filled with veggies and cheesy sauce.",
        "ingredients": ["Tortilla", "Veg Cutlet", "Lettuce", "Cheese Sauce"],
        "nutrition": { "calories": 350, "protein": 8, "carbs": 45, "fat": 15 }
      },
      {
        "id": "507",
        "name": "Cold Coffee",
        "category": "Beverages",
        "price": 130,
        "is_veg": true,
        "description": "Chilled coffee blend.",
        "ingredients": ["Milk", "Coffee Powder", "Sugar", "Ice"],
        "nutrition": { "calories": 200, "protein": 6, "carbs": 30, "fat": 7 }
      },
      {
        "id": "508",
        "name": "Chicken Wings",
        "category": "Starters",
        "price": 220,
        "is_veg": false,
        "description": "Spicy BBQ glazed chicken wings.",
        "ingredients": ["Chicken Wings", "BBQ Sauce", "Paprika", "Honey"],
        "nutrition": { "calories": 400, "protein": 28, "carbs": 15, "fat": 25 }
      },
      {
        "id": "509",
        "name": "Paneer Burger",
        "category": "Main Course",
        "price": 160,
        "is_veg": true,
        "description": "Crispy paneer slab in a burger bun.",
        "ingredients": ["Burger Bun", "Paneer Patty", "Tomato", "Mint Sauce"],
        "nutrition": { "calories": 420, "protein": 18, "carbs": 45, "fat": 18 }
      },
      {
        "id": "510",
        "name": "Onion Rings",
        "category": "Starters",
        "price": 100,
        "is_veg": true,
        "description": "Batter fried onion rings.",
        "ingredients": ["Onion", "Corn Flour", "Breadcrumbs", "Oil"],
        "nutrition": { "calories": 250, "protein": 3, "carbs": 30, "fat": 14 }
      }
    ]
  },
  {
    "id": "R006",
    "name": "The Royal Biryani",
    "cuisine": "Biryani",
    "rating": 4.8,
    "delivery_time": "40-50 min",
    "location": "Saket, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?biryani",
    "menu": [
      {
        "id": "601",
        "name": "Hyderabadi Chicken Biryani",
        "category": "Main Course",
        "price": 350,
        "is_veg": false,
        "description": "Aromatic basmati rice cooked with spicy chicken and saffron.",
        "ingredients": ["Basmati Rice", "Chicken", "Saffron", "Yogurt", "Fried Onions"],
        "nutrition": { "calories": 650, "protein": 35, "carbs": 75, "fat": 22 }
      },
      {
        "id": "602",
        "name": "Paneer Dum Biryani",
        "category": "Main Course",
        "price": 290,
        "is_veg": true,
        "description": "Slow-cooked rice layered with marinated paneer cubes.",
        "ingredients": ["Basmati Rice", "Paneer", "Mint", "Ghee", "Spices"],
        "nutrition": { "calories": 580, "protein": 20, "carbs": 70, "fat": 25 }
      },
      {
        "id": "603",
        "name": "Mutton Galouti Kebab",
        "category": "Starters",
        "price": 450,
        "is_veg": false,
        "description": "Melt-in-mouth minced mutton patties.",
        "ingredients": ["Minced Mutton", "Raw Papaya", "Spices", "Ghee"],
        "nutrition": { "calories": 400, "protein": 28, "carbs": 5, "fat": 30 }
      },
      {
        "id": "604",
        "name": "Mirchi Ka Salan",
        "category": "Main Course",
        "price": 150,
        "is_veg": true,
        "description": "Tangy and spicy peanut curry with green chillies.",
        "ingredients": ["Green Chilli", "Peanuts", "Sesame Seeds", "Tamarind"],
        "nutrition": { "calories": 250, "protein": 6, "carbs": 15, "fat": 18 }
      },
      {
        "id": "605",
        "name": "Phirni",
        "category": "Dessert",
        "price": 120,
        "is_veg": true,
        "description": "Ground rice pudding flavoured with cardamom.",
        "ingredients": ["Milk", "Ground Rice", "Sugar", "Pistachios"],
        "nutrition": { "calories": 280, "protein": 8, "carbs": 40, "fat": 10 }
      },
      {
        "id": "606",
        "name": "Chicken 65",
        "category": "Starters",
        "price": 320,
        "is_veg": false,
        "description": "Spicy, deep-fried chicken starter.",
        "ingredients": ["Chicken", "Curry Leaves", "Red Chilli", "Yogurt"],
        "nutrition": { "calories": 380, "protein": 30, "carbs": 12, "fat": 20 }
      },
      {
        "id": "607",
        "name": "Masala Chaas",
        "category": "Beverages",
        "price": 60,
        "is_veg": true,
        "description": "Spiced buttermilk to cool the palate.",
        "ingredients": ["Yogurt", "Water", "Cumin", "Salt"],
        "nutrition": { "calories": 50, "protein": 2, "carbs": 4, "fat": 2 }
      },
      {
        "id": "608",
        "name": "Egg Biryani",
        "category": "Main Course",
        "price": 280,
        "is_veg": false,
        "description": "Fragrant rice cooked with boiled fried eggs.",
        "ingredients": ["Rice", "Eggs", "Spices", "Onion"],
        "nutrition": { "calories": 550, "protein": 22, "carbs": 65, "fat": 18 }
      }
    ]
  },
  {
    "id": "R007",
    "name": "Fit & Fresh",
    "cuisine": "Healthy",
    "rating": 4.4,
    "delivery_time": "30-40 min",
    "location": "Vasant Vihar, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?salad",
    "menu": [
      {
        "id": "701",
        "name": "Quinoa Salad Bowl",
        "category": "Main Course",
        "price": 350,
        "is_veg": true,
        "description": "Nutrient-rich quinoa with mixed veggies and lemon dressing.",
        "ingredients": ["Quinoa", "Cucumber", "Cherry Tomatoes", "Lemon", "Olive Oil"],
        "nutrition": { "calories": 320, "protein": 12, "carbs": 45, "fat": 10 }
      },
      {
        "id": "702",
        "name": "Grilled Chicken Breast",
        "category": "Main Course",
        "price": 420,
        "is_veg": false,
        "description": "Herb-grilled chicken served with steamed broccoli.",
        "ingredients": ["Chicken Breast", "Olive Oil", "Herbs", "Broccoli"],
        "nutrition": { "calories": 280, "protein": 45, "carbs": 5, "fat": 8 }
      },
      {
        "id": "703",
        "name": "Avocado Toast",
        "category": "Starters",
        "price": 290,
        "is_veg": true,
        "description": "Sourdough bread topped with smashed avocado.",
        "ingredients": ["Sourdough Bread", "Avocado", "Chilli Flakes", "Seeds"],
        "nutrition": { "calories": 300, "protein": 8, "carbs": 35, "fat": 15 }
      },
      {
        "id": "704",
        "name": "Detox Green Juice",
        "category": "Beverages",
        "price": 180,
        "is_veg": true,
        "description": "Cold-pressed juice for cleansing.",
        "ingredients": ["Spinach", "Cucumber", "Apple", "Ginger"],
        "nutrition": { "calories": 120, "protein": 2, "carbs": 28, "fat": 0 }
      },
      {
        "id": "705",
        "name": "Greek Yogurt Parfait",
        "category": "Dessert",
        "price": 220,
        "is_veg": true,
        "description": "Layers of yogurt, granola, and fresh berries.",
        "ingredients": ["Greek Yogurt", "Granola", "Honey", "Berries"],
        "nutrition": { "calories": 250, "protein": 15, "carbs": 35, "fat": 6 }
      },
      {
        "id": "706",
        "name": "Tofu Stir Fry",
        "category": "Main Course",
        "price": 310,
        "is_veg": true,
        "description": "Tofu cubes tossed with asian greens.",
        "ingredients": ["Tofu", "Bok Choy", "Soy Sauce", "Sesame Oil"],
        "nutrition": { "calories": 280, "protein": 20, "carbs": 15, "fat": 18 }
      },
      {
        "id": "707",
        "name": "Protein Shake",
        "category": "Beverages",
        "price": 200,
        "is_veg": true,
        "description": "Whey protein blended with water or skim milk.",
        "ingredients": ["Whey Protein", "Water", "Cocoa"],
        "nutrition": { "calories": 140, "protein": 25, "carbs": 5, "fat": 2 }
      }
    ]
  },
  {
    "id": "R008",
    "name": "Sweet Tooth Bakery",
    "cuisine": "Bakery",
    "rating": 4.6,
    "delivery_time": "20-30 min",
    "location": "Defence Colony, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?cake",
    "menu": [
      {
        "id": "801",
        "name": "Chocolate Truffle Slice",
        "category": "Dessert",
        "price": 180,
        "is_veg": false,
        "description": "Rich chocolate sponge layered with dark ganache.",
        "ingredients": ["Flour", "Cocoa Powder", "Dark Chocolate", "Eggs", "Cream"],
        "nutrition": { "calories": 450, "protein": 6, "carbs": 55, "fat": 25 }
      },
      {
        "id": "802",
        "name": "Butter Croissant",
        "category": "Starters",
        "price": 120,
        "is_veg": false,
        "description": "Flaky, buttery French pastry.",
        "ingredients": ["Flour", "Butter", "Yeast", "Milk", "Egg Wash"],
        "nutrition": { "calories": 300, "protein": 5, "carbs": 32, "fat": 18 }
      },
      {
        "id": "803",
        "name": "Red Velvet Jar",
        "category": "Dessert",
        "price": 220,
        "is_veg": true,
        "description": "Layers of red velvet cake and cream cheese frosting.",
        "ingredients": ["Flour", "Cocoa", "Buttermilk", "Cream Cheese"],
        "nutrition": { "calories": 400, "protein": 4, "carbs": 50, "fat": 22 }
      },
      {
        "id": "804",
        "name": "Cappuccino",
        "category": "Beverages",
        "price": 160,
        "is_veg": true,
        "description": "Espresso with steamed milk and foam.",
        "ingredients": ["Espresso", "Milk", "Milk Foam"],
        "nutrition": { "calories": 120, "protein": 6, "carbs": 10, "fat": 5 }
      },
      {
        "id": "805",
        "name": "Blueberry Cheesecake",
        "category": "Dessert",
        "price": 250,
        "is_veg": false,
        "description": "Baked cheesecake topped with blueberry compote.",
        "ingredients": ["Cream Cheese", "Digestive Biscuits", "Blueberries", "Eggs"],
        "nutrition": { "calories": 480, "protein": 8, "carbs": 45, "fat": 30 }
      },
      {
        "id": "806",
        "name": "Chicken Puff",
        "category": "Starters",
        "price": 90,
        "is_veg": false,
        "description": "Puff pastry filled with spiced chicken mince.",
        "ingredients": ["Flour", "Butter", "Chicken Mince", "Onion"],
        "nutrition": { "calories": 320, "protein": 12, "carbs": 25, "fat": 20 }
      },
      {
        "id": "807",
        "name": "Iced Mocha",
        "category": "Beverages",
        "price": 190,
        "is_veg": true,
        "description": "Cold coffee with chocolate sauce.",
        "ingredients": ["Coffee", "Milk", "Chocolate Syrup", "Ice"],
        "nutrition": { "calories": 250, "protein": 5, "carbs": 40, "fat": 8 }
      }
    ]
  },
  {
    "id": "R009",
    "name": "Delhi Chaat Bhandar",
    "cuisine": "Street Food",
    "rating": 4.2,
    "delivery_time": "15-25 min",
    "location": "Chandni Chowk, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?streetfood",
    "menu": [
      {
        "id": "901",
        "name": "Aloo Tikki Chaat",
        "category": "Starters",
        "price": 100,
        "is_veg": true,
        "description": "Fried potato patties topped with yogurt and chutneys.",
        "ingredients": ["Potato", "Yogurt", "Tamarind Chutney", "Mint Chutney", "Spices"],
        "nutrition": { "calories": 350, "protein": 6, "carbs": 45, "fat": 18 }
      },
      {
        "id": "902",
        "name": "Gol Gappa (6 pcs)",
        "category": "Starters",
        "price": 60,
        "is_veg": true,
        "description": "Crispy hollow balls filled with spicy water.",
        "ingredients": ["Semolina", "Flour", "Mint Water", "Potato", "Chickpeas"],
        "nutrition": { "calories": 150, "protein": 3, "carbs": 30, "fat": 5 }
      },
      {
        "id": "903",
        "name": "Pav Bhaji",
        "category": "Main Course",
        "price": 140,
        "is_veg": true,
        "description": "Spicy vegetable mash served with buttered bread rolls.",
        "ingredients": ["Mixed Vegetables", "Butter", "Pav Bread", "Spices"],
        "nutrition": { "calories": 500, "protein": 10, "carbs": 65, "fat": 25 }
      },
      {
        "id": "904",
        "name": "Chole Bhature",
        "category": "Main Course",
        "price": 160,
        "is_veg": true,
        "description": "Spicy chickpea curry with fried puffy bread.",
        "ingredients": ["Chickpeas", "Maida", "Oil", "Onion", "Spices"],
        "nutrition": { "calories": 700, "protein": 18, "carbs": 80, "fat": 35 }
      },
      {
        "id": "905",
        "name": "Raj Kachori",
        "category": "Starters",
        "price": 130,
        "is_veg": true,
        "description": "Large crispy shell stuffed with potatoes, yogurt and chutney.",
        "ingredients": ["Flour", "Potato", "Yogurt", "Pomegranate", "Sev"],
        "nutrition": { "calories": 450, "protein": 8, "carbs": 55, "fat": 22 }
      },
      {
        "id": "906",
        "name": "Matar Kulcha",
        "category": "Main Course",
        "price": 110,
        "is_veg": true,
        "description": "Dried white peas curry with flatbread.",
        "ingredients": ["White Peas", "Flour", "Lemon", "Onion"],
        "nutrition": { "calories": 400, "protein": 14, "carbs": 70, "fat": 8 }
      },
      {
        "id": "907",
        "name": "Jalebi (100g)",
        "category": "Dessert",
        "price": 80,
        "is_veg": true,
        "description": "Deep-fried spirals soaked in sugar syrup.",
        "ingredients": ["Maida", "Sugar Syrup", "Saffron", "Ghee"],
        "nutrition": { "calories": 350, "protein": 2, "carbs": 60, "fat": 12 }
      },
      {
        "id": "908",
        "name": "Masala Lemonade",
        "category": "Beverages",
        "price": 70,
        "is_veg": true,
        "description": "Lemonade with a dash of rock salt and spices.",
        "ingredients": ["Water", "Lemon", "Sugar", "Black Salt"],
        "nutrition": { "calories": 100, "protein": 0, "carbs": 25, "fat": 0 }
      }
    ]
  },
  {
    "id": "R010",
    "name": "Sushi & More",
    "cuisine": "Asian",
    "rating": 4.9,
    "delivery_time": "50-60 min",
    "location": "Khan Market, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?sushi",
    "menu": [
      {
        "id": "1001",
        "name": "Salmon Sushi Roll (4 pcs)",
        "category": "Main Course",
        "price": 550,
        "is_veg": false,
        "description": "Fresh salmon rolled with sushi rice and nori.",
        "ingredients": ["Sushi Rice", "Salmon", "Nori Sheet", "Vinegar"],
        "nutrition": { "calories": 220, "protein": 14, "carbs": 35, "fat": 6 }
      },
      {
        "id": "1002",
        "name": "Avocado Maki Roll",
        "category": "Main Course",
        "price": 400,
        "is_veg": true,
        "description": "Simple and creamy avocado sushi roll.",
        "ingredients": ["Sushi Rice", "Avocado", "Nori", "Sesame Seeds"],
        "nutrition": { "calories": 180, "protein": 4, "carbs": 30, "fat": 8 }
      },
      {
        "id": "1003",
        "name": "Prawn Tempura",
        "category": "Starters",
        "price": 480,
        "is_veg": false,
        "description": "Crispy batter-fried prawns.",
        "ingredients": ["Prawns", "Tempura Flour", "Oil", "Soy Dip"],
        "nutrition": { "calories": 300, "protein": 18, "carbs": 20, "fat": 18 }
      },
      {
        "id": "1004",
        "name": "Chicken Gyoza (5 pcs)",
        "category": "Starters",
        "price": 350,
        "is_veg": false,
        "description": "Pan-fried dumplings filled with minced chicken.",
        "ingredients": ["Flour Wrapper", "Chicken", "Cabbage", "Ginger"],
        "nutrition": { "calories": 250, "protein": 15, "carbs": 30, "fat": 8 }
      },
      {
        "id": "1005",
        "name": "Miso Soup",
        "category": "Starters",
        "price": 200,
        "is_veg": true,
        "description": "Traditional Japanese soy bean soup.",
        "ingredients": ["Miso Paste", "Tofu", "Seaweed", "Spring Onion"],
        "nutrition": { "calories": 80, "protein": 6, "carbs": 8, "fat": 3 }
      },
      {
        "id": "1006",
        "name": "Matcha Green Tea",
        "category": "Beverages",
        "price": 150,
        "is_veg": true,
        "description": "Authentic Japanese powdered green tea.",
        "ingredients": ["Matcha Powder", "Hot Water"],
        "nutrition": { "calories": 10, "protein": 1, "carbs": 0, "fat": 0 }
      },
      {
        "id": "1007",
        "name": "Teriyaki Chicken Bowl",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Rice bowl topped with sweet soy glazed chicken.",
        "ingredients": ["Rice", "Chicken", "Teriyaki Sauce", "Sesame"],
        "nutrition": { "calories": 500, "protein": 28, "carbs": 65, "fat": 12 }
      }
    ]
  },
  {
    "id": "R011",
    "name": "Karim's Delight",
    "cuisine": "Mughlai",
    "rating": 4.8,
    "delivery_time": "45-55 min",
    "location": "Jama Masjid, Old Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?kebab",
    "menu": [
      {
        "id": "1101",
        "name": "Mutton Korma",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Rich mutton curry cooked with brown onions and yogurt.",
        "ingredients": ["Mutton", "Yogurt", "Brown Onion Paste", "Ghee", "Spices"],
        "nutrition": { "calories": 600, "protein": 35, "carbs": 15, "fat": 40 }
      },
      {
        "id": "1102",
        "name": "Chicken Jahangiri",
        "category": "Main Course",
        "price": 420,
        "is_veg": false,
        "description": "Spicy chicken curry with a thick gravy and green chillies.",
        "ingredients": ["Chicken", "Tomato", "Green Chilli", "Ginger", "Cream"],
        "nutrition": { "calories": 550, "protein": 30, "carbs": 18, "fat": 35 }
      },
      {
        "id": "1103",
        "name": "Nihari",
        "category": "Main Course",
        "price": 480,
        "is_veg": false,
        "description": "Slow-cooked meat stew, best eaten with Khamiri Roti.",
        "ingredients": ["Buffalo Meat", "Wheat Flour", "Nihari Masala", "Oil"],
        "nutrition": { "calories": 700, "protein": 40, "carbs": 20, "fat": 45 }
      },
      {
        "id": "1104",
        "name": "Paneer Pasanda",
        "category": "Main Course",
        "price": 350,
        "is_veg": true,
        "description": "Stuffed paneer sandwiches in a rich creamy gravy.",
        "ingredients": ["Paneer", "Cashew Paste", "Raisins", "Cream", "Cardamom"],
        "nutrition": { "calories": 500, "protein": 18, "carbs": 35, "fat": 30 }
      },
      {
        "id": "1105",
        "name": "Sheermal",
        "category": "Breads",
        "price": 60,
        "is_veg": true,
        "description": "Saffron-flavored slightly sweet traditional flatbread.",
        "ingredients": ["Maida", "Milk", "Saffron", "Sugar", "Ghee"],
        "nutrition": { "calories": 280, "protein": 6, "carbs": 45, "fat": 8 }
      },
      {
        "id": "1106",
        "name": "Khamiri Roti",
        "category": "Breads",
        "price": 40,
        "is_veg": true,
        "description": "Thick, fermented tandoori bread.",
        "ingredients": ["Wheat Flour", "Yeast", "Salt", "Water"],
        "nutrition": { "calories": 150, "protein": 5, "carbs": 30, "fat": 1 }
      },
      {
        "id": "1107",
        "name": "Seekh Kebab (4 pcs)",
        "category": "Starters",
        "price": 320,
        "is_veg": false,
        "description": "Minced meat skewers grilled over charcoal.",
        "ingredients": ["Minced Meat", "Onion", "Coriander", "Green Chilli"],
        "nutrition": { "calories": 350, "protein": 28, "carbs": 5, "fat": 22 }
      },
      {
        "id": "1108",
        "name": "Chicken Tikka",
        "category": "Starters",
        "price": 340,
        "is_veg": false,
        "description": "Smoky boneless chicken chunks marinated in red spices.",
        "ingredients": ["Chicken", "Yogurt", "Red Chilli", "Lemon juice"],
        "nutrition": { "calories": 300, "protein": 32, "carbs": 8, "fat": 12 }
      },
      {
        "id": "1109",
        "name": "Shahi Tukda",
        "category": "Dessert",
        "price": 180,
        "is_veg": true,
        "description": "Fried bread soaked in saffron milk and topped with nuts.",
        "ingredients": ["Bread", "Milk", "Saffron", "Sugar", "Almonds"],
        "nutrition": { "calories": 450, "protein": 8, "carbs": 60, "fat": 20 }
      },
      {
        "id": "1110",
        "name": "Rumali Roti",
        "category": "Breads",
        "price": 25,
        "is_veg": true,
        "description": "Paper-thin soft flour bread.",
        "ingredients": ["Maida", "Salt", "Water", "Oil"],
        "nutrition": { "calories": 120, "protein": 3, "carbs": 25, "fat": 2 }
      },
      {
        "id": "1111",
        "name": "Tandoori Fish",
        "category": "Starters",
        "price": 480,
        "is_veg": false,
        "description": "Whole fish marinated in ajwain and spices, roasted.",
        "ingredients": ["Fish", "Ajwain", "Mustard Oil", "Yogurt"],
        "nutrition": { "calories": 350, "protein": 40, "carbs": 5, "fat": 15 }
      },
      {
        "id": "1112",
        "name": "Veg Galouti Kebab",
        "category": "Starters",
        "price": 280,
        "is_veg": true,
        "description": "Melt-in-mouth kebabs made from kidney beans.",
        "ingredients": ["Rajma", "Potato", "Fried Onion", "Spices"],
        "nutrition": { "calories": 250, "protein": 10, "carbs": 30, "fat": 10 }
      },
      {
        "id": "1113",
        "name": "Firni",
        "category": "Dessert",
        "price": 110,
        "is_veg": true,
        "description": "Traditional rice pudding served in earthen pots.",
        "ingredients": ["Rice Paste", "Milk", "Sugar", "Cardamom"],
        "nutrition": { "calories": 220, "protein": 6, "carbs": 38, "fat": 8 }
      },
      {
        "id": "1114",
        "name": "Mohabbat Ka Sharbat",
        "category": "Beverages",
        "price": 90,
        "is_veg": true,
        "description": "Refreshing drink with milk, rose syrup and watermelon.",
        "ingredients": ["Milk", "Rose Syrup", "Watermelon Chunks", "Ice"],
        "nutrition": { "calories": 200, "protein": 5, "carbs": 40, "fat": 4 }
      },
      {
        "id": "1115",
        "name": "Mutton Biryani",
        "category": "Main Course",
        "price": 400,
        "is_veg": false,
        "description": "Delhi style spicy biryani with achari flavor.",
        "ingredients": ["Basmati Rice", "Mutton", "Pickle Spices", "Green Chillies"],
        "nutrition": { "calories": 650, "protein": 30, "carbs": 70, "fat": 25 }
      }
    ]
  },
  {
    "id": "R012",
    "name": "The American Diner",
    "cuisine": "Continental",
    "rating": 4.5,
    "delivery_time": "35-45 min",
    "location": "Vasant Kunj, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?burger,fries",
    "menu": [
      {
        "id": "1201",
        "name": "Mac N Cheese",
        "category": "Main Course",
        "price": 350,
        "is_veg": true,
        "description": "Macaroni pasta baked in a rich cheddar cheese sauce.",
        "ingredients": ["Macaroni", "Cheddar Cheese", "Milk", "Butter", "Breadcrumbs"],
        "nutrition": { "calories": 580, "protein": 20, "carbs": 65, "fat": 28 }
      },
      {
        "id": "1202",
        "name": "Grilled Chicken Breast",
        "category": "Main Course",
        "price": 420,
        "is_veg": false,
        "description": "Served with mashed potatoes and sautéed vegetables.",
        "ingredients": ["Chicken Breast", "Potato", "Butter", "Broccoli", "Carrot"],
        "nutrition": { "calories": 450, "protein": 45, "carbs": 30, "fat": 15 }
      },
      {
        "id": "1203",
        "name": "Club Sandwich",
        "category": "Main Course",
        "price": 280,
        "is_veg": false,
        "description": "Double decker sandwich with chicken, egg, and cheese.",
        "ingredients": ["Bread", "Chicken", "Egg", "Lettuce", "Tomato", "Mayo"],
        "nutrition": { "calories": 500, "protein": 25, "carbs": 45, "fat": 22 }
      },
      {
        "id": "1204",
        "name": "Loaded Nachos",
        "category": "Starters",
        "price": 290,
        "is_veg": true,
        "description": "Tortilla chips topped with cheese sauce, salsa and beans.",
        "ingredients": ["Tortilla Chips", "Cheese Sauce", "Salsa", "Kidney Beans", "Jalapenos"],
        "nutrition": { "calories": 600, "protein": 12, "carbs": 70, "fat": 30 }
      },
      {
        "id": "1205",
        "name": "Fish & Chips",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Batter fried fish fillet served with tartar sauce and fries.",
        "ingredients": ["Fish Fillet", "Flour Batter", "Potato Fries", "Tartar Sauce"],
        "nutrition": { "calories": 700, "protein": 30, "carbs": 60, "fat": 35 }
      },
      {
        "id": "1206",
        "name": "Caesar Salad",
        "category": "Starters",
        "price": 320,
        "is_veg": true,
        "description": "Lettuce tossed in caesar dressing with croutons and parmesan.",
        "ingredients": ["Romaine Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
        "nutrition": { "calories": 250, "protein": 8, "carbs": 20, "fat": 15 }
      },
      {
        "id": "1207",
        "name": "Spaghetti Meatballs",
        "category": "Main Course",
        "price": 410,
        "is_veg": false,
        "description": "Spaghetti pasta with chicken meatballs in marinara sauce.",
        "ingredients": ["Spaghetti", "Minced Chicken", "Tomato Sauce", "Herbs"],
        "nutrition": { "calories": 520, "protein": 28, "carbs": 65, "fat": 14 }
      },
      {
        "id": "1208",
        "name": "Mozzarella Sticks",
        "category": "Starters",
        "price": 260,
        "is_veg": true,
        "description": "Deep fried cheese sticks served with marinara dip.",
        "ingredients": ["Mozzarella Cheese", "Breadcrumbs", "Herbs", "Oil"],
        "nutrition": { "calories": 350, "protein": 15, "carbs": 25, "fat": 20 }
      },
      {
        "id": "1209",
        "name": "BBQ Chicken Wings",
        "category": "Starters",
        "price": 340,
        "is_veg": false,
        "description": "Wings tossed in smoky hickory barbeque sauce.",
        "ingredients": ["Chicken Wings", "BBQ Sauce", "Honey", "Smoked Paprika"],
        "nutrition": { "calories": 420, "protein": 25, "carbs": 20, "fat": 24 }
      },
      {
        "id": "1210",
        "name": "Apple Pie",
        "category": "Dessert",
        "price": 220,
        "is_veg": true,
        "description": "Warm pie crust filled with cinnamon spiced apples.",
        "ingredients": ["Flour", "Butter", "Apple", "Cinnamon", "Sugar"],
        "nutrition": { "calories": 380, "protein": 4, "carbs": 55, "fat": 16 }
      },
      {
        "id": "1211",
        "name": "Chocolate Milkshake",
        "category": "Beverages",
        "price": 190,
        "is_veg": true,
        "description": "Thick shake made with chocolate ice cream.",
        "ingredients": ["Milk", "Chocolate Ice Cream", "Cocoa Syrup"],
        "nutrition": { "calories": 450, "protein": 10, "carbs": 60, "fat": 18 }
      },
      {
        "id": "1212",
        "name": "Mushroom Risotto",
        "category": "Main Course",
        "price": 390,
        "is_veg": true,
        "description": "Creamy Italian rice cooked with wild mushrooms.",
        "ingredients": ["Arborio Rice", "Mushrooms", "Parmesan", "White Wine", "Butter"],
        "nutrition": { "calories": 480, "protein": 12, "carbs": 65, "fat": 18 }
      },
      {
        "id": "1213",
        "name": "Garlic Bread",
        "category": "Starters",
        "price": 150,
        "is_veg": true,
        "description": "Toasted baguette slices with garlic butter.",
        "ingredients": ["Baguette", "Butter", "Garlic", "Parsley"],
        "nutrition": { "calories": 220, "protein": 5, "carbs": 30, "fat": 9 }
      },
      {
        "id": "1214",
        "name": "Veggie Burger",
        "category": "Main Course",
        "price": 240,
        "is_veg": true,
        "description": "Bean and vegetable patty with lettuce and tomato.",
        "ingredients": ["Bun", "Bean Patty", "Lettuce", "Tomato", "Mayo"],
        "nutrition": { "calories": 380, "protein": 12, "carbs": 50, "fat": 14 }
      },
      {
        "id": "1215",
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 120,
        "is_veg": true,
        "description": "Chilled tea with lemon and peach flavor.",
        "ingredients": ["Tea", "Sugar", "Peach Syrup", "Lemon", "Ice"],
        "nutrition": { "calories": 120, "protein": 0, "carbs": 30, "fat": 0 }
      }
    ]
  },
  {
    "id": "R013",
    "name": "Thai Basil Kitchen",
    "cuisine": "Asian",
    "rating": 4.6,
    "delivery_time": "40-50 min",
    "location": "GK 2, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?thai,food",
    "menu": [
      {
        "id": "1301",
        "name": "Thai Green Curry (Chicken)",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Spicy coconut milk curry with thai eggplant and basil.",
        "ingredients": ["Chicken", "Coconut Milk", "Green Curry Paste", "Basil", "Bamboo Shoots"],
        "nutrition": { "calories": 500, "protein": 25, "carbs": 15, "fat": 35 }
      },
      {
        "id": "1302",
        "name": "Pad Thai Veg",
        "category": "Main Course",
        "price": 380,
        "is_veg": true,
        "description": "Stir-fried rice noodles with peanuts and bean sprouts.",
        "ingredients": ["Rice Noodles", "Tofu", "Peanuts", "Bean Sprouts", "Tamarind"],
        "nutrition": { "calories": 450, "protein": 12, "carbs": 65, "fat": 15 }
      },
      {
        "id": "1303",
        "name": "Chicken Satay",
        "category": "Starters",
        "price": 320,
        "is_veg": false,
        "description": "Grilled chicken skewers served with peanut sauce.",
        "ingredients": ["Chicken", "Lemongrass", "Peanut Sauce", "Turmeric"],
        "nutrition": { "calories": 280, "protein": 30, "carbs": 8, "fat": 14 }
      },
      {
        "id": "1304",
        "name": "Tom Yum Soup",
        "category": "Starters",
        "price": 220,
        "is_veg": false,
        "description": "Hot and sour soup with prawns and galangal.",
        "ingredients": ["Prawns", "Lemongrass", "Galangal", "Chilli", "Lime Leaves"],
        "nutrition": { "calories": 150, "protein": 10, "carbs": 12, "fat": 5 }
      },
      {
        "id": "1305",
        "name": "Som Tum (Papaya Salad)",
        "category": "Starters",
        "price": 250,
        "is_veg": true,
        "description": "Spicy raw papaya salad with crushed peanuts.",
        "ingredients": ["Raw Papaya", "Peanuts", "Chilli", "Lime Juice", "Palm Sugar"],
        "nutrition": { "calories": 180, "protein": 4, "carbs": 25, "fat": 6 }
      },
      {
        "id": "1306",
        "name": "Basil Chicken (Kra Pao)",
        "category": "Main Course",
        "price": 400,
        "is_veg": false,
        "description": "Minced chicken stir-fried with holy basil and chilli.",
        "ingredients": ["Minced Chicken", "Basil", "Chilli", "Soy Sauce", "Garlic"],
        "nutrition": { "calories": 350, "protein": 28, "carbs": 10, "fat": 20 }
      },
      {
        "id": "1307",
        "name": "Jasmine Rice",
        "category": "Main Course",
        "price": 150,
        "is_veg": true,
        "description": "Steamed aromatic sticky rice.",
        "ingredients": ["Jasmine Rice", "Water"],
        "nutrition": { "calories": 280, "protein": 4, "carbs": 60, "fat": 1 }
      },
      {
        "id": "1308",
        "name": "Red Curry (Veg)",
        "category": "Main Course",
        "price": 420,
        "is_veg": true,
        "description": "Rich coconut curry with red chillies and vegetables.",
        "ingredients": ["Coconut Milk", "Red Curry Paste", "Broccoli", "Baby Corn", "Tofu"],
        "nutrition": { "calories": 450, "protein": 10, "carbs": 20, "fat": 35 }
      },
      {
        "id": "1309",
        "name": "Spring Rolls",
        "category": "Starters",
        "price": 200,
        "is_veg": true,
        "description": "Crispy rolls filled with glass noodles and veggies.",
        "ingredients": ["Flour Wrapper", "Glass Noodles", "Cabbage", "Carrot"],
        "nutrition": { "calories": 220, "protein": 3, "carbs": 30, "fat": 10 }
      },
      {
        "id": "1310",
        "name": "Mango Sticky Rice",
        "category": "Dessert",
        "price": 280,
        "is_veg": true,
        "description": "Sweet sticky rice served with ripe mango slices.",
        "ingredients": ["Sticky Rice", "Coconut Milk", "Mango", "Sugar"],
        "nutrition": { "calories": 400, "protein": 5, "carbs": 75, "fat": 10 }
      },
      {
        "id": "1311",
        "name": "Thai Iced Tea",
        "category": "Beverages",
        "price": 160,
        "is_veg": true,
        "description": "Orange tea blend with condensed milk.",
        "ingredients": ["Thai Tea Mix", "Condensed Milk", "Sugar", "Ice"],
        "nutrition": { "calories": 250, "protein": 4, "carbs": 45, "fat": 6 }
      },
      {
        "id": "1312",
        "name": "Coconut Water",
        "category": "Beverages",
        "price": 90,
        "is_veg": true,
        "description": "Fresh tender coconut water.",
        "ingredients": ["Coconut Water"],
        "nutrition": { "calories": 40, "protein": 1, "carbs": 9, "fat": 0 }
      },
      {
        "id": "1313",
        "name": "Dimsum Basket (6 pcs)",
        "category": "Starters",
        "price": 350,
        "is_veg": false,
        "description": "Assorted steamed dumplings (Chicken & Prawn).",
        "ingredients": ["Flour", "Chicken", "Prawn", "Sesame Oil"],
        "nutrition": { "calories": 300, "protein": 20, "carbs": 35, "fat": 8 }
      },
      {
        "id": "1314",
        "name": "Tofu Steak",
        "category": "Main Course",
        "price": 380,
        "is_veg": true,
        "description": "Grilled tofu slab with soy ginger glaze.",
        "ingredients": ["Firm Tofu", "Ginger", "Soy Sauce", "Spring Onion"],
        "nutrition": { "calories": 250, "protein": 18, "carbs": 15, "fat": 12 }
      },
      {
        "id": "1315",
        "name": "Banana Fritters",
        "category": "Dessert",
        "price": 180,
        "is_veg": true,
        "description": "Fried banana coated in batter and honey.",
        "ingredients": ["Banana", "Flour Batter", "Honey", "Sesame Seeds"],
        "nutrition": { "calories": 320, "protein": 2, "carbs": 50, "fat": 12 }
      }
    ]
  },
  {
    "id": "R014",
    "name": "Frozen Delights",
    "cuisine": "Desserts",
    "rating": 4.7,
    "delivery_time": "15-25 min",
    "location": "Defence Colony, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?icecream",
    "menu": [
      {
        "id": "1401",
        "name": "Belgian Chocolate Scoop",
        "category": "Dessert",
        "price": 150,
        "is_veg": true,
        "description": "Rich dark chocolate ice cream made with Belgian cocoa.",
        "ingredients": ["Milk", "Cream", "Cocoa Solids", "Sugar"],
        "nutrition": { "calories": 280, "protein": 5, "carbs": 30, "fat": 18 }
      },
      {
        "id": "1402",
        "name": "Vanilla Bean",
        "category": "Dessert",
        "price": 120,
        "is_veg": true,
        "description": "Classic vanilla speckled with real bean pods.",
        "ingredients": ["Milk", "Cream", "Vanilla Bean", "Sugar"],
        "nutrition": { "calories": 220, "protein": 4, "carbs": 25, "fat": 12 }
      },
      {
        "id": "1403",
        "name": "Hot Chocolate Fudge Sundae",
        "category": "Dessert",
        "price": 250,
        "is_veg": true,
        "description": "Vanilla ice cream topped with hot fudge sauce and nuts.",
        "ingredients": ["Vanilla Ice Cream", "Fudge Sauce", "Cashews", "Waffle Cone"],
        "nutrition": { "calories": 450, "protein": 8, "carbs": 55, "fat": 22 }
      },
      {
        "id": "1404",
        "name": "Strawberry Cheesecake Scoop",
        "category": "Dessert",
        "price": 180,
        "is_veg": true,
        "description": "Cream cheese ice cream with strawberry swirls.",
        "ingredients": ["Cream Cheese", "Strawberry Jam", "Milk", "Graham Cracker"],
        "nutrition": { "calories": 300, "protein": 6, "carbs": 35, "fat": 16 }
      },
      {
        "id": "1405",
        "name": "Nutella Waffle",
        "category": "Dessert",
        "price": 220,
        "is_veg": true,
        "description": "Freshly baked waffle slathered with Nutella.",
        "ingredients": ["Flour Batter", "Nutella", "Butter", "Icing Sugar"],
        "nutrition": { "calories": 500, "protein": 8, "carbs": 60, "fat": 25 }
      },
      {
        "id": "1406",
        "name": "Mango Sorbet (Vegan)",
        "category": "Dessert",
        "price": 160,
        "is_veg": true,
        "description": "Dairy-free frozen dessert made with Alphonso mangoes.",
        "ingredients": ["Mango Pulp", "Water", "Sugar", "Lime Juice"],
        "nutrition": { "calories": 180, "protein": 1, "carbs": 45, "fat": 0 }
      },
      {
        "id": "1407",
        "name": "Brownie Blaster",
        "category": "Dessert",
        "price": 280,
        "is_veg": false,
        "description": "Warm brownie served with chocolate ice cream.",
        "ingredients": ["Brownie", "Egg", "Chocolate Ice Cream", "Chocolate Sauce"],
        "nutrition": { "calories": 550, "protein": 10, "carbs": 65, "fat": 28 }
      },
      {
        "id": "1408",
        "name": "Cookie Dough Shake",
        "category": "Beverages",
        "price": 210,
        "is_veg": true,
        "description": "Thick shake blended with chocolate chip cookies.",
        "ingredients": ["Milk", "Cookie Dough", "Vanilla Ice Cream"],
        "nutrition": { "calories": 480, "protein": 12, "carbs": 58, "fat": 20 }
      },
      {
        "id": "1409",
        "name": "Mint Chocolate Chip",
        "category": "Dessert",
        "price": 150,
        "is_veg": true,
        "description": "Refreshing mint ice cream with dark chocolate chips.",
        "ingredients": ["Milk", "Mint Extract", "Chocolate Chips", "Sugar"],
        "nutrition": { "calories": 260, "protein": 5, "carbs": 28, "fat": 14 }
      },
      {
        "id": "1410",
        "name": "Banana Split",
        "category": "Dessert",
        "price": 320,
        "is_veg": true,
        "description": "Three scoops served between split banana and syrups.",
        "ingredients": ["Banana", "Ice Cream", "Strawberry Syrup", "Nuts", "Cherry"],
        "nutrition": { "calories": 600, "protein": 9, "carbs": 80, "fat": 25 }
      },
      {
        "id": "1411",
        "name": "Coffee Walnut",
        "category": "Dessert",
        "price": 160,
        "is_veg": true,
        "description": "Coffee infused ice cream with crunchy walnuts.",
        "ingredients": ["Coffee", "Walnuts", "Cream", "Milk"],
        "nutrition": { "calories": 290, "protein": 6, "carbs": 25, "fat": 18 }
      },
      {
        "id": "1412",
        "name": "Tutti Frutti",
        "category": "Dessert",
        "price": 130,
        "is_veg": true,
        "description": "Classic fruit flavoured ice cream with candied fruits.",
        "ingredients": ["Milk", "Candied Papaya", "Sugar", "Fruit Essence"],
        "nutrition": { "calories": 240, "protein": 4, "carbs": 35, "fat": 10 }
      },
      {
        "id": "1413",
        "name": "Caramel Popcorn Shake",
        "category": "Beverages",
        "price": 230,
        "is_veg": true,
        "description": "Salted caramel shake topped with popcorn.",
        "ingredients": ["Caramel Sauce", "Popcorn", "Milk", "Ice Cream"],
        "nutrition": { "calories": 420, "protein": 8, "carbs": 55, "fat": 18 }
      },
      {
        "id": "1414",
        "name": "Sugar-Free Almond",
        "category": "Dessert",
        "price": 190,
        "is_veg": true,
        "description": "Roasted almond ice cream sweetened with stevia.",
        "ingredients": ["Almond Milk", "Stevia", "Roasted Almonds", "Cream"],
        "nutrition": { "calories": 180, "protein": 6, "carbs": 12, "fat": 14 }
      },
      {
        "id": "1415",
        "name": "Red Velvet Waffle",
        "category": "Dessert",
        "price": 240,
        "is_veg": true,
        "description": "Red velvet batter waffle with white chocolate.",
        "ingredients": ["Flour", "Cocoa", "White Chocolate", "Butter"],
        "nutrition": { "calories": 520, "protein": 7, "carbs": 62, "fat": 26 }
      }
    ]
  },
  {
    "id": "R015",
    "name": "Casa Mexicana",
    "cuisine": "Mexican",
    "rating": 4.3,
    "delivery_time": "40-50 min",
    "location": "DLF Cyber City, Delhi NCR",
    "image_url": "https://source.unsplash.com/random/500x300/?tacos",
    "menu": [
      {
        "id": "1501",
        "name": "Grilled Chicken Tacos (2 pcs)",
        "category": "Main Course",
        "price": 280,
        "is_veg": false,
        "description": "Soft tortillas filled with spiced chicken and pico de gallo.",
        "ingredients": ["Corn Tortilla", "Chicken", "Tomato", "Onion", "Cilantro"],
        "nutrition": { "calories": 350, "protein": 22, "carbs": 30, "fat": 12 }
      },
      {
        "id": "1502",
        "name": "Veggie Burrito Bowl",
        "category": "Main Course",
        "price": 320,
        "is_veg": true,
        "description": "Rice, beans, salsa, corn and guacamole in a bowl.",
        "ingredients": ["Mexican Rice", "Black Beans", "Corn", "Avocado", "Salsa"],
        "nutrition": { "calories": 450, "protein": 12, "carbs": 65, "fat": 18 }
      },
      {
        "id": "1503",
        "name": "Nachos Grande",
        "category": "Starters",
        "price": 350,
        "is_veg": true,
        "description": "Heap of chips loaded with cheese, jalapenos and sour cream.",
        "ingredients": ["Tortilla Chips", "Cheese Sauce", "Jalapenos", "Sour Cream", "Beans"],
        "nutrition": { "calories": 600, "protein": 14, "carbs": 70, "fat": 32 }
      },
      {
        "id": "1504",
        "name": "Chicken Quesadilla",
        "category": "Main Course",
        "price": 380,
        "is_veg": false,
        "description": "Grilled tortilla stuffed with cheese and fajita chicken.",
        "ingredients": ["Flour Tortilla", "Cheddar Cheese", "Chicken", "Peppers"],
        "nutrition": { "calories": 520, "protein": 35, "carbs": 45, "fat": 24 }
      },
      {
        "id": "1505",
        "name": "Churros with Chocolate",
        "category": "Dessert",
        "price": 220,
        "is_veg": false,
        "description": "Fried dough sticks dusted with cinnamon sugar.",
        "ingredients": ["Flour", "Butter", "Egg", "Sugar", "Cinnamon", "Chocolate Dip"],
        "nutrition": { "calories": 400, "protein": 6, "carbs": 55, "fat": 20 }
      },
      {
        "id": "1506",
        "name": "Guacamole & Chips",
        "category": "Starters",
        "price": 250,
        "is_veg": true,
        "description": "Freshly smashed avocado dip with crispy chips.",
        "ingredients": ["Avocado", "Onion", "Lime", "Coriander", "Chips"],
        "nutrition": { "calories": 320, "protein": 4, "carbs": 35, "fat": 22 }
      },
      {
        "id": "1507",
        "name": "Lamb Enchiladas",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Rolled tortillas with lamb filling covered in chili sauce.",
        "ingredients": ["Tortilla", "Minced Lamb", "Enchilada Sauce", "Cheese"],
        "nutrition": { "calories": 650, "protein": 32, "carbs": 50, "fat": 35 }
      },
      {
        "id": "1508",
        "name": "Mexican Corn (Elote)",
        "category": "Starters",
        "price": 180,
        "is_veg": true,
        "description": "Corn on the cob slathered with mayo, cheese and spice.",
        "ingredients": ["Corn", "Mayonnaise", "Cotija Cheese", "Chilli Powder"],
        "nutrition": { "calories": 250, "protein": 5, "carbs": 28, "fat": 14 }
      },
      {
        "id": "1509",
        "name": "Fish Tacos",
        "category": "Main Course",
        "price": 340,
        "is_veg": false,
        "description": "Batter fried fish in soft shell tacos with slaw.",
        "ingredients": ["Fish Fillet", "Cabbage Slaw", "Chipotle Mayo", "Tortilla"],
        "nutrition": { "calories": 400, "protein": 24, "carbs": 35, "fat": 18 }
      },
      {
        "id": "1510",
        "name": "Horchata",
        "category": "Beverages",
        "price": 150,
        "is_veg": true,
        "description": "Traditional rice milk beverage with cinnamon.",
        "ingredients": ["Rice", "Milk", "Cinnamon", "Sugar", "Almonds"],
        "nutrition": { "calories": 180, "protein": 4, "carbs": 35, "fat": 5 }
      },
      {
        "id": "1511",
        "name": "Spicy Bean Tacos",
        "category": "Main Course",
        "price": 260,
        "is_veg": true,
        "description": "Crispy shells filled with refried beans.",
        "ingredients": ["Taco Shell", "Refried Beans", "Lettuce", "Cheese"],
        "nutrition": { "calories": 300, "protein": 10, "carbs": 40, "fat": 12 }
      },
      {
        "id": "1512",
        "name": "Salsa Dip",
        "category": "Starters",
        "price": 100,
        "is_veg": true,
        "description": "Roasted tomato and chilli dip.",
        "ingredients": ["Tomato", "Onion", "Jalapeno", "Garlic"],
        "nutrition": { "calories": 50, "protein": 1, "carbs": 10, "fat": 0 }
      },
      {
        "id": "1513",
        "name": "Tres Leches Cake",
        "category": "Dessert",
        "price": 280,
        "is_veg": false,
        "description": "Sponge cake soaked in three kinds of milk.",
        "ingredients": ["Flour", "Condensed Milk", "Evaporated Milk", "Cream", "Egg"],
        "nutrition": { "calories": 450, "protein": 8, "carbs": 55, "fat": 20 }
      },
      {
        "id": "1514",
        "name": "Chicken Fajita Sizzler",
        "category": "Main Course",
        "price": 480,
        "is_veg": false,
        "description": "Sizzling platter of chicken strips and peppers.",
        "ingredients": ["Chicken Strips", "Bell Peppers", "Onion", "Fajita Seasoning"],
        "nutrition": { "calories": 400, "protein": 35, "carbs": 15, "fat": 20 }
      },
      {
        "id": "1515",
        "name": "Virgin Margarita",
        "category": "Beverages",
        "price": 180,
        "is_veg": true,
        "description": "Lime and salt mocktail.",
        "ingredients": ["Lime Juice", "Sugar Syrup", "Soda", "Salt Rim"],
        "nutrition": { "calories": 120, "protein": 0, "carbs": 30, "fat": 0 }
      }
    ]
  },
  {
    "id": "R016",
    "name": "Bangla Food House",
    "cuisine": "Bengali",
    "rating": 4.5,
    "delivery_time": "45-55 min",
    "location": "CR Park, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?curry,fish",
    "menu": [
      {
        "id": "1601",
        "name": "Kosha Mangsho",
        "category": "Main Course",
        "price": 480,
        "is_veg": false,
        "description": "Spicy slow-cooked mutton curry with thick gravy.",
        "ingredients": ["Mutton", "Potato", "Mustard Oil", "Onion", "Garlic"],
        "nutrition": { "calories": 600, "protein": 35, "carbs": 15, "fat": 40 }
      },
      {
        "id": "1602",
        "name": "Macher Jhol (Rohu)",
        "category": "Main Course",
        "price": 350,
        "is_veg": false,
        "description": "Traditional light fish curry with potato and cauliflower.",
        "ingredients": ["Rohu Fish", "Potato", "Cauliflower", "Cumin", "Mustard Oil"],
        "nutrition": { "calories": 350, "protein": 30, "carbs": 10, "fat": 15 }
      },
      {
        "id": "1603",
        "name": "Luchi & Alur Dom",
        "category": "Main Course",
        "price": 220,
        "is_veg": true,
        "description": "Deep fried puffed bread with spicy potato curry.",
        "ingredients": ["Maida", "Potato", "Tomato", "Spices", "Oil"],
        "nutrition": { "calories": 550, "protein": 8, "carbs": 70, "fat": 25 }
      },
      {
        "id": "1604",
        "name": "Kolkata Chicken Biryani",
        "category": "Main Course",
        "price": 380,
        "is_veg": false,
        "description": "Aromatic rice with chicken and the signature potato.",
        "ingredients": ["Basmati Rice", "Chicken", "Potato", "Egg", "Ghee"],
        "nutrition": { "calories": 650, "protein": 28, "carbs": 80, "fat": 22 }
      },
      {
        "id": "1605",
        "name": "Fish Fry (2 pcs)",
        "category": "Starters",
        "price": 280,
        "is_veg": false,
        "description": "Bhetki fish fillets breaded and deep fried.",
        "ingredients": ["Bhetki Fish", "Breadcrumbs", "Egg", "Mustard Paste"],
        "nutrition": { "calories": 400, "protein": 25, "carbs": 30, "fat": 20 }
      },
      {
        "id": "1606",
        "name": "Rosogolla (2 pcs)",
        "category": "Dessert",
        "price": 80,
        "is_veg": true,
        "description": "Spongy cottage cheese balls in sugar syrup.",
        "ingredients": ["Chhena (Cottage Cheese)", "Sugar Syrup", "Semolina"],
        "nutrition": { "calories": 250, "protein": 6, "carbs": 50, "fat": 4 }
      },
      {
        "id": "1607",
        "name": "Mishti Doi",
        "category": "Dessert",
        "price": 90,
        "is_veg": true,
        "description": "Fermented sweet yogurt set in earthen pots.",
        "ingredients": ["Milk", "Jaggery (Gur)", "Yogurt Culture"],
        "nutrition": { "calories": 220, "protein": 8, "carbs": 35, "fat": 8 }
      },
      {
        "id": "1608",
        "name": "Begun Bhaja",
        "category": "Starters",
        "price": 120,
        "is_veg": true,
        "description": "Thick eggplant slices fried in mustard oil.",
        "ingredients": ["Eggplant", "Turmeric", "Salt", "Mustard Oil"],
        "nutrition": { "calories": 200, "protein": 2, "carbs": 15, "fat": 14 }
      },
      {
        "id": "1609",
        "name": "Cholar Dal",
        "category": "Main Course",
        "price": 180,
        "is_veg": true,
        "description": "Bengal gram lentils cooked with coconut bits.",
        "ingredients": ["Chana Dal", "Coconut", "Ghee", "Raisins"],
        "nutrition": { "calories": 300, "protein": 12, "carbs": 40, "fat": 10 }
      },
      {
        "id": "1610",
        "name": "Prawn Malai Curry",
        "category": "Main Course",
        "price": 550,
        "is_veg": false,
        "description": "Prawns cooked in a creamy coconut milk gravy.",
        "ingredients": ["Tiger Prawns", "Coconut Milk", "Mustard", "Green Chilli"],
        "nutrition": { "calories": 500, "protein": 24, "carbs": 12, "fat": 35 }
      },
      {
        "id": "1611",
        "name": "Vegetable Chop",
        "category": "Starters",
        "price": 150,
        "is_veg": true,
        "description": "Beetroot and peanut croquettes.",
        "ingredients": ["Beetroot", "Carrot", "Peanuts", "Breadcrumbs"],
        "nutrition": { "calories": 250, "protein": 5, "carbs": 35, "fat": 10 }
      },
      {
        "id": "1612",
        "name": "Shukto",
        "category": "Main Course",
        "price": 240,
        "is_veg": true,
        "description": "Traditional bitter-sweet mixed vegetable stew.",
        "ingredients": ["Bitter Gourd", "Raw Banana", "Drumsticks", "Milk"],
        "nutrition": { "calories": 180, "protein": 6, "carbs": 25, "fat": 6 }
      },
      {
        "id": "1613",
        "name": "Mutton Chop",
        "category": "Starters",
        "price": 200,
        "is_veg": false,
        "description": "Minced mutton filling in a breaded casing.",
        "ingredients": ["Minced Mutton", "Potato", "Breadcrumbs", "Spices"],
        "nutrition": { "calories": 350, "protein": 18, "carbs": 30, "fat": 18 }
      },
      {
        "id": "1614",
        "name": "Aam Pora Sharbat",
        "category": "Beverages",
        "price": 100,
        "is_veg": true,
        "description": "Roasted raw mango drink.",
        "ingredients": ["Raw Mango", "Sugar", "Cumin", "Mint"],
        "nutrition": { "calories": 120, "protein": 0, "carbs": 30, "fat": 0 }
      },
      {
        "id": "1615",
        "name": "Sondesh",
        "category": "Dessert",
        "price": 100,
        "is_veg": true,
        "description": "Dry sweet made of cottage cheese and sugar.",
        "ingredients": ["Chhena", "Sugar", "Pistachio"],
        "nutrition": { "calories": 150, "protein": 5, "carbs": 25, "fat": 5 }
      }
    ]
  },
  {
    "id": "R017",
    "name": "The Olive Branch",
    "cuisine": "Lebanese",
    "rating": 4.6,
    "delivery_time": "35-45 min",
    "location": "DLF Cyber Hub, Gurgaon/Delhi NCR",
    "image_url": "https://source.unsplash.com/random/500x300/?hummus,pita",
    "menu": [
      {
        "id": "1701",
        "name": "Classic Hummus & Pita",
        "category": "Starters",
        "price": 250,
        "is_veg": true,
        "description": "Creamy chickpea dip served with warm pita bread.",
        "ingredients": ["Chickpeas", "Tahini", "Olive Oil", "Garlic", "Lemon"],
        "nutrition": { "calories": 400, "protein": 12, "carbs": 45, "fat": 18 }
      },
      {
        "id": "1702",
        "name": "Chicken Shawarma Wrap",
        "category": "Main Course",
        "price": 320,
        "is_veg": false,
        "description": "Roasted chicken shavings with garlic toum and pickles.",
        "ingredients": ["Pita", "Rotisserie Chicken", "Garlic Sauce", "Pickled Cucumber"],
        "nutrition": { "calories": 550, "protein": 35, "carbs": 40, "fat": 25 }
      },
      {
        "id": "1703",
        "name": "Falafel Platter (6 pcs)",
        "category": "Starters",
        "price": 280,
        "is_veg": true,
        "description": "Crispy fried chickpea balls with tahini dip.",
        "ingredients": ["Chickpeas", "Parsley", "Coriander", "Spices", "Oil"],
        "nutrition": { "calories": 380, "protein": 14, "carbs": 30, "fat": 20 }
      },
      {
        "id": "1704",
        "name": "Lamb Gyro",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Greek style wrap with roasted lamb and tzatziki.",
        "ingredients": ["Lamb", "Flatbread", "Yogurt", "Cucumber", "Tomato"],
        "nutrition": { "calories": 600, "protein": 30, "carbs": 45, "fat": 30 }
      },
      {
        "id": "1705",
        "name": "Tabbouleh Salad",
        "category": "Starters",
        "price": 290,
        "is_veg": true,
        "description": "Fresh parsley salad with bulgur wheat and tomatoes.",
        "ingredients": ["Parsley", "Bulgur", "Tomato", "Lemon Vinaigrette", "Onion"],
        "nutrition": { "calories": 200, "protein": 5, "carbs": 15, "fat": 12 }
      },
      {
        "id": "1706",
        "name": "Baba Ganoush",
        "category": "Starters",
        "price": 260,
        "is_veg": true,
        "description": "Smoky roasted eggplant dip with olive oil.",
        "ingredients": ["Eggplant", "Tahini", "Garlic", "Pomegranate Seeds"],
        "nutrition": { "calories": 180, "protein": 4, "carbs": 12, "fat": 14 }
      },
      {
        "id": "1707",
        "name": "Non-Veg Mezze Platter",
        "category": "Main Course",
        "price": 650,
        "is_veg": false,
        "description": "Assortment of hummus, kebab, pita, dips and salad.",
        "ingredients": ["Chicken Shish Taouk", "Lamb Kebab", "Hummus", "Pita", "Salad"],
        "nutrition": { "calories": 850, "protein": 55, "carbs": 60, "fat": 40 }
      },
      {
        "id": "1708",
        "name": "Grilled Fish with Lemon Butter",
        "category": "Main Course",
        "price": 520,
        "is_veg": false,
        "description": "Sole fish fillet grilled with Mediterranean herbs.",
        "ingredients": ["Sole Fish", "Butter", "Lemon", "Oregano", "Asparagus"],
        "nutrition": { "calories": 420, "protein": 38, "carbs": 5, "fat": 25 }
      },
      {
        "id": "1709",
        "name": "Baklava (2 pcs)",
        "category": "Dessert",
        "price": 220,
        "is_veg": true,
        "description": "Layered filo pastry filled with chopped nuts and honey.",
        "ingredients": ["Filo Pastry", "Walnuts", "Pistachio", "Honey", "Butter"],
        "nutrition": { "calories": 350, "protein": 6, "carbs": 40, "fat": 20 }
      },
      {
        "id": "1710",
        "name": "Mint Lemonade",
        "category": "Beverages",
        "price": 150,
        "is_veg": true,
        "description": "Frozen slushy lemonade with fresh mint leaves.",
        "ingredients": ["Lemon Juice", "Fresh Mint", "Sugar", "Ice"],
        "nutrition": { "calories": 140, "protein": 0, "carbs": 35, "fat": 0 }
      },
      {
        "id": "1711",
        "name": "Fattoush Salad",
        "category": "Starters",
        "price": 280,
        "is_veg": true,
        "description": "Mixed greens with fried pita chips and sumac.",
        "ingredients": ["Lettuce", "Radish", "Fried Pita", "Sumac Spice", "Cucumber"],
        "nutrition": { "calories": 250, "protein": 4, "carbs": 30, "fat": 12 }
      },
      {
        "id": "1712",
        "name": "Cottage Cheese Shawarma",
        "category": "Main Course",
        "price": 290,
        "is_veg": true,
        "description": "Paneer cubes marinated in spices wrapped in pita.",
        "ingredients": ["Paneer", "Yogurt Marinade", "Pickles", "Garlic Mayo"],
        "nutrition": { "calories": 480, "protein": 20, "carbs": 45, "fat": 22 }
      },
      {
        "id": "1713",
        "name": "Turkish Coffee",
        "category": "Beverages",
        "price": 180,
        "is_veg": true,
        "description": "Unfiltered, finely ground coffee.",
        "ingredients": ["Coffee Powder", "Water", "Sugar"],
        "nutrition": { "calories": 20, "protein": 0, "carbs": 5, "fat": 0 }
      },
      {
        "id": "1714",
        "name": "Lamb Kibbeh (4 pcs)",
        "category": "Starters",
        "price": 380,
        "is_veg": false,
        "description": "Fried bulgur croquettes stuffed with minced meat.",
        "ingredients": ["Bulgur", "Minced Lamb", "Onion", "Pine Nuts", "Spices"],
        "nutrition": { "calories": 420, "protein": 25, "carbs": 25, "fat": 22 }
      },
      {
        "id": "1715",
        "name": "Kunafa",
        "category": "Dessert",
        "price": 300,
        "is_veg": true,
        "description": "Semolina dough pastry with cheese and sugar syrup.",
        "ingredients": ["Semolina", "Mozzarella Cheese", "Sugar Syrup", "Rose Water"],
        "nutrition": { "calories": 450, "protein": 10, "carbs": 50, "fat": 25 }
      }
    ]
  },
  {
    "id": "R018",
    "name": "Seoul Soul",
    "cuisine": "Korean",
    "rating": 4.8,
    "delivery_time": "40-50 min",
    "location": "Safdarjung Enclave, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?koreanfood",
    "menu": [
      {
        "id": "1801",
        "name": "Bibimbap (Chicken)",
        "category": "Main Course",
        "price": 450,
        "is_veg": false,
        "description": "Mixed rice bowl with veggies, egg, meat and gochujang.",
        "ingredients": ["Sticky Rice", "Chicken", "Spinach", "Fried Egg", "Gochujang Paste"],
        "nutrition": { "calories": 550, "protein": 30, "carbs": 65, "fat": 18 }
      },
      {
        "id": "1802",
        "name": "Korean Fried Chicken (6 pcs)",
        "category": "Starters",
        "price": 420,
        "is_veg": false,
        "description": "Double fried wings glazed in sweet and spicy sauce.",
        "ingredients": ["Chicken Wings", "Corn Starch", "Gochujang", "Honey", "Sesame"],
        "nutrition": { "calories": 600, "protein": 35, "carbs": 30, "fat": 35 }
      },
      {
        "id": "1803",
        "name": "Tteokbokki",
        "category": "Main Course",
        "price": 350,
        "is_veg": false,
        "description": "Chewy rice cakes and fish cakes in spicy sauce.",
        "ingredients": ["Rice Cakes", "Fish Cakes", "Gochugaru", "Spring Onion"],
        "nutrition": { "calories": 400, "protein": 12, "carbs": 75, "fat": 5 }
      },
      {
        "id": "1804",
        "name": "Kimchi Jjigae",
        "category": "Main Course",
        "price": 380,
        "is_veg": false,
        "description": "Spicy stew made with fermented kimchi and pork.",
        "ingredients": ["Kimchi", "Pork Belly", "Tofu", "Chilli Paste", "Onion"],
        "nutrition": { "calories": 450, "protein": 25, "carbs": 15, "fat": 30 }
      },
      {
        "id": "1805",
        "name": "Gimbap (Veg)",
        "category": "Starters",
        "price": 250,
        "is_veg": true,
        "description": "Seaweed rice rolls filled with pickled vegetables.",
        "ingredients": ["Nori Sheet", "Rice", "Pickled Radish", "Carrot", "Spinach"],
        "nutrition": { "calories": 300, "protein": 6, "carbs": 55, "fat": 4 }
      },
      {
        "id": "1806",
        "name": "Japchae",
        "category": "Main Course",
        "price": 320,
        "is_veg": true,
        "description": "Stir-fried sweet potato glass noodles.",
        "ingredients": ["Glass Noodles", "Mushrooms", "Spinach", "Soy Sauce", "Sesame Oil"],
        "nutrition": { "calories": 350, "protein": 5, "carbs": 60, "fat": 10 }
      },
      {
        "id": "1807",
        "name": "Korean Corn Dog",
        "category": "Starters",
        "price": 200,
        "is_veg": false,
        "description": "Mozzarella and sausage stick coated in batter and sugar.",
        "ingredients": ["Sausage", "Mozzarella", "Batter", "Sugar", "Panko"],
        "nutrition": { "calories": 450, "protein": 18, "carbs": 40, "fat": 25 }
      },
      {
        "id": "1808",
        "name": "Shin Ramyun (Egg & Cheese)",
        "category": "Main Course",
        "price": 220,
        "is_veg": false,
        "description": "Spicy instant noodles upgraded with egg and cheese slice.",
        "ingredients": ["Noodles", "Soup Base", "Egg", "Cheese Slice", "Scallions"],
        "nutrition": { "calories": 500, "protein": 15, "carbs": 65, "fat": 20 }
      },
      {
        "id": "1809",
        "name": "Bulgogi Beef",
        "category": "Main Course",
        "price": 550,
        "is_veg": false,
        "description": "Thinly sliced grilled beef marinated in soy and pear.",
        "ingredients": ["Beef Slices", "Soy Sauce", "Pear Puree", "Garlic", "Onion"],
        "nutrition": { "calories": 520, "protein": 40, "carbs": 15, "fat": 32 }
      },
      {
        "id": "1810",
        "name": "Kimchi Fried Rice",
        "category": "Main Course",
        "price": 300,
        "is_veg": true,
        "description": "Rice stir-fried with sour kimchi.",
        "ingredients": ["Rice", "Kimchi", "Sesame Oil", "Seaweed"],
        "nutrition": { "calories": 400, "protein": 8, "carbs": 65, "fat": 10 }
      },
      {
        "id": "1811",
        "name": "Mandu (Dumplings)",
        "category": "Starters",
        "price": 280,
        "is_veg": false,
        "description": "Pan-fried dumplings filled with chicken and glass noodles.",
        "ingredients": ["Flour Wrapper", "Chicken", "Glass Noodles", "Chives"],
        "nutrition": { "calories": 250, "protein": 12, "carbs": 30, "fat": 8 }
      },
      {
        "id": "1812",
        "name": "Boba Milk Tea",
        "category": "Beverages",
        "price": 210,
        "is_veg": true,
        "description": "Brown sugar milk tea with tapioca pearls.",
        "ingredients": ["Milk", "Tea", "Tapioca Pearls", "Brown Sugar"],
        "nutrition": { "calories": 350, "protein": 4, "carbs": 60, "fat": 8 }
      },
      {
        "id": "1813",
        "name": "Egg Roll (Gyeran-mari)",
        "category": "Starters",
        "price": 180,
        "is_veg": false,
        "description": "Rolled omelette with chopped carrots and onions.",
        "ingredients": ["Eggs", "Carrot", "Spring Onion", "Salt"],
        "nutrition": { "calories": 200, "protein": 14, "carbs": 2, "fat": 15 }
      },
      {
        "id": "1814",
        "name": "Haemul Pajeon",
        "category": "Starters",
        "price": 350,
        "is_veg": false,
        "description": "Crispy seafood and scallion pancake.",
        "ingredients": ["Flour Batter", "Shrimp", "Squid", "Spring Onion"],
        "nutrition": { "calories": 400, "protein": 20, "carbs": 45, "fat": 18 }
      },
      {
        "id": "1815",
        "name": "Iced Americano",
        "category": "Beverages",
        "price": 150,
        "is_veg": true,
        "description": "Espresso shots poured over ice and water.",
        "ingredients": ["Espresso", "Water", "Ice"],
        "nutrition": { "calories": 5, "protein": 0, "carbs": 1, "fat": 0 }
      }
    ]
  },
  {
    "id": "R019",
    "name": "The Himalayan Yeti",
    "cuisine": "Tibetan",
    "rating": 4.5,
    "delivery_time": "30-40 min",
    "location": "Majnu-ka-tilla, New Delhi",
    "image_url": "https://source.unsplash.com/random/500x300/?momos",
    "menu": [
      {
        "id": "1901",
        "name": "Chicken Steamed Momos (8 pcs)",
        "category": "Starters",
        "price": 180,
        "is_veg": false,
        "description": "Juicy dumplings filled with minced chicken and onion.",
        "ingredients": ["Flour", "Minced Chicken", "Onion", "Ginger", "Soy"],
        "nutrition": { "calories": 320, "protein": 20, "carbs": 40, "fat": 8 }
      },
      {
        "id": "1902",
        "name": "Veg Thukpa",
        "category": "Main Course",
        "price": 160,
        "is_veg": true,
        "description": "Hearty noodle soup with mixed vegetables.",
        "ingredients": ["Noodles", "Vegetable Broth", "Carrot", "Cabbage", "Spinach"],
        "nutrition": { "calories": 250, "protein": 8, "carbs": 45, "fat": 5 }
      },
      {
        "id": "1903",
        "name": "Chicken Fried Momos",
        "category": "Starters",
        "price": 200,
        "is_veg": false,
        "description": "Crispy deep-fried dumplings served with red chutney.",
        "ingredients": ["Flour", "Chicken", "Oil", "Spicy Dip"],
        "nutrition": { "calories": 450, "protein": 20, "carbs": 45, "fat": 22 }
      },
      {
        "id": "1904",
        "name": "Chilli Pork Dry",
        "category": "Main Course",
        "price": 320,
        "is_veg": false,
        "description": "Pork belly slices tossed with peppers and onions.",
        "ingredients": ["Pork", "Capsicum", "Onion", "Green Chilli", "Soy Sauce"],
        "nutrition": { "calories": 550, "protein": 25, "carbs": 15, "fat": 45 }
      },
      {
        "id": "1905",
        "name": "Tingmo",
        "category": "Breads",
        "price": 60,
        "is_veg": true,
        "description": "Fluffy, steamed twisted bun.",
        "ingredients": ["Flour", "Yeast", "Water"],
        "nutrition": { "calories": 150, "protein": 4, "carbs": 30, "fat": 1 }
      },
      {
        "id": "1906",
        "name": "Chicken Thenthuk",
        "category": "Main Course",
        "price": 190,
        "is_veg": false,
        "description": "Hand-pulled flat noodle soup with chicken.",
        "ingredients": ["Wheat Dough", "Chicken Broth", "Chicken Chunks", "Radish"],
        "nutrition": { "calories": 300, "protein": 22, "carbs": 40, "fat": 8 }
      },
      {
        "id": "1907",
        "name": "Shapta",
        "category": "Main Course",
        "price": 300,
        "is_veg": false,
        "description": "Stir-fried buffalo meat with ginger and chilli.",
        "ingredients": ["Buff Meat", "Ginger", "Garlic", "Red Chilli"],
        "nutrition": { "calories": 400, "protein": 35, "carbs": 10, "fat": 25 }
      },
      {
        "id": "1908",
        "name": "Butter Tea",
        "category": "Beverages",
        "price": 80,
        "is_veg": true,
        "description": "Salted tea churned with butter.",
        "ingredients": ["Tea Leaves", "Butter", "Salt", "Milk"],
        "nutrition": { "calories": 180, "protein": 4, "carbs": 10, "fat": 14 }
      },
      {
        "id": "1909",
        "name": "Veg Kothey Momos",
        "category": "Starters",
        "price": 190,
        "is_veg": true,
        "description": "Pan-fried momos, crispy on bottom, steamed on top.",
        "ingredients": ["Flour", "Cabbage", "Carrot", "Oil"],
        "nutrition": { "calories": 280, "protein": 6, "carbs": 45, "fat": 10 }
      },
      {
        "id": "1910",
        "name": "Fruit Beer (Non-Alcoholic)",
        "category": "Beverages",
        "price": 100,
        "is_veg": true,
        "description": "Fizzy fruit flavoured drink popular in MKT.",
        "ingredients": ["Carbonated Water", "Fruit Essence", "Sugar"],
        "nutrition": { "calories": 140, "protein": 0, "carbs": 35, "fat": 0 }
      },
      {
        "id": "1911",
        "name": "Chicken Chowmein",
        "category": "Main Course",
        "price": 180,
        "is_veg": false,
        "description": "Tibetan style stir-fried noodles.",
        "ingredients": ["Noodles", "Chicken", "Soy Sauce", "Vinegar", "Cabbage"],
        "nutrition": { "calories": 450, "protein": 20, "carbs": 60, "fat": 15 }
      },
      {
        "id": "1912",
        "name": "Mutton Sekuwa",
        "category": "Starters",
        "price": 350,
        "is_veg": false,
        "description": "Traditional Nepali style grilled mutton.",
        "ingredients": ["Mutton", "Mustard Oil", "Spices", "Lemon"],
        "nutrition": { "calories": 380, "protein": 30, "carbs": 5, "fat": 28 }
      },
      {
        "id": "1913",
        "name": "Wai Wai Sadeko",
        "category": "Starters",
        "price": 120,
        "is_veg": true,
        "description": "Spicy dry noodle salad with onions and lemon.",
        "ingredients": ["Wai Wai Noodles", "Onion", "Tomato", "Green Chilli", "Lemon"],
        "nutrition": { "calories": 300, "protein": 6, "carbs": 40, "fat": 14 }
      },
      {
        "id": "1914",
        "name": "Laphing (Dry)",
        "category": "Starters",
        "price": 100,
        "is_veg": true,
        "description": "Cold jelly noodles with spicy soy garlic sauce.",
        "ingredients": ["Starch Jelly", "Soy Sauce", "Garlic Paste", "Chilli Oil"],
        "nutrition": { "calories": 150, "protein": 1, "carbs": 30, "fat": 5 }
      },
      {
        "id": "1915",
        "name": "Honey Chilli Potato",
        "category": "Starters",
        "price": 160,
        "is_veg": true,
        "description": "Fried potato fingers tossed in honey sesame sauce.",
        "ingredients": ["Potato", "Honey", "Sesame", "Chilli Sauce"],
        "nutrition": { "calories": 350, "protein": 4, "carbs": 60, "fat": 12 }
      }
    ]
  }
]

export default restaurants;