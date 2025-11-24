// src/data/restaurants.js
const restaurants = [
  {
    "id": "R001",
    "name": "Punjabi Tadka House",
    "cuisine": "North Indian",
    "rating": 4.6,
    "delivery_time": "35-45 min",
    "location": "Connaught Place, New Delhi",
    "email": "punjabitadka@tastemate.com",
    "image_url": "data:image/jpeg;base64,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",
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
    "email": "goldenwok@tastemate.com",
    "image_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D",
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
    "email": "sliceofitaly@tastemate.com",
    "image_url": "data:image/jpeg;base64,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",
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
    "email": "madrascafe@tastemate.com",
    "image_url": "data:image/jpeg;base64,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",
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
    "email": "burgerjunction@tastemate.com",
    "image_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFhUXFyAbGBgYGR0eGxkfGiAgHx4aGh0bHSggGx0lHR0fIjEhJSkrLjAuGh8zODMtNygtLisBCgoKDg0OGxAQGyslICUtLy0tLS8tLS0vLS0tLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALsBDgMBIgACEQEDEQH/xAAbAAACAgMBAAAAAAAAAAAAAAAEBQMGAAIHAf/EAEkQAAIBAgQDBQQFCQUHBAMAAAECEQMhAAQSMQVBUQYTImFxMoGRoSNCscHRFDNSYnKSstLhFlOi8PEHFSRjgoOTQ3OzwiU0w//EABkBAAMBAQEAAAAAAAAAAAAAAAECAwAEBf/EAC8RAAICAQIDBwMEAwEAAAAAAAABAhEDEiExQVETImGBkaHhMtHwBBRCUiNxscH/2gAMAwEAAhEDEQA/AOJg43Vsa4ycFmRIpFrfLG9ug+AxtRylRkLrTYqN2AMW3xAX+HTChG3DxY1tVM6fB3bHS7Aj6vhiOUnyHlgGsk6iosNxYwOXqIHLEIreU+U4kNZZlVKnyNt5jbaI6Y1GbIyfT90fjhv2cqIXKNALRHKYmR6wfkcJiemNqTlSGUwRcHBAW7JUik0WuoNpnadxceGJJiL88R9oKOms4kprRSxK3nmAADAgAk2thz2Zq0sw1Jj4RrhxJOkjkPECAeUdee2Pe1GWTuzmGhpc01ZXgaTeDaTp2ubHY45pUpiyW5z3ibMShcknRz3gM0fLAWGPHKkspiPBEehYYXY6I8ArgZjMZjMEJmMxmMxjGYzGYzGMZjMZjMYxmMxmMxjGYly4ufQ/ZiLB3Bo7y/Q/hgN0rMPMrVFPTRNNF1fXYz4WuCSLEdAOc3vhDmU8TGZGoiZBnz36YdPnO8qL3dOBppoLS1rExzYtN+kemFnESbDUSDJ8pmIHp+GJY29QKAsT5aoFloBOw2sesYgxtTeNwG8jP3EHFzHtWoWMk40xmDcllJuRPQfefwxuBjTLZTVBNhy6n+nnh1lst5QBEDy/1nEgprTUPUPtWH+eWA85xIcjfqOfuwrYaC6tQAQMLa+ZVTe56DlgStnmYRYemBcLob4j6kuASMscejKnFhzfeC6pSPqp/mwoq8VcGDTp/ut/NjJtmaSBRlTj05TBVLi/6VOmOhhov1Gr/M4x+KEb0k8iJg+l8HcGwL+S4koZOR78Sjiw/ul+JxvQ4ug3pWJ5NB+y/wAsHcGwLWy0EYiNLDSpm8u0HUy+TL6fozj2mtBjAqif2Xv/AIcCzUDcLzhovq3U2Zeo/Ebj+uLdxjiP5QGrItlRNQAty+kA2mGC3uLxzxV3p0YkVVvtZv5cWmhxuhBFBmYKiKVYidCgyJNiJ5nYxsN45W6tIEkVbOcFrVGECTF4DXlmO8QTBwK/Z6uBJW06bSfF+jYG/lvi4dpMxXpkVqNTVlqwR01hio7shtK7mJEkTIkjcYFzvG6mXcUnXTqcVifEJ2KC6ythfqSfXFVa2ZlwKxU4BWVxTIhzspmT8sRng9QMFtqPKGnadtM7Xw5fjZNanXZ11UyQtuQAKmIAsd/PGud4i0U6xI1NTASNgFJplSQBaFmP1h64zsKrmJW4aYkOhG1tX8uMXhpP109PF/Lg+ohXvqZIlWJ6AxN4N9vtx7mOEFKq03A1OA0LBA1iQDtB5EcsDUxqAhwlv06YHUkgD5YyrwlgJ1ow6gmPsw6yvCaLZerW1gMhCqCsE8yeZbcbffgV8hoyi1gQe8q6CANu7AbUCeZmDbG1M1IU08lJjWs9PF9y4z8jH96nwf8Akw5TIChmctcsKqU36R3wHxjV74xBxnJrSrtQDQtMmC25j0HkBtvhrBQr/JR/eJ/i/lx4ct+up/e/lwz4gxFSpq7u0DTcC+2k7mBzOBjRDeywskkwYEE84sNrnrgg4g/5A3h2h/ZJkBrxYkRvg2lwqpTaKqFdQjaTuOX2dcEvXdVp1SiqsnSQLEhpm+5BmJke7DbiHHqtRtTiIFkKlfMFhuwH1ZnrfnKUpch1EAVBSrq1FmbSA5MSRpuPaEQInzBG+2FnFGZm1sSdXivyJ3sLA7SMXlMtSNAVKI0l4WKiiahdZEdQT4QAb89sUupQ1ksYEnaRb+mExyercRKxbGMjDD8i81+I/HEycHqGCqMQdiBI+WL9ohtApjFjyGnQrDC+rwuovtKR62+3HmSUo4MK4vKlhBBHrgOVhUaD+N5gNTG1jHyxXcOalMMCSjAX9nTpHrcXHqMDfkgUy4YCdvCPmTv7saMqQHHcAAx5GGFRlIAVVW9zqknp5D3YG7rzX94fjhlKwOCGlLjx0Q66m6gx8f6YWZqvrJJEYOGXyhFqjjyaQfkpX548fI0I/wD2B6QW/hXGpWDehZpsT5i/xxv3o0wB63sfOORw5r8P7tUfWYLKNJXkoghhNp5g4Tihy1r79X8uMpJmcWiMxyGPJxvognn6H+mPFA54YU8Jxug2vHnP9ME0UV1h5WLCpBKzaFfpabj53wPmKLJAYRzEGRvEgj0wAhAohp8aSSJ8QHW8mL/biXLZZqbBlekSOXe04PUG+2F6vaPOceE41GOocCy9XuKQ0Uwra9M1FMrOs3JAWD0JBB8xiLilOrVTMNTpElkolQwGpTT1AkmYAMA73wz7O5Kr3S5mkynu4KqxJgVKSAqoJ9mGm3X34zKZCtSoVSjUoKGp4ld4mbLYQQEK6mMRFjvhKYL3KxTqkVskx/NU0QVWglFZBcMdtUR8RhbxnNu9MKQB3BIUTcqzSJG5JM29ce1eOlcuaLUaZ01AWYkyxK20gC3s3nyHLHROP5WnXqUabiUbTIuBYEggrB388K+RWkrOY5ui4qsrsDUY6YWenhAHS0Dn4sT8R79e5eox1lQASJKgEysCTaQevibDTtLkaeWzU0achCXPiMnQwO7u1iAZifTAVfilRmQsqgOnhgk6dTg+NiD0Hsj63LAtlscYaG3x5fJDluH69dR6h1MbQYfUPEw0jfVcCJ32wXS7P1zlUY02Os61YOL6rAFWMXmZjqD1MS8PzVVSwkLNgpjVBg6izaojkZ92LhRzqDh+VOtdQSnI1CfaWbT8owYNSvcnLutbFbzXZrNGrTRaLBwQt3QzHiJ9sxb6oI/ADjWR7lnNVNJeWVZBgA+GCCekX6+/HS81nKQzqP3lPQGbUdawJQgSZ5nFQ45S/KM0KdJwQyqtiCp1M06tMxsuw54dpIXU2uHIrg11KyFaVQadLBCCzECNRlt5U9RfzOCKThRWUghTlyqhoUk99qIADHlzBOLDxum9HOpUOg/RGnpBkbQW8QH6VvQC04Q5fhozVb6QwFpsREASCTY8xM/5GJyarceMXxRHmc/TbLU0NQsVqMXEeLSWt4ZAuOQPQYJ4nmKTVKbCqhjTquI0oiSAZgsTqGn5jmfmez2WXJCuF8TUWYmTuCw9OQ+eIM/2PQLTFJjqdgJYggWJsFGobTtz9MJcIy8/+m70kip8QrFmJ7wlQxKTq8I3EA+zvgRkvc35zh5x/h4V9OrxKsWEjwqeZg7LuROEZImwjF4O1aIyVMkpVtF0MHrE26Riw1OONSUJ3bLG1x92K7l6aGdb6LW8Mz5b29+GXEilTxCoszZBv87fPBZrYFnc81U3Nun44zhxKvqC6oG0gcxiCqgFpBPlON6NULMgNyKmYI9xB3HIjbBW3AD8RsazaHTu41ax7a2JJ5Ty+7A2ccv7SgXn21wE2cc7kfur+GJMuS5gkREmwH2DAdm2Mp5aWACknyYH3kgWHrjw5Fufh98/ZbFh4RkJSqxRpUApA3MnyvywKHYe3RYmYvIEAAW2+3AU1qoLi9NibTaIHrF8M+zuSDuzONa0xOg3BmYHpIj3zywBlKLu+kQLSSbBQOZOH3ZXjncF0ZtIYDu3NxTdTqB2MBjY+s+Y0k+CDFpbstNPg+cOVOYDrpBA06EI9AI9Plir9q+BCmyuBBcNqWfZZTeDBmZj1UnnAf1OO5nue7KzT3m3d7e1qB0kb88VrjHE1qBaSBCqAyVX6x5KTeB15kncAHHNjU1dnRLS6PMhRpOApOljYzEHzBn5YHrZNQxWb8gRE35X+Uz0nEVFC3hAWT1Yj3bxgOvlqpcjQ2o7CCSRyjri8XZGaSGFHhafWeD1K29Jm3vwRVyaFAgqHQkkAw0E+1pNoB30iffvjfM6Vplqk6l2kCTOwN5+IsOYwlrViZYERyAAGk+YP2gnAjqfM0qQwq8NQD2/8I/nwTwfgtOrVFPXOoHTBCy1rSSbxNrE/IicIy1Wo5Q1RS8JILKTqMjwiBM3n3HEdLOV1YSzMoPKPFHmRMG2HSYmx0TvszQpNllD6ICsqUmMwqqIciDKqt1MHcb4redzVUggVK1KiUFMjwAWm0tUkSG9+L1k+IiroonMVQxANOoGKLVm4BgmW5X3M/WnXUe29LUyKKlTMuoIPepWATbwrq9oG/iBgwDgye2wEtxRW7NHumrayU1X1abwQsghmX60XINjbAqUC1tbMZ2FVS0jnEyIOH2TydDuO9qtVVlLDQrP4trimSWPtXI6HzwrGlQ4Z3UEtpQU6oJB9ksSQpmwNpsffBSZWjTK8KpVEaoHYwYPiBJtMmJ52xYsx2YrNWWm1QF1DFW7xgBGgmCtP9YfDCDgNUajTYxqXcBxEcoNvh1xLneJ5emVFJKzEWZDVqqR4RdT0B+IbpjOxlSC6nZ76bu2MktBIqsRMST7ImwwFl+E02qmgrMhEEyTpGxB+YxpwZ6Vau+unURCN9blpiJd9oBIuesXnDXJ0sklKvIrMyhe7K6yp2J1Mhi3I/hhJuUeoY1JipOHUC9Wk+aNM0gTLizlTsnj9qdhbEq8EZFp1lzLLIDJYAiRa+uAffz8sa8I4QuZzbKEZqRJJYh5i8CTeSYufPG/arMNUdadOk7U6YABKudREyYER0m+LJd22xG3qpAtbLZuudRNWqRaQ6tE+avbE9Dg2YSmGR6oJkFFJBABabq8EXJj9bC/LUaShu+y9RRA8S643FiNIPz5c7Yd0splwqVP+I7whvoxUYVAJaGjSXgkATAEt8Zyb/F8jIVZynW06XarpjTDEAQOX5zbE1I5isAfym6mVDVLz1ASSNz6DEmYyGoMTSqUFuWqO1SIjnqQBmuBpkEz0MiPsxUyvf6fGFKm9pc+9hp5n3e4vNOrFi1dEwyleqQKzqoggPEyTYhjEbTflhHnOGCkSHaGBjTAneJ3646vTz+WGUaj3R1AiWIuBe0iOnl8sUHthxBWqKECghfECvlFyWYzuf8Aqm2IYcjcq4FskUoldTLoSB3gHm1o+eIlRZAkyTyg7+erB2W0gANEwRAibxG5wTTyyswciNOmxIAMeu/njr1UctWaNwKBJqL88Ls3RVSYcNz8O2/XE+ZoOWOowvPxCAPSYxENI1aTt9YXJGpRN7c9hG2Cv9mBR7vlhrwyrfSqDUAfFuZtsDZfttgFaZNyb/E4Z5JqjvquzBdPn8R78ZsB0fgPZ7XVRGYgatybsORjf9Iz1+GJuLcDp0apQVE89Ss0kc4UGNziv5biVZfpGbS59od4L9WHQm9jtOB+Icbao2ot/i5489xamdqewi4jwnMUQFZZFQyAmozGxjSJ3ERPLywnroVMEEHoRB+Bx03tVxta35Kiqymimm5Bn2bj4YX5j6Sn4wGtzEiLdfXHSsu9HNHG9NvZnOWS+JKDEbDFs45wekqO4TSQDEEgTpnbb5YrKoBsxgi/kemKKakgU4sNQypJUkn1Mf0wVk6RkGRHkD94OIMjSJBgEH3xiwZXKBVnTqJ3t9/PEqKWLM5kO9WAQpDMbne5FoX7cbcOyBRdBKRckwCT8QcOKOS8O9iTIItv0FpxLVo+AwgAE3/02w1uqBtdiipUS+po8ot67AjHkIwlSfiPnN8MKiKlGpmHDfRtAjmzKdMHcXXfzHnIdSqtQAhF1TMrAJnvD9WxFxeBtz3xo0BtmuWq1EJ8KlbxNx6gzP2Yf5TiIzQFLMVClUAhKoCy3PQxYE+hG/PzXZHLl1BcTKg3sNuZ/wBMa5mmKYLmAi79PQSL41hoZVgaDB0bMNpDALUWkv1SLkVPPcTywJxA1AKhTMZlvFPgNPuwTukzIKgfAjFSznHarMdHgB95PrMjbEScdrBVUlWVdgVEXmdvU/HBeK+CQqn4ssVA1CQWfMN4oghCDJiLYh4rlixgay0mQVpiN40mJjbn8cecPrJWGoILG940nz6jz/0wTmaak6iA3nYg/EHE/p2ofd8yXs7S7jvah1KQgA1lNDFm9kkQ0mJAG+k4hyBdBH06io30oVaTWtAXUCbSRHlztjamNIKD68FhblIE2mL4jp5O5lQIHhIieWx678sbVvYNJauzaaKNUCtURqiTq7umWUKdJ9nSB7W84QvXrAQtauZkaVNMGNJaQDMmwEAzcnlcCpme6UuzEcrWLeUAwdvlhA/GqmsOsLGwiYkEb77Hyw+lTXBbAtx58S0jNtScE1+8LINQdl8B8O+kTtOMQ0U0rXetIUEIqoHfbcrqIFzcgbH0xUaXEqymzHzG4/p7jiz8LzvfLqkCLNqJsQDYeRtz5es5wUN6RlJy5h/Es7UzAC6V7tQ3d0qQ8KwCZIi76d2PnETGAxTAXVYNMrMD06GfdiWnTlwWix5fdNvhjSoYJgX5zc+ggkDEm74lEqJvy6oVAJmeij7RthbxMAU7ifELmJ+PPB2YqQBB0xeGvbnbTt8MV/iPF1eVC6hMkyQLdJk40I29gylS3Jc7w1nMqVWPd85+zDXK20EhSWI5zG0RP3DFUrcRqMfbKjkFMADpbGlHOVFMq7D3yPgbYu8cmtyKnFPYP4rl2eqAiksVmBfmZOIDw2oiVGdSo0gX82X8MR5nM96VJFwsHpMk2+OJMsv0db0X+IYZWlQGk3ZtlqJbSFBYmBCgm5sB7zh1k+zlapAKhAVJlyNh5LJ+MYn4Rm27tSdNJVRAC1i5RvC6yV1KNRkDfTGH3COKiqwGl7UmuUKr9UmNXnPXC6tzaBdnuxiU6DO9RmNrKAouR1nCdez1Hq/xH8uL72jqf8Ix/Z/iGKbRrnCym0GMUW7jfAKa5enmRVl2bSU6XP8AL8/jtwjs5WzNEGkBEQZtcX3iNvPFazleav8AnrjoXAapXhjMpIIc3H/ttiGGGqVHRllpiVfieR72aIAZm+oCNREQYWdXI8uWKweDaagpqCrfowdX2T88dJztc0e6zCAd6opIrG8CrUZWEbbHCXP8SNDizOgUsqA3EiWQEz8Tizg4LYjqUnuKsjwkgGAQY9fjhlleGPckDfob42ynFM1XptWp0aJWSWJYi9ibT1Ix7xHjGay6oatGlFRdSwzG3ne2H0NLcTtI3SDq3C1WoBSbwwCZk3YAsL9GJEeWB87kPC51AwpsIAFjynCHNds6qbUqZuQd+Wnz/W+WMbtJVqHSVSCSNmt1Ilt74Wg2kG5uolB4YJUBXUQ6gqpZgqg3mdzbywNmRSqhXFCkniBDUwymC9Y7aoiwEEbAD18yr9/mdTllcU7aFXSAvkWBmYN592DaPCnlQKoZQ+m9McqlUDZr2E78wMPFSFbiR5XLxSQyY0iR56RseWIk4E2aBoIpMjXEiSFO88xJFsPctwEmnTPfgAqpI7sxsDfx3xPkcnXo1C6VEJCR+bkQwDGBrjfnjLFKxnONFMq9hWQgGnWkbxRZgd/PC3NdjWRZY1VEwC2XKgk8paoBsDjpmb4rm1omoTSsJg0VP34pHFO1uZzFLS4paVYEQkXIHMEfpm2FmpxfH2QIyj0/6J+FcLejVsSVIIJ8AjptUJnl78NWABBmfLmPtAFsb5ahUakzgosTYK0WLTvU/VHxxElegRpZ6mqYMUwQWI2nvJuZAt0xJy1MqlpRYeI9n3NWjQpsD3tPUEIhlKjUZYzIgn3jYYkynAHy1Ra1emCiEFSr7MDMsLSLbbbWwH2k4rmKWf1UQCaaBSWXUFGxm4Fw/Pe2Nl7Q5prVzTNNYfwqBdfFcyY2I2540mlJKwK2gXtb2WZneqYSgHKiwADHTeARA1A2+7CnK9l8uQP+JpSN5H2+IjFz4mamZqVMvTqKKBRasaAxk29qQR1j8cVbtTwp8qaQUozVX0eJSBe02bqcVcMj+l0vIRSguK3FuY7KUALZtTH6Kg+728ecK4atJjocvMe0gWN+YZuvlgqnwbO+KPycARP5yPFqjYT9U4gbL5pERz3Gmoyqtqli9gTYW959DjaJ1TZtcLtFofslmlMQvOQKgk8vrcsC5ns1mRLdyvhBJOunEKJJFwdr+uN+NcY4pl9Jq1MsdTBRpTm8EG6CBe+Eub7U8QCEs9Aq1iBTEw9v0RibxOxlkRDnKBqoafeACLTJiL6RabxGFWV4KqSazIVIiAzKQSRB/Nmcbfl1bUNQpxI2DfpBbX3k4O4xaizARBB+Bw3ejsHuy3PafDsqoE7zuHM/OjiA8Hysx9MZgSKiRf1pTguvwnOJTNUmhpGrbVPhOk8uuIqaVkzKUq3dklQ4KTsWi8x0ONUlvYLi9qEvEqFOmVWmribnWwbqIEIv3494ekpWH6g/jGCOPr9Kn7H3nG3CV8Ff9gfxrhr7pq3LRwPhzGlTcBUUIpJ0RJpmQ2uYBJaDIvp5YY8BzC1amkOjMtOpIV1ax0x7JOA8jl6D0suzBV0r4/DqZoqNER4gWAIkX+FmHZh2/KGXRU0d3U0u6lZus2aIgj4nEott7jNJBfaDLTlXH7P8S4qFHKHF+4+n/CP/ANP8S4qVJvLBnxBEUVXl55QR7xMjHTuA0v8A8U3nUb/44xz7s3w8Vg1SrIpxqWTAgySReBIEE7/LHR+BlfyB1A0jWSBMxKwRPkcUwKp14CZJOUPMXdo1inTH/Myw/wAbH7sVTtA//wCSqnog/gXFx7Y+Hukgn6ah741HSP1ufS2+FHHOE0++rZkmpqY6dNl+tSpc1JnxE+7zxXLshIbyM7Igjh9Ugfpc+mnGn+0YHRlrD8yOfl6Yk4fWajlWo06Tspr1U6tAOgNZYAJUGT15wcR9q6z5vSaVLWtGnphSSWKzqiwJA8Owm8b7CWWDjxJaJKXAoBQtTZulV/8A+WGeVp3B/Wb7FxLk+HuMuQyMGarWMFSDCrQ5EbX38sWPL9lqwBbwEKhqEBwTpI9rzGEduWxTkKqFRk1mkpNcUzoIBb9IlSu0H9KbQfPDLs8a6FRVpVDpZFACGfbM7/rO/P6rdMHZXhjUq7FitqcWIM6zXWwkT1PTe+GXZ7N1sxmWp6aaaWLSZMlagYiA0i9Vhf8ARHXFoR6itjrI0wMvSZoAFJSSbQAoucJF7WZSWM1CLbUnvAAtIxcMjwpmpKne0SAgECmWtEeL6XywvzPZ3LgMWGXUSASaAtNi06rdb/dh56v40COn+RXOKcaoVqD06a1SzL4fo2H3WxRaPZzMinHdtJIsFabBJ+rH1Tzx1HP8Ayq0GRamWZgoQTTUOW2WW1Wdj5X5Y5ZSZ8uxIhK1NonVJBAQGDqIN9Q9zeeOPN2l7tenydEOz5J+vwWGllkUPSDKT44UEarozKSs6hJI+I5YqWZoMrkaWQ96DLCNN7TNpnkcXDNZuMpSzAdRUavVVqkgEgKxF5+fniv53J/lFaoAachabamN21UwSRF2JN/ffriEE9RSTTQxzbRRzDISXrVSSxkaw41CwJGkqBAJ58tsUjhVdodIJn2Yk6iCo0wTB8J6TYY6LS4OzUM3NMqEqoASDDCirrqUnl4VW3MYqPBqaUcw9QhtFNoMDxc9rgTIG58+Vylpck+Y93TXL7Fo7GZxaEGorsDS0goCbBrAyRBAEe7zwd2uX8sOXairDuqodg4iQCDCxN7c4xF2YfKNmFKCnoqmG71Kf0ckmBbSuw3nfDrtdwLL1DlhQfLsVrq1TSKXgQG7ME06lHMHfpi+JzcXUlx6fJCejVw9/gVpxZ6bsRTqCVA8LDkWPI+eFWdz1SpQy9EUqs0qlNyTcRTMmL79MWhOCZfvWY5rKhNKqD+TrpJ1OCI1bzAnnI6YHbhGWCUB+U5RmmNIpoCvgYFmOqSF3Mxtin+Rr6l6fJP/ABp/S/X4E/bnMitQy1RdjXUHUTqBBWzSLH42IOKrxzLlKRQlTpZQSrSPaGxj/MYv3bzJoKNPu69CsVrKQlNVWLiWhGMwBPu54ovaNKj0GZx4mKzYi5b8CMDJetWaNUaf7vYoznQAWUIxcCysWeQY+tby0n1wVmeHrVRl72kk/wDMpcvI1BhbwSoq1XEDWEzGo+WkgDb3434830Di+/3+VsRyRlqST9i+Nx0vYtmf4jSNLuh3ezT/AMTRN3uTAJ+teMV/iVcPmUrAoAlNUK94pJ0sTMi3uxauI5VmylHwnV+SLqtzEEj1t9mK9xwaBw8kEfRmRsbCjI/phnGaX1ewsZQ/r7iDi9I1GDhkGlYjUOpP34c8M7LkZY1mNNmYSqEnbrtE22wrdnqU6hRWbx0gdI1RHe2sDHX3jFydicrTmmzKAeR1Le5NrDa+GhFtOzOS1KjfgHAtWWXQkVXGrVIK6gzaDGoGwG3r1w67O8KzVJwcxpKrTqDVqklnuTAUAbHGvY2syLRIANHu3gzfwsfQG5jbmu94s1fi9B6ZZXG5S36RUsFtNyOWIpuhpJWV3jY/4Wp08P8AEuKklPzxaeIVQ2TqRf2f4hisldIGogAiRff/AENsCbGgh3w/s/TpkinUmiSurUfE2nSGWlpXxAoCItDSLyYsdDiOimAe7pUjsikLUN7RqESTvJnHJs1xyvlHKlCvJSS6yIEizXgmCLYgXtlWZgAlJiT9YT82bHP2P6iW9+ZbtcK2o6d2lMLTJZPzlNgmqailPZkDwkQDsbztbAPBqzPW11CCtWSTUqGEDLq1BdWiQy6oj63LTipcFSrU1gLDd6hBiFgGpqKzsIi3pOHfAK41DLVTqKoAzUyrBmAO3MSpNyB7O1zjobyKPfdkUoN7DzM8VRENCkXl3CmqpC6TAMACSxiZbbzwFkeNsj9+ohDTRSBcFn0Nq0iSCVaAYNgY3IwuyHDSc3NOu7Irk6AkmYiJAM+umL4e5nhPdBqgo92KVNSsmWXu1Vdi3ILANrAne2JzmpKmOo6XsVrKZmuKy5erUrGmXRppppC6GJ3KyjDoNwQOYIO7UtXFbTSrFqYUWrPqIOkAEqJYmNjuCL4f5rhSioWeoS+q4gQRAE9SLdes9MG0FVZWmqgHot45Ak3jbe5+eAszhtER409znuWGcZvHXJUibJVExIkErAszXIIljaTiy9m+AZjumqUl1Mz+GsrXABEiGClhKyRIki+HlDMN3i6/ZKkkwwX6wkcpt6QLYL/3kVKimAbxq8R3AJg6lmfPaMOv1D5geMrA4dxGjqZqrIjEFopWG4t9KNFieu597p/yYjS7liU7tjcjwwdYuQZi/Lb3wcU7RVChR50vU7seHT7avJMm9oHW533xzStmSCbAeWkAfIYftmzLGdMqV8sSzaXlmSrAWb0+QvcW91/cn47R7ym6ZenUDkz3ncEgkuWY6gCTIbTz2GKMDKtAW0Tttt9+PKOmR4R8MLLIx1iTLNxLJVFyNJWJLpWdmJpEalgQpsNINxPWcB9kcyfpqlR9JhJDDSFjUBc2jYfDrh52PztKlSqswUTUFgI2G8AdSBy38sQf7Rsyhy76IkAL1gO69RzjzxbGrjfUlLZ0bHjCSPpKX7w/DGp4wP06e36W8e7HJmOPaNMMwUsqgn2mnSPMwCY9AcP2Uv7ewvaLodEp8VXvjVFZWIZWRNdgVQiPFa5OHvDqjFzUqJVrF4IijAEAW1oQXUmZJkWEAY5LmMsgdVSqKs7lEYR5AOASfdh/kqlOKqAlWtpZhIXnfn5R1xPJBxdofEozu9qXr4HScyaOjSMm4IJM908k6tQF39meXT4iq16NdWbujXQSYH5LTMAjbVrGoTzN43k7rqXC6pAIrUyDsQjR/wDHjatkqiLqNWmQPIj7acYmpV0GcP8AZ7xQZlmWa2YkmAWytMbfsOfhhpkeA5hHDV6VTMDTBV8uQPIyKZuNx5jB3Bq9OmA7OFYqVGr2SJ90GAIPO/TBb9oaYhZqD9ZKwtykAry3icCWZqW68zLDa2ZUm7P1xUd000tSttRYkzNiXTYmxO3kecGc7P5thp1CpEQppBf4o+w46MvFlkzmMyCOVuRAK/OT5dcSZ3jOW0gVa9S+pVLQA1yLS4mIBjow88OpauAKaKYMhWTLutVqgqqDpmVhbAAhWIXxEDcW9JwnBzVKqs6Sxp+Faihj4uYDs4iVF/LFuznZ3JZgHTVNNib6pUyOXiJQSRvIwj4v2WpZVVq6qzrPPSUe3JkMT7+WNGe/wBxYy7LcLdqBzFU+I1dqY0wEhb6IsAx3/S3vgupk6jZfxZip40NQQzeJFDErcm/hUT5MYucKcr2iVaIpoPCIDKBAEhWsYab6Z8xhrS47ln0amdNKlfY1L7BTdTO5J25405eBoxA+H8SNStVoBu7AI8RB8KAAMFCWDsQJERh8mcoLWJRkSnUSJrRZwZm0NdTvyAGFmR4Zkdb1qebUuynwtuxEm4aGJJwr7ZUgEoszgtJWxIBsCSSbAnTHP2p9JqOuaf8A5xHvTFoYdpq6CnSjMhAbsabKS9l9osNNjqv5WGwxT8/Sp1zFN6tZhPhgEqBHNVWRLRafZm0wFGUpGrUCArrYkSTzAO592GXDx+T1WDmG0xKAtEmYMDnAPux1RilIg5Oi4cQpmpWqMtGrV1VGjQSoC2u1iTNzt78L0yueYwtFaN4BdjPS4qMefMLh9l+0aIWGpXUvqMxJBjVpkeHmcTntfRXSqDWI3dlVha0FGmx8/wAccDWW/pOhPHX1CNOymZqmK9dmkewhkHTfmQo63GG3AezNGmzq+hmHtHUWMGQsoYAN9gfxwLmu1zuAve2BkDX/AFn4nAVPtOwJLSDEAmpJ/iw1TfFA1RXNF3o8Zp5fL94lP6OQtMb6zDbKDKxpJIuTc8jhdxTi9dgwXL6FltdydUagYCkGLc5sQNsV0dqCRM/4xz9W3xM/aybmp5XMz1EhsZxl0Mpx4ll7M5h6zOa+ldHh7xfZAN7kNpF589saUWRmac2UCsURVAEENCtqg3KgCxvfqIQ0+1YC6dcD9GYF/LXiMdp0VdKilHQiBafxPxOA8b6GWWnaYwHHkYAsyalkAmxAV4OsKp0sYJAUERbeAa7nO0yAJ3RYOJAcs0SB7SqI3vdvh0cDtPSJPipIsCSRtYg2VTaY3+7EVbtBQAlXouegSOlyWAEb/DzwyxPjQHlQlzPGqlZqRaqzSUaCqiL8iL2kjAL0AQZ6E74tdPtRS590D6KcZU7WIOVMj/oH3YNS6B1rqWHilGmKQgoo0UweRkROw3xydiQxB3BIN+hx0X/fuW7s01dCHIciXEcz7xHK1sB1u02VEfRHbfVTvG5H9b4E3NyvSaEoxXERcHz9fSVo6gAVDKpPiLT4renzwFxnP1K9CurMzFGpLc+0WOq3pti05XtfTB8AVRHNkJPwUf5OJV7T0pIZKZBjYi3md8PCc1yElpZyo5IqGaojaQLaXQGSYEzJjflOCBRyzg92mZYgE2KECxifD9nKcdIbjtAgkrTXp/qBgP8AtGgmEpeV9/8ADviy/UT/AKk3ji+ZzFZVhBhh6Wn033xcOF51TopPOqoRIAFz4QFjTIvP2Ye/7+UnwrSM9CB/EuD8r2lUEDuhPTWv2lLYnkyzl/AeCjHmU7tNFJu6jSRDSZBgjaAPtwkNe1mHx/HHSMz2wokmaEnb84OXmFviFe1qloAVB01at/dhIylW8Rm49SXsxmgviDpqCNCaJLQCR4gNgx2JAt54D/tg6Zei7hKrPq1yACApIkQNpABMYYJ2nJ2ZSBvy+7AmY7Vge0Y9xP8A9cCm+MQ6o9SxUc7Sr5UVJp/mmJuDpLliAY2N492KRm80C70wVNOkSCrL/eclgzJg2mLC03w8y/aXL925DAvUWHlGJt/0gH0wtHaoq5FMg0wLAll2HoD1A92+M9bfA0ZRS4iPgvGhTemmg9yG21GG1aQVkgz7IncW6DDPtFSRl0UVamNyCQ2qJMTKxby5YYZXtmvOmCf26gxtU/2g8u6A/wC5V/DGbnqtQG7SNVZUcnk6hCuSCCFUg6phTAkKZ+ryIxE2ScvNN4mCqwRIO1yTv5n8Ba6nb2pMKQvkC5+0Y8Xt6/Nh5WP8uH15P6ku51FPBuHZtoqU6RMEhagIgMpIO5B36gi464suS4dna30lbw934QroULAkTELtffax6SA/7ebS0+EyCGs02A8O0RfzwRlu3dMMGLCwMjS5G+1xsRONeS/pN3a4jrhOSc0GV0JqM+xIFhG5B8QMeySR5WnE+WyFQfnMtRQkAwCV+a6gf9cIMx23oMsW1RyRr7fq+uAv7bgDwVGF/wBaB6Sh3+7zwsozb+kKceoqy/As0WgUST01L+ODz2VzZuKBG31l/mwZUSpypD1NVvhY4FqGqJkL7qjc/wDTHS5ZPD0f3IdlDxMbslmmmaOk8rpB9waxwJU7NZ0W7gkebp97Y2q16oJgmd4FRvv92BKnE66/+pVX0cn7DhHPL4e/3GWLH4nrdls2f/QP76fzY1pdmM2DegSNj4k/nGJ8l2vrIfGwqJz8I1DzFr+/frix1OMtAIYQRIICwQbiLfOcRlmzR5L3KRwY3zZUKnBKskBSD+izLaLRv7R5LEkSRInElXgWbMfQwRtDJH8WLFV7QMPrfIX/AMNvnjTJ8YapUCloBmYCyAATuVg/D4YH7jK+CXuN+3guLZWz2fze/cn9+n/NiBeAZz+7Nz+nT/m3xe2r1Kl6dFAv6VQ78rDn8MB5nL1QCYo2PJcdC7St2vR/clpx+P55FcHZ7NNE0/K9RD89ePH7PZnYUvfrp/z4aV3qdKYB6T9wwurVKgF9Ij1wLydV6P7m7OHj+eR7leBZtWU9zMfr0/58bv2bzcEd1sZU60+Htf5jC6tUcWJHxMXxHluKVKJlWKnpup9QbfHCuWXlXo/uFY8fj+eQd/ZzNi4oe4vT+Xjxidns1/ckf9yn/PhuvaNmpqytc72Wx5qRp3m8ztHXEFTtFUt4uV5Av/ht6Xxz/uM3Cl7/AHLr9Nj6sGHB83cmhy/Tpn5B5PpfAo4XmXMClJnkyRtMzqgjzmJtvbDE9o3k+MxeBaR0k6bx6CfLky4JxN6pYvUbQgBYiBPRfZ59eQU9bNHNme1L3A/0+Nb2xGnZnNnajH/cp/z4Lodn82D4qe0Qe8pysdPHiz1HqVBK5dYOxqMZPnF+WFmYoVQ3sUQTyBP8uLrtebXo/uQ0Y/H2+wuqdmsy0kour/3KcER5PY4G/stmptTH/kpz/HgyslUG/d/P8MLcwHkyqfP8Ma8nVenyHRDx/PIYUez2cFxSE8vpKfP/AKvliVuBZpoFWivqKlOSf38VuordF8v8xj2hxitRPhqMvXxHSfnGFbzcmvT5GWPH4/nkO6/ZCvPgVR/3E/mxH/ZbNEQ1NDGx7xJ/ixNT7SVGUEVqgnnqa3UR5HnjSt2kq2+lqbX8bX8/LHP2+e6pej+5b9tj6g1XspmR9VPXvE/mxBV7O5hfaUbWhw0zaPCTtv8APBh7R1ZP0tSLwNbWna/OPnGNslxPMVXFNKtQsx3LsAoEyT5c58uc4ZZs3Ovc37fF1YHS7L1zyTy8aj377YxuyWYP93/5Fxa6dUqSinMV3G7d4VH2wPSZwJm6lbmhA6GqT95xX/P1XoyWjD4lfHZDM/8AL/8AIMansdmf+V/5Bg6q9bcAj/uHliB81WGxqT5VT/NjXn6r0+TaMXR/nkDHslmP0qX/AJB+GI6nZauN2pfv/wBMSvxbMfp1uv507fveeA63Eaz+0ardJcn7TgXn6r88xlDF4/nkXzvpQn9Y/YMLqb6hU8iL+44npz3Z5SxwHw4eCr01D7MdTIIDoLL1B0T7xhdmT4o9be44Z8PEvVv9T4X54ErZOs16NKo3/MCMZ/Ztb139Ocm0ikItldzQKvcwfs8j09MH8I4qEQpUNhdecTuPSb+84JHZTNEE9w+03EGOsG8YJyPYjM1QrAUwr+ye8UhvKVJE+W+DLTKNMolTuwN+KUT9Y/un8MSZDitFGksRaJ0nmR5dJw6X/ZpmulP98/cpxI3+zHNRJaiB1LtA/wAGJRjjT2sZttcgodrsryZoH6jcuW2BT2govUUhiRefCehjcdcQDski0zNTUVaGqUjqpqImCSFMnyJFjiXI8NyKmTmGbw8hzkbQOmHlm6CrD1D8twStmPFSC6QQTJiwN/lhJxnIurMLTPXFoTjYyKWLlWHhmnOoXEghlm4PwOEv5Sc1pdV8VRtIHnq0jfrjnWXJxdUUWKJX8zTMAc4APuGAKtAmJE9cdbq/7OqZUacwQ0XlQRPOLggT64XZn/ZvVG1WmZsJBA9DEx88U7SXQTTDqc2yKmmWBMqdv8/52xK2aTz+GLpmewObXamr/suP/sRhdV7DZwX/ACdvcVP2NhdSk7Y9UqTK/bDngufp0wqtOktqa0zGw8xYfE4yvwKugGqjUEmBKHfptv5YjbhtVfapOPVSPtGMpUzSjaLHX7XZcG5e36v9cZWrhq9ONjJBHPwnFPzGUN5w47PVyxpId6epT6BWj5W92OiM9WxzyhpVk2ebxCObD7RgTjW7Ynz96iedRbf9QwPxx5LYzALM2Po0P6g+zCqswMTzw1z48Cfsj7MJswbD0xktxkw3hHsMDyYj7MEMBO2AuH1JL+oPxH9MEVGOITXfZ0QfdRMIw34QhTTpHjqmB+z/AFN/RRhDTMkDlN8W7s8NVTvj6IOg2t7re7BhGnYuSW1FloUgi6RsB8T1OFucfwyemDKtWFb33xU8/wAWqE6BTAAsJmT8LY6HJRW5zJWEv+aQ/tfxHC+idSvPJvuxovEwEFNlYRNxcXJPqN8b8OIKVD+v/wDUYW0xhezjUR+qftGAmq3wYB9K37J+0YXt7fuwtDov2W/Mkx9ZsLMrmlRHQnxs/hHlAueg8/LG+brMmVqFTBGoj19+KnkqhnUTJNyTvik20rRPHFSe50Lh5y1KvSDaSsFnLbMwUlZ8gbgG32myv21y3KrT+Jxzzsv4q41Xmmxv7sWqtk0/RGJ4UlHvblcu8thhmu1WXcfn6asLqwa6n8OuK8vGaQr/AETIyVj9PRVwNLi4r0iSBykifjyJzGVQKSFExhFVyiGvQQr4SCxHVhzPXFLj0J6ZdS1U+3dKAvfJI+sNmHXyPUY0HbSjUfuu8DCVnWPA0kbmLXwkOTTTOkSWI93TA1fKoC0KL4a01wAk0+Idx3jNaj32XQoFarqARwTMgiDvADARHI3tdF2b4gTWghIqLpAPhAhGUNq95Jne1iYwz7YZdRmkgC+mfOVTA2TyqB6RCgEOsHnapTA+WONKMb2PVnLuwrnx9jzi3H6lRaCvoIWnEFvoyBDAMqmWM/EzbE/Y3NIHpPVYKqOzyBaVJZRA2GqMIcxTHeG2wMfEDB/ZE+x56/sODBJJV1Qn6rZ0ujLmnarKhvz1vQ/hjZu1uXCkNXsZ2Jkg/ZivrTGrbGq0lIMjnjrU/A81w8Sw0+39OxNdbCGnmeo9flgyl25o2nM0wPNhOKXRorAtvg2hRXoMLqj0CovqWWt2uytWz5ilBUq66l8QPI9I3BF/TDCh2yygAVa1GwAs6zA2kkycU+nQW3hGChlEj2RgNx6DaH1LcvamixtVp/vL+OOc8Qz6/wC86jSIZ2WRtJWBf1t78OkyVOfYHwxR+OiK9WLQ5iOUE4m3G1SGUXTscZkfSU//AHV+0YH48bNgkmXpH9dcBcePhb3/AGYoyQLxlrAcgo+zCHN7L+yPsw/4+LnCDPm/uwY8Qk/DNm9334nrNjThI8Dev3DGZjEZb5GWjtE3om+Lp2a9mn6ficU2iNsXLs5snp92GhxEmPlZdSq2xJmdgADc9BJF8SPlKKVNBgvE+QtONeFIDmUnktvK+KurkcRaDEk2G126bYvSqyFu6DM32X0o1VvOB1xVM/RehDbTGodZ646BxKsxzTKSdIQQOXI4rnaimGqwRIhftGOecFB7FYS1CPLCWcjbQPdhbq8Z9MG8MNn/AGV+c4BX2z6YYJ//2Q==",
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
    "email": "royalbiryani@tastemate.com",
    "image_url": "data:image/jpeg;base64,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",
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
    "email": "fitandfresh@tastemate.com",
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTed-OxFsYel1QzPBtGM1v6H-GRy-f-TIwjJw&s",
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
    "email": "sweettooth@tastemate.com",
    "image_url": "data:image/jpeg;base64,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",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrbjbjnKRdEUP_zBGPLWhvLyugJT8Pw7JKEg&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM7uKtBuT69N0RZWKgMXAX1kZG9oBWUmFk0w&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHgwWivilxxH1eAitAAZhuVpA-UV8ldD3VWg&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNXlkHG6oJSEKPi1-cz1clX1ggN6Q54QA3Pw&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxF7TGXMIpkdTcCikF3mOoBIMhmqRQZKk7uQ&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuuzDFMKl-grVBExdtRCYILBSBw9Xr1Lv1UA&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM6qnp4IK9ZXC0Ynm6WGC6WWY8rsYKMaIMwA&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjlZ9jEMAQAQObAHOJ2_PGXJI4za6jKQdorw&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU7nvWCuoZBE-IvyT1aV98tQYqcs3zi9Df9w&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDqIkuk9WzoA0GyMWefIiwvOR8PGgzq1E-Aw&s",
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
    "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxkylHAuzxTi7iraBvb42B8UlDX89-WnT5ig&s",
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