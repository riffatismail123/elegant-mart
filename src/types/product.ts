export interface Product {
  id: number;
  name: string;
  price: number;
  category: "men" | "women" | "kids";
  image: string;
  description: string;
}

export const products: Product[] = [
  // --- MEN ---
  {
    id: 1,
    name: "Royal Velvet Sherwani",
    price: 45000,
    category: "men",
    image: "/shrw.webp",
    description: "Hand-embroidered luxury velvet for weddings."
  },
  {
    id: 2,
    name: "Cotton Kurta Pajama",
    price: 8500,
    category: "men",
    image: "/krp.webp",
    description: "Premium Egyptian cotton with thread work."
  },
  {
    id: 3,
    name: "Leather Peshawari Chappal",
    price: 6500,
    category: "men",
    image: "/chp.jpg",
    description: "Authentic double-sole hand-stitched leather."
  },

  // --- WOMEN ---
  {
    id: 4,
    name: "Embroidered Chiffon Suit",
    price: 22000,
    category: "women",
    image: "/shf.jpg",
    description: "Heavy zari work with sequence detailing."
  },
  {
    id: 5,
    name: "Luxury Silk Lehenga",
    price: 55000,
    category: "women",
    image: "/sik.webp",
    description: "Traditional floral motifs on pure silk."
  },
  {
    id: 6,
    name: "Mirror Work Khussa",
    price: 3500,
    category: "women",
    image: "/khs.jpg",
    description: "Soft sole traditional footwear with mirror accents."
  },

  // --- KIDS ---
  {
    id: 7,
    name: "Junior Prince Waistcoat Set",
    price: 7500,
    category: "kids",
    image: "/wct.webp",
    description: "Elegant 3-piece set for formal events."
  },
  {
    id: 8,
    name: "Little Diva Gharara",
    price: 12000,
    category: "kids",
    image: "/ghr.webp",
    description: "Playful and colorful traditional wear for girls."
  },
  {
    id: 9,
    name: "Kids Soft Mocharis",
    price: 2500,
    category: "kids",
    image: "/kid.jpg",
    description: "Easy-to-wear traditional shoes for children."
  }
];