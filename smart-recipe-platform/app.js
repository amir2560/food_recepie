// ============================================
// FlavorForge — Smart Recipe Discovery Platform
// ============================================

// ===== RECIPE DATA =====
const recipesVeg = [
    {
        id: 'v1',
        title: "Wild Mushroom Risotto",
        description: "Luxuriously creamy Arborio rice slowly cooked with a medley of wild mushrooms, white wine, and Parmesan.",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop",
        time: 45,
        servings: 4,
        difficulty: "medium",
        tags: ["vegetarian", "gluten-free"],
        ingredients: [
            "1½ cups Arborio rice",
            "8 oz mixed wild mushrooms (shiitake, oyster, cremini)",
            "4 cups warm vegetable broth",
            "½ cup dry white wine",
            "1 medium onion, finely diced",
            "3 cloves garlic, minced",
            "3 tbsp butter",
            "½ cup grated Parmesan cheese",
            "2 tbsp olive oil",
            "Fresh thyme and parsley"
        ],
        instructions: [
            "Heat vegetable broth in a saucepan and keep it warm on low heat.",
            "In a large pan, heat olive oil and 1 tbsp butter over medium heat. Sauté mushrooms until golden, about 5 minutes. Remove and set aside.",
            "In the same pan, add remaining butter and sauté diced onion until translucent (3–4 minutes). Add garlic and cook for 30 seconds.",
            "Add Arborio rice and stir for 1–2 minutes until the edges become translucent.",
            "Pour in white wine and stir until absorbed. Begin adding warm broth one ladle at a time, stirring frequently and waiting for each addition to absorb before adding the next.",
            "After about 18–20 minutes when rice is creamy and al dente, fold in mushrooms, Parmesan, and fresh herbs. Season with salt and pepper. Serve immediately."
        ],
        nutrition: { calories: 420, protein: "14g", carbs: "52g", fat: "18g" }
    },
    {
        id: 'v2',
        title: "Mediterranean Quinoa Bowl",
        description: "A fresh and colorful bowl loaded with quinoa, roasted vegetables, feta cheese, olives, and a tangy lemon dressing.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
        time: 30,
        servings: 2,
        difficulty: "easy",
        tags: ["vegetarian", "gluten-free", "high-protein"],
        ingredients: [
            "1 cup quinoa, rinsed",
            "1 cup cherry tomatoes, halved",
            "1 cucumber, diced",
            "½ cup Kalamata olives",
            "½ cup crumbled feta cheese",
            "¼ red onion, thinly sliced",
            "2 tbsp extra virgin olive oil",
            "1 lemon, juiced",
            "1 tsp dried oregano",
            "Fresh parsley and mint"
        ],
        instructions: [
            "Cook quinoa according to package directions (typically 1 cup quinoa to 2 cups water, simmer 15 minutes). Fluff with a fork and let cool slightly.",
            "While quinoa cooks, prepare the dressing: whisk together olive oil, lemon juice, oregano, salt, and pepper.",
            "In a large bowl, combine cooked quinoa, cherry tomatoes, cucumber, olives, red onion, and fresh herbs.",
            "Pour the dressing over the bowl and toss gently to combine.",
            "Top with crumbled feta cheese and an extra drizzle of olive oil.",
            "Serve at room temperature or chilled. This bowl also makes excellent meal prep for 2–3 days."
        ],
        nutrition: { calories: 380, protein: "16g", carbs: "42g", fat: "18g" }
    },
    {
        id: 'v3',
        title: "Classic Margherita Pizza",
        description: "Homemade Neapolitan-style pizza with San Marzano tomatoes, fresh mozzarella, basil, and a perfectly charred crust.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop",
        time: 90,
        servings: 4,
        difficulty: "medium",
        tags: ["vegetarian"],
        ingredients: [
            "2¼ tsp active dry yeast",
            "3½ cups all-purpose flour",
            "1 cup warm water",
            "2 tbsp olive oil",
            "1 tsp sugar",
            "1 tsp salt",
            "1 can (14 oz) San Marzano tomatoes",
            "8 oz fresh mozzarella, sliced",
            "Fresh basil leaves",
            "Extra virgin olive oil for drizzling"
        ],
        instructions: [
            "Dissolve yeast and sugar in warm water. Let sit 5 minutes until foamy.",
            "Mix flour and salt in a large bowl. Add yeast mixture and olive oil. Knead until smooth and elastic (8–10 minutes).",
            "Place dough in an oiled bowl, cover with a towel, and let rise in a warm place for 1 hour until doubled.",
            "Preheat oven to 500°F (260°C) with a pizza stone or inverted baking sheet inside.",
            "Crush San Marzano tomatoes by hand with a pinch of salt for the sauce. Divide dough in half and stretch each into a 12-inch round.",
            "Spread a thin layer of crushed tomatoes, arrange mozzarella slices, and bake for 8–10 minutes until crust is golden and cheese is bubbly. Top with fresh basil and a drizzle of olive oil."
        ],
        nutrition: { calories: 450, protein: "18g", carbs: "58g", fat: "16g" }
    },
    {
        id: 'v4',
        title: "Spicy Tofu Buddha Bowl",
        description: "A nourishing plant-based bowl with crispy baked tofu, sweet potato, avocado, and a creamy sriracha-tahini drizzle.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
        time: 40,
        servings: 2,
        difficulty: "easy",
        tags: ["vegan", "vegetarian", "gluten-free", "high-protein"],
        ingredients: [
            "1 block (14 oz) extra-firm tofu, pressed and cubed",
            "1 large sweet potato, cubed",
            "2 cups cooked brown rice",
            "1 avocado, sliced",
            "1 cup shredded red cabbage",
            "1 cup edamame",
            "2 tbsp soy sauce",
            "1 tbsp sriracha",
            "2 tbsp tahini",
            "1 lime, juiced"
        ],
        instructions: [
            "Preheat oven to 400°F (200°C). Toss tofu cubes with 1 tbsp soy sauce and arrange on a parchment-lined baking sheet.",
            "On another baking sheet, toss sweet potato cubes with olive oil, salt, and pepper.",
            "Bake both for 25–30 minutes, flipping halfway through, until tofu is crispy and sweet potato is tender.",
            "Make the drizzle: whisk tahini, remaining soy sauce, sriracha, lime juice, and 2 tbsp water until smooth.",
            "Divide brown rice between bowls. Arrange tofu, sweet potato, avocado, cabbage, and edamame on top.",
            "Drizzle generously with sriracha-tahini sauce. Squeeze extra lime and serve."
        ],
        nutrition: { calories: 520, protein: "28g", carbs: "58g", fat: "22g" }
    },
    {
        id: 'v5',
        title: "Creamy Tuscan Pasta",
        description: "A rich and comforting pasta with sun-dried tomatoes, spinach, garlic, and a velvety Parmesan cream sauce.",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop",
        time: 25,
        servings: 4,
        difficulty: "easy",
        tags: ["vegetarian"],
        ingredients: [
            "1 lb penne pasta",
            "1 cup heavy cream",
            "½ cup sun-dried tomatoes, chopped",
            "3 cups fresh spinach",
            "4 cloves garlic, minced",
            "½ cup grated Parmesan cheese",
            "2 tbsp olive oil",
            "1 tsp Italian seasoning",
            "Red pepper flakes to taste",
            "Fresh basil for garnish"
        ],
        instructions: [
            "Cook penne in salted boiling water according to package directions. Reserve 1 cup pasta water before draining.",
            "In a large skillet, heat olive oil over medium heat. Sauté garlic for 30 seconds until fragrant.",
            "Add sun-dried tomatoes and cook for 2 minutes. Pour in heavy cream and bring to a gentle simmer.",
            "Add Italian seasoning and red pepper flakes. Stir in Parmesan cheese until melted and sauce is smooth.",
            "Add fresh spinach and stir until wilted (about 1 minute). Toss in cooked pasta, adding pasta water as needed for consistency.",
            "Serve immediately topped with fresh basil, extra Parmesan, and a drizzle of olive oil."
        ],
        nutrition: { calories: 520, protein: "18g", carbs: "56g", fat: "26g" }
    },
    {
        id: 'v6',
        title: "Korean BBQ Cauliflower Bites",
        description: "Crispy baked cauliflower tossed in a sticky gochujang glaze — the perfect plant-based alternative to fried chicken.",
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&h=400&fit=crop",
        time: 40,
        servings: 3,
        difficulty: "easy",
        tags: ["vegan", "vegetarian"],
        ingredients: [
            "1 large head cauliflower, cut into florets",
            "1 cup all-purpose flour",
            "1 cup water",
            "3 tbsp gochujang paste",
            "2 tbsp soy sauce",
            "2 tbsp maple syrup",
            "1 tbsp rice vinegar",
            "1 tbsp sesame oil",
            "Sesame seeds and green onions for garnish"
        ],
        instructions: [
            "Preheat oven to 450°F (230°C). Line a baking sheet with parchment paper.",
            "Make the batter: whisk flour and water until smooth. Dip cauliflower florets in batter, shake off excess, and place on baking sheet.",
            "Bake for 20 minutes, flipping halfway through, until golden and crispy.",
            "While cauliflower bakes, make the glaze: combine gochujang, soy sauce, maple syrup, rice vinegar, and sesame oil in a small saucepan. Simmer for 3 minutes until sticky.",
            "Remove cauliflower from oven, pour the glaze over top, and toss to coat evenly.",
            "Return to oven for 5 minutes to set the glaze. Garnish with sesame seeds and sliced green onions. Serve hot."
        ],
        nutrition: { calories: 260, protein: "8g", carbs: "46g", fat: "6g" }
    },
    {
        id: 'v7',
        title: "Avocado & Black Bean Tacos",
        description: "Fresh and satisfying plant-based tacos with seasoned black beans, creamy avocado, pickled onion, and a cilantro-lime slaw.",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&h=400&fit=crop",
        time: 20,
        servings: 3,
        difficulty: "easy",
        tags: ["vegan", "vegetarian", "gluten-free", "high-protein"],
        ingredients: [
            "1 can (15 oz) black beans, drained and rinsed",
            "2 ripe avocados, sliced",
            "8 small corn tortillas",
            "1 cup shredded red cabbage",
            "1 tsp cumin",
            "1 tsp chili powder",
            "½ cup pickled red onion",
            "1 lime, juiced",
            "Fresh cilantro",
            "Hot sauce of choice"
        ],
        instructions: [
            "Heat black beans in a saucepan with cumin, chili powder, a splash of water, salt, and pepper. Mash slightly for texture.",
            "Make a quick slaw: toss shredded cabbage with lime juice, a pinch of salt, and chopped cilantro.",
            "Warm corn tortillas in a dry skillet or directly over a burner flame.",
            "Assemble: spread a generous spoonful of seasoned black beans on each tortilla.",
            "Top with sliced avocado, cabbage slaw, pickled red onion, and fresh cilantro.",
            "Finish with a squeeze of lime and your favorite hot sauce. Serve immediately."
        ],
        nutrition: { calories: 340, protein: "14g", carbs: "44g", fat: "16g" }
    },
    {
        id: 'v8',
        title: "Roasted Vegetable Lasagna",
        description: "Layers of roasted zucchini, bell peppers, spinach, and ricotta between tender pasta sheets with a rich marinara.",
        image: "https://images.unsplash.com/photo-1619895092538-128341789043?w=600&h=400&fit=crop",
        time: 75,
        servings: 6,
        difficulty: "medium",
        tags: ["vegetarian"],
        ingredients: [
            "12 lasagna sheets",
            "2 zucchini, sliced",
            "2 bell peppers, diced",
            "3 cups fresh spinach",
            "2 cups ricotta cheese",
            "2 cups shredded mozzarella",
            "3 cups marinara sauce",
            "2 cloves garlic, minced",
            "1 egg",
            "Fresh basil and oregano"
        ],
        instructions: [
            "Preheat oven to 400°F (200°C). Toss zucchini and bell peppers with olive oil, salt, and pepper. Roast for 20 minutes.",
            "Cook lasagna sheets according to package directions. Drain and lay flat.",
            "Mix ricotta, egg, half the mozzarella, garlic, and herbs in a bowl.",
            "Spread ½ cup marinara in a 9x13 baking dish. Layer: pasta, ricotta mix, roasted veggies, spinach, marinara. Repeat.",
            "Top with remaining mozzarella. Cover with foil and bake at 375°F for 30 minutes.",
            "Remove foil and bake 10 more minutes until bubbly and golden. Let rest 10 minutes before slicing."
        ],
        nutrition: { calories: 480, protein: "22g", carbs: "48g", fat: "22g" }
    },
    {
        id: 'v9',
        title: "Thai Green Curry with Vegetables",
        description: "A fragrant, coconut-based Thai curry loaded with crisp vegetables, fresh Thai basil, and a kick of green chili.",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&h=400&fit=crop",
        time: 30,
        servings: 4,
        difficulty: "easy",
        tags: ["vegan", "vegetarian", "gluten-free"],
        ingredients: [
            "1 can (14 oz) coconut milk",
            "3 tbsp green curry paste",
            "1 block firm tofu, cubed",
            "1 red bell pepper, sliced",
            "1 cup broccoli florets",
            "1 cup snap peas",
            "1 tbsp soy sauce",
            "1 tbsp brown sugar",
            "Fresh Thai basil leaves",
            "Jasmine rice for serving"
        ],
        instructions: [
            "Heat 2 tbsp coconut milk in a large wok or pan over medium-high heat. Add green curry paste and stir for 1 minute until fragrant.",
            "Pour in remaining coconut milk, soy sauce, and brown sugar. Stir to combine and bring to a simmer.",
            "Add tofu cubes and cook for 3 minutes until lightly golden.",
            "Add bell pepper, broccoli, and snap peas. Cook for 4–5 minutes until vegetables are tender-crisp.",
            "Remove from heat and fold in fresh Thai basil leaves.",
            "Serve immediately over steamed jasmine rice with extra basil on top."
        ],
        nutrition: { calories: 380, protein: "16g", carbs: "28g", fat: "24g" }
    },
    {
        id: 'v10',
        title: "Stuffed Bell Peppers",
        description: "Colorful bell peppers stuffed with a hearty mix of rice, black beans, corn, and melted cheese, baked until tender.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&h=400&fit=crop",
        time: 50,
        servings: 4,
        difficulty: "easy",
        tags: ["vegetarian", "gluten-free", "high-protein"],
        ingredients: [
            "4 large bell peppers, tops removed and seeded",
            "1 cup cooked rice",
            "1 can (15 oz) black beans, drained",
            "1 cup corn kernels",
            "1 cup shredded cheddar cheese",
            "1 cup salsa",
            "1 tsp cumin",
            "1 tsp chili powder",
            "Fresh cilantro",
            "Sour cream for topping"
        ],
        instructions: [
            "Preheat oven to 375°F (190°C). Place hollowed bell peppers upright in a baking dish.",
            "In a large bowl, mix rice, black beans, corn, half the cheese, salsa, cumin, and chili powder.",
            "Stuff each pepper generously with the filling mixture, pressing down gently.",
            "Pour ¼ cup water into the bottom of the baking dish. Cover with foil.",
            "Bake for 30 minutes covered, then remove foil, top with remaining cheese, and bake 10 more minutes.",
            "Garnish with fresh cilantro and serve with sour cream on the side."
        ],
        nutrition: { calories: 360, protein: "18g", carbs: "48g", fat: "12g" }
    },
    {
        id: 'v11',
        title: "Crispy Falafel Wrap",
        description: "Golden, herb-packed falafel wrapped in warm flatbread with creamy tahini, pickled veggies, and fresh greens.",
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&h=400&fit=crop",
        time: 35,
        servings: 4,
        difficulty: "medium",
        tags: ["vegan", "vegetarian", "high-protein"],
        ingredients: [
            "1 can (15 oz) chickpeas, drained",
            "½ cup fresh parsley",
            "½ cup fresh cilantro",
            "4 cloves garlic",
            "1 tsp cumin",
            "½ cup flour",
            "4 large flatbreads or pita",
            "Tahini sauce",
            "Pickled red onion and cucumber",
            "Mixed greens and tomato slices"
        ],
        instructions: [
            "Pulse chickpeas, parsley, cilantro, garlic, cumin, salt, and pepper in a food processor until coarsely ground (not a paste).",
            "Mix in flour to help bind. Form mixture into small patties or balls.",
            "Heat ¼ inch of oil in a skillet over medium-high heat. Fry falafel 3 minutes per side until golden and crispy. Drain on paper towels.",
            "Warm flatbreads in a dry pan for 30 seconds per side.",
            "Assemble wraps: spread tahini on flatbread, add greens, tomato, falafel, pickled onion, and cucumber.",
            "Roll up tightly, cut in half, and serve immediately with extra tahini on the side."
        ],
        nutrition: { calories: 410, protein: "16g", carbs: "52g", fat: "16g" }
    },
    {
        id: 'v12',
        title: "Pumpkin Sage Gnocchi",
        description: "Pillowy potato gnocchi tossed in a velvety pumpkin sage butter sauce with toasted walnuts and Parmesan.",
        image: "https://images.unsplash.com/photo-1609167830220-7164aa7bf827?w=600&h=400&fit=crop",
        time: 25,
        servings: 3,
        difficulty: "easy",
        tags: ["vegetarian"],
        ingredients: [
            "1 lb potato gnocchi",
            "½ cup pumpkin puree",
            "3 tbsp butter",
            "8 fresh sage leaves",
            "¼ cup grated Parmesan cheese",
            "¼ cup toasted walnuts, chopped",
            "1 clove garlic, minced",
            "¼ tsp nutmeg",
            "Salt and pepper to taste",
            "Extra Parmesan for garnish"
        ],
        instructions: [
            "Cook gnocchi in salted boiling water according to package directions. Reserve ½ cup pasta water, then drain.",
            "In a large skillet, melt butter over medium heat. Add sage leaves and cook until crispy, about 2 minutes. Remove sage and set aside.",
            "Add garlic to the butter and cook 30 seconds. Stir in pumpkin puree, nutmeg, salt, and pepper.",
            "Add a splash of reserved pasta water to loosen the sauce to a creamy consistency.",
            "Toss in cooked gnocchi and Parmesan, stirring gently to coat. Add more pasta water if needed.",
            "Serve topped with crispy sage, toasted walnuts, and extra Parmesan."
        ],
        nutrition: { calories: 440, protein: "14g", carbs: "52g", fat: "20g" }
    },
    {
        id: 'v13',
        title: "Paneer Butter Masala",
        description: "Cubes of soft paneer simmered in a rich, creamy, and mildly spiced tomato-cashew gravy.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=400&fit=crop",
        time: 40,
        servings: 4,
        difficulty: "medium",
        tags: ["vegetarian", "gluten-free", "indian"],
        ingredients: [
            "250g paneer, cubed",
            "3 large tomatoes",
            "2 onions",
            "1/2 cup cashew nuts",
            "2 tbsp butter + 1 tbsp oil",
            "1 tsp ginger-garlic paste",
            "1/2 cup fresh cream",
            "1 tsp garam masala",
            "1 tsp red chili powder",
            "Kasuri methi (dried fenugreek leaves)"
        ],
        instructions: [
            "Sauté onions, tomatoes, cashews, ginger, and garlic until soft. Cool and blend into a smooth paste.",
            "Heat butter and oil in a pan. Add the paste and cook until oil separates.",
            "Add chili powder, salt, and water to adjust consistency. Simmer for 5 minutes.",
            "Add paneer cubes and cream. Simmer for 2 minutes.",
            "Sprinkle garam masala and crushed kasuri methi. Serve with naan or rice."
        ],
        nutrition: { calories: 480, protein: "14g", carbs: "18g", fat: "38g" }
    },
    {
        id: 'v14',
        title: "Chana Masala",
        description: "A classic North Indian chickpea curry cooked with onions, tomatoes, and a blend of aromatic spices.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop",
        time: 35,
        servings: 4,
        difficulty: "easy",
        tags: ["vegan", "vegetarian", "gluten-free", "high-protein", "indian"],
        ingredients: [
            "2 cans (15 oz each) chickpeas, rinsed",
            "2 onions, finely chopped",
            "2 tomatoes, pureed",
            "1 tbsp ginger-garlic paste",
            "2 tsp chana masala powder",
            "1 tsp cumin lemon juice",
            "Fresh cilantro"
        ],
        instructions: [
            "Heat oil in a heavy pot. Add cumin seeds and onions. Sauté until golden brown.",
            "Add ginger-garlic paste and cook for 1 minute.",
            "Add tomato puree, chana masala, turmeric, and chili powder. Cook until oil separates.",
            "Add chickpeas and 1 cup water. Simmer covered for 15-20 minutes.",
            "Mash a few chickpeas to thicken gravy. Finish with lemon juice and cilantro."
        ],
        nutrition: { calories: 320, protein: "14g", carbs: "45g", fat: "8g" }
    },
    {
        id: 'v15',
        title: "Vegetable Hakka Noodles",
        description: "Indo-Chinese style stir-fried noodles tossed with crunchy vegetables and soy sauce.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&h=400&fit=crop",
        time: 20,
        servings: 3,
        difficulty: "easy",
        tags: ["vegetarian", "vegan", "chinese"],
        ingredients: [
            "1 pack noodles, boiled",
            "1 cup cabbage, shredded",
            "1 carrot, julienned",
            "1 bell pepper, sliced",
            "2 tbsp soy sauce",
            "1 tbsp chili sauce",
            "1 tsp vinegar",
            "1 tbsp oil",
            "Garlic, minced"
        ],
        instructions: [
            "Heat oil in a wok on high heat. Add garlic and flash fry for 10 seconds.",
            "Add all vegetables and stir-fry for 2 minutes (keep them crunchy!).",
            "Toss in boiled noodles, soy sauce, chili sauce, vinegar, salt, and pepper.",
            "Mix well using tongs on high heat for another minute.",
            "Serve hot garnished with spring onion greens."
        ],
        nutrition: { calories: 380, protein: "8g", carbs: "65g", fat: "10g" }
    }
];

const recipesNonVeg = [
    {
        id: 'n1',
        title: "Butter Chicken (Murgh Makhani)",
        description: "Tender roasted chicken pieces simmered in a rich, buttery, spiced tomato gravy. A classic Indian favorite.",
        image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&h=400&fit=crop",
        time: 50,
        servings: 4,
        difficulty: "medium",
        tags: ["non-veg", "gluten-free", "high-protein"],
        ingredients: [
            "1.5 lbs chicken thighs, boneless and skinless",
            "1 cup yogurt",
            "2 tbsp ginger-garlic paste",
            "2 cups tomato puree",
            "1 cup heavy cream",
            "3 tbsp butter",
            "2 tbsp garam masala",
            "1 tbsp fenugreek leaves (kasuri methi)",
            "1 tsp turmeric",
            "Salt and chili powder to taste"
        ],
        instructions: [
            "Marinate chicken with yogurt, ginger-garlic paste, turmeric, chili powder, and salt. refrigerate for at least 30 minutes.",
            "Grill or pan-fry chicken pieces until charred and cooked through. Set aside.",
            "In a large pot, melt butter. Add tomato puree and cook until it thickens and oil separates (10-15 mins).",
            "Stir in cream, garam masala, and fenugreek leaves. Simmer for 5 minutes.",
            "Add cooked chicken to the sauce and simmer for another 5-10 minutes. Serve hot with naan or rice."
        ],
        nutrition: { calories: 580, protein: "28g", carbs: "12g", fat: "42g" }
    },
    {
        id: 'n2',
        title: "Grilled Salmon with Lemon Butter",
        description: "Fresh Atlantic salmon fillets grilled to perfection, topped with a zesty garlic lemon butter sauce.",
        image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=600&h=400&fit=crop",
        time: 20,
        servings: 2,
        difficulty: "easy",
        tags: ["non-veg", "gluten-free", "keto", "high-protein", "pescatarian"],
        ingredients: [
            "2 salmon fillets (6 oz each)",
            "2 tbsp butter, melted",
            "2 cloves garlic, minced",
            "1 lemon, sliced and juiced",
            "1 tbsp fresh dill, chopped",
            " Salt and black pepper",
            "Asparagus spears for serving"
        ],
        instructions: [
            "Preheat grill or grill pan to medium-high heat. Pat salmon dry and season with salt and pepper.",
            "Mix melted butter, garlic, lemon juice, and dill in a small bowl.",
            "Grill salmon skin-side down for 4-5 minutes, then flip and cook 2-3 minutes more until opaque.",
            "Brush generously with the lemon butter mixture during the last minute of cooking.",
            "Serve immediately with grilled asparagus and lemon slices."
        ],
        nutrition: { calories: 340, protein: "34g", carbs: "2g", fat: "22g" }
    },

    {
        id: 'n4',
        title: "Chicken Caesar Salad",
        description: "Crisp romaine lettuce tossed with creamy Caesar dressing, crunchy croutons, parmesan, and juicy grilled chicken breast.",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&h=400&fit=crop",
        time: 20,
        servings: 2,
        difficulty: "easy",
        tags: ["non-veg", "high-protein", "low-carb"],
        ingredients: [
            "2 chicken breasts, grilled and sliced",
            "1 large head romaine lettuce, chopped",
            "½ cup parmesan cheese, shaved",
            "1 cup croutons",
            "1/3 cup Caesar dressing",
            "Fresh cracked black pepper",
            "Lemon wedges"
        ],
        instructions: [
            "Season chicken breasts with salt and pepper. Grill until cooked through (165°F internal). resting for 5 minutes before slicing.",
            "In a large bowl, toss chopped romaine lettuce with Caesar dressing until evenly coated.",
            "Add croutons and half the parmesan cheese. Toss again.",
            "Divide salad into bowls. Top with warm sliced chicken and remaining parmesan.",
            "Finish with plenty of fresh black pepper and a squeeze of lemon."
        ],
        nutrition: { calories: 420, protein: "45g", carbs: "12g", fat: "20g" }
    },

    {
        id: 'n6',
        title: "Honey Garlic Shrimp Stir-Fry",
        description: "Succulent shrimp tossed in a sticky sweet and savory honey garlic sauce with colorful stir-fry vegetables.",
        image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=600&h=400&fit=crop",
        time: 15,
        servings: 2,
        difficulty: "easy",
        tags: ["non-veg", "pescatarian", "high-protein"],
        ingredients: [
            "1 lb large shrimp, peeled and deveined",
            "2 cups broccoli florets",
            "1 red bell pepper, sliced",
            "1/3 cup soy sauce",
            "1/3 cup honey",
            "3 cloves garlic, minced",
            "1 tbsp ginger, grated",
            "1 tbsp sesame oil",
            "green onions for garnish"
        ],
        instructions: [
            "Whisk soy sauce, honey, garlic, ginger, and sesame oil in a small bowl.",
            "Heat a wok or large pan over high heat. Stir-fry broccoli and peppers for 3-4 minutes. Remove.",
            "Add shrimp to the same pan. Cook for 2 minutes per side until pink.",
            "Reduce heat to medium. Add vegetables back in and pour sauce over everything.",
            "Toss until sauce thickens and coats everything (about 2 minutes). Garnish with green onions."
        ],
        nutrition: { calories: 380, protein: "32g", carbs: "35g", fat: "10g" }
    },

    {
        id: 'n8',
        title: "Chicken Alfredo Pasta",
        description: "Fettuccine noodles tossed in a rich, creamy garlic parmesan sauce topped with grilled chicken strips.",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&h=400&fit=crop",
        time: 25,
        servings: 4,
        difficulty: "medium",
        tags: ["non-veg", "high-protein"],
        ingredients: [
            "1 lb fettuccine pasta",
            "2 chicken breasts, cooked and sliced",
            "2 cups heavy cream",
            "1/2 cup butter",
            "1 cup parmesan cheese, grated",
            "3 cloves garlic, minced",
            "Nutmeg (pinch)",
            "Parsley for garnish"
        ],
        instructions: [
            "Cook pasta in salted water until al dente. Reserve 1/2 cup pasta water.",
            "In a large skillet, melt butter over medium heat. Sauté garlic for 1 minute.",
            "Pour in cream and bring to a simmer. Stir in parmesan and nutmeg until smooth and slightly thickened.",
            "Toss cooked pasta and chicken into the sauce. Add pasta water if too thick.",
            "Season with pepper (avoid extra salt as cheese is salty). Garnish with parsley."
        ],
        nutrition: { calories: 750, protein: "30g", carbs: "65g", fat: "48g" }
    },
    {
        id: 'n9',
        title: "BBQ Pulled Pork Sandwiches",
        description: "Slow-roasted pork shoulder shredded and tossed in sweet and tangy BBQ sauce, served on soft buns with coleslaw.",
        image: "https://images.unsplash.com/photo-1612530722880-6062f68800dc?w=600&h=400&fit=crop",
        time: 360,
        servings: 8,
        difficulty: "easy",
        tags: ["non-veg"],
        ingredients: [
            "4 lb pork shoulder (butt)",
            "2 cups BBQ sauce",
            "1/2 cup apple cider vinegar",
            "1/4 cup brown sugar",
            "1 tbsp paprika",
            "1 tbsp garlic powder",
            "8 hamburger buns",
            "Coleslaw for topping"
        ],
        instructions: [
            "Rub pork with paprika, garlic powder, salt, brown sugar and pepper.",
            "Place in slow cooker. Pour vinegar around the side. Cook on Low for 8 hours.",
            "Remove pork and shred with two forks. Discard excess fat and liquid.",
            "Return shredded pork to slow cooker and stir in BBQ sauce. Cook on High for 30 mins.",
            "Pile high on buns and top with coleslaw."
        ],
        nutrition: { calories: 550, protein: "35g", carbs: "40g", fat: "25g" }
    },
    {
        id: 'n10',
        title: "Spicy Tuna Poke Bowl",
        description: "Fresh raw tuna cubes marinated in soy and sesame, served over rice with avocado, edamame, and spicy mayo.",
        image: "https://images.unsplash.com/photo-1546039939-b52f96e38787?w=600&h=400&fit=crop",
        time: 20,
        servings: 1,
        difficulty: "medium",
        tags: ["non-veg", "pescatarian", "high-protein"],
        ingredients: [
            "6 oz sushi-grade tuna, cubed",
            "1 cup sushi rice, cooked",
            "1/2 avocado, sliced",
            "1/4 cup edamame",
            "1 tbsp soy sauce",
            "1 tsp sesame oil",
            "1 tbsp mayonnaise + 1 tsp sriracha",
            "Sesame seeds",
            "Green onions"
        ],
        instructions: [
            "In a bowl, toss tuna with soy sauce and sesame oil. Let sit for 5 minutes.",
            "Mix mayonnaise and sriracha to make spicy mayo.",
            "Place warm rice in a serving bowl. Top with marinated tuna.",
            "Arrange avocado and edamame on the side.",
            "Drizzle with spicy mayo and sprinkle with sesame seeds and green onions."
        ],
        nutrition: { calories: 480, protein: "36g", carbs: "50g", fat: "18g" }
    },
    {
        id: 'n11',
        title: "Chicken Tikka Masala",
        description: "Roasted marinated chicken chunks (chicken tikka) in a spiced curry sauce. The sauce is usually creamy and orange-coloured.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop",
        time: 50,
        servings: 4,
        difficulty: "medium",
        tags: ["non-veg", "gluten-free", "indian"],
        ingredients: [
            "500g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tbsp lemon juice",
            "2 tsp cumin, 2 tsp cinnamon",
            "2 tsp cayenne pepper",
            "2 tsp black pepper",
            "1 tbsp minced ginger",
            "1 can (14 oz) tomato sauce",
            "1 cup heavy cream",
            "1 bunch fresh cilantro"
        ],
        instructions: [
            "Marinate chicken in yogurt, lemon juice, and spices for at least 1 hour.",
            "Grill or bake chicken until cooked through.",
            "Simmer tomato sauce with remaining spices. Stir in cream.",
            "Add cooked chicken and simmer for 10 minutes.",
            "Garnish with cilantro and serve with rice or naan."
        ],
        nutrition: { calories: 550, protein: "30g", carbs: "12g", fat: "38g" }
    },
    {
        id: 'n12',
        title: "Kung Pao Chicken",
        description: "A spicy, stir-fried Chinese dish made with cubes of chicken, peanuts, vegetables, and chili peppers.",
        image: "https://images.unsplash.com/photo-1525755617786-ccf8956920ef?w=600&h=400&fit=crop",
        time: 25,
        servings: 3,
        difficulty: "medium",
        tags: ["non-veg", "chinese"],
        ingredients: [
            "1 lb chicken breast, cubed",
            "1/2 cup peanuts",
            "2 tbsp soy sauce",
            "2 tbsp rice vinegar",
            "1 tbsp sugar",
            "1 tsp cornstarch",
            "6-8 dried red chilies",
            "2 green onions, chopped"
        ],
        instructions: [
            "Marinate chicken in soy sauce and cornstarch for 10 minutes.",
            "Heat oil in a wok. Fry peanuts and chilies until fragrant. Remove.",
            "Stir-fry chicken until golden.",
            "Add sauce mix (soy sauce, vinegar, sugar). Cook until thickened.",
            "Toss peanuts and chilies back in. Serve with steamed rice."
        ],
        nutrition: { calories: 420, protein: "28g", carbs: "15g", fat: "24g" }
    },
    {
        id: 'n13',
        title: "Chilli Chicken",
        description: "A popular Indo-Chinese dish of crispy chicken chunks tossed in a spicy, sweet and sour chilli sauce.",
        image: "https://images.unsplash.com/photo-1617692855027-33b14f061079?w=600&h=400&fit=crop",
        time: 35,
        servings: 4,
        difficulty: "medium",
        tags: ["non-veg", "chinese", "spicy"],
        ingredients: [
            "500g chicken thighs, cut into bite size pieces",
            "2 tbsp soy sauce",
            "1 egg",
            "3 tbsp corn flour",
            "1 tbsp ginger garlic paste",
            "1 bell pepper, cubed",
            "1 onion, cubed",
            "2 tbsp chili sauce",
            "Spring onions"
        ],
        instructions: [
            "Mix chicken, soy sauce, egg, flour, salt, and pepper. Deep fry until golden and crispy.",
            "Heat oil in a wok. Fry ginger, garlic, and green chilies.",
            "Add onions and peppers. Stir fry on high heat.",
            "Add chili sauce, soy sauce, vinegar, and ketchup.",
            "Toss in fried chicken. Garnish with spring onions."
        ],
        nutrition: { calories: 450, protein: "25g", carbs: "30g", fat: "22g" }
    }
];

// ===== DOM ELEMENTS =====
const body = document.body;
const logoIcon = document.getElementById('logoIcon');
const logoText = document.getElementById('logoText');
const logoAccent = document.getElementById('logoAccent');
const heroGradient = document.getElementById('heroGradient');
const heroBadge = document.getElementById('heroBadge');
const heroTitle = document.getElementById('heroTitle');
const heroTitleAccent = document.getElementById('heroTitleAccent');
const heroSubtitle = document.getElementById('heroSubtitle');
const statRecipes = document.getElementById('statRecipes');
const searchSubtitle = document.getElementById('searchSubtitle');
const searchSuggestions = document.getElementById('searchSuggestions');
const filterPillsContainer = document.getElementById('filterPills');
const featuresBadge = document.getElementById('featuresBadge');
const featuresTitle = document.getElementById('featuresTitle');
const featuresSubtitle = document.getElementById('featuresSubtitle');
const featuresGrid = document.getElementById('featuresGrid');
const footerIcon = document.getElementById('footerIcon');
const footerName1 = document.getElementById('footerName1');
const footerName2 = document.getElementById('footerName2');
const footerTagline = document.getElementById('footerTagline');
const footerCopy = document.getElementById('footerCopy');

const toggleSwitch = document.getElementById('toggleSwitch');
const labelVeg = document.getElementById('labelVeg');
const labelNonVeg = document.getElementById('labelNonVeg');

const recipeGrid = document.getElementById('recipeGrid');
const recipesCount = document.getElementById('recipesCount');
const noResults = document.getElementById('noResults');
const ingredientSearch = document.getElementById('ingredientSearch');
const searchClear = document.getElementById('searchClear');
const navSearchBtn = document.getElementById('navSearchBtn');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const navbar = document.getElementById('navbar');
const recipeModal = document.getElementById('recipeModal');
const modalClose = document.getElementById('modalClose');

// ===== STATE =====
let currentMode = 'veg'; // 'veg' or 'non-veg'
let activeFilter = 'all';
let searchQuery = '';
let currentRecipes = recipesVeg;

// ===== DATA CONFIG =====
const modeConfig = {
    veg: {
        recipes: recipesVeg,
        themeClass: null, // default
        logoIcon: "🌿",
        accent: "Plate",
        heroBadge: "🌱 Plant-Powered Recipe Discovery",
        heroTitle: "Eat Green,<br>",
        heroTitleAccent: "Live Fresh",
        heroSubtitle: "Discover vibrant vegetarian & vegan recipes made from what's in your kitchen. Smart ingredient matching, plant-based filters, and step-by-step guidance.",
        searchSubtitle: "Type the ingredients you have and we'll match you with delicious plant-based recipes you can make right now.",
        featuresBadge: "🌿 Features",
        featuresTitle: "Why GreenPlate?",
        featuresSubtitle: "Smart tools that make plant-based cooking easier and more enjoyable.",
        footerTagline: "Eat green. Live fresh. Love plants.",
        copy: "&copy; 2026 FlavorForge. Made with 🌱 and good taste.",
        filters: [
            { id: 'all', label: 'All', icon: '🍽️' },
            { id: 'indian', label: 'Indian', icon: '🍛' },
            { id: 'chinese', label: 'Chinese', icon: '🥢' },
            { id: 'vegan', label: 'Vegan', icon: '🌱' },
            { id: 'vegetarian', label: 'Vegetarian', icon: '🥬' },
            { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
            { id: 'keto', label: 'Keto', icon: '🥓' },
            { id: 'low-carb', label: 'Low-Carb', icon: '📉' },
            { id: 'high-protein', label: 'High-Protein', icon: '💪' }
        ],
        suggestions: [
            { id: 'tofu', label: '🫘 Tofu' },
            { id: 'pasta', label: '🍝 Pasta' },
            { id: 'avocado', label: '🥑 Avocado' },
            { id: 'mushroom', label: '🍄 Mushroom' },
            { id: 'spinach', label: '🥬 Spinach' },
            { id: 'quinoa', label: '🌾 Quinoa' }
        ],
        features: [
            { icon: '🧠', title: 'Smart Matching', desc: 'Enter your ingredients and instantly discover plant-based recipes you can make right now.', color: '#22c55e' },
            { icon: '🥗', title: 'Dietary Filters', desc: 'Vegan, gluten-free, high-protein — filter recipes to match your plant-based lifestyle.', color: '#10b981' },
            { icon: '📊', title: 'Nutrition Info', desc: 'Every recipe includes detailed nutritional data so you can fuel your body mindfully.', color: '#84cc16' },
            { icon: '👨‍🍳', title: 'Step-by-Step', desc: 'Clear, numbered instructions guide you through every recipe from prep to plate.', color: '#4ade80' }
        ]
    },
    nonveg: {
        recipes: recipesNonVeg,
        themeClass: 'nonveg-mode',
        logoIcon: "🍖",
        accent: "Forge",
        heroBadge: "🔥 Flame-Grilled Recipe Discovery",
        heroTitle: "Savor the<br>",
        heroTitleAccent: "Authentic Taste",
        heroSubtitle: "Discover hearty meat-based recipes, classic comfort foods, and high-protein meals made from what's in your kitchen.",
        searchSubtitle: "Type your ingredients (chicken, beef, fish) we'll match you with savory recipes you can cook tonight.",
        featuresBadge: "🔥 Features",
        featuresTitle: "Why FlavorForge?",
        featuresSubtitle: "Powerful tools for finding the perfect meaty meal.",
        footerTagline: "Savor the flavor. Master the flame.",
        copy: "&copy; 2026 FlavorForge. Made with 🔥 and bold flavors.",
        filters: [
            { id: 'all', label: 'All', icon: '🍽️' },
            { id: 'indian', label: 'Indian', icon: '🍛' },
            { id: 'chinese', label: 'Chinese', icon: '🥢' },
            { id: 'high-protein', label: 'High-Protein', icon: '💪' },
            { id: 'non-veg', label: 'Meat Lovers', icon: '🍖' },
            { id: 'pescatarian', label: 'Seafood', icon: '🐟' },
            { id: 'spicy', label: 'Spicy', icon: '🌶️' },
            { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
            { id: 'keto', label: 'Keto', icon: '🥓' }
        ],
        suggestions: [
            { id: 'chicken', label: '🍗 Chicken' },
            { id: 'shrimp', label: '🍤 Shrimp' },
            { id: 'bacon', label: '🥓 Bacon' },
            { id: 'salmon', label: '🐟 Salmon' },
            { id: 'pork', label: '🍖 Pork' },
            { id: 'paneer', label: '🧀 Paneer' },
            { id: 'rice', label: '🍚 Rice' }
        ],
        features: [
            { icon: '🧠', title: 'Smart Matching', desc: 'Enter your ingredients and instantly discover hearty recipes you can make right now.', color: '#ef4444' },
            { icon: '🍖', title: 'Protein Power', desc: 'Filter for high-protein, keto, or paleo recipes to match your training goals.', color: '#f97316' },
            { icon: '📊', title: 'Nutrition Info', desc: 'Track your macros with detailed nutritional data for every single meal.', color: '#eab308' },
            { icon: '👨‍🍳', title: 'Chef Mode', desc: 'Professional techniques and step-by-step guidance for perfect meat dishes.', color: '#ef4444' }
        ]
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initMode(currentMode); // Initialize view
    initScrollAnimations();
    const bot = new ChefBot();
});

// ... (existing code) ...

// ===== CHEF BOT AI =====
class ChefBot {
    constructor() {
        this.fab = document.getElementById('chatFab');
        this.widget = document.getElementById('chatWidget');
        this.closeBtn = document.getElementById('chatClose');
        this.input = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('chatSend');
        this.messagesContainer = document.getElementById('chatMessages');

        this.isOpen = false;
        this.initListeners();
    }

    initListeners() {
        this.fab.addEventListener('click', () => this.toggleChat());
        this.closeBtn.addEventListener('click', () => this.toggleChat());
        this.sendBtn.addEventListener('click', () => this.handleSend());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSend();
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        this.widget.classList.toggle('active', this.isOpen);
        if (this.isOpen) {
            setTimeout(() => this.input.focus(), 300);
        }
    }

    handleSend() {
        const text = this.input.value.trim();
        if (!text) return;

        this.addMessage(text, 'user');
        this.input.value = '';

        // Simulate thinking delay
        this.showTyping();
        setTimeout(() => {
            this.removeTyping();
            this.processInput(text);
        }, 1000);
    }

    addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message message-${sender}`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;

        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        msgDiv.appendChild(contentDiv);
        msgDiv.appendChild(timeDiv);
        this.messagesContainer.appendChild(msgDiv);
        this.scrollToBottom();
    }

    showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message message-bot typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-content" style="padding: 12px;">
                <span style="animation: blink 1.4s infinite .2s">.</span>
                <span style="animation: blink 1.4s infinite .4s">.</span>
                <span style="animation: blink 1.4s infinite .6s">.</span>
            </div>`;
        this.messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    removeTyping() {
        const dragging = document.getElementById('typingIndicator');
        if (dragging) dragging.remove();
    }

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    processInput(text) {
        const lowerText = text.toLowerCase();

        // 1. Check for greetings
        if (lowerText.match(/^(hi|hello|hey|yo)/)) {
            this.addMessage("Hello there! 👋 I'm ready to cook. What ingredients do you have?", 'bot');
            return;
        }

        // 2. Extract Keywords (Ingredients & Diets)
        const ingredients = [];
        const dietFilters = [];

        // Naive extraction based on known data
        const allIngredients = new Set();
        currentRecipes.forEach(r => {
            r.ingredients.forEach(i => {
                // Split ingredient string into words and add significant ones
                i.toLowerCase().split(' ').forEach(w => {
                    if (w.length > 2 && !['cup', 'tsp', 'tbsp', 'can', 'oz', 'lb', 'and', 'the', 'for', 'with'].includes(w)) {
                        allIngredients.add(w.replace(/[^a-z]/g, ''));
                    }
                });
            });
        });

        // Common diet terms
        if (lowerText.includes('vegan')) dietFilters.push('vegan');
        if (lowerText.includes('vegetarian')) dietFilters.push('vegetarian');
        if (lowerText.includes('gluten')) dietFilters.push('gluten-free');
        if (lowerText.includes('spicy')) dietFilters.push('spicy');

        // Check user text against known ingredients
        allIngredients.forEach(ing => {
            if (lowerText.includes(ing)) {
                ingredients.push(ing);
            }
        });

        // 3. Find Matches
        if (ingredients.length === 0 && dietFilters.length === 0) {
            this.addMessage("I didn't catch any specific ingredients. Try listing things like 'chicken', 'tomato', 'spinach' or ask for 'spicy' food!", 'bot');
            return;
        }

        const matches = currentRecipes.filter(r => {
            // Must have ALL extracted diet filters
            const meetsDiet = dietFilters.every(d => r.tags.includes(d));

            // Must have AT LEAST ONE matching ingredient (if any ingredients were found)
            const hasIngredient = ingredients.length === 0 || ingredients.some(ing =>
                r.ingredients.some(ri => ri.toLowerCase().includes(ing)) ||
                r.title.toLowerCase().includes(ing)
            );

            return meetsDiet && hasIngredient;
        });

        // 4. Respond
        if (matches.length > 0) {
            const recipeNames = matches.slice(0, 3).map(r => r.title).join(', ');
            const suffix = matches.length > 3 ? ` and ${matches.length - 3} more` : '';
            this.addMessage(`I found ${matches.length} recipes for you! 😋\n\nHow about: ${recipeNames}${suffix}?`, 'bot');

            // Optional: offer to show them (could hook into app logic later)
        } else {
            this.addMessage("Hmm, I couldn't find any recipes matching those exact criteria. 😕 Try different ingredients or switch the Veg/Non-Veg mode!", 'bot');
        }
    }
}

// ===== MODE SWITCHING =====
toggleSwitch.addEventListener('click', () => {
    // switch state
    currentMode = currentMode === 'veg' ? 'nonveg' : 'veg';
    initMode(currentMode);
});

function initMode(mode) {
    const config = modeConfig[mode];
    currentRecipes = config.recipes;

    // 1. Update Layout Classes
    if (mode === 'nonveg') {
        body.classList.add('nonveg-mode');
        labelVeg.classList.remove('active');
        labelNonVeg.classList.add('active');
    } else {
        body.classList.remove('nonveg-mode');
        labelVeg.classList.add('active');
        labelNonVeg.classList.remove('active');
    }

    // 2. Update Text & Branding
    logoIcon.textContent = config.logoIcon;
    logoAccent.textContent = config.accent;
    heroBadge.textContent = config.heroBadge;
    heroTitle.innerHTML = `${config.heroTitle}<span class="hero-title-accent" id="heroTitleAccent">${config.heroTitleAccent}</span>`;
    heroSubtitle.textContent = config.heroSubtitle;
    statRecipes.textContent = mode === 'veg' ? "200+" : "500+"; // dynamic fake stats
    searchSubtitle.textContent = config.searchSubtitle;
    featuresBadge.textContent = config.featuresBadge;
    featuresTitle.textContent = config.featuresTitle;
    featuresSubtitle.textContent = config.featuresSubtitle;

    // Update footer
    footerIcon.textContent = config.logoIcon;
    footerName2.textContent = config.accent;
    footerTagline.textContent = config.footerTagline;
    footerCopy.innerHTML = config.copy;

    // 3. Update Filters
    filterPillsContainer.innerHTML = config.filters.map(f => `
        <button class="filter-pill ${activeFilter === f.id ? 'active' : ''}" data-filter="${f.id}">
            <span class="pill-icon">${f.icon}</span> ${f.label}
        </button>
    `).join('');

    // Re-attach listeners to new filter pills
    document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            setActiveFilter(pill.dataset.filter);
            filterAndRender();
        });
    });

    // 4. Update Suggestions
    searchSuggestions.innerHTML = `<span class="suggestion-label">Popular:</span>` + config.suggestions.map(s => `
        <button class="suggestion-chip" data-ingredient="${s.id}">${s.label}</button>
    `).join('');

    // Re-attach listeners to new chips
    document.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const ingredient = chip.dataset.ingredient;
            ingredientSearch.value = ingredient;
            searchQuery = ingredient.toLowerCase();
            searchClear.classList.add('visible');
            filterAndRender();
        });
    });

    // 5. Update Features Grid
    featuresGrid.innerHTML = config.features.map(f => `
        <div class="feature-card animate-on-scroll visible">
            <div class="feature-icon-wrap" style="--accent: ${f.color};">
                <span class="feature-icon">${f.icon}</span>
            </div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
        </div>
    `).join('');

    // Reset Search & Filter on mode switch, or keep? Let's reset for cleaner UX
    // activeFilter = 'all'; // Optional: keep filter if exists in both? Na, cleaner to reset
    // setActiveFilter('all');
    filterAndRender();
}

// ===== PARTICLES =====
function createParticles() {
    const heroParticles = document.getElementById('heroParticles');
    heroParticles.innerHTML = '';
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.setProperty('--duration', (3 + Math.random() * 5) + 's');
        particle.style.setProperty('--delay', (Math.random() * 5) + 's');
        const colors = ['#22c55e', '#10b981', '#84cc16', '#4ade80', '#34d399'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        heroParticles.appendChild(particle);
    }
}

// ===== NAVBAR =====
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navSearchBtn.addEventListener('click', () => {
    document.getElementById('search').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => ingredientSearch.focus(), 600);
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== SEARCH =====
let searchTimeout;
ingredientSearch.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchQuery = e.target.value.trim().toLowerCase();
    searchClear.classList.toggle('visible', searchQuery.length > 0);

    searchTimeout = setTimeout(() => {
        filterAndRender();
    }, 250);
});

searchClear.addEventListener('click', () => {
    ingredientSearch.value = '';
    searchQuery = '';
    searchClear.classList.remove('visible');
    filterAndRender();
    ingredientSearch.focus();
});

// ===== FILTERS =====
function setActiveFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p.dataset.filter === filter));
}

// ===== FILTER + RENDER =====
function filterAndRender() {
    let filtered = [...currentRecipes]; // use current set

    // Search by ingredient or title
    if (searchQuery) {
        const terms = searchQuery.split(',').map(t => t.trim()).filter(Boolean);
        filtered = filtered.filter(recipe => {
            const searchable = [
                recipe.title.toLowerCase(),
                recipe.description.toLowerCase(),
                ...recipe.ingredients.map(i => i.toLowerCase())
            ].join(' ');

            return terms.every(term => searchable.includes(term));
        });
    }

    // Dietary filter
    if (activeFilter !== 'all') {
        filtered = filtered.filter(recipe => recipe.tags.includes(activeFilter));
    }

    renderRecipes(filtered);
}

// ===== RENDER RECIPES =====
function renderRecipes(list) {
    if (list.length === 0) {
        recipeGrid.innerHTML = '';
        noResults.style.display = 'block';
        recipesCount.textContent = 'No recipes found';
        return;
    }

    noResults.style.display = 'none';
    recipesCount.textContent = list.length === currentRecipes.length
        ? `Showing all ${list.length} recipes`
        : `Showing ${list.length} of ${currentRecipes.length} recipes`;

    recipeGrid.innerHTML = list.map((recipe, idx) => `
        <article class="recipe-card" data-id="${recipe.id}" style="animation-delay: ${idx * 0.08}s" onclick="openModal('${recipe.id}')">
            <div class="recipe-card-image">
                <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
                <div class="recipe-card-badges">
                    ${renderBadges(recipe.tags)}
                </div>
                <div class="recipe-card-time">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    ${recipe.time} min
                </div>
            </div>
            <div class="recipe-card-body">
                <h3 class="recipe-card-title">${recipe.title}</h3>
                <p class="recipe-card-desc">${recipe.description}</p>
                <div class="recipe-card-footer">
                    <div class="recipe-card-meta">
                        <span class="recipe-meta-item">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                            ${recipe.servings} servings
                        </span>
                        <span class="recipe-meta-item">🔥 ${recipe.nutrition.calories} cal</span>
                    </div>
                    <span class="recipe-difficulty difficulty-${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
            </div>
        </article>
    `).join('');
}

function renderBadges(tags) {
    return tags.slice(0, 2).map(tag => `<span class="recipe-badge ${tag}">${formatTag(tag)}</span>`).join('');
}

function formatTag(tag) {
    return tag.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('-');
}

// ===== MODAL =====
function openModal(id) {
    const recipe = currentRecipes.find(r => r.id === id);
    if (!recipe) return;

    document.getElementById('modalImage').src = recipe.image;
    document.getElementById('modalImage').alt = recipe.title;
    document.getElementById('modalTitle').textContent = recipe.title;

    document.getElementById('modalTags').innerHTML = recipe.tags.map(tag =>
        `<span class="modal-tag">${formatTag(tag)}</span>`
    ).join('');

    document.getElementById('modalMeta').innerHTML = `
        <span class="modal-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${recipe.time} minutes
        </span>
        <span class="modal-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            ${recipe.servings} servings
        </span>
        <span class="modal-meta-item">📊 ${recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}</span>
    `;

    document.getElementById('modalIngredients').innerHTML = recipe.ingredients.map(ing =>
        `<li><span class="ingredient-bullet"></span>${ing}</li>`
    ).join('');

    const n = recipe.nutrition;
    document.getElementById('modalNutrition').innerHTML = `
        <div class="nutrition-item"><span class="nutrition-value">${n.calories}</span><span class="nutrition-label">Calories</span></div>
        <div class="nutrition-item"><span class="nutrition-value">${n.protein}</span><span class="nutrition-label">Protein</span></div>
        <div class="nutrition-item"><span class="nutrition-value">${n.carbs}</span><span class="nutrition-label">Carbs</span></div>
        <div class="nutrition-item"><span class="nutrition-value">${n.fat}</span><span class="nutrition-label">Fat</span></div>
    `;

    document.getElementById('modalInstructions').innerHTML = recipe.instructions.map(step =>
        `<li>${step}</li>`
    ).join('');

    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    recipeModal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
recipeModal.addEventListener('click', (e) => {
    if (e.target === recipeModal) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===== TRANSLATION DATA =====
const translations = {
    en: {
        heroBadge: "🌱 Plant-Powered Recipe Discovery",
        heroBadgeNonVeg: "🔥 Flame-Grilled Recipe Discovery",
        heroTitle: "Eat Green,<br>",
        heroTitleAccent: "Live Fresh",
        heroTitleNonVeg: "Savor the<br>",
        heroTitleAccentNonVeg: "Authentic Taste",
        heroSubtitle: "Discover vibrant vegetarian & vegan recipes made from what's in your kitchen.",
        heroSubtitleNonVeg: "Discover hearty meat-based recipes, classic comfort foods, and high-protein meals.",
        btnFind: "Find Recipes",
        btnBrowse: "Browse All",
        statsRecipes: "Recipes",
        statsCuisines: "Cuisines",
        lblScroll: "Scroll to explore",
        navRecipes: "Recipes",
        navSearch: "Smart Search",
        navFeatures: "Features",
        navSearchBtn: "Search",
        filters: {
            all: "All",
            indian: "Indian",
            chinese: "Chinese",
            vegan: "Vegan",
            vegetarian: "Vegetarian",
            glutenfree: "Gluten-Free",
            keto: "Keto",
            lowcarb: "Low-Carb",
            highprotein: "High-Protein",
            nonveg: "Meat Lovers",
            pescatarian: "Seafood",
            spicy: "Spicy"
        }
    },
    hi: {
        heroBadge: "🌱 पौधों पर आधारित रेसिपी खोज",
        heroBadgeNonVeg: "🔥 ग्रिल्ड रेसिपी खोज",
        heroTitle: "हरा खाओ,<br>",
        heroTitleAccent: "ताज़ा जियो",
        heroTitleNonVeg: "स्वाद लो<br>",
        heroTitleAccentNonVeg: "असली ज़ायके का",
        heroSubtitle: "अपनी रसोई में मौजूद सामग्री से जीवंत शाकाहारी और वेगन रेसिपी खोजें।",
        heroSubtitleNonVeg: "दिलकश मांसाहारी रेसिपी, क्लासिक भोजन और उच्च-प्रोटीन भोजन खोजें।",
        btnFind: "रेसिपी खोजें",
        btnBrowse: "सभी देखें",
        statsRecipes: "रेसिपी",
        statsCuisines: "व्यंजन",
        lblScroll: "एक्सप्लोर करने के लिए स्क्रॉल करें",
        navRecipes: "रेसिपी",
        navSearch: "स्मार्ट सर्च",
        navFeatures: "विशेषताएं",
        navSearchBtn: "खोजें",
        filters: {
            all: "सभी",
            indian: "भारतीय",
            chinese: "चीनी",
            vegan: "वेगन",
            vegetarian: "शाकाहारी",
            glutenfree: "ग्लूटेन-फ्री",
            keto: "कीटो",
            lowcarb: "लो-कार्ब",
            highprotein: "हाई-प्रोटीन",
            nonveg: "मांसाहारी",
            pescatarian: "सीफूड",
            spicy: "तीखा"
        }
    }
};

let currentLang = 'en';

// ===== THEME & LANGUAGE ELEMENTS =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const langToggle = document.getElementById('langToggle');
const langText = langToggle.querySelector('.lang-text');

// ===== THEME LOGIC =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.textContent = '🌙';
    } else {
        themeIcon.textContent = '☀️';
    }
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeIcon.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ===== LANGUAGE LOGIC =====
function setLanguage(lang) {
    currentLang = lang;
    langText.textContent = lang === 'en' ? 'HI' : 'EN'; // Show opposite to toggle

    const t = translations[lang];
    const isVeg = currentMode === 'veg';

    // Static Elements
    document.querySelector('a[href="#recipes"]').textContent = t.navRecipes;
    document.querySelector('a[href="#search"]').textContent = t.navSearch;
    document.querySelector('a[href="#features"]').textContent = t.navFeatures;
    document.getElementById('navSearchBtn').lastChild.textContent = t.navSearchBtn;

    document.querySelector('.hero-stat:nth-child(1) .hero-stat-label').textContent = t.statsRecipes;
    document.querySelector('.hero-stat:nth-child(3) .hero-stat-label').textContent = t.statsCuisines;
    document.querySelector('.hero-scroll-indicator span').textContent = t.lblScroll;

    // Dynamic Mode-based Text
    heroBadge.textContent = isVeg ? t.heroBadge : t.heroBadgeNonVeg;
    heroTitle.innerHTML = `${isVeg ? t.heroTitle : t.heroTitleNonVeg}<span class="hero-title-accent" id="heroTitleAccent">${isVeg ? t.heroTitleAccent : t.heroTitleAccentNonVeg}</span>`;
    heroSubtitle.textContent = isVeg ? t.heroSubtitle : t.heroSubtitleNonVeg;

    // Buttons
    document.querySelector('.btn-primary').lastChild.textContent = t.btnFind;
    document.querySelector('.btn-ghost').textContent = t.btnBrowse;

    // Filters (Update Labels)
    const filterMap = {
        'all': t.filters.all,
        'indian': t.filters.indian,
        'chinese': t.filters.chinese,
        'vegan': t.filters.vegan,
        'vegetarian': t.filters.vegetarian,
        'gluten-free': t.filters.glutenfree,
        'keto': t.filters.keto,
        'low-carb': t.filters.lowcarb,
        'high-protein': t.filters.highprotein,
        'non-veg': t.filters.nonveg,
        'pescatarian': t.filters.pescatarian,
        'spicy': t.filters.spicy
    };

    document.querySelectorAll('.filter-pill').forEach(pill => {
        const id = pill.dataset.filter;
        // Find matching key in filterMap (handle hyphenated vs non)
        if (filterMap[id]) {
            pill.childNodes[2].textContent = " " + filterMap[id];
        }
    });

    // Update Features Titles
    const featureTitles = lang === 'en' ?
        (isVeg ? modeConfig.veg.features : modeConfig.nonveg.features).map(f => f.title) :
        ['स्मार्ट मैचिंग', isVeg ? 'आहार फ़िल्टर' : 'प्रोटीन पावर', 'पोषण जानकारी', isVeg ? 'स्टेप-बाय-स्टेप' : 'शेफ मोड'];

    const featureCards = document.querySelectorAll('.feature-card h3');
    featureCards.forEach((el, idx) => {
        if (featureTitles[idx]) el.textContent = featureTitles[idx];
    });
}

langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'hi' : 'en';
    setLanguage(newLang);
});

// Update initMode to respect language
const originalInitMode = initMode;
initMode = function (mode) {
    originalInitMode(mode);
    setLanguage(currentLang);
};

// ===== INITIALIZATION =====
initTheme();
