import { IMG } from "./images";

export type Gender = "Men" | "Women" | "Unisex";

export interface Service {
  id: string;
  name: string;
  categoryId: string;
  gender: Gender;
  price: number;
  duration: number; // minutes
  description: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  tagline: string;
  image: number;
  gender: Gender;
}

export const categories: ServiceCategory[] = [
  { id: "haircut", name: "Haircut & Styling", tagline: "Precision cuts, blow-dries and occasion styling.", image: IMG.blowDry3, gender: "Unisex" },
  { id: "colour", name: "Hair Colouring", tagline: "Global colour, balayage, highlights and grey coverage.", image: IMG.colourFoil, gender: "Unisex" },
  { id: "spa", name: "Hair Spa & Treatment", tagline: "Keratin, botox and nourishing rituals for healthy hair.", image: IMG.hairWash, gender: "Unisex" },
  { id: "skin", name: "Facial & Skin Care", tagline: "Clinically-led facials for every Indian skin type.", image: IMG.skinClay, gender: "Unisex" },
  { id: "bridal", name: "Bridal & Party Makeup", tagline: "HD, airbrush and occasion makeup by senior artists.", image: IMG.brideMakeup, gender: "Women" },
  { id: "nails", name: "Manicure & Pedicure", tagline: "Spa hand & foot care, gel polish and nail art.", image: IMG.nailCare, gender: "Unisex" },
  { id: "wax", name: "Waxing & Threading", tagline: "Gentle Rica waxing and precise threading.", image: IMG.threading, gender: "Women" },
  { id: "beard", name: "Beard Styling & Grooming", tagline: "Sculpted beards, hot-towel shaves and line-ups.", image: IMG.menBeardModern, gender: "Men" },
  { id: "massage", name: "Head Massage", tagline: "Traditional champi with warm Ayurvedic oils.", image: IMG.manHairWash, gender: "Unisex" },
  { id: "menpack", name: "Men's Grooming Packages", tagline: "Curated combos for the modern Indian man.", image: IMG.menBarberStyle, gender: "Men" },
  { id: "womenpack", name: "Women's Beauty Packages", tagline: "Head-to-toe pampering, thoughtfully bundled.", image: IMG.womanWavy, gender: "Women" },
];

export const services: Service[] = [
  // Haircut & Styling
  { id: "s-mens-cut", name: "Men's Signature Haircut", categoryId: "haircut", gender: "Men", price: 499, duration: 40, description: "Consultation, cut, wash and finish with premium styling products.", popular: true },
  { id: "s-womens-cut", name: "Women's Haircut & Blow-dry", categoryId: "haircut", gender: "Women", price: 1199, duration: 60, description: "Face-framing cut tailored to your texture, finished with a bouncy blow-dry.", popular: true },
  { id: "s-kids-cut", name: "Kids' Haircut (under 10)", categoryId: "haircut", gender: "Unisex", price: 349, duration: 30, description: "A patient, playful cut for little ones." },
  { id: "s-blowdry", name: "Blow-dry & Ironing", categoryId: "haircut", gender: "Women", price: 799, duration: 45, description: "Sleek straight or soft waves, set to last the evening." },
  { id: "s-updo", name: "Occasion Hairdo", categoryId: "haircut", gender: "Women", price: 1999, duration: 60, description: "Braids, buns and updos for sangeet, mehendi and receptions." },
  // Colour
  { id: "s-global", name: "Global Hair Colour", categoryId: "colour", gender: "Women", price: 3499, duration: 120, description: "Ammonia-free L'Oréal Inoa colour for rich, even tone root to tip." },
  { id: "s-balayage", name: "Balayage / Highlights", categoryId: "colour", gender: "Women", price: 5999, duration: 180, description: "Hand-painted dimension with Olaplex bond protection.", popular: true },
  { id: "s-men-colour", name: "Men's Hair Colour", categoryId: "colour", gender: "Men", price: 899, duration: 45, description: "Natural-looking colour or grey blending in under an hour." },
  { id: "s-root", name: "Root Touch-up", categoryId: "colour", gender: "Unisex", price: 1299, duration: 60, description: "Seamless regrowth coverage up to 1 inch." },
  // Spa
  { id: "s-hairspa", name: "Signature Hair Spa", categoryId: "spa", gender: "Unisex", price: 1499, duration: 60, description: "Deep-conditioning masque, steam and scalp massage.", popular: true },
  { id: "s-keratin", name: "Keratin Smoothening", categoryId: "spa", gender: "Women", price: 6499, duration: 180, description: "Frizz-free, glossy hair for up to 4 months." },
  { id: "s-dandruff", name: "Anti-Dandruff Scalp Treatment", categoryId: "spa", gender: "Unisex", price: 1299, duration: 45, description: "Exfoliating scalp therapy with tea-tree and salicylic actives." },
  // Skin
  { id: "s-cleanup", name: "Express Clean-up", categoryId: "skin", gender: "Unisex", price: 899, duration: 40, description: "Cleanse, exfoliate, extraction and hydrating mask." },
  { id: "s-hydra", name: "HydraFacial Glow", categoryId: "skin", gender: "Unisex", price: 3999, duration: 75, description: "Multi-step hydradermabrasion for instant radiance.", popular: true },
  { id: "s-detan", name: "De-Tan & Brightening Facial", categoryId: "skin", gender: "Unisex", price: 1799, duration: 60, description: "Reverses sun damage and uneven tone from Indian summers." },
  { id: "s-men-facial", name: "Men's Charcoal Facial", categoryId: "skin", gender: "Men", price: 1499, duration: 50, description: "Deep-pore detox for oily, congested skin." },
  // Bridal
  { id: "s-bridal-hd", name: "Bridal HD Makeup", categoryId: "bridal", gender: "Women", price: 24999, duration: 240, description: "Hair, HD makeup, draping and lashes by our senior bridal artist.", popular: true },
  { id: "s-airbrush", name: "Bridal Airbrush Makeup", categoryId: "bridal", gender: "Women", price: 34999, duration: 270, description: "Weightless, sweat-proof finish that photographs flawlessly." },
  { id: "s-party", name: "Party Makeup", categoryId: "bridal", gender: "Women", price: 3499, duration: 75, description: "Soft glam or bold evening looks with hairstyling." },
  { id: "s-engage", name: "Engagement / Reception Look", categoryId: "bridal", gender: "Women", price: 12999, duration: 180, description: "Complete look with hairdo, makeup and saree draping." },
  // Nails
  { id: "s-mani", name: "Spa Manicure", categoryId: "nails", gender: "Unisex", price: 699, duration: 45, description: "Soak, shape, cuticle care, scrub and massage." },
  { id: "s-pedi", name: "Spa Pedicure", categoryId: "nails", gender: "Unisex", price: 899, duration: 60, description: "Foot soak, callus care, scrub and hot-towel wrap." },
  { id: "s-gel", name: "Gel Polish & Nail Art", categoryId: "nails", gender: "Women", price: 1199, duration: 60, description: "Chip-free gel colour for three weeks, with art options." },
  // Wax
  { id: "s-thread", name: "Eyebrow & Upper Lip Threading", categoryId: "wax", gender: "Women", price: 99, duration: 15, description: "Precise shaping that suits your face." },
  { id: "s-rica-full", name: "Rica Full Arms & Legs", categoryId: "wax", gender: "Women", price: 1299, duration: 60, description: "Gentle liposoluble wax, kind to sensitive skin." },
  { id: "s-face-wax", name: "Full Face Wax", categoryId: "wax", gender: "Women", price: 399, duration: 20, description: "Peel-off wax for smooth, glowing skin." },
  { id: "s-men-wax", name: "Men's Chest / Back Wax", categoryId: "wax", gender: "Men", price: 999, duration: 40, description: "Hygienic waxing with post-wax soothing gel." },
  // Beard
  { id: "s-beard", name: "Beard Sculpt & Line-up", categoryId: "beard", gender: "Men", price: 299, duration: 25, description: "Shape, fade and razor-sharp edges.", popular: true },
  { id: "s-hot-towel", name: "Royal Hot-Towel Shave", categoryId: "beard", gender: "Men", price: 449, duration: 30, description: "Classic straight-razor shave with hot towels and aftershave balm." },
  { id: "s-beard-colour", name: "Beard Colour", categoryId: "beard", gender: "Men", price: 499, duration: 30, description: "Even, natural beard tone." },
  // Massage
  { id: "s-champi", name: "Ayurvedic Head Champi", categoryId: "massage", gender: "Unisex", price: 499, duration: 30, description: "Warm bhringraj and amla oil massage for stress relief." },
  { id: "s-neck", name: "Head, Neck & Shoulder Massage", categoryId: "massage", gender: "Unisex", price: 799, duration: 45, description: "Releases tension from long hours at the desk." },
  // Men packages
  { id: "p-gentleman", name: "The Gentleman Package", categoryId: "menpack", gender: "Men", price: 1499, duration: 90, description: "Haircut, beard sculpt, express clean-up and head massage.", popular: true },
  { id: "p-groom", name: "Groom-to-Be Package", categoryId: "menpack", gender: "Men", price: 7999, duration: 240, description: "Haircut, HydraFacial, mani-pedi, beard styling and wedding-day touch-up." },
  // Women packages
  { id: "p-glow", name: "Weekend Glow Package", categoryId: "womenpack", gender: "Women", price: 2999, duration: 150, description: "Haircut & blow-dry, de-tan facial, threading and spa manicure." },
  { id: "p-prebridal", name: "Pre-Bridal Ritual (3 sittings)", categoryId: "womenpack", gender: "Women", price: 14999, duration: 300, description: "Facials, body polish, hair spa, waxing and mani-pedi across 3 visits.", popular: true },
];

export interface Stylist {
  id: string;
  name: string;
  role: string;
  experience: string;
  speciality: string;
  image: number;
  rating: number;
}

export const stylists: Stylist[] = [
  { id: "st-ananya", name: "Ananya Iyer", role: "Creative Director", experience: "14 yrs", speciality: "Balayage & precision cuts", image: IMG.womanSmile, rating: 4.9 },
  { id: "st-rohan", name: "Rohan Malhotra", role: "Senior Barber", experience: "11 yrs", speciality: "Fades & beard sculpting", image: IMG.manBeardSmile, rating: 4.9 },
  { id: "st-meher", name: "Meher Kaur", role: "Bridal Makeup Artist", experience: "12 yrs", speciality: "HD & airbrush bridal", image: IMG.womanPortrait, rating: 5.0 },
  { id: "st-arjun", name: "Arjun Nair", role: "Hair Colour Specialist", experience: "8 yrs", speciality: "Global colour & men's grooming", image: IMG.manGlasses, rating: 4.8 },
  { id: "st-sneha", name: "Sneha Kulkarni", role: "Skin Therapist", experience: "9 yrs", speciality: "HydraFacial & de-tan", image: IMG.womanGreen, rating: 4.8 },
  { id: "st-farhan", name: "Farhan Qureshi", role: "Stylist & Texture Expert", experience: "7 yrs", speciality: "Keratin & men's styling", image: IMG.manBW, rating: 4.7 },
];

export const getService = (id: string) => services.find((s) => s.id === id);
export const getCategory = (id: string) => categories.find((c) => c.id === id);

export const formatDuration = (m: number) => {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} hr ${r} min` : `${h} hr${h > 1 ? "s" : ""}`;
};
