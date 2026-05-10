export interface ProductVariant {
  weight: string; // e.g. "250g", "500g", "1kg"
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  subCategory?: string;
  isBestseller?: boolean;
  dietary?: string[]; // e.g., ["Sugar Free", "Vegan", "Gluten Free"]
  variants: ProductVariant[];
}

export const categories = [
  {
    name: 'Sweets',
    subcategories: ['All Sweets', 'Burfi', 'Mysore Pak', 'Peda', 'Laddu', 'Bengali Sweets'],
    image: '/images/rasmalai.png'
  },
  {
    name: 'Dry Sweets',
    subcategories: ['All Dry Sweets', 'Kaju Sweets', 'Badam Sweets'],
    image: '/images/kaju_katli.png'
  },
  {
    name: 'Snacks & Namkeen',
    subcategories: ['All Snacks', 'Mixtures', 'Sev & Bhujia', 'Mathri', 'Diet Snacks'],
    image: '/images/besan_ladoo.png'
  },
  {
    name: 'Gifting',
    subcategories: ['All Gifting', 'Assorted Sweets', 'Dry Fruit Boxes', 'Corporate Gifting'],
    image: '/images/gift_box.png'
  }
];

export const allProducts: Product[] = [
  { 
    id: "1", 
    name: "Kesar Rasmalai", 
    description: "Soft, spongy cottage cheese discs soaked in thick, creamy, saffron-infused milk. Garnished with chopped pistachios and almonds.",
    image: "/images/rasmalai.png", 
    category: "Sweets", 
    subCategory: "Bengali Sweets",
    isBestseller: true,
    variants: [
      { weight: "500g", price: 250 },
      { weight: "1kg", price: 480 }
    ]
  },
  { 
    id: "2", 
    name: "Motichoor Ladoo", 
    description: "Perfectly round, bright orange-gold laddu made of tiny besan pearls, glistening with pure desi ghee.",
    image: "/images/motichoor_ladoo.png", 
    category: "Sweets", 
    subCategory: "Laddu",
    isBestseller: true,
    variants: [
      { weight: "250g", price: 180 },
      { weight: "500g", price: 350 },
      { weight: "1kg", price: 680 }
    ]
  },
  { 
    id: "3", 
    name: "Kaju Katli", 
    description: "Diamond-shaped cashew fudge pieces, perfectly cut and covered in shiny edible silver foil (varq). A festive favorite.",
    image: "/images/kaju_katli.png", 
    category: "Dry Sweets", 
    subCategory: "Kaju Sweets",
    isBestseller: true,
    dietary: ["Vegan", "Gluten Free"],
    variants: [
      { weight: "250g", price: 300 },
      { weight: "500g", price: 580 },
      { weight: "1kg", price: 1100 }
    ]
  },
  { 
    id: "4", 
    name: "Festive Gift Box", 
    description: "A luxurious, ornate decorative box filled with a premium assortment of our finest traditional Indian mithai.",
    image: "/images/gift_box.png", 
    category: "Gifting", 
    subCategory: "Assorted Sweets",
    isBestseller: true,
    variants: [
      { weight: "Standard Box", price: 1200 },
      { weight: "Premium Box", price: 2500 }
    ]
  },
  { 
    id: "5", 
    name: "Gulab Jamun", 
    description: "Deep brown, perfectly round fried milk solids soaked in a glistening, sticky sugar syrup flavored with cardamom and rose water.",
    image: "/images/gulab_jamun.png", 
    category: "Sweets", 
    subCategory: "Bengali Sweets",
    variants: [
      { weight: "500g", price: 200 },
      { weight: "1kg", price: 380 }
    ]
  },
  { 
    id: "6", 
    name: "Besan Ladoo", 
    description: "Smooth, round golden-brown laddu made from roasted gram flour and pure desi ghee. A staple in every Indian household.",
    image: "/images/besan_ladoo.png", 
    category: "Sweets", 
    subCategory: "Laddu",
    variants: [
      { weight: "250g", price: 150 },
      { weight: "500g", price: 290 },
      { weight: "1kg", price: 550 }
    ]
  },
  { 
    id: "7", 
    name: "Sugar-Free Moong Dal Halwa", 
    description: "A rich, golden-brown lentil pudding made with stevia instead of sugar. Comforting, luxurious, and guilt-free.",
    image: "/images/rasmalai.png", 
    category: "Sweets", 
    subCategory: "Halwa",
    dietary: ["Sugar Free"],
    variants: [
      { weight: "250g", price: 220 },
      { weight: "500g", price: 420 }
    ]
  },
  { 
    id: "8", 
    name: "Navratan Mixture", 
    description: "A colorful, crunchy mix of sev, fried lentils, peanuts, cashews, and raisins, coated in aromatic spices.",
    image: "/images/besan_ladoo.png", 
    category: "Snacks & Namkeen", 
    subCategory: "Mixtures",
    variants: [
      { weight: "250g", price: 120 },
      { weight: "500g", price: 220 },
      { weight: "1kg", price: 400 }
    ]
  },
  { 
    id: "9", 
    name: "Sugar-Free Date & Nut Burfi", 
    description: "Naturally sweetened with premium dates, packed with crunchy almonds, pistachios, and cashews.",
    image: "/images/kaju_katli.png", 
    category: "Dry Sweets", 
    subCategory: "Burfi",
    dietary: ["Sugar Free", "Vegan", "Gluten Free"],
    variants: [
      { weight: "250g", price: 350 },
      { weight: "500g", price: 650 },
      { weight: "1kg", price: 1200 }
    ]
  }
];
