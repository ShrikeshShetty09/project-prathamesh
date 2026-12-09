export type CategorySlug =
  | "all"
  | "patented-products"
  | "plain-jaggery"
  | "tea-premixes"
  | "coffee-premixes"
  | "sachet"
  | "combo-pack"
  | "cookies"
  | "festive-gifting";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortDesc: string;
}

export interface Product {
  slug: string;
  name: string;
  subtitle?: string;
  category: Exclude<CategorySlug, "all">;
  categoryLabel: string;
  netWeight: string;
  packFormat: string;
  origin: string;
  images: string[];
  summary: string;
  highlights: { title: string; detail: string }[];
  ingredients?: string;
  preparation?: string;
  featured?: boolean;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "all",
    name: "All Products",
    shortDesc:
      "Complete range of pure jaggery, patented wellness mixes, and instant premixes.",
  },
  {
    slug: "patented-products",
    name: "Patented Products",
    shortDesc:
      "Patented jaggery nutrition drink and wholesome no-added-sugar instant meal mixes.",
  },
  {
    slug: "plain-jaggery",
    name: "Plain Jaggery",
    shortDesc:
      "Natural jaggery powder, tubs, jars, and chocolate-infused jaggery granules.",
  },
  {
    slug: "tea-premixes",
    name: "Tea Premixes",
    shortDesc:
      "Aromatic instant jaggery tea blends including Basundi, Lemongrass, Lemon, and Chocolate Tea.",
  },
  {
    slug: "coffee-premixes",
    name: "Coffee Premixes",
    shortDesc:
      "Smooth jaggery-sweetened instant hot and cold coffee mixes with zero refined sugar.",
  },
  {
    slug: "sachet",
    name: "Sachet",
    shortDesc:
      "Hygienic 5g and 10g single-serve travel and office sachets for everyday convenience.",
  },
  {
    slug: "combo-pack",
    name: "Combo Pack",
    shortDesc:
      "Value dual-jar combo packs pairing our 250g instant jaggery coffee and tea premixes.",
  },
  {
    slug: "cookies",
    name: "Cookies",
    shortDesc:
      "Wholesome jaggery-sweetened cookies and baked treats — Coming Soon.",
  },
  {
    slug: "festive-gifting",
    name: "Festive Gifting",
    shortDesc:
      "Curated jaggery gift hampers for festivals and corporate occasions — Coming Soon.",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "instant-suji",
    name: "Instant Suji Halwa Mix with Jaggery, 500g, No Added Sugar, No Preservatives",
    subtitle: "Traditional Indian suji halwa mix naturally sweetened with jaggery",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "500 g",
    packFormat: "Hygienic Jar / Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/instant-suji.jpg",
      "/images/products/500g products/suji_halwa500g.jpg",
    ],
    summary:
      "Prepare classic, aromatic suji halwa in minutes with Devamrut's 500g instant mix—naturally sweetened with jaggery, enriched with protein and iron, and made with zero added sugar or preservatives.",
    highlights: [
      {
        title: "Classic Suji Halwa Convenience",
        detail:
          "Brings traditional homemade halwa flavour to your table with minimal prep time.",
      },
      {
        title: "Rich in Protein & Iron",
        detail:
          "Wholesome ingredients provide nourishing warmth for family desserts and festive occasions.",
      },
      {
        title: "No Added Sugar or Preservatives",
        detail:
          "Prepared with 100% natural ingredients and jaggery sweetness without artificial preservatives.",
      },
      {
        title: "Authentic Spice & Jaggery Blend",
        detail:
          "Balanced aromatic spices complement rich jaggery flavour in every 500g pack.",
      },
    ],
    featured: true,
  },
  {
    slug: "instant-suji-250g",
    name: "Instant Suji Halwa Mix with Jaggery, 250g, No Added Sugar, No Preservatives",
    subtitle: "Traditional Indian suji halwa mix naturally sweetened with jaggery",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "250 g",
    packFormat: "Hygienic Jar / Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/suji_halwa_250g_thumb.jpg",
      "/images/products/250g products/suji_halwa_250g_2.jpg",
      "/images/products/250g products/suji_halwa250g.jpg",
    ],
    summary:
      "Prepare classic, aromatic suji halwa in minutes with Devamrut's 250g instant mix—naturally sweetened with jaggery, enriched with protein and iron, and made with zero added sugar or preservatives.",
    highlights: [
      {
        title: "Classic Suji Halwa Convenience",
        detail:
          "Brings traditional homemade halwa flavour to your table with minimal prep time.",
      },
      {
        title: "Rich in Protein & Iron",
        detail:
          "Wholesome ingredients provide nourishing warmth for family desserts and festive occasions.",
      },
      {
        title: "No Added Sugar or Preservatives",
        detail:
          "Prepared with 100% natural ingredients and jaggery sweetness without artificial preservatives.",
      },
      {
        title: "Authentic Spice & Jaggery Blend",
        detail:
          "Balanced aromatic spices complement rich jaggery flavour in every 250g pack.",
      },
    ],
    featured: false,
  },
  {
    slug: "instant-daliya",
    name: "Instant Daliya with Jaggery, 500g, High Protein, No Added Sugar or Preservatives",
    subtitle: "High-protein cracked wheat & jaggery instant breakfast mix",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "500 g",
    packFormat: "Hygienic Jar / Pack",
    origin: "IN / Maharashtra, India",
    images: [
      "/images/products/instant-daliya.jpg",
      "/images/products/500g products/diccocum_wheat_500g.jpg",
    ],
    summary:
      "A high-protein, fiber-rich Instant Daliya mix crafted with cracked wheat and pure jaggery—ready to cook in minutes with zero refined sugar and zero preservatives.",
    highlights: [
      {
        title: "High Protein & Dietary Fiber",
        detail:
          "Combines wholesome cracked wheat (daliya) with nutrient-dense jaggery for sustained morning fullness.",
      },
      {
        title: "Preservative-Free & No Added Sugar",
        detail:
          "Made cleanly without synthetic preservatives or refined white sugar.",
      },
      {
        title: "Ready-to-Cook Convenience",
        detail:
          "Ideal for busy weekdays when you want a warm, nourishing meal in minutes.",
      },
      {
        title: "Authentic Traditional Flavour",
        detail:
          "Enjoy as a comforting breakfast porridge or light wholesome evening bowl.",
      },
    ],
    featured: true,
  },
  {
    slug: "instant-daliya-250g",
    name: "Instant Daliya with Jaggery, 250g, High Protein, No Added Sugar or Preservatives",
    subtitle: "High-protein cracked wheat & jaggery instant breakfast mix",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "250 g",
    packFormat: "Hygienic Jar / Pack",
    origin: "IN / Maharashtra, India",
    images: [
      "/images/products/250g products/diccocum_wheat_250g_thumb.jpg",
      "/images/products/250g products/diccocum_wheat_250g.jpg",
    ],
    summary:
      "A high-protein, fiber-rich Instant Daliya mix crafted with cracked wheat and pure jaggery—ready to cook in minutes in a handy 250g pack with zero refined sugar and zero preservatives.",
    highlights: [
      {
        title: "High Protein & Dietary Fiber",
        detail:
          "Combines wholesome cracked wheat (daliya) with nutrient-dense jaggery for sustained morning fullness.",
      },
      {
        title: "Preservative-Free & No Added Sugar",
        detail:
          "Made cleanly without synthetic preservatives or refined white sugar.",
      },
      {
        title: "Ready-to-Cook Convenience",
        detail:
          "Ideal for busy weekdays when you want a warm, nourishing meal in minutes.",
      },
      {
        title: "Authentic Traditional Flavour",
        detail:
          "Enjoy as a comforting breakfast porridge or light wholesome evening bowl.",
      },
    ],
    featured: false,
  },
  {
    slug: "instant-kheer-500g",
    name: "Instant Jaggery Kheer Mix by Devamrut | No Sugar Added - Healthy & Tastey | 500 Gram",
    subtitle: "Creamy emmer-wheat jaggery kheer ready in 5–7 minutes",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "500 g",
    packFormat: "Hygienic Jar / Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/instant-kheer-500g.jpg",
      "/images/products/500g products/kheer500g.jpg",
    ],
    summary:
      "Traditional creamy kheer made effortless—crafted with emmer wheat, milk powder, cardamom (elaichi), and pure jaggery. Simply add boiling water and steam for 5–7 minutes.",
    highlights: [
      {
        title: "Quick 5–7 Minute Preparation",
        detail:
          "Simply add 300–350 ml boiling water, cover, and steam for 5–7 minutes—no grain soaking required.",
      },
      {
        title: "Wholesome Emmer Wheat Nutrition",
        detail:
          "Provides balanced protein, carbohydrates, and nutrients from emmer wheat, milk powder, and jaggery.",
      },
      {
        title: "Traditional Elaichi Flavouring",
        detail:
          "Fragrant cardamom base that can be customized with ghee, roasted nuts, and dried fruits.",
      },
      {
        title: "Naturally Sweetened Dessert",
        detail:
          "Sweetened exclusively with jaggery instead of refined white sugar.",
      },
    ],
    preparation:
      "Add 300–350 ml of boiling water, cover, and let steam for 5–7 minutes. Garnish with ghee or dry fruits if desired.",
    featured: true,
  },
  {
    slug: "instant-kheer-250g",
    name: "Instant Jaggery Kheer Mix by Devamrut | No Sugar Added - Healthy & Tastey | 250 Gram",
    subtitle: "Creamy emmer-wheat jaggery kheer ready in 5–7 minutes",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "250 g",
    packFormat: "Hygienic Jar / Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/kheer_250g_thumb.jpg",
      "/images/products/250g products/kheer_250g.jpg",
    ],
    summary:
      "Traditional creamy kheer made effortless in a 250g pack—crafted with emmer wheat, milk powder, cardamom (elaichi), and pure jaggery. Simply add boiling water and steam for 5–7 minutes.",
    highlights: [
      {
        title: "Quick 5–7 Minute Preparation",
        detail:
          "Simply add boiling water, cover, and steam for 5–7 minutes—no grain soaking required.",
      },
      {
        title: "Wholesome Emmer Wheat Nutrition",
        detail:
          "Provides balanced protein, carbohydrates, and nutrients from emmer wheat, milk powder, and jaggery.",
      },
      {
        title: "Traditional Elaichi Flavouring",
        detail:
          "Fragrant cardamom base that can be customized with ghee, roasted nuts, and dried fruits.",
      },
      {
        title: "Naturally Sweetened Dessert",
        detail:
          "Sweetened exclusively with jaggery instead of refined white sugar.",
      },
    ],
    preparation:
      "Add boiling water, cover, and let steam for 5–7 minutes. Garnish with ghee or dry fruits if desired.",
    featured: false,
  },
  {
    slug: "j-vital-health-drink-425g",
    name: "JVITAL– India’s 1st Patented Jaggery-Based Delicious Energy Drink | Rich in Iron, Protein, Fiber, Minerals | Suitable for All Age Groups | Lab Tested | 425 g",
    subtitle: "Balanced nutrition & sustained energy for the whole family",
    category: "patented-products",
    categoryLabel: "Patented Products",
    netWeight: "425 g",
    packFormat: "Food-Grade Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/j-vital-main.jpg",
      "/images/products/500g products/jvital.jpg",
      "/images/products/500g products/jvital2.jpg",
      "/images/products/j-vital-family.png",
      "/images/products/j-vital-5.jpg",
      "/images/products/j-vital-new.jpg",
    ],
    summary:
      "India's 1st patented jaggery-based delicious energy drink, lab tested and enriched with iron, protein, fiber, minerals, and antioxidants for steady daily vitality without refined sugar.",
    highlights: [
      {
        title: "Natural Energy for Your Day",
        detail:
          "Provides sustained energy using natural jaggery-based formulation—supporting steady daily performance without sudden refined-sugar crashes.",
      },
      {
        title: "Supports Focus & Stamina",
        detail:
          "Helps support concentration and endurance, making it suitable for work, study, sports, and everyday active routines.",
      },
      {
        title: "Rich in Essential Nutrients",
        detail:
          "Contains iron, protein, dietary fiber, natural minerals, and antioxidants to support overall wellness across all age groups.",
      },
      {
        title: "Zero Refined Sugar & Lab Tested",
        detail:
          "Naturally sweetened with jaggery—free from refined white sugar and harmful additives, with lab-tested quality assurance.",
      },
    ],
    preparation:
      "Mix well with warm milk or water, stir thoroughly, and enjoy anytime.",
    featured: true,
  },
  {
    slug: "jaggery-powder-jar-500",
    name: "Jaggary Powder | 500g | Jar Rich in Antioxidants | Natural Sweetener | Jaggery Manufacturer",
    subtitle: "Fine everyday jaggery powder in an airtight pantry jar",
    category: "plain-jaggery",
    categoryLabel: "Plain Jaggery",
    netWeight: "500 g",
    packFormat: "Airtight Pantry Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/jaggery-powder-jar-500.jpg",
      "/images/products/500g products/natural_jaggery 500g.jpg",
    ],
    summary:
      "Rich in antioxidants and packed in a convenient 500g airtight jar, this fine natural jaggery powder mixes effortlessly into tea, coffee, milk, desserts, and everyday Indian cooking.",
    highlights: [
      {
        title: "Natural Jaggery Sweetener",
        detail:
          "Delivers the rich, traditional sweetness and distinctive earthy flavour of sugarcane jaggery in a clean powdered form.",
      },
      {
        title: "Versatile Kitchen Ingredient",
        detail:
          "Ideal for tea, coffee, milk, traditional Indian desserts, festive sweets, sharbats, and daily home cooking.",
      },
      {
        title: "Easy-to-Use Fine Powder",
        detail:
          "Smooth, free-flowing texture makes it effortless to scoop, measure, and blend into hot or cold preparations.",
      },
      {
        title: "Convenient 500g Jar",
        detail:
          "Hygienically sealed 500g jar keeps moisture out and preserves aroma and freshness for regular household use.",
      },
    ],
    ingredients: "100% Natural Sugarcane Jaggery Powder.",
    featured: true,
  },
  {
    slug: "jaggery-powder",
    name: "Natural Jaggery Powder (Gur/Gud) 1kg – 500g Pack of 2 | Healthy Sugar Substitute & Natural Sweetener | Rich in Antioxidants",
    subtitle: "Chemical-free sugarcane jaggery powder value twin pack",
    category: "plain-jaggery",
    categoryLabel: "Plain Jaggery",
    netWeight: "1 kg (500 g × 2)",
    packFormat: "Twin Value Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/jaggery-powder.jpg",
      "/images/products/500g products/jaggery_powder.jpg",
    ],
    summary:
      "A 1kg twin pack (two 500g pouches) of natural, chemical-free sugarcane jaggery powder rich in magnesium, potassium, manganese, iron, and antioxidants—an ideal daily substitute for white sugar.",
    highlights: [
      {
        title: "Direct Refined Sugar Alternative",
        detail:
          "Easily replaces refined white sugar in beverages, breakfast bowls, baking, and traditional culinary recipes.",
      },
      {
        title: "Naturally Mineral-Rich",
        detail:
          "Retains beneficial sugarcane micronutrients including iron, magnesium, potassium, manganese, and antioxidants.",
      },
      {
        title: "Supports Everyday Wellness",
        detail:
          "Traditionally valued to support hemoglobin levels, digestion, skin health, and holistic daily nourishment.",
      },
      {
        title: "Chemical-Free Preparation",
        detail:
          "Prepared without synthetic bleaches or chemical clarifiers; natural colour tones may vary subtly with harvest batches.",
      },
    ],
    ingredients: "100% Pure Natural Sugarcane Jaggery (Gur/Gud).",
    featured: true,
  },
  {
    slug: "jaggery-powder-30kg",
    name: "Devamrut Jaggery Powder / Khandsari Sugar | 30 kg Bulk Packet | 100% Natural & Chemical Free | Commercial & White Labelling Supply",
    subtitle:
      "Chemical-free 30 kg bulk sugarcane jaggery powder pack for commercial, bakery & industrial use",
    category: "plain-jaggery",
    categoryLabel: "Plain Jaggery",
    netWeight: "30 kg",
    packFormat: "30 kg Sealed Bulk Bag",
    origin: "Daund, Pune, Maharashtra, India",
    images: ["/images/products/jaggery-powder-30kg.jpg"],
    summary:
      "A 30 kg bulk commercial pack of 100% natural, chemical-free sugarcane Jaggery Powder / Khandsari Sugar manufactured by Cybas Agro Nutraceuticals—ideal for sweet marts, bakeries, food processors, HORECA kitchens, and white-labelling partners.",
    highlights: [
      {
        title: "Direct Refined Sugar Alternative",
        detail:
          "Replaces refined white sugar cleanly across commercial sweets, beverages, bakery goods, and large-scale culinary recipes.",
      },
      {
        title: "100% Natural Sugarcane Juice",
        detail:
          "Prepared purely from sugarcane juice without synthetic bleaches or chemical clarifiers, retaining natural sweetness and aroma.",
      },
      {
        title: "Hygienic Commercial 30 kg Sack",
        detail:
          "Packed safely in a moisture-protected 30 kg woven bulk bag engineered at an ISO 9001:2015 certified facility.",
      },
      {
        title: "Bulk, Institutional & White-Label Supply",
        detail:
          "Tailored for food manufacturers, distributors, catering kitchens, and custom private-label orders.",
      },
    ],
    ingredients: "100% Natural Sugarcane Juice.",
    featured: false,
  },
  {
    slug: "chocolate-jaggery-450",
    name: "Chocolate Jaggery Granules -450GM",
    subtitle: "Family pack of cocoa-infused natural jaggery granules",
    category: "plain-jaggery",
    categoryLabel: "Plain Jaggery",
    netWeight: "450 g",
    packFormat: "Family Jar / Pack",
    origin: "Maharashtra, India",
    images: ["/images/products/chocolate-jaggery-450.png"],
    summary:
      "Family-sized 450g pack of DEVAMRUT Chocolate Jaggery Granules blending natural jaggery powder and cocoa for milkshakes, desserts, baking, and everyday treats.",
    highlights: [
      {
        title: "Wholesome Chocolate Twist",
        detail:
          "Pairs unrefined sugarcane jaggery sweetness with rich cocoa aroma for healthier family treats.",
      },
      {
        title: "Multi-Purpose Usage",
        detail:
          "Ideal for mixing into warm milk, cold shakes, brownies, puddings, and breakfast bowls.",
      },
      {
        title: "Thoughtful Ingredients",
        detail:
          "Formulated with natural jaggery powder, cocoa powder, and chocolate flavour.",
      },
      {
        title: "450g Value Size",
        detail:
          "Generous pack size suited for regular family use and hospitality.",
      },
    ],
    ingredients: "Natural Jaggery Powder, Cocoa Powder, Chocolate Flavour.",
    featured: false,
  },
  {
    slug: "chocolate-jaggery-250",
    name: "Chocolate Jaggery Granules -250GM",
    subtitle: "Natural jaggery granules blended with rich cocoa flavour",
    category: "plain-jaggery",
    categoryLabel: "Plain Jaggery",
    netWeight: "250 g",
    packFormat: "Compact Pack",
    origin: "Maharashtra, India",
    images: ["/images/products/chocolate-jaggery-250.png"],
    summary:
      "A delightful fusion of traditional natural jaggery powder and rich cocoa, crafted for milk, desserts, smoothies, and creative recipes without refined white sugar.",
    highlights: [
      {
        title: "Jaggery Meets Rich Cocoa",
        detail:
          "Combines the wholesome goodness of natural jaggery with an indulgent chocolatey taste loved by kids and adults alike.",
      },
      {
        title: "Quick-Dissolving Granules",
        detail:
          "Sprinkle into warm or cold milk, porridge, pancakes, toast, or dessert toppings for instant flavour.",
      },
      {
        title: "Clean Ingredient Profile",
        detail:
          "Made using natural jaggery powder, cocoa powder, and chocolate flavour.",
      },
      {
        title: "Handy 250g Pack",
        detail:
          "Convenient household size for sampling and everyday sweet moments.",
      },
    ],
    ingredients: "Natural Jaggery Powder, Cocoa Powder, Chocolate Flavour.",
    featured: false,
  },
  {
    slug: "jaggery-tub-900",
    name: "Jaggery Tub 900g / Gud/Gur/Vellam/Organic Jaggery/Quality Jaggery By Vgrow TRADERS",
    subtitle: "Traditional sugarcane jaggery in a reusable 900g family tub",
    category: "plain-jaggery",
    categoryLabel: "Plain Jaggery",
    netWeight: "900 g",
    packFormat: "Sealed Family Tub",
    origin: "Maharashtra, India",
    images: ["/images/products/jaggery-tub-900.webp"],
    summary:
      "Made from pure sugarcane juice to retain essential vitamins and minerals, this 900g quality jaggery tub offers authentic flavour for everyday cooking, beverages, and traditional Indian sweets.",
    highlights: [
      {
        title: "Pure Sugarcane Goodness",
        detail:
          "Crafted from pure sugarcane juice, preserving natural vitamins and minerals for wholesome household sweetening.",
      },
      {
        title: "Traditional Wellness Benefits",
        detail:
          "Widely trusted as a natural kitchen staple to soothe seasonal throat discomfort and support smooth digestion.",
      },
      {
        title: "Natural Sugar & Honey Alternative",
        detail:
          "Offers an authentic, unrefined alternative to white sugar in everyday family meals and beverages.",
      },
      {
        title: "Versatile Culinary & Beverage Use",
        detail:
          "Ideal for kheer, halwa, cakes, burfi, tea, coffee, sharbat, and warm milk.",
      },
    ],
    featured: false,
  },
  {
    slug: "basundi-tea-450g",
    name: "Instant Jaggery Basundi Tea | 450 gm | Rich Traditional Flavour | Smooth, Aromatic & Comforting | A Taste of Maharashtra in Every Cup",
    subtitle:
      "Traditional basundi flavor in a quick, ready-to-make jaggery tea premix",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "450 g",
    packFormat: "Sealed Premix Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/basundi-tea-450g.jpg",
      "/images/products/500g products/jaggery_basundi_tea.jpg",
    ],
    summary:
      "An aromatic instant tea premix inspired by classic Maharashtrian Basundi, naturally sweetened with jaggery for a creamy, comforting cup at home, office, or while travelling.",
    highlights: [
      {
        title: "Rich Basundi-Inspired Flavour",
        detail:
          "Captures the indulgent, nostalgic taste of traditional Maharashtra Basundi paired with wholesome jaggery sweetness.",
      },
      {
        title: "Smooth & Aromatic Blend",
        detail:
          "Balanced instant formulation crafted for tea lovers seeking traditional depth without lengthy brewing.",
      },
      {
        title: "Effortless Preparation",
        detail:
          "Prepare a warm, comforting cup within moments at home, in the office pantry, or on the move.",
      },
      {
        title: "450g Everyday Pack",
        detail:
          "Sufficient for daily morning and evening servings as well as welcoming guests.",
      },
    ],
    preparation:
      "Add premix to hot water, stir well until dissolved, and serve warm.",
    featured: true,
  },
  {
    slug: "basundi-tea-250g",
    name: "Instant Jaggery Basundi Tea | 250 gm | Rich Traditional Flavour | Smooth, Aromatic & Comforting | A Taste of Maharashtra in Every Cup",
    subtitle:
      "Traditional basundi flavor in a quick, ready-to-make jaggery tea premix",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "250 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/basundi_tea_250g_thumb.jpg",
      "/images/products/250g products/basundi_tea_250g.jpg",
    ],
    summary:
      "An aromatic instant tea premix inspired by classic Maharashtrian Basundi in a compact 250g jar, naturally sweetened with jaggery for a creamy, comforting cup at home, office, or while travelling.",
    highlights: [
      {
        title: "Rich Basundi-Inspired Flavour",
        detail:
          "Captures the indulgent, nostalgic taste of traditional Maharashtra Basundi paired with wholesome jaggery sweetness.",
      },
      {
        title: "Smooth & Aromatic Blend",
        detail:
          "Balanced instant formulation crafted for tea lovers seeking traditional depth without lengthy brewing.",
      },
      {
        title: "Effortless Preparation",
        detail:
          "Prepare a warm, comforting cup within moments at home, in the office pantry, or on the move.",
      },
      {
        title: "250g Everyday Pack",
        detail:
          "Handy compact jar suited for daily morning and evening servings as well as travel.",
      },
    ],
    preparation:
      "Add premix to hot water, stir well until dissolved, and serve warm.",
    featured: false,
  },
  {
    slug: "lemon-grass-500",
    name: "Jaggery Lemongrass Tea | 500gm | A Royal Blend of Jaggery & Aromatic Lemongrass | Naturally Sweet & Refreshingly Citrusy | Fragrant, Smooth & Invigorating | Begin Your Day with a Refreshing Royal Tea Experience",
    subtitle: "Fragrant lemongrass infusion balanced with natural sugarcane jaggery",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "500 g",
    packFormat: "Sealed Premix Pack",
    origin: "Maharashtra, India",
    images: ["/images/products/lemon-grass-500.jpg"],
    summary:
      "A fragrant and invigorating tea premix uniting rich jaggery sweetness with the crisp, citrusy notes of aromatic lemongrass in a convenient 500g pack.",
    highlights: [
      {
        title: "Royal Jaggery & Lemongrass Blend",
        detail:
          "Harmonizes deep, earthy jaggery notes with the soothing botanical aroma of fresh lemongrass.",
      },
      {
        title: "Naturally Sweet & Citrusy",
        detail: "Delivers a bright, refreshing profile without refined sugar.",
      },
      {
        title: "Invigorating Morning & Break Choice",
        detail:
          "Smooth, fragrant cup ideal for morning routines and revitalizing afternoon breaks.",
      },
      {
        title: "Convenient 500g Pack",
        detail:
          "Generous quantity tailored for regular home, office, and hospitality use.",
      },
    ],
    preparation:
      "Dissolve the required spoonful in hot water, stir well, and enjoy fresh.",
    featured: false,
  },
  {
    slug: "lemon-grass-250",
    name: "Jaggery Lemongrass Tea | 250gm | A Royal Blend of Jaggery & Aromatic Lemongrass | Naturally Sweet & Refreshingly Citrusy | Fragrant, Smooth & Invigorating | Begin Your Day with a Refreshing Royal Tea Experience",
    subtitle: "Fragrant lemongrass infusion balanced with natural sugarcane jaggery",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "250 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/lemon_grass_tea_250g.jpg",
      "/images/products/250g products/lemon_grass_tea.jpg",
    ],
    summary:
      "A fragrant and invigorating tea premix uniting rich jaggery sweetness with the crisp, citrusy notes of aromatic lemongrass in a convenient 250g pack.",
    highlights: [
      {
        title: "Royal Jaggery & Lemongrass Blend",
        detail:
          "Harmonizes deep, earthy jaggery notes with the soothing botanical aroma of fresh lemongrass.",
      },
      {
        title: "Naturally Sweet & Citrusy",
        detail: "Delivers a bright, refreshing profile without refined sugar.",
      },
      {
        title: "Invigorating Morning & Break Choice",
        detail:
          "Smooth, fragrant cup ideal for morning routines and revitalizing afternoon breaks.",
      },
      {
        title: "Convenient 250g Pack",
        detail:
          "Compact quantity tailored for everyday home, office, and travel enjoyment.",
      },
    ],
    preparation:
      "Dissolve the required spoonful in hot water (150–200 ml), stir well, filter, and enjoy fresh.",
    featured: false,
  },
  {
    slug: "lemon-tea-500g",
    name: "Instant Jaggery Lemon Tea | 500gm | Refreshing, Naturally Sweet & Zesty | Begin Your Day with a Refreshing Royal Tea Experience",
    subtitle: "Light, zesty citrus tea sweetened naturally with jaggery",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "500 g",
    packFormat: "Sealed Premix Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/lemon-tea-500g.jpg",
      "/images/products/500g products/lemon_tea.jpg",
    ],
    summary:
      "A crisp, zesty instant lemon tea sweetened with natural jaggery—easy to prepare in seconds for refreshing everyday hydration and tea breaks.",
    highlights: [
      {
        title: "Refreshing Jaggery & Lemon Fusion",
        detail:
          "Balances the bright tang of lemon with the warm, unrefined sweetness of jaggery.",
      },
      {
        title: "Smooth & Aromatic Profile",
        detail:
          "Light on the palate and pleasantly aromatic for any time of day.",
      },
      {
        title: "Quick Instant Preparation",
        detail:
          "Designed for fast, fuss-free brewing at home, workspaces, or events.",
      },
      {
        title: "500g Value Packaging",
        detail:
          "Ideal for regular household consumption and sharing with family and guests.",
      },
    ],
    preparation:
      "Mix with hot or chilled water as preferred, stir well, and serve.",
    featured: false,
  },
  {
    slug: "lemon-tea-250g",
    name: "Instant Jaggery Lemon Tea | 250gm | Refreshing, Naturally Sweet & Zesty | Begin Your Day with a Refreshing Royal Tea Experience",
    subtitle: "Light, zesty citrus tea sweetened naturally with jaggery",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "250 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/lemon_tea_250g_thumb.jpg",
      "/images/products/250g products/lemon_tea_250g.jpg",
    ],
    summary:
      "A crisp, zesty instant lemon tea sweetened with natural jaggery in a handy 250g jar—easy to prepare in seconds for refreshing everyday hydration and tea breaks.",
    highlights: [
      {
        title: "Refreshing Jaggery & Lemon Fusion",
        detail:
          "Balances the bright tang of lemon with the warm, unrefined sweetness of jaggery.",
      },
      {
        title: "Smooth & Aromatic Profile",
        detail:
          "Light on the palate and pleasantly aromatic for any time of day.",
      },
      {
        title: "Quick Instant Preparation",
        detail:
          "Designed for fast, fuss-free brewing at home, workspaces, or travel.",
      },
      {
        title: "250g Compact Packaging",
        detail:
          "Ideal everyday jar size for regular household consumption and personal use.",
      },
    ],
    preparation:
      "Mix with hot or chilled water as preferred, stir well, and serve.",
    featured: false,
  },
  {
    slug: "jaggery-chocolate-tea-500g",
    name: "Instant Jaggery Chocolate Tea | 500gm | Smooth, Aromatic & Comforting | Rich Chocolate & Natural Jaggery Blend",
    subtitle: "Comforting instant jaggery tea blended with rich chocolate flavour",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "500 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: ["/images/products/500g products/chocolate_tea_500g.jpg"],
    summary:
      "An indulgent instant tea premix blending natural sugarcane jaggery with rich chocolate flavour in a 500g family jar for a warm, smooth cup ready in moments without refined white sugar.",
    highlights: [
      {
        title: "Natural Jaggery & Chocolate Fusion",
        detail:
          "Combines mellow, unrefined sugarcane jaggery sweetness with rich cocoa notes in every sip.",
      },
      {
        title: "Zero Refined White Sugar",
        detail:
          "Naturally sweetened with jaggery powder instead of refined sugar.",
      },
      {
        title: "Smooth & Aromatic Instant Blend",
        detail:
          "Balanced instant formulation crafted for rich aroma and a comforting café-style tea experience at home.",
      },
      {
        title: "500g Family Pack",
        detail:
          "Generous jar size suited for regular household tea breaks, guests, and office pantries.",
      },
    ],
    preparation:
      "Add the required spoonful to hot water or warm milk, stir well until dissolved, and enjoy fresh.",
    featured: false,
  },
  {
    slug: "jaggery-chocolate-tea",
    name: "Instant Jaggery Chocolate Tea | 250gm | Smooth, Aromatic & Comforting | Rich Chocolate & Natural Jaggery Blend",
    subtitle: "Comforting instant jaggery tea blended with rich chocolate flavour",
    category: "tea-premixes",
    categoryLabel: "Tea Premixes",
    netWeight: "250 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/jaggery-chocolate-tea-thumb.jpg",
      "/images/products/jaggery-chocolate-tea.jpg",
    ],
    summary:
      "An indulgent instant tea premix blending natural sugarcane jaggery with rich chocolate flavour for a warm, smooth cup ready in moments without refined white sugar.",
    highlights: [
      {
        title: "Natural Jaggery & Chocolate Fusion",
        detail:
          "Combines mellow, unrefined sugarcane jaggery sweetness with rich cocoa notes in every sip.",
      },
      {
        title: "Zero Refined White Sugar",
        detail:
          "Naturally sweetened with jaggery powder instead of refined sugar.",
      },
      {
        title: "Smooth & Aromatic Instant Blend",
        detail:
          "Balanced instant formulation crafted for rich aroma and a comforting café-style tea experience at home.",
      },
      {
        title: "Quick Everyday Preparation",
        detail:
          "Ready in seconds—just stir into hot water or warm milk for office breaks, travel, or evening refreshment.",
      },
    ],
    preparation:
      "Add the required spoonful to hot water or warm milk, stir well until dissolved, and enjoy fresh.",
    featured: false,
  },
  {
    slug: "cold-coffee-450g",
    name: "Instant Jaggery Cold Coffee | 500g | No Refined Sugar | Just Add cold milk and Ice Cubes | Rich Aroma & Smooth Taste | Easy to Brew at Home",
    subtitle: "Smooth, creamy jaggery cold coffee ready in seconds",
    category: "coffee-premixes",
    categoryLabel: "Coffee Premixes",
    netWeight: "500 g",
    packFormat: "Sealed Premix Pack",
    origin: "Maharashtra, India",
    images: ["/images/products/cold-coffee-450g.jpg"],
    summary:
      "Enjoy cafe-style chilled coffee with zero refined sugar—sweetened naturally with jaggery so you simply blend with cold milk and ice cubes for a rich, velvety cold coffee.",
    highlights: [
      {
        title: "No Refined Sugar",
        detail:
          "Sweetened naturally with jaggery, eliminating the need for white sugar or syrups.",
      },
      {
        title: "Just Add Cold Milk & Ice",
        detail:
          "Effortless preparation—blend or shake with chilled milk and ice cubes and serve immediately.",
      },
      {
        title: "Rich Coffee Aroma & Smooth Taste",
        detail:
          "Full-bodied coffee notes complemented by caramel-like jaggery undertones.",
      },
      {
        title: "500g Regular Pack",
        detail:
          "Ample servings for home refreshment, gatherings, and office pantries.",
      },
    ],
    preparation:
      "Blend premix with cold milk and ice cubes until frothy and serve chilled.",
    featured: true,
  },
  {
    slug: "cold-coffee-250g",
    name: "Instant Jaggery Cold Coffee | 250g | No Refined Sugar | Just Add cold milk and Ice Cubes | Rich Aroma & Smooth Taste | Easy to Brew at Home",
    subtitle: "Smooth, creamy jaggery cold coffee ready in seconds",
    category: "coffee-premixes",
    categoryLabel: "Coffee Premixes",
    netWeight: "250 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/cold_coffee_250g_thumb.jpg",
      "/images/products/250g products/cold_coffee_250g_2.jpg",
      "/images/products/250g products/cold_coffee_250g.jpg",
    ],
    summary:
      "Enjoy cafe-style chilled coffee with zero refined sugar in a handy 250g jar—sweetened naturally with jaggery so you simply blend with cold milk and ice cubes for a rich, velvety cold coffee.",
    highlights: [
      {
        title: "No Refined Sugar",
        detail:
          "Sweetened naturally with jaggery, eliminating the need for white sugar or syrups.",
      },
      {
        title: "Just Add Cold Milk & Ice",
        detail:
          "Effortless preparation—blend or shake with chilled milk and ice cubes and serve immediately.",
      },
      {
        title: "Rich Coffee Aroma & Smooth Taste",
        detail:
          "Full-bodied coffee notes complemented by caramel-like jaggery undertones.",
      },
      {
        title: "250g Compact Pack",
        detail:
          "Convenient jar size for home refreshment, dorms, and office desks.",
      },
    ],
    ingredients:
      "Natural Jaggery Powder, Coffee Powder, Chocolate Powder, Milk Powder.",
    preparation:
      "Blend premix with cold milk and ice cubes until frothy and serve chilled.",
    featured: false,
  },
  {
    slug: "hot-coffee-450g",
    name: "Instant Jaggery Hot Coffee | 500g | No Refined Sugar | Just Add Hot milk | Rich Aroma & Smooth Taste | Easy to Brew at Home",
    subtitle: "Strong, comforting jaggery hot coffee for daily energy",
    category: "coffee-premixes",
    categoryLabel: "Coffee Premixes",
    netWeight: "500 g",
    packFormat: "Sealed Premix Pack",
    origin: "Maharashtra, India",
    images: [
      "/images/products/hot-coffee-450g.jpg",
      "/images/products/500g products/HOTCOFFEE1.jpg",
      "/images/products/500g products/HOTCOFFEE2.jpg",
    ],
    summary:
      "A rich, aromatic instant hot coffee premix sweetened with pure jaggery instead of refined sugar—just stir into hot milk for a warm, satisfying cup anytime.",
    highlights: [
      {
        title: "Zero Refined Sugar Added",
        detail:
          "Crafted with jaggery sweetness so you can enjoy daily coffee with a more natural sweetener.",
      },
      {
        title: "Just Add Hot Milk",
        detail:
          "Dissolves quickly in steaming milk for busy mornings, study sessions, and evening breaks.",
      },
      {
        title: "Inviting Aroma & Smooth Finish",
        detail: "Balanced roast profile with warm, smooth jaggery notes.",
      },
      {
        title: "500g Household Pack",
        detail:
          "Convenient pack size for daily coffee lovers and guest hospitality.",
      },
    ],
    preparation: "Add premix to hot milk, stir well, and enjoy immediately.",
    featured: false,
  },
  {
    slug: "hot-coffee-250g",
    name: "Instant Jaggery Hot Coffee | 250g | No Refined Sugar | Just Add Hot milk | Rich Aroma & Smooth Taste | Easy to Brew at Home",
    subtitle: "Strong, comforting jaggery hot coffee for daily energy",
    category: "coffee-premixes",
    categoryLabel: "Coffee Premixes",
    netWeight: "250 g",
    packFormat: "Sealed Premix Jar",
    origin: "Maharashtra, India",
    images: [
      "/images/products/250g products/hot_coffee_250g_thumb.jpg",
      "/images/products/250g products/hot_coffee_250g.jpg",
    ],
    summary:
      "A rich, aromatic instant hot coffee premix sweetened with pure jaggery instead of refined sugar in a convenient 250g jar—just stir into hot milk for a warm, satisfying cup anytime.",
    highlights: [
      {
        title: "Zero Refined Sugar Added",
        detail:
          "Crafted with jaggery sweetness so you can enjoy daily coffee with a more natural sweetener.",
      },
      {
        title: "Just Add Hot Milk",
        detail:
          "Dissolves quickly in steaming milk for busy mornings, study sessions, and evening breaks.",
      },
      {
        title: "Inviting Aroma & Smooth Finish",
        detail: "Balanced roast profile with warm, smooth jaggery notes.",
      },
      {
        title: "250g Compact Pack",
        detail:
          "Convenient jar size for daily coffee lovers, desks, and personal travel.",
      },
    ],
    preparation: "Add premix to hot milk, stir well, and enjoy immediately.",
    featured: false,
  },
  {
    slug: "sugar-free-sachet-5",
    name: "Sugar Free Jaggery Sachet -5GM",
    subtitle: "Single-serve 5g pure jaggery sachet for tea, coffee & travel",
    category: "sachet",
    categoryLabel: "Sachet",
    netWeight: "5 g / sachet",
    packFormat: "Single-Serve Hygienic Sachet",
    origin: "Pune, Maharashtra, India",
    images: ["/images/products/sugar-free-sachet-5.png"],
    summary:
      "Hygienically packed 5g single-serve jaggery powder sachet manufactured in Pune, Maharashtra—offering a clean, portion-controlled replacement for white sugar sachets at offices, hotels, and during travel.",
    highlights: [
      {
        title: "Better Everyday Sugar Substitute",
        detail:
          "Replaces refined white sugar sachets in tea, coffee, and warm beverages with pure jaggery.",
      },
      {
        title: "Exact 5g Portion Control",
        detail:
          "Pre-measured single-serve format keeps counters tidy and servings consistent.",
      },
      {
        title: "Hygienic & Quality-Tested",
        detail:
          "Prepared with quality-tested materials under strict manufacturing supervision in Pune, Maharashtra.",
      },
      {
        title: "Ideal for Hospitality & Travel",
        detail:
          "Built for corporate pantries, cafes, hotels, catering, and personal travel kits.",
      },
    ],
    featured: false,
  },
  {
    slug: "chocolate-sachet",
    name: "Jaggery Chocolate Tea Sachet - 10GM",
    subtitle: "Single-serve 10g indulgent chocolate jaggery tea sachet",
    category: "sachet",
    categoryLabel: "Sachet",
    netWeight: "10 g / sachet",
    packFormat: "Single-Serve Hygienic Sachet",
    origin: "Maharashtra, India",
    images: ["/images/products/chocolate-sachet.png"],
    summary:
      "A velvety single-serve 10g sachet blending wholesome jaggery with rich chocolate flavour for a quick, indulgent beverage anytime, anywhere.",
    highlights: [
      {
        title: "Velvety Chocolate & Jaggery Fusion",
        detail:
          "Combines comforting jaggery richness with indulgent cocoa notes in every sip.",
      },
      {
        title: "On-the-Go 10g Sachet",
        detail:
          "Compact tear-and-pour sachet fits easily into handbags, desk drawers, and travel packs.",
      },
      {
        title: "Consistent Single-Cup Brewing",
        detail:
          "Pre-portioned blend ensures uniform taste without guesswork.",
      },
    ],
    featured: false,
  },
  {
    slug: "lemon-tea-sachet",
    name: "Jaggery Lemon Tea Sachet - 10GM",
    subtitle: "Single-serve 10g citrus-infused jaggery lemon tea sachet",
    category: "sachet",
    categoryLabel: "Sachet",
    netWeight: "10 g / sachet",
    packFormat: "Single-Serve Hygienic Sachet",
    origin: "Maharashtra, India",
    images: ["/images/products/lemon-tea-sachet.png"],
    summary:
      "A lively single-serve 10g sachet pairing natural jaggery sweetness with the bright zing of fresh lemon for an invigorating citrus-infused cup on the go.",
    highlights: [
      {
        title: "Sweet Jaggery & Tangy Lemon",
        detail:
          "Harmoniously balances mellow sugarcane jaggery with crisp, refreshing citrus notes.",
      },
      {
        title: "Rejuvenating Anytime Cup",
        detail:
          "Light, aromatic refreshment ideal for work desks, travel, and afternoon tea breaks.",
      },
      {
        title: "Convenient 10g Single Serve",
        detail:
          "Hygienically sealed sachet keeps aroma locked until the moment you brew.",
      },
    ],
    featured: false,
  },
  {
    slug: "combo-coffee-250g",
    name: "Instant Jaggery Coffee Combo (Cold Coffee + Hot Coffee) | 250g × 2 | No Refined Sugar | Smooth Aroma & Taste | Brew Hot or Chilled at Home",
    subtitle:
      "Dual 250g jar combo of Instant Jaggery Cold Coffee & Hot Coffee premixes",
    category: "combo-pack",
    categoryLabel: "Combo Pack",
    netWeight: "500 g (250 g × 2)",
    packFormat: "2 Sealed Premix Jars (Combo)",
    origin: "Maharashtra, India",
    images: [
      "/images/products/combo-coffee-250g.jpg",
      "/images/products/250g products/cold_coffee_250g_thumb.jpg",
      "/images/products/250g products/hot_coffee_250g_thumb.jpg",
    ],
    summary:
      "Enjoy the best of both worlds with Devamrut's Instant Jaggery Coffee Combo—combining one 250g jar of Instant Jaggery Cold Coffee and one 250g jar of Instant Jaggery Hot Coffee, both sweetened naturally with pure jaggery and zero refined white sugar.",
    highlights: [
      {
        title: "Cold Coffee + Hot Coffee 250g Duo",
        detail:
          "Includes one 250g jar of Cold Coffee premix and one 250g jar of Hot Coffee premix for every mood and season.",
      },
      {
        title: "Zero Refined Sugar Added",
        detail:
          "Both premixes are sweetened naturally with jaggery, eliminating the need for refined white sugar or syrups.",
      },
      {
        title: "Rich Aroma & Smooth Jaggery Finish",
        detail:
          "Delivers café-style chilled coffee when blended cold and a comforting, balanced roast when brewed steaming hot.",
      },
      {
        title: "Quick Everyday Brewing",
        detail:
          "Blend Cold Coffee with cold milk and ice cubes, or stir Hot Coffee into hot milk for instant preparation in seconds.",
      },
    ],
    preparation:
      "Cold Coffee: Blend premix with cold milk and ice cubes until frothy and serve chilled. Hot Coffee: Add premix to hot milk, stir well, and enjoy immediately.",
    featured: false,
  },
  {
    slug: "combo-tea-250g",
    name: "Instant Jaggery Tea Combo (Lemon Tea + Basundi Tea) | 250g × 2 | Refreshing Citrus & Rich Traditional Flavour | Smooth & Aromatic",
    subtitle:
      "Dual 250g jar combo pairing Instant Jaggery Lemon Tea & Basundi Tea premixes",
    category: "combo-pack",
    categoryLabel: "Combo Pack",
    netWeight: "500 g (250 g × 2)",
    packFormat: "2 Sealed Premix Jars (Combo)",
    origin: "Maharashtra, India",
    images: [
      "/images/products/combo-tea-250g.jpg",
      "/images/products/250g products/lemon_tea_250g_thumb.jpg",
      "/images/products/250g products/basundi_tea_250g_thumb.jpg",
    ],
    summary:
      "Pair two signature Devamrut tea blends in one convenient combo—one 250g jar of zesty Instant Jaggery Lemon Tea and one 250g jar of rich, aromatic Instant Jaggery Basundi Tea, both naturally sweetened with pure jaggery.",
    highlights: [
      {
        title: "Lemon Tea + Basundi Tea 250g Duo",
        detail:
          "Combines crisp, refreshing citrus Lemon Tea with nostalgic Maharashtrian Basundi-inspired tea in compact 250g jars.",
      },
      {
        title: "Zesty Citrus & Creamy Tradition",
        detail:
          "Enjoy tangy lemon-jaggery refreshment during warm afternoons and soothing, smooth basundi flavour morning or evening.",
      },
      {
        title: "Naturally Sweetened with Jaggery",
        detail:
          "Formulated with natural sugarcane jaggery sweetness and balanced aromatics without refined sugar.",
      },
      {
        title: "Effortless Instant Preparation",
        detail:
          "Mix Lemon Tea in hot or chilled water and Basundi Tea in hot water for quick, consistent cups at home, office, or travel.",
      },
    ],
    preparation:
      "Lemon Tea: Mix with hot or chilled water as preferred, stir well, and serve. Basundi Tea: Add premix to hot water, stir well until dissolved, and serve warm.",
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  if (category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}
