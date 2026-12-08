import { px } from "./images";

export const productCategories = [
  "Skincare",
  "Haircare",
  "Makeup",
  "Men's Grooming",
  "Face Wash",
  "Serums",
  "Sunscreen",
  "Hair Oils",
  "Shampoos & Conditioners",
  "Beauty Accessories",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export interface Review {
  name: string;
  city: string;
  rating: number;
  date: string;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  mrp: number;
  price: number;
  rating: number;
  reviewsCount: number;
  popularity: number;
  size: string;
  images: string[];
  description: string;
  ingredients: string[];
  usage: string;
  badge?: string;
}

const P = (id: number, ext: "jpeg" | "png" = "jpeg") => px(id, 800, 800, ext);

const reviewPool: Review[] = [
  { name: "Priya Sharma", city: "Mumbai", rating: 5, date: "12 Feb 2026", text: "Absorbs quickly and doesn't feel sticky even in Mumbai humidity. Visible difference in two weeks." },
  { name: "Karthik R.", city: "Bengaluru", rating: 4, date: "28 Jan 2026", text: "Good quality, packaging is premium. Delivery from ROOPKALA was quick and well packed." },
  { name: "Neha Gupta", city: "Delhi", rating: 5, date: "19 Jan 2026", text: "My stylist at ROOPKALA recommended this and it's now a staple in my routine." },
  { name: "Aditya Verma", city: "Pune", rating: 4, date: "03 Jan 2026", text: "Works well, slightly pricey but lasts long. Would buy again during offers." },
  { name: "Fatima Shaikh", city: "Hyderabad", rating: 5, date: "22 Dec 2025", text: "Gentle on my sensitive skin. No breakouts at all. Lovely fragrance too." },
];

export const getReviews = (seed: number) => [0, 1, 2, 3, 4].map((i) => reviewPool[(i + seed) % reviewPool.length]).slice(0, 3 + (seed % 3));

export const products: Product[] = [
  {
    id: "minimalist-niacinamide-10", name: "Niacinamide 10% + Zinc 1% Serum", brand: "Minimalist", category: "Serums",
    mrp: 599, price: 539, rating: 4.6, reviewsCount: 2841, popularity: 98, size: "30 ml", badge: "Bestseller",
    images: [P(39281912), P(39512971), P(39281910)],
    description: "A lightweight, water-based serum that targets blemishes, excess oil and enlarged pores. Formulated for Indian skin and climate, it layers beautifully under sunscreen and makeup.",
    ingredients: ["Niacinamide 10%", "Zinc PCA 1%", "Hyaluronic Acid", "Betaine"],
    usage: "Apply 2–3 drops on clean, dry skin morning and night. Follow with moisturiser and sunscreen during the day.",
  },
  {
    id: "minimalist-retinol", name: "Retinol 0.3% Night Serum", brand: "Minimalist", category: "Serums",
    mrp: 699, price: 629, rating: 4.5, reviewsCount: 1320, popularity: 86, size: "30 ml",
    images: [P(39402079), P(39378849)],
    description: "An encapsulated retinol serum for fine lines, texture and early signs of ageing — gentle enough for beginners.",
    ingredients: ["Retinol 0.3%", "Squalane", "Coenzyme Q10", "Vitamin E"],
    usage: "Use at night 2–3 times a week to start. Apply a pea-sized amount after cleansing. Always use sunscreen the next morning.",
  },
  {
    id: "plum-vitc-serum", name: "15% Vitamin C Face Serum", brand: "Plum", category: "Serums",
    mrp: 849, price: 679, rating: 4.4, reviewsCount: 1980, popularity: 91, size: "20 ml", badge: "20% Off",
    images: [P(4173383), P(4841460)],
    description: "A brightening serum with stabilised Vitamin C and mandarin extract that fades dullness and dark spots for a visible glow.",
    ingredients: ["Ethyl Ascorbic Acid 15%", "Mandarin Extract", "Hyaluronic Acid", "Ferulic Acid"],
    usage: "Apply 3–4 drops in the morning after cleansing. Follow with moisturiser and SPF 50.",
  },
  {
    id: "lakme-sunscreen", name: "Sun Expert SPF 50 PA+++ Gel", brand: "Lakmé", category: "Sunscreen",
    mrp: 499, price: 399, rating: 4.3, reviewsCount: 3410, popularity: 95,
    size: "100 ml", images: [P(19063232), P(4841460)],
    description: "An ultra-matte, non-greasy gel sunscreen that protects from UVA/UVB rays and leaves no white cast on Indian skin tones.",
    ingredients: ["Avobenzone", "Octinoxate", "Cucumber Extract", "Aloe Vera"],
    usage: "Apply generously 15 minutes before stepping out. Reapply every 2–3 hours when outdoors.",
  },
  {
    id: "minimalist-spf", name: "Multi-Vitamin SPF 50 Sunscreen", brand: "Minimalist", category: "Sunscreen",
    mrp: 399, price: 359, rating: 4.5, reviewsCount: 2265, popularity: 89, size: "50 g",
    images: [P(4841179), P(19063232)],
    description: "A lightweight, broad-spectrum sunscreen enriched with Vitamins B5, C and E for daily protection and repair.",
    ingredients: ["Uvinul A Plus", "Tinosorb S", "Vitamin B5", "Vitamin E"],
    usage: "Use as the last step of your morning routine. Two-finger rule for face and neck.",
  },
  {
    id: "mamaearth-ubtan-facewash", name: "Ubtan Face Wash with Turmeric & Saffron", brand: "Mamaearth", category: "Face Wash",
    mrp: 349, price: 279, rating: 4.3, reviewsCount: 5102, popularity: 97, size: "100 ml", badge: "Bestseller",
    images: [P(18992755), P(27272555)],
    description: "Inspired by the traditional Indian ubtan ritual, this face wash removes tan and impurities while keeping skin soft and bright.",
    ingredients: ["Turmeric", "Saffron", "Walnut Beads", "Carrot Seed Oil"],
    usage: "Massage onto damp face in circular motions for 30 seconds. Rinse with water. Use twice daily.",
  },
  {
    id: "plum-greentea-facewash", name: "Green Tea Pore Cleansing Face Wash", brand: "Plum", category: "Face Wash",
    mrp: 399, price: 339, rating: 4.4, reviewsCount: 2780, popularity: 88, size: "120 ml",
    images: [P(27272555), P(18992755)],
    description: "A soap-free gel cleanser with green tea and glycolic acid that controls oil and unclogs pores without stripping skin.",
    ingredients: ["Green Tea Extract", "Glycolic Acid", "Glycerin"],
    usage: "Use morning and evening on wet skin. Lather, massage and rinse.",
  },
  {
    id: "plum-moisturiser", name: "Green Tea Oil-Free Moisturiser", brand: "Plum", category: "Skincare",
    mrp: 470, price: 399, rating: 4.4, reviewsCount: 1890, popularity: 84, size: "50 ml",
    images: [P(39392892), P(40758734)],
    description: "A featherlight gel-cream that hydrates oily and acne-prone skin without clogging pores.",
    ingredients: ["Green Tea", "Hyaluronic Acid", "Glycolic Acid"],
    usage: "Apply on clean face and neck after serum, morning and night.",
  },
  {
    id: "forest-essentials-facial-oil", name: "Kumkumadi Radiance Facial Oil", brand: "Forest Essentials", category: "Skincare",
    mrp: 2950, price: 2655, rating: 4.7, reviewsCount: 640, popularity: 80, size: "30 ml", badge: "Luxury",
    images: [P(14656279), P(39281916)],
    description: "A precious Ayurvedic night oil with saffron and 16 herbs, traditionally used for an even, luminous complexion.",
    ingredients: ["Kashmiri Saffron", "Sandalwood", "Manjistha", "Vetiver"],
    usage: "Warm 3–4 drops between palms and press onto face at night.",
  },
  {
    id: "loreal-hyaluron-shampoo", name: "Hyaluron Moisture Shampoo", brand: "L'Oréal Paris", category: "Shampoos & Conditioners",
    mrp: 749, price: 599, rating: 4.4, reviewsCount: 2210, popularity: 90, size: "340 ml",
    images: [P(33525723), P(19833253)],
    description: "Replumps dehydrated hair for 72 hours of moisture and shine, without weighing it down.",
    ingredients: ["Hyaluronic Acid", "Glycerin", "Panthenol"],
    usage: "Massage into wet hair and scalp, lather and rinse. Follow with the matching conditioner.",
  },
  {
    id: "loreal-pro-conditioner", name: "Absolut Repair Conditioner", brand: "L'Oréal Professionnel", category: "Shampoos & Conditioners",
    mrp: 1100, price: 935, rating: 4.6, reviewsCount: 980, popularity: 82, size: "200 ml", badge: "Salon Pro",
    images: [P(14656315), P(38821137)],
    description: "The salon-favourite conditioner that repairs and resurfaces damaged, coloured hair — used at every ROOPKALA chair.",
    ingredients: ["Gold Quinoa", "Wheat Protein", "Ceramides"],
    usage: "Apply to mid-lengths and ends after shampoo. Leave for 2 minutes and rinse.",
  },
  {
    id: "mamaearth-onion-shampoo", name: "Onion Hair Fall Control Shampoo", brand: "Mamaearth", category: "Shampoos & Conditioners",
    mrp: 399, price: 319, rating: 4.2, reviewsCount: 6120, popularity: 93,
    size: "250 ml", images: [P(18066458), P(8634417)],
    description: "Sulphate-free shampoo with red onion and plant keratin to reduce hair fall and strengthen roots.",
    ingredients: ["Red Onion Oil", "Plant Keratin", "Almond Oil"],
    usage: "Use 2–3 times a week on wet hair. Massage gently and rinse thoroughly.",
  },
  {
    id: "indulekha-bhringa-oil", name: "Bhringraj Hair Oil", brand: "Indulekha", category: "Hair Oils",
    mrp: 449, price: 399, rating: 4.3, reviewsCount: 4210, popularity: 92, size: "100 ml",
    images: [P(5912001), P(39281916)],
    description: "A classic Ayurvedic formulation slow-cooked with bhringraj and virgin coconut oil for thicker, healthier hair.",
    ingredients: ["Bhringraj", "Amla", "Virgin Coconut Oil", "Brahmi"],
    usage: "Massage into scalp using the selfie comb. Leave for at least 1 hour or overnight, then shampoo.",
  },
  {
    id: "kama-hair-oil", name: "Bringadi Intensive Hair Treatment", brand: "Kama Ayurveda", category: "Hair Oils",
    mrp: 1095, price: 985, rating: 4.6, reviewsCount: 1450, popularity: 85, size: "100 ml", badge: "Ayurvedic",
    images: [P(14656188), P(14656279)],
    description: "An authentic Ayurvedic oil with indigo and eclipta that controls hair fall and premature greying.",
    ingredients: ["Indigo", "Eclipta Alba", "Liquorice", "Sesame Oil"],
    usage: "Warm slightly and massage into scalp twice a week. Leave for 2 hours before washing.",
  },
  {
    id: "loreal-serum", name: "Extraordinary Oil Hair Serum", brand: "L'Oréal Paris", category: "Haircare",
    mrp: 699, price: 559, rating: 4.5, reviewsCount: 3020, popularity: 87, size: "100 ml",
    images: [P(38821137), P(14656315)],
    description: "A lightweight blend of six flower oils that tames frizz and adds a glossy, salon finish.",
    ingredients: ["Camellia Oil", "Lotus Oil", "Rose Oil", "Chamomile"],
    usage: "Apply 1–2 pumps to damp or dry hair, focusing on lengths and ends.",
  },
  {
    id: "plum-hair-mask", name: "Coconut & Shea Hair Mask", brand: "Plum", category: "Haircare",
    mrp: 650, price: 520, rating: 4.3, reviewsCount: 870, popularity: 74, size: "250 ml",
    images: [P(19833253), P(33525723)],
    description: "A rich weekly masque that deeply nourishes dry, frizzy and chemically treated hair.",
    ingredients: ["Coconut Milk", "Shea Butter", "Argan Oil"],
    usage: "After shampoo, apply generously to lengths. Leave for 10 minutes and rinse.",
  },
  {
    id: "lakme-9to5-lipstick", name: "9to5 Primer + Matte Lip Colour", brand: "Lakmé", category: "Makeup",
    mrp: 650, price: 520, rating: 4.4, reviewsCount: 3870, popularity: 94, size: "3.6 g", badge: "Bestseller",
    images: [P(10044947), P(3373741)],
    description: "A long-wearing matte lipstick with built-in primer that glides on smoothly in a single swipe.",
    ingredients: ["Vitamin E", "Primer Base", "Matte Pigments"],
    usage: "Apply directly from the bullet starting at the centre of the lips, moving outward.",
  },
  {
    id: "sugar-eyeshadow", name: "Blend The Rules Eyeshadow Palette", brand: "SUGAR Cosmetics", category: "Makeup",
    mrp: 1299, price: 1039, rating: 4.5, reviewsCount: 1240, popularity: 83, size: "12 g",
    images: [P(6233285), P(6527699)],
    description: "Nine richly pigmented shades in matte and shimmer finishes, curated for Indian skin tones.",
    ingredients: ["Mica", "Talc-free Base", "Vitamin E"],
    usage: "Use a flat brush to pack shimmer on lids and a fluffy brush to blend mattes into the crease.",
  },
  {
    id: "maybelline-fitme", name: "Fit Me Matte + Poreless Foundation", brand: "Maybelline New York", category: "Makeup",
    mrp: 649, price: 549, rating: 4.3, reviewsCount: 4560, popularity: 90, size: "30 ml",
    images: [P(29877729), P(3750640)],
    description: "A lightweight, oil-controlling foundation available in shades tailored to Indian undertones.",
    ingredients: ["Clay", "SPF 22", "Micro-powders"],
    usage: "Dot on forehead, cheeks and chin. Blend outward with a damp sponge or brush.",
  },
  {
    id: "tmc-beard-oil", name: "Beard Growth Oil – Argan & Almond", brand: "The Man Company", category: "Men's Grooming",
    mrp: 499, price: 399, rating: 4.4, reviewsCount: 2340, popularity: 88, size: "30 ml", badge: "For Him",
    images: [P(39281916), P(40758734)],
    description: "A non-sticky beard oil that softens coarse hair, reduces itch and promotes a fuller-looking beard.",
    ingredients: ["Argan Oil", "Almond Oil", "Jojoba", "Thyme Oil"],
    usage: "Massage 4–5 drops into beard and skin daily after washing.",
  },
  {
    id: "tmc-charcoal-facewash", name: "Activated Charcoal Face Wash", brand: "The Man Company", category: "Men's Grooming",
    mrp: 349, price: 299, rating: 4.3, reviewsCount: 1980, popularity: 86, size: "100 ml",
    images: [P(27272550), P(27272555)],
    description: "Deep-cleansing face wash that draws out pollution, sweat and excess oil.",
    ingredients: ["Activated Charcoal", "Eucalyptus", "Tea Tree"],
    usage: "Use twice daily on wet face. Massage for 30 seconds and rinse.",
  },
  {
    id: "beardo-hair-wax", name: "Strong Hold Matte Hair Wax", brand: "Beardo", category: "Men's Grooming",
    mrp: 399, price: 339, rating: 4.2, reviewsCount: 1675, popularity: 79, size: "75 g",
    images: [P(40758734), P(5912001)],
    description: "A clay-based wax for textured, matte styles that hold all day without flaking.",
    ingredients: ["Kaolin Clay", "Beeswax", "Castor Oil"],
    usage: "Rub a small amount between palms and work through dry hair. Style as desired.",
  },
  {
    id: "vega-brush-set", name: "Professional Makeup Brush Set (8 pcs)", brand: "Vega", category: "Beauty Accessories",
    mrp: 1499, price: 1099, rating: 4.5, reviewsCount: 920, popularity: 77, size: "8 brushes",
    images: [P(3018845), P(14453472)],
    description: "Ultra-soft synthetic brushes for foundation, powder, blush and eyes — cruelty-free and travel-friendly.",
    ingredients: ["Synthetic Taklon Bristles", "Aluminium Ferrules", "Wooden Handles"],
    usage: "Wash weekly with mild shampoo and lay flat to dry.",
  },
  {
    id: "roopkala-kit", name: "ROOPKALA Signature Vanity Kit", brand: "ROOPKALA", category: "Beauty Accessories",
    mrp: 2499, price: 1899, rating: 4.8, reviewsCount: 312, popularity: 81, size: "Kit", badge: "Exclusive",
    images: [P(3750640), P(6575023)],
    description: "Our curated travel kit with a lip colour, mini brush set, silk scrunchie and satin pouch — a perfect gifting choice.",
    ingredients: ["Satin Pouch", "Mini Brushes", "Matte Lip Colour", "Silk Scrunchie"],
    usage: "Gift-ready. Personalised note available at checkout.",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const discountPct = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
