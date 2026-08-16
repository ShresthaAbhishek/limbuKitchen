import { MenuCategory } from '@/types/menu';

export const MENU: MenuCategory[] = [
  {
    "category": "Appetizers",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "gobi-manchurian",
        "name": "Gobi Manchurian",
        "description": "Crispy cauliflower florets tossed in a sweet, tangy, and spicy Indo-Chinese sauce.",
        "story": "A legendary Indo-Chinese creation that perfectly marries the texture of Indian fritters with bold, wok-tossed Chinese sauces. Gobi Manchurian is a masterpiece of balance—simultaneously crispy, sweet, savory, and fiery. It has become a staple across the Himalayas for anyone seeking a profoundly satisfying, flavor-packed vegetarian appetizer.",
        "ingredients": [
          "Cauliflower",
          "Soy Sauce",
          "Chili Paste",
          "Garlic",
          "Ginger"
        ],
        "process": "Fresh cauliflower florets are coated in a light batter and deep-fried until perfectly crisp. They are then vigorously wok-tossed on high heat with a tangy, spicy, umami-rich sauce until every floret is beautifully coated.",
        "origin": "Indo-Chinese fusion, heavily popularized in Nepal.",
        "price": 8.50,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Spicy",
          "Crowd Pleaser"
        ],
        "modifiers": []
      },
      {
        "id": "sausage-on-stick",
        "name": "Sausage on Stick",
        "description": "Juicy, grilled Nepali-style sausage served on a stick, accompanied by our signature fiery tomato chutney.",
        "story": "Street corners in Kathmandu come alive in the evenings with the sizzle of these sausages. They are an irresistible, nostalgic snack—simple yet deeply satisfying. Walking through the lively lanes of Thamel, a stick of hot, juicy sausage is the quintessential taste of the bustling city nightlife.",
        "ingredients": [
          "Quality Sausage",
          "Nepali Spices",
          "Tomato Chutney"
        ],
        "process": "The sausages are scored and grilled until perfectly blistered and juicy, then served immediately with a spicy dipping sauce.",
        "origin": "",
        "price": 5.99,
        "tags": [
          "Crowd Pleaser"
        ],
        "modifiers": []
      },
      {
        "id": "samosa",
        "name": "Samosa",
        "description": "Golden, flaky pastry pyramids generously filled with a spiced mixture of potatoes and green peas, served alongside sweet and tangy tamarind chutney.",
        "story": "A timeless classic. Samosas are more than an appetizer; they are a ritual. Brought over ancient trade routes and embraced across South Asia, our Samosas are handcrafted daily. The delicate, crispy shell breaks away to reveal a steaming, fragrant interior—a perfect harmony of texture and spice.",
        "ingredients": [
          "Flour Pastry",
          "Spiced Potatoes",
          "Green Peas",
          "Cumin & Coriander"
        ],
        "process": "The dough is hand-rolled and shaped into cones, stuffed with the savory potato filling, and deep-fried slowly until blistered and golden brown.",
        "origin": "",
        "price": 4.99,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "sha-phaley",
        "name": "Sha phaley",
        "description": "Tibetan-style deep-fried bread pockets stuffed with savory, spiced meat. Crispy on the outside, incredibly juicy inside.",
        "story": "Originating from the high plateaus of Tibet, Sha Phaley is a beloved comfort food. Imagine a golden, crispy crust that shatters upon the first bite, giving way to a rich, steaming filling of spiced meat. It's an indulgent, hearty bite often paired with a sharp, spicy dipping sauce that warms you from the inside out.",
        "ingredients": [
          "Wheat Flour Dough",
          "Minced Meat",
          "Onions & Scallions",
          "Ginger & Garlic"
        ],
        "process": "The meat is heavily seasoned and sealed inside half-moon dough pockets, which are then deep-fried until perfectly crispy on the outside while trapping all the flavorful juices inside.",
        "origin": "",
        "price": 6.5,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "laphing",
        "name": "Laphing",
        "description": "A sensory revelation. Translucent, cold, and fiery mung bean starch noodles swimming in a wildly intense, lip-numbing soy and garlic chili broth.",
        "story": "Originating in northern Tibet and perfected in the bustling, incense-filled streets of Boudhanath, Kathmandu, Laphing is not just food—it's an adrenaline rush. The vendor swiftly rolls the smooth, gelatinous starch with a potent, secret paste of raw garlic, sesame oil, and blistering chilies. Sliced into thick, wobbly ribbons and drenched in a fiercely cold, dark soy-vinegar broth, the contrast between the chilled temperature and the explosive, numbing heat creates an unforgettable culinary thrill.",
        "ingredients": [
          "Mung Bean Starch",
          "Soy Sauce",
          "Chili Paste",
          "Garlic",
          "Sesame Oil"
        ],
        "process": "Mung bean starch is boiled and set into a smooth, wobbly jelly, then rolled with a potent paste of garlic, sesame, and soy. It is cut into ribbons and served bathed in a fiercely cold, spicy broth.",
        "origin": "",
        "price": 6.5,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": [
          {
            "name": "Jhol",
            "price": 0.75
          },
          {
            "name": "Chips",
            "price": 1.25
          }
        ]
      },
      {
        "id": "chatpatey",
        "name": "Chatpatey",
        "description": "The undisputed king of Himalayan street snacks. A wildly crunchy, ferociously tangy, and spicy explosion of puffed rice, fresh aromatics, and roasted mustard oil.",
        "story": "Chatpatey translates literally to 'tangy and spicy'—and it absolutely delivers. To eat Chatpatey is to be transported to a crowded Kathmandu intersection at dusk. It is traditionally mixed at lightning speed in a dented steel bowl by a roadside vendor, who aggressively tosses puffed rice, boiled potatoes, sharp red onions, and fresh cilantro with a fiery, tart spice blend. Served in a humble cone of newspaper, every bite bursts with crunch, searing heat, sharp citrus tang, and the deep, earthy, unmistakable aroma of raw mustard oil.",
        "ingredients": [
          "Puffed Rice",
          "Boiled Potatoes",
          "Red Onions",
          "Mustard Oil",
          "Chaat Masala"
        ],
        "process": "All ingredients are tossed vigorously with lemon juice, mustard oil, and our house spice blend right before serving to maintain the perfect crunch.",
        "origin": "",
        "price": 4.99,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": [
          {
            "name": "Sukuti",
            "price": 3.0
          }
        ]
      },
      {
        "id": "sel-roti",
        "name": "Sel Roti",
        "description": "A traditional, sweet, ring-shaped rice bread, deep-fried to a perfect golden crispness with a soft, chewy interior.",
        "story": "Sel Roti is synonymous with celebration. No Nepali festival, especially Dashain or Tihar, is complete without the sweet aroma of rice flour frying in ghee. Making Sel Roti is an art form—pouring the batter by hand into a perfect ring requires years of practice. It's a taste of home, heritage, and joy.",
        "ingredients": [
          "Rice Flour",
          "Ghee",
          "Sugar",
          "Cardamom"
        ],
        "process": "Rice is soaked, ground into a fine paste, and mixed with sugar and aromatics. The batter is then carefully hand-poured into hot oil in circular shapes and fried until golden.",
        "origin": "",
        "price": 3.5,
        "tags": [
          "Vegetarian",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "pani-puri",
        "name": "Pani Puri",
        "description": "Delicate, crispy semolina shells packed with spiced potatoes and flooded with an intensely tangy, icy, and spicy mint-tamarind water. Eat it in one bite.",
        "story": "Pani Puri is not just street food; it is a rapid-fire, communal event. Across South Asia, gathering around a Pani Puri cart is a cherished ritual. The vendor works at blinding speed, expertly puncturing the delicate, golden sphere with his thumb, stuffing it with a warm, earthy mash of spiced potatoes and chickpeas, and then dunking it into a vat of chilled, vibrant green tamarind-mint-chili water. He hands it to you, dripping. You must eat it whole, instantly. As the shell shatters, an absolute explosion of sweet, sour, spicy, and icy flavors floods your palate. It is pure, chaotic joy.",
        "ingredients": [
          "Semolina Puris",
          "Tamarind Water",
          "Spiced Mashed Potatoes",
          "Chickpeas",
          "Mint & Coriander"
        ],
        "process": "The semolina shells are fried until perfectly puffed and crisp. They are carefully punctured and filled with a savory mix of mashed potatoes, chickpeas, and a custom blend of Himalayan spices, before being flooded with chilled, mint-coriander-tamarind water.",
        "origin": "",
        "price": 5.99,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "sargemba",
        "name": "Sargemba",
        "description": "A traditional Limbu blood sausage made with pork, yangben, rice and spices.",
        "story": "Sargemba is the crown jewel of Limbu culinary heritage, originating from the eastern hills of Nepal. It showcases the indigenous knowledge of foraging Yangben (lichen) and zero-waste meat preparation. It's traditionally served during major festivals like Chasok Tangnam and special ceremonies.",
        "ingredients": [
          "Pork Blood",
          "Yangben (Wild Edible Lichen)",
          "Rice",
          "Spices",
          "Pork Intestine Casing"
        ],
        "process": "A revered indigenous dish of the Limbu people. Yangben (wild lichen) is meticulously cleaned, boiled with ash to remove bitterness, and then mixed with pork blood, rice, and spices. The mixture is stuffed into casings and boiled until firm, then sliced and pan-fried.",
        "origin": "Eastern hills of Nepal. A staple for the Limbu indigenous communities, typically eaten during Chasok Tangnam (harvest festival) and special gatherings.",
        "price": 7.5,
        "tags": [
          "Limbu Authentic",
          "Must Try"
        ],
        "modifiers": []
      },
      {
        "id": "chicken-lollipop",
        "name": "Chicken Lollipop",
        "description": "Frenched chicken winglets, heavily marinated in a fiery red spice blend, and deep-fried until perfectly crisp.",
        "story": "A legendary staple of Indo-Chinese cuisine, Chicken Lollipops are the ultimate crowd-pleaser. The wings are expertly 'frenched' to push the meat to one end, creating a convenient handle for a very messy, very delicious experience. Marinated in ginger, garlic, and fiery chilies, they are irresistible.",
        "ingredients": [
          "Chicken Wings",
          "Ginger Garlic Paste",
          "Chili Powder",
          "Soy Sauce"
        ],
        "process": "The meat on the wings is carved loose and pushed to the base. They are marinated in a vibrant red spice mix, dusted with cornstarch, and fried at high heat for maximum crunch.",
        "origin": "",
        "price": 8.0,
        "tags": [
          "Authentic"
        ],
        "modifiers": [
          {
            "name": "Chilli",
            "price": 1.75
          }
        ]
      },
      {
        "id": "chicken-65",
        "name": "Chicken 65",
        "description": "Bite-sized, deep-fried chicken tossed aggressively with curry leaves, mustard seeds, and vibrant red chilies.",
        "story": "Rumored to have been invented in 1965 at the Buhari Hotel in Chennai, this iconic dish has conquered the subcontinent. What makes it spectacular is the aggressive tempering (tadka) of fresh curry leaves and chilies at the very end, wrapping the crispy chicken in an intoxicating, spicy aroma.",
        "ingredients": [
          "Boneless Chicken",
          "Curry Leaves",
          "Dry Red Chilies",
          "Mustard Seeds",
          "Yogurt"
        ],
        "process": "Chicken is marinated, fried crisp, and then immediately flash-tossed in a hot wok with blooming curry leaves, chilies, and a touch of yogurt for tanginess.",
        "origin": "",
        "price": 7.75,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "chicken-manchurian",
        "name": "Chicken Manchurian",
        "description": "Crispy fried chicken bites wok-tossed in an intensely savory, sweet, and spicy dark soy and garlic sauce.",
        "story": "The crown jewel of Indo-Chinese fusion. Created in the 1970s by a Chinese chef in Kolkata, Manchurian sauce is a masterclass in umami. The crispy chicken absorbs the sticky, ginger-garlic heavy sauce, resulting in a dish that perfectly bridges two ancient culinary worlds.",
        "ingredients": [
          "Boneless Chicken",
          "Dark Soy Sauce",
          "Minced Garlic & Ginger",
          "Green Chilies",
          "Spring Onions"
        ],
        "process": "Batter-fried chicken pieces are rapidly wok-tossed in a reduced sauce of soy, garlic, vinegar, and chilies until deeply coated and caramelized.",
        "origin": "",
        "price": 7.75,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "malekhu-macha",
        "name": "Malekhu Macha",
        "description": "Crispy, deep-fried river fish marinated in an authentic, zesty Nepali spice blend. A true highway delicacy.",
        "story": "Named after Malekhu, a bustling town on the Prithvi Highway connecting Kathmandu to the rest of Nepal. The town is famous for one thing: the smell of fresh river fish frying in massive iron woks. Travelers stop specifically for this dish, and we bring that exact crispy, spicy highway experience directly to you.",
        "ingredients": [
          "Fresh Fish",
          "Turmeric",
          "Cumin & Coriander",
          "Mustard Oil"
        ],
        "process": "The fish is marinated in a dry spice rub and flash-fried whole or in large chunks in hot mustard oil, granting it a spectacular crunchy exterior and tender center.",
        "origin": "",
        "price": 8.95,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "veggie-pakora",
        "name": "Veggie Pakora",
        "description": "Crispy, golden fritters made from a spiced batter of chickpea flour enveloping fresh seasonal vegetables.",
        "story": "When the monsoon rains hit the Himalayas, Pakoras are the immediate answer. These fritters are the ultimate rainy-day comfort food. The earthy flavor of besan (chickpea flour) combined with whole coriander seeds and fresh veggies makes for a beautifully crunchy bite, perfectly paired with our vibrant mint chutney.",
        "ingredients": [
          "Mixed Vegetables",
          "Chickpea Flour (Besan)",
          "Coriander Seeds",
          "Turmeric",
          "Chilies"
        ],
        "process": "Vegetables are julienned, folded into a spiced chickpea batter, and dropped into hot oil to form delightfully irregular, crispy fritters.",
        "origin": "",
        "price": 6.75,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Chilli (Nepali Style)",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "chicken-chilli",
        "name": "Chicken Chilli",
        "description": "A spicy stir-fry of your choice of meat or vegetables, tossed with peppers, onions, and Nepali spices for a bold, flavorful kick.",
        "story": "An Indo-Chinese culinary marvel that perfectly marries the heat of regional chilies with savory, tangy soy-based sauces.",
        "ingredients": [
          "Bell Peppers",
          "Onions",
          "Green Chilies",
          "Soy Sauce",
          "Ginger Garlic Paste"
        ],
        "process": "Battered and deep-fried until crispy, then vigorously tossed in a fiery, tangy sauce with crisp peppers and onions.",
        "origin": "",
        "price": 9.99,
        "tags": [
          "Spicy",
          "Tangy"
        ],
        "modifiers": []
      },
      {
        "id": "paneer-chilli",
        "name": "Paneer Chilli",
        "description": "A spicy stir-fry of your choice of meat or vegetables, tossed with peppers, onions, and Nepali spices for a bold, flavorful kick.",
        "story": "An Indo-Chinese culinary marvel that perfectly marries the heat of regional chilies with savory, tangy soy-based sauces.",
        "ingredients": [
          "Bell Peppers",
          "Onions",
          "Green Chilies",
          "Soy Sauce",
          "Ginger Garlic Paste"
        ],
        "process": "Battered and deep-fried until crispy, then vigorously tossed in a fiery, tangy sauce with crisp peppers and onions.",
        "origin": "",
        "price": 11.75,
        "tags": [
          "Vegetarian",
          "Spicy",
          "Tangy"
        ],
        "modifiers": []
      },
      {
        "id": "alu-chilli",
        "name": "Alu Chilli",
        "description": "A spicy stir-fry of your choice of meat or vegetables, tossed with peppers, onions, and Nepali spices for a bold, flavorful kick.",
        "story": "An Indo-Chinese culinary marvel that perfectly marries the heat of regional chilies with savory, tangy soy-based sauces.",
        "ingredients": [
          "Bell Peppers",
          "Onions",
          "Green Chilies",
          "Soy Sauce",
          "Ginger Garlic Paste"
        ],
        "process": "Battered and deep-fried until crispy, then vigorously tossed in a fiery, tangy sauce with crisp peppers and onions.",
        "origin": "",
        "price": 7.75,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Spicy",
          "Tangy"
        ],
        "modifiers": []
      },
      {
        "id": "fish-chilli-tilapia",
        "name": "Fish Chilli (Tilapia)",
        "description": "A spicy stir-fry of your choice of meat or vegetables, tossed with peppers, onions, and Nepali spices for a bold, flavorful kick.",
        "story": "An Indo-Chinese culinary marvel that perfectly marries the heat of regional chilies with savory, tangy soy-based sauces.",
        "ingredients": [
          "Bell Peppers",
          "Onions",
          "Green Chilies",
          "Soy Sauce",
          "Ginger Garlic Paste"
        ],
        "process": "Battered and deep-fried until crispy, then vigorously tossed in a fiery, tangy sauce with crisp peppers and onions.",
        "origin": "",
        "price": 10.99,
        "tags": [
          "Spicy",
          "Tangy"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Sadeko",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "wai-wai-sadeko",
        "name": "Wai wai Sadeko (Instant noodles)",
        "description": "Sadeko is a Nepali dish of cold-marinated ingredients mixed with spices, mustard oil, chili, garlic, onion, and lemon juice. \"Sadeko\" means \"marinated\" in Nepali.",
        "story": "'Sadeko' translates to marinated or tossed. This preparation style is famous in Nepal for turning simple ingredients into intensely flavorful, zesty side dishes.",
        "ingredients": [
          "Lemon Juice",
          "Mustard Oil",
          "Fresh Chilies",
          "Red Onion",
          "Cilantro"
        ],
        "process": "Ingredients are flash-cooked or used fresh, then vigorously tossed by hand with a sharp, tangy, and spicy dressing to ensure maximum flavor penetration.",
        "origin": "",
        "price": 6.5,
        "tags": [
          "Spicy",
          "Cold Salad"
        ],
        "modifiers": []
      },
      {
        "id": "bodel-sadeko",
        "name": "Bodel Sadeko (Pork Belly)",
        "description": "Sadeko is a Nepali dish of cold-marinated ingredients mixed with spices, mustard oil, chili, garlic, onion, and lemon juice. \"Sadeko\" means \"marinated\" in Nepali.",
        "story": "'Sadeko' translates to marinated or tossed. This preparation style is famous in Nepal for turning simple ingredients into intensely flavorful, zesty side dishes.",
        "ingredients": [
          "Lemon Juice",
          "Mustard Oil",
          "Fresh Chilies",
          "Red Onion",
          "Cilantro"
        ],
        "process": "Ingredients are flash-cooked or used fresh, then vigorously tossed by hand with a sharp, tangy, and spicy dressing to ensure maximum flavor penetration.",
        "origin": "",
        "price": 11.5,
        "tags": [
          "Spicy",
          "Cold Salad"
        ],
        "modifiers": []
      },
      {
        "id": "bhatmas-sadeko",
        "name": "Bhatmas Sadeko (Soybeans)",
        "description": "Sadeko is a Nepali dish of cold-marinated ingredients mixed with spices, mustard oil, chili, garlic, onion, and lemon juice. \"Sadeko\" means \"marinated\" in Nepali.",
        "story": "'Sadeko' translates to marinated or tossed. This preparation style is famous in Nepal for turning simple ingredients into intensely flavorful, zesty side dishes.",
        "ingredients": [
          "Lemon Juice",
          "Mustard Oil",
          "Fresh Chilies",
          "Red Onion",
          "Cilantro"
        ],
        "process": "Ingredients are flash-cooked or used fresh, then vigorously tossed by hand with a sharp, tangy, and spicy dressing to ensure maximum flavor penetration.",
        "origin": "",
        "price": 5.5,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Spicy",
          "Gluten-Free",
          "Cold Salad"
        ],
        "modifiers": []
      },
      {
        "id": "peanut-sadeko",
        "name": "Peanut Sadeko",
        "description": "Sadeko is a Nepali dish of cold-marinated ingredients mixed with spices, mustard oil, chili, garlic, onion, and lemon juice. \"Sadeko\" means \"marinated\" in Nepali.",
        "story": "'Sadeko' translates to marinated or tossed. This preparation style is famous in Nepal for turning simple ingredients into intensely flavorful, zesty side dishes.",
        "ingredients": [
          "Lemon Juice",
          "Mustard Oil",
          "Fresh Chilies",
          "Red Onion",
          "Cilantro"
        ],
        "process": "Ingredients are flash-cooked or used fresh, then vigorously tossed by hand with a sharp, tangy, and spicy dressing to ensure maximum flavor penetration.",
        "origin": "",
        "price": 5.5,
        "tags": [
          "Spicy",
          "Cold Salad"
        ],
        "modifiers": []
      },
      {
        "id": "sukuti-sadeko",
        "name": "Sukuti Sadeko (Water Buffalo)",
        "description": "Sadeko is a Nepali dish of cold-marinated ingredients mixed with spices, mustard oil, chili, garlic, onion, and lemon juice. \"Sadeko\" means \"marinated\" in Nepali.",
        "story": "'Sadeko' translates to marinated or tossed. This preparation style is famous in Nepal for turning simple ingredients into intensely flavorful, zesty side dishes.",
        "ingredients": [
          "Lemon Juice",
          "Mustard Oil",
          "Fresh Chilies",
          "Red Onion",
          "Cilantro"
        ],
        "process": "Ingredients are flash-cooked or used fresh, then vigorously tossed by hand with a sharp, tangy, and spicy dressing to ensure maximum flavor penetration.",
        "origin": "",
        "price": 13.99,
        "tags": [
          "Spicy",
          "Cold Salad"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Nepali BBQ",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "sekuwa",
        "name": "Sekuwa",
        "description": "Char-grilled and roasted meat, seasoned overnight in aromatic Nepali spices and mustard oil. Choose your meat: Chicken ($10.50) · Pork ($11.50) · Mutton ($13.50).",
        "story": "These bold, smoky dishes represent the heart of Newari and regional Nepali celebrations. Sekuwa is traditionally prepared over an open wood fire, and the char and smokiness are as essential as the spice. Every region of Nepal guards its own spice blend and marination secret — ours draws from the eastern hills of the Limbu heartland.",
        "ingredients": [
          "Marinated Meat",
          "Mustard Oil",
          "Fenugreek Seeds",
          "Dry Chili",
          "Garlic",
          "Timur (Himalayan Pepper)"
        ],
        "process": "Marinated overnight in potent spices and mustard oil, then roasted over an open flame or pan-fried to achieve a smoky, charred exterior with a tender, juicy interior.",
        "origin": "Rooted in Newari and Limbu traditions of the Kathmandu Valley and Eastern Nepal. Traditionally enjoyed as a celebratory appetizer with beaten rice (chiura) and achar.",
        "price": 10.50,
        "tags": [
          "Gluten-Free",
          "Char-grilled"
        ]
      },
      {
        "id": "choila",
        "name": "Choila",
        "description": "Grilled meat tossed in mustard oil, garlic, chili, and Nepali herbs. A bold Newari classic. Choose your meat: Chicken ($10.50) · Pork ($11.50) · Mutton ($13.50).",
        "story": "Choila is the soul of Newari feasting — grilled, charred, then vigorously tossed with bold aromatics and tempered mustard oil. It is the centerpiece of the Newari 'Khaja Set' and consumed at nearly every festival and gathering across the Kathmandu Valley.",
        "ingredients": [
          "Marinated Meat",
          "Mustard Oil",
          "Fenugreek Seeds",
          "Dry Chili",
          "Garlic"
        ],
        "process": "Marinated overnight in potent spices and mustard oil, then roasted over an open flame or pan-fried to achieve a smoky, charred exterior.",
        "origin": "A quintessential Newari dish originating from the Kathmandu Valley. An essential element of the Newari Khaja Set, consumed communally at festivals, weddings, and celebrations.",
        "price": 10.50,
        "tags": [
          "Gluten-Free",
          "Char-grilled"
        ]
      },
      {
        "id": "taas",
        "name": "Taas",
        "description": "Thinly sliced meat pan-fried to a crispy golden finish with Nepali spices, typically served with beaten rice. Choose your meat: Pork ($11.50) · Mutton ($13.50).",
        "story": "Taas is a specialty of the Terai and Hilly regions, where thinly-sliced meat is pressed flat and pan-fried until gloriously crispy on the outside while staying succulent within. It's a favorite at roadside Nepali dhabas and at family celebrations alike.",
        "ingredients": [
          "Thinly Sliced Meat",
          "Mustard Oil",
          "Fenugreek Seeds",
          "Dry Chili",
          "Garlic"
        ],
        "process": "Marinated overnight in potent spices and mustard oil, then pan-fried on high heat to achieve a crispy exterior while keeping the meat succulent inside.",
        "origin": "Popularized across the Terai and Hill regions of Nepal. A beloved roadside and celebratory dish typically paired with chiura (beaten rice).",
        "price": 11.50,
        "tags": [
          "Gluten-Free",
          "Char-grilled"
        ]
      },
      {
        "id": "sukuti",
        "name": "Sukuti",
        "description": "Smoky dried water buffalo meat sautéed with Nepali spices, garlic, and mustard oil.",
        "story": "These bold, smoky dishes represent the heart of Newari and regional Nepali celebrations, traditionally enjoyed as a robust appetizer with bitten rice.",
        "ingredients": [
          "Marinated Meat",
          "Mustard Oil",
          "Fenugreek Seeds",
          "Dry Chili",
          "Garlic"
        ],
        "process": "Marinated overnight in potent spices and mustard oil, then roasted over an open flame or pan-fried to achieve a smoky, charred exterior.",
        "origin": "",
        "price": 13.99,
        "tags": [
          "Gluten-Free",
          "Char-grilled"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Alu (Potato)",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "mustang-alu",
        "name": "Mustang Alu (Spicy Nepali Fries)",
        "description": "Crispy Spicy pan-fried potatoes seasoned with Himalayan spices.",
        "story": "While not strictly traditional, these universally beloved comfort foods have found a special place in modern Himalayan cafes as satisfying, familiar bites.",
        "ingredients": [
          "Quality Ingredients",
          "Light Seasoning",
          "Cooking Oil"
        ],
        "process": "Prepared with care to achieve a satisfying crunch and comforting texture.",
        "origin": "",
        "price": 7.75,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Spicy",
          "Crowd Pleaser"
        ],
        "modifiers": []
      },
      {
        "id": "alu-mutter",
        "name": "Alu Mutter",
        "description": "A savory dish of spiced potatoes and green peas simmered in a flavorful Nepali gravy.",
        "story": "A savory dish of spiced potatoes and green peas simmered in a flavorful Nepali gravy.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 7.75,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "alu-dhum",
        "name": "Alu Dhum",
        "description": "Tender spiced potatoes slow-cooked in a rich Nepali Spices.",
        "story": "Tender spiced potatoes slow-cooked in a rich Nepali Spices.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 6.75,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "alu-chop",
        "name": "Alu Chop (Nepali Potato Fritter)",
        "description": "Crispy fried potato fritter, seasoned with Nepali spices, served with tangy chutney.",
        "story": "Crispy fried potato fritter, seasoned with Nepali spices, served with tangy chutney.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 5.25,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "pero-alu",
        "name": "Pero Alu (Spicy Potato)",
        "description": "Spicy stir-fried potatoes tossed with Nepali chilies, garlic, and house spices.",
        "story": "Spicy stir-fried potatoes tossed with Nepali chilies, garlic, and house spices.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 7.75,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Spicy",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "tornado-potato",
        "name": "Tornado Potato",
        "description": "Crispy spiral-cut potato on a skewer, seasoned with bold spices and fried to golden.",
        "story": "Crispy spiral-cut potato on a skewer, seasoned with bold spices and fried to golden.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 6.75,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Momo",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "momo",
        "name": "MOMO",
        "description": "Nepali dumplings filled with spiced meat or veggies, influenced by Tibetan flavors and Nepali spices. Choose your filling: Chicken (from $9.50) · Kodo Chicken (from $10.99) · Pork (from $11.50) · Mutton (from $11.50) · Buff (from $12.50) · Veggie (from $8.99). Enjoy them any way you like — Steamed · Fried · Jhol · Chilli · Kotey · Tikka · Sadeko.",
        "story": "Momos originated in Tibet and were brought to the Kathmandu Valley by Newar merchants. Over centuries, Nepali spices transformed it from a simple yak-meat dumpling into the vibrant, spiced cultural phenomenon it is today. Every fold in a momo skin is hand-pleated — a craft passed from grandmother to grandchild across generations in the Himalayas.",
        "ingredients": [
          "Minced Meat/Veggies",
          "Onion",
          "Coriander",
          "Cumin",
          "Flour Wrapper"
        ],
        "process": "The filling is heavily spiced and wrapped by hand into intricate pleats. They are traditionally steamed over boiling water, deep-fried, or pan-seared (Kotey), and paired with a fiery tomato-sesame 'Achar'.",
        "origin": "Tibet, adapted by Nepali communities over centuries. Now the most beloved street food across Nepal — from Kathmandu street corners to the mountain teahouses of the Everest region.",
        "price": 8.99,
        "tags": [
          "Himalayan Classic",
          "Popular"
        ],
        "variants": [
          {
            "name": "Chicken — Steamed / Fried",
            "price": 9.50
          },
          {
            "name": "Chicken — Jhol / Kotey",
            "price": 10.50
          },
          {
            "name": "Chicken — Chilli",
            "price": 11.75
          },
          {
            "name": "Chicken — Tikka",
            "price": 13.75
          },
          {
            "name": "Chicken — Sadeko",
            "price": 12.99
          },
          {
            "name": "Pork — Steamed / Fried",
            "price": 11.50
          },
          {
            "name": "Pork — Jhol / Chilli",
            "price": 12.50
          },
          {
            "name": "Pork — Tikka",
            "price": 14.50
          },
          {
            "name": "Mutton — Steamed / Fried",
            "price": 11.50
          },
          {
            "name": "Mutton — Jhol / Chilli",
            "price": 12.50
          },
          {
            "name": "Buff — Steamed / Fried",
            "price": 12.50
          },
          {
            "name": "Buff — Jhol / Chilli",
            "price": 13.50
          },
          {
            "name": "Veggie — Steamed / Fried",
            "price": 8.99
          },
          {
            "name": "Veggie — Jhol / Chilli",
            "price": 9.99
          },
          {
            "name": "Kodo Chicken — Steamed / Fried",
            "price": 10.99
          }
        ]
      }
    ]
  },
  {
    "category": "Nepali Curries",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "nepali-curry",
        "name": "Nepali Curry",
        "description": "Flavorful and hearty, our Nepali curries are made with fresh spices and herbs, slow-cooked to perfection. Served with rice. Choose your protein: Chicken ($12.50) · Mutton ($14.75) · Pork ($13.75) · Fish ($12.99) · Veggie ($11.99, add Paneer +$2.00).",
        "story": "These timeless curries represent centuries of culinary evolution across the Himalayan foothills and the Indian subcontinent. In Nepal, curry is not a single thing — it is a living tradition, shaped by altitude, season, and the spice wisdom of each community. The Limbu people of the eastern hills bring their own bold signature: fermented ingredients, local timur pepper, and a depth of flavor that no recipe can fully capture.",
        "ingredients": [
          "Tomato Onion Gravy",
          "Garam Masala",
          "Turmeric",
          "Cumin",
          "Timur (Himalayan Pepper)",
          "Fresh Coriander"
        ],
        "process": "Spices are freshly ground and bloomed in oil, then slow-simmered with tomatoes and onions to develop a rich, complex, and velvety gravy. Each protein choice is marinated separately to ensure it carries the curry's full flavor.",
        "origin": "Nepali curry tradition spanning from the Terai lowlands to the mountain villages of the eastern hills. Each region guards its spice blend — ours is rooted in the Limbu tradition of Ilam and Taplejung districts.",
        "price": 11.99,
        "tags": [
          "Gluten-Free",
          "Classic"
        ],
        "variants": [
          {
            "name": "Chicken Curry",
            "price": 12.50
          },
          {
            "name": "Mutton Curry",
            "price": 14.75
          },
          {
            "name": "Pork Curry",
            "price": 13.75
          },
          {
            "name": "Fish Curry",
            "price": 12.99
          },
          {
            "name": "Veggie Curry",
            "price": 11.99
          }
        ],
        "modifiers": [
          {
            "name": "Paneer (Veggie Curry)",
            "price": 2.0
          }
        ]
      }
    ]
  },
  {
    "category": "Fried Rice",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "fried-rice",
        "name": "Fried Rice",
        "description": "Nepali-style fried rice stir-fried with fresh vegetables, aromatic spices, and your choice of protein for a flavorful and satisfying meal. Choose your protein: Chicken ($11.99) · Pork ($12.99) · Mutton ($13.99) · Sukuti / Water Buffalo ($14.99) · Veggie ($10.99, add Paneer +$2.00).",
        "story": "A Nepali-style take on fried rice that has become an essential part of the country's restaurant culture. Where the Chinese original relies on soy and simplicity, Nepali fried rice brings in the warmth of cumin, the heat of green chili, and the richness of local ghee. The Sukuti version — made with smoky dried water buffalo — is truly one-of-a-kind, a taste you won't find beyond these walls.",
        "ingredients": [
          "Aged Basmati Rice",
          "Fresh Vegetables",
          "Nepali Spices",
          "Cumin",
          "Green Chili",
          "Eggs"
        ],
        "process": "Cooked at high heat in a well-seasoned wok, the rice is tossed with vegetables and protein, each grain absorbing the flavors of the spices. The Sukuti version begins with reconstituting the dried meat in broth before the final wok toss.",
        "origin": "A Nepali restaurant staple evolved from Chinese-Nepali culinary exchange along ancient trade routes. The Sukuti Fried Rice variation is uniquely indigenous — a celebration of Nepal's tradition of drying and preserving meat through Himalayan winters.",
        "price": 10.99,
        "tags": [
          "Gluten-Free",
          "Authentic"
        ],
        "variants": [
          {
            "name": "Chicken Fried Rice",
            "price": 11.99
          },
          {
            "name": "Pork Fried Rice",
            "price": 12.99
          },
          {
            "name": "Mutton Fried Rice",
            "price": 13.99
          },
          {
            "name": "Sukuti (Water Buffalo) Fried Rice",
            "price": 14.99
          },
          {
            "name": "Veggie Fried Rice",
            "price": 10.99
          }
        ],
        "modifiers": [
          {
            "name": "Paneer (Veggie)",
            "price": 2.0
          }
        ]
      }
    ]
  },
  {
    "category": "Indian Favourites",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "butter-chicken",
        "name": "Butter Chicken",
        "description": "These Indian classics are loved by many and remain favorites for their bold, comforting taste. Served with Rice.",
        "story": "These timeless curries represent centuries of culinary evolution across the Indian subcontinent, bringing together warming spices, rich aromatics, and comforting textures.",
        "ingredients": [
          "Tomato Onion Gravy",
          "Garam Masala",
          "Turmeric",
          "Cumin",
          "Fresh Coriander"
        ],
        "process": "Spices are freshly ground and bloomed in oil, then slow-simmered with tomatoes and onions to develop a rich, complex, and velvety gravy.",
        "origin": "",
        "price": 12.99,
        "tags": [
          "Classic"
        ],
        "modifiers": []
      },
      {
        "id": "chicken-tikka-masala",
        "name": "Chicken Tikka Masala",
        "description": "These Indian classics are loved by many and remain favorites for their bold, comforting taste. Served with Rice.",
        "story": "These timeless curries represent centuries of culinary evolution across the Indian subcontinent, bringing together warming spices, rich aromatics, and comforting textures.",
        "ingredients": [
          "Tomato Onion Gravy",
          "Garam Masala",
          "Turmeric",
          "Cumin",
          "Fresh Coriander"
        ],
        "process": "Spices are freshly ground and bloomed in oil, then slow-simmered with tomatoes and onions to develop a rich, complex, and velvety gravy.",
        "origin": "",
        "price": 12.99,
        "tags": [
          "Classic"
        ],
        "modifiers": []
      },
      {
        "id": "chicken-korma",
        "name": "Chicken Korma",
        "description": "These Indian classics are loved by many and remain favorites for their bold, comforting taste. Served with Rice.",
        "story": "These timeless curries represent centuries of culinary evolution across the Indian subcontinent, bringing together warming spices, rich aromatics, and comforting textures.",
        "ingredients": [
          "Tomato Onion Gravy",
          "Garam Masala",
          "Turmeric",
          "Cumin",
          "Fresh Coriander"
        ],
        "process": "Spices are freshly ground and bloomed in oil, then slow-simmered with tomatoes and onions to develop a rich, complex, and velvety gravy.",
        "origin": "",
        "price": 12.99,
        "tags": [
          "Classic"
        ],
        "modifiers": []
      },
      {
        "id": "paneer-masala",
        "name": "Paneer Masala",
        "description": "These Indian classics are loved by many and remain favorites for their bold, comforting taste. Served with Rice.",
        "story": "These timeless curries represent centuries of culinary evolution across the Indian subcontinent, bringing together warming spices, rich aromatics, and comforting textures.",
        "ingredients": [
          "Tomato Onion Gravy",
          "Garam Masala",
          "Turmeric",
          "Cumin",
          "Fresh Coriander"
        ],
        "process": "Spices are freshly ground and bloomed in oil, then slow-simmered with tomatoes and onions to develop a rich, complex, and velvety gravy.",
        "origin": "",
        "price": 12.99,
        "tags": [
          "Vegetarian",
          "Classic"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Dum Biryani",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "dum-biryani",
        "name": "Dum Biryani",
        "description": "Fragrant basmati rice layered with marinated protein and aromatic spices, slow-cooked to perfection in a sealed pot for rich, deep flavors in every bite. Choose your meat: Chicken ($12.99) · Mutton ($13.75).",
        "story": "A majestic dish with royal origins, born in the Mughal courts and carried across the subcontinent by spice traders and kings. The 'Dum' method — sealing the pot with dough and cooking over a slow, low flame — creates a steam chamber where fragrant basmati and marinated meat meld into something transcendent. Each grain of rice carries the signature of whole spices, saffron, and slow time.",
        "ingredients": [
          "Aged Basmati Rice",
          "Whole Spices",
          "Saffron",
          "Mint",
          "Caramelized Onions",
          "Marinated Meat"
        ],
        "process": "Prepared in the traditional 'Dum' style — sealed and slow-cooked over low heat so the fragrant rice and spiced meat cook in their own trapped steam, creating layers of flavor impossible to rush.",
        "origin": "Rooted in Mughal royal kitchens of the Indian subcontinent, the Biryani tradition arrived in Nepal through trade routes from the south. Our version honors that heritage while incorporating mountain spices of the eastern Himalayas.",
        "price": 12.99,
        "tags": [
          "Gluten-Free",
          "Celebratory"
        ],
        "variants": [
          {
            "name": "Chicken Dum Biryani",
            "price": 12.99
          },
          {
            "name": "Mutton Dum Biryani",
            "price": 13.75
          }
        ]
      }
    ]
  },
  {
    "category": "Limbu Specials",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "limbu-daal-bhat",
        "name": "Limbu Daal Bhat",
        "description": "The sacred everyday meal of the Limbu people — a complete, nourishing spread of lentil soup over rice served alongside Gundruk (sun-dried fermented greens), Kinema (pungent fermented soybeans), Tomato Achar, seasonal vegetables, and your choice of meat. Choose your protein: Veggie ($13.99) · Chicken ($14.99) · Pork ($15.99) · Mutton ($16.50) · Sukuti / Water Buffalo ($17.50).",
        "story": "Dal Bhat is not just a meal — it is the heartbeat of life across the Himalayas, eaten twice daily from childhood to old age. The Limbu version stands apart from all others. Here, alongside the familiar dal and rice, you will find Kinema — sun-fermented soybeans aged for weeks in bamboo baskets — whose pungent, earthy umami is unlike anything in the world. And Gundruk, the leafy greens wilted, fermented in clay pots, and dried in mountain sun, carries the taste of altitude itself. This is a meal that sustained an entire civilization through the brutal Himalayan winters.",
        "ingredients": [
          "Aged Lentils (Dal)",
          "Steam-cooked Rice",
          "Kinema (Fermented Soybeans)",
          "Gundruk (Fermented Sun-dried Greens)",
          "Tomato Achar (Spiced Chutney)",
          "Seasonal Mountain Vegetables",
          "Local Meats (by choice)"
        ],
        "process": "Each component is slow-cooked independently. The Kinema is prepared weeks in advance — soybeans are boiled, wrapped in fern leaves, and left to ferment at altitude. Gundruk undergoes a three-to-seven-day fermentation in sealed clay pots before sun-drying. No shortcuts. No substitutions.",
        "origin": "The Limbu people — one of the ancient Kirat peoples of Nepal — have inhabited the eastern hills of Nepal from the districts of Taplejung, Panchthar, Ilam, and Terhathum for over 3,000 years. Their cuisine is inseparable from their land: the fermentation traditions of Kinema and Gundruk arose from necessity in isolated mountain valleys with no refrigeration, no roads, and no compromise. This is food that earned its place through survival, and earned its beauty through culture.",
        "price": 13.99,
        "tags": [
          "Heritage",
          "Limbu Authentic",
          "Chef's Special"
        ],
        "variants": [
          {
            "name": "Veggie Limbu Daal Bhat",
            "price": 13.99
          },
          {
            "name": "Chicken Limbu Daal Bhat",
            "price": 14.99
          },
          {
            "name": "Pork Limbu Daal Bhat",
            "price": 15.99
          },
          {
            "name": "Mutton Limbu Daal Bhat",
            "price": 16.50
          },
          {
            "name": "Sukuti (Water Buffalo) Limbu Daal Bhat",
            "price": 17.50
          }
        ]
      }
    ]
  },
  {
    "category": "Chowmein",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "chowmein",
        "name": "Chowmein",
        "description": "Wok-tossed stir-fried noodles with fresh vegetables, Nepali spices, and your choice of protein — bold, smoky, and satisfying. Choose your protein: Chicken ($11.99) · Pork ($12.99) · Mutton ($13.75) · Sukuti / Water Buffalo ($13.75) · Veggie ($10.99, add Paneer +$2.00) · Mixed Combination ($15.75).",
        "story": "A wildly popular fusion dish that evolved where Chinese culinary influence met Nepali street food culture along the ancient Himalayan trading routes. Nepali Chowmein is a creature of its own — where the original Chinese dish uses light soy, Nepali chefs introduced cumin, coriander, and a high-heat wok technique that produces a distinctive smokiness known as 'bhueko' flavor. In Kathmandu's thamel lanes and Darjeeling's hill streets, chowmein carts are the last sound you hear at night.",
        "ingredients": [
          "Stir-fry Noodles",
          "Cabbage",
          "Carrots",
          "Soy Sauce",
          "Cumin",
          "Nepali Spices"
        ],
        "process": "Wok-tossed at high heat to achieve the perfect smoky 'wok hei' — blending Chinese stir-fry technique with vibrant Nepali spices like cumin and coriander. The Sukuti version begins with rehydrating dried water buffalo meat before the wok toss.",
        "origin": "Born in the Chinese-Nepali cultural exchange of the 20th century Himalayan trade era. The Nepali street food version diverged entirely from its Chinese root — today it is one of the most consumed dishes across Nepal, India's Himalayan belt, and the Nepali diaspora worldwide.",
        "price": 10.99,
        "tags": [
          "Street Food"
        ],
        "variants": [
          {
            "name": "Chicken Chowmein",
            "price": 11.99
          },
          {
            "name": "Pork Chowmein",
            "price": 12.99
          },
          {
            "name": "Mutton Chowmein",
            "price": 13.75
          },
          {
            "name": "Sukuti (Water Buffalo) Chowmein",
            "price": 13.75
          },
          {
            "name": "Veggie Chowmein",
            "price": 10.99
          },
          {
            "name": "Mixed (Combination) Chowmein",
            "price": 15.75
          }
        ],
        "modifiers": [
          {
            "name": "Paneer (Veggie)",
            "price": 2.0
          }
        ]
      }
    ]
  },
  {
    "category": "Thukpa (Noodle Soup)",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "thukpa",
        "name": "Thukpa",
        "description": "A soul-warming noodle soup with deep Tibetan roots, simmered in a rich aromatic broth with Nepali spices and fresh herbs. Packed with vegetables and your choice of protein. Choose your protein: Chicken ($12.99) · Pork ($13.75) · Sukuti / Water Buffalo ($13.99) · Veggie ($11.99) · Mixed ($15.75).",
        "story": "Thukpa began in the high-altitude valleys of Tibet, where nomadic herders needed a single pot that could warm the body against sub-zero mountain nights. As the dish traveled south through the Himalayas — carried by Buddhist monks, yak caravans, and mountain traders — it acquired the bold spices of Nepal's hill culture. Today, Thukpa is Nepal's great winter comfort, cooked at every altitude from the Kathmandu Valley to the teahouses at 4,000 meters on the Annapurna Circuit.",
        "ingredients": [
          "Hand-pulled Noodles",
          "Bone / Vegetable Broth",
          "Cabbage",
          "Carrots",
          "Turmeric",
          "Timur (Himalayan Pepper)",
          "Nepali Herbs"
        ],
        "process": "Simmered slowly in a rich, aromatic broth infused with turmeric, cumin, and timur (Himalayan pepper). The broth is built over hours to develop depth — the kind of warmth that reaches your bones on a cold day.",
        "origin": "Tibet. Originally consumed by high-altitude dwellers and nomadic herders to stay warm. As it journeyed through Nepal, each community adapted the broth to local spices. The eastern Himalayan version — favored in Limbu territory — uses timur pepper and local herbs not found in the Tibetan original.",
        "price": 11.99,
        "tags": [
          "Comfort Food",
          "Tibetan Origin"
        ],
        "variants": [
          {
            "name": "Chicken Thukpa",
            "price": 12.99
          },
          {
            "name": "Pork Thukpa",
            "price": 13.75
          },
          {
            "name": "Sukuti Thukpa",
            "price": 13.99
          },
          {
            "name": "Veggie Thukpa",
            "price": 11.99
          },
          {
            "name": "Mixed (Combination) Thukpa",
            "price": 15.75
          }
        ]
      }
    ]
  },
  {
    "category": "Thenthuk",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "thenthuk",
        "name": "Thenthuk",
        "description": "A traditional hand-torn noodle soup from the Amdo region of Tibet — thick, hearty, and made to order. Pieces of dough are pulled and torn by hand directly into the boiling spiced broth, making every bowl entirely unique. Choose your protein: Chicken ($12.99) · Pork ($13.99) · Sukuti / Water Buffalo ($14.99) · Veggie ($11.99) · Mixed ($15.50).",
        "story": "'Thenthuk' literally translates from Tibetan as 'pull' (then) and 'noodle' (thuk). Unlike Thukpa, which uses pre-made long noodles, Thenthuk is made entirely by hand at the moment of cooking — pieces of dough are pulled flat and torn directly into the boiling broth. It's a rustic, nomadic dish, developed by herders in the Amdo region of Tibet who had no noodle-making tools. The result is a soup of wonderfully irregular, chewy pieces — each one slightly different, each one entirely handmade.",
        "ingredients": [
          "Hand-torn Wheat Dough",
          "Rich Bone / Vegetable Broth",
          "Radish",
          "Spinach",
          "Meat / Vegetables",
          "Timur Pepper"
        ],
        "process": "Unlike Thukpa's long noodles, Thenthuk features small pieces of dough that are flattened and torn by hand directly into the boiling, spiced broth — a technique that cannot be replicated by machine.",
        "origin": "Amdo region of Tibet. Eaten by nomadic herders to keep warm at extreme altitudes. Today a popular hearty meal in Himalayan restaurants across Nepal, Bhutan, and the broader Tibetan diaspora.",
        "price": 11.99,
        "tags": [
          "Comfort Food",
          "Hand-pulled"
        ],
        "variants": [
          {
            "name": "Chicken Thenthuk",
            "price": 12.99
          },
          {
            "name": "Pork Thenthuk",
            "price": 13.99
          },
          {
            "name": "Sukuti Thenthuk",
            "price": 14.99
          },
          {
            "name": "Veggie Thenthuk",
            "price": 11.99
          },
          {
            "name": "Mixed (Combination) Thenthuk",
            "price": 15.50
          }
        ]
      }
    ]
  },
  {
    "category": "Keema Noodles",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "keema-noodles",
        "name": "Keema Noodles",
        "description": "Inspired by Tibetan flavors, these noodles are served with spiced minced meat, soft noodles, bok choy, and a bold Nepali kick — a rich, hearty dish unlike anything else on the menu. Choose your protein: Chicken ($11.50) · Buff / Water Buffalo ($12.50).",
        "story": "A brilliant modern fusion born in the bustling streets of Kathmandu — where Tibetan noodle culture crashed headlong into the bold, aggressively-spiced minced meat preparations of South Asia. Keema Noodles became the late-night dish of choice for students, night-shift workers, and anyone who needed one bowl to do everything. The keema is stir-fried hard, almost caramelized, then draped over soft boiled noodles and fresh bok choy — a contrast of textures and temperatures that hits every note at once.",
        "ingredients": [
          "Wheat Noodles",
          "Spiced Minced Meat (Keema)",
          "Bok Choy",
          "Garlic",
          "Soy Sauce",
          "Chili Oil",
          "Sesame Seeds"
        ],
        "process": "The Keema (minced meat) is stir-fried aggressively with aromatics and chili oil until almost caramelized, building intense flavor, then poured over a bed of soft boiled noodles and blanched greens.",
        "origin": "Streets of Kathmandu, Nepal. Born from the Tibetan noodle traditions of the north meeting the minced meat curry traditions of the south. Highly popular among students and late-night diners across Nepal's urban centers.",
        "price": 11.50,
        "tags": [
          "Fusion",
          "Spicy"
        ],
        "variants": [
          {
            "name": "Chicken Keema Noodles",
            "price": 11.50
          },
          {
            "name": "Buff (Water Buffalo) Keema Noodles",
            "price": 12.50
          }
        ]
      }
    ]
  },
  {
    "category": "Naan",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "plain-naan",
        "name": "Plain Naan",
        "description": "A popular and authentic dish in our Naan selection.",
        "story": "A popular and authentic dish in our Naan selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 3.99,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "alu-paratha",
        "name": "Alu Paratha",
        "description": "A popular and authentic dish in our Naan selection.",
        "story": "A popular and authentic dish in our Naan selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 4.99,
        "tags": [
          "Vegetarian",
          "Vegan",
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "garlic-naan",
        "name": "Garlic Naan",
        "description": "A popular and authentic dish in our Naan selection.",
        "story": "A popular and authentic dish in our Naan selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 4.99,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Desserts",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "gulab-jamun",
        "name": "Gulab Jamun",
        "description": "Deep-fried milk dumplings soaked in warm rose-scented syrup. A classic, melt-in-your-mouth sweet treat.",
        "story": "A quintessential part of any South Asian feast, these desserts have been perfected over generations to offer a rich, melt-in-your-mouth finale.",
        "ingredients": [
          "Milk Solids",
          "Cardamom",
          "Rose Water",
          "Sugar Syrup",
          "Nuts"
        ],
        "process": "Delicately crafted by hand and either deep-fried and soaked in warm syrup, or submerged in chilled, sweetened, aromatic milk.",
        "origin": "",
        "price": 4.99,
        "tags": [
          "Traditional"
        ],
        "modifiers": []
      },
      {
        "id": "raasmalai",
        "name": "Raasmalai",
        "description": "Soft, spongy cheese dumplings soaked in sweet, creamy cardamom-infused milk, garnished with pistachios. A rich and delicate dessert.",
        "story": "A quintessential part of any South Asian feast, these desserts have been perfected over generations to offer a rich, melt-in-your-mouth finale.",
        "ingredients": [
          "Milk Solids",
          "Cardamom",
          "Rose Water",
          "Sugar Syrup",
          "Nuts"
        ],
        "process": "Delicately crafted by hand and either deep-fried and soaked in warm syrup, or submerged in chilled, sweetened, aromatic milk.",
        "origin": "",
        "price": 5.99,
        "tags": [
          "Traditional"
        ],
        "modifiers": []
      },
      {
        "id": "juju-dahu",
        "name": "JUJU Dahu",
        "description": "A rich and creamy traditional Nepali yogurt, known for its sweet taste and velvety texture.",
        "story": "A quintessential part of any South Asian feast, these desserts have been perfected over generations to offer a rich, melt-in-your-mouth finale.",
        "ingredients": [
          "Milk Solids",
          "Cardamom",
          "Rose Water",
          "Sugar Syrup",
          "Nuts"
        ],
        "process": "Delicately crafted by hand and either deep-fried and soaked in warm syrup, or submerged in chilled, sweetened, aromatic milk.",
        "origin": "",
        "price": 3.99,
        "tags": [
          "Traditional"
        ],
        "modifiers": []
      }
    ]
  },
  {
    "category": "Beverages",
    "gradientClass": "from-[#FDFBF7] to-[#F5EFE0]",
    "items": [
      {
        "id": "khuwa-lassi",
        "name": "Khuwa Lassi",
        "description": "A creamy yogurt drink blended with sweetened condensed milk and spiced with cardamom for a rich, refreshing treat.",
        "story": "A creamy yogurt drink blended with sweetened condensed milk and spiced with cardamom for a rich, refreshing treat.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 4.5,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "mango-lassi",
        "name": "Mango Lassi",
        "description": "A creamy yogurt drink blended with ripe mangoes for a sweet and refreshing delight.",
        "story": "A creamy yogurt drink blended with ripe mangoes for a sweet and refreshing delight.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 4.0,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "chai-milk-tea",
        "name": "Chai (Milk Tea)",
        "description": "A popular and authentic dish in our Beverages selection.",
        "story": "A popular and authentic dish in our Beverages selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 2.99,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "green-tea",
        "name": "Green Tea",
        "description": "A popular and authentic dish in our Beverages selection.",
        "story": "A popular and authentic dish in our Beverages selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 2.0,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "regular-iced-tea",
        "name": "Regular Iced Tea",
        "description": "A popular and authentic dish in our Beverages selection.",
        "story": "A popular and authentic dish in our Beverages selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 2.0,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "coffee",
        "name": "Coffee",
        "description": "A popular and authentic dish in our Beverages selection.",
        "story": "A popular and authentic dish in our Beverages selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 2.5,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "bottled-soda",
        "name": "Bottled Soda (Coca-cola/Fanta/Sprite)",
        "description": "A popular and authentic dish in our Beverages selection.",
        "story": "A popular and authentic dish in our Beverages selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 3.5,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "masala-soda",
        "name": "Masala Soda (Coca-cola/Sprite)",
        "description": "A refreshing soda enlivened with Nepali spices — sweet, sour, and spiced in equal measure.",
        "story": "A refreshing soda enlivened with Nepali spices — sweet, sour, and spiced in equal measure.",
        "ingredients": [
          "Soda",
          "Masala Spice Mix",
          "Lemon"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 4.5,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      },
      {
        "id": "bottled-water",
        "name": "Bottled Water",
        "description": "A popular and authentic dish in our Beverages selection.",
        "story": "A popular and authentic dish in our Beverages selection.",
        "ingredients": [
          "Fresh Ingredients",
          "House Spices"
        ],
        "process": "Prepared fresh to order using traditional methods.",
        "origin": "",
        "price": 1.5,
        "tags": [
          "Authentic"
        ],
        "modifiers": []
      }
    ]
  }
];
