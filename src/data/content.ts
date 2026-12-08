import { IMG } from "./images";

export const testimonials = [
  { name: "Ishita Bansal", city: "Gurugram", service: "Bridal HD Makeup", rating: 5, image: IMG.brideClose, text: "Meher understood exactly what I wanted — subtle, glowing and very 'me'. My makeup stayed perfect from pheras till the last dance at 2 am." },
  { name: "Vikram Sethi", city: "Delhi", service: "The Gentleman Package", rating: 5, image: IMG.manBeardSmile, text: "Finally a salon where men's grooming is taken seriously. Rohan's beard work is art. The hot-towel shave is my monthly ritual now." },
  { name: "Pooja Reddy", city: "Hyderabad", service: "Balayage", rating: 5, image: IMG.womanWavy, text: "Ananya gave me the softest caramel balayage that grew out beautifully. The hygiene and the attention to detail are unmatched." },
  { name: "Rahul Menon", city: "Kochi", service: "Hair Spa & Champi", rating: 4, image: IMG.manGlasses, text: "The Ayurvedic champi is pure bliss after a long work week. Staff are warm and the place smells divine." },
];

export type GalleryCat = "Salon Interiors" | "Haircuts" | "Hair Styling" | "Makeup" | "Skincare" | "Grooming";

export const gallery: { id: number; cat: GalleryCat; title: string; tall?: boolean }[] = [
  { id: IMG.womanLongHair, cat: "Hair Styling", title: "Soft layered waves", tall: true },
  { id: IMG.interiorMirrors, cat: "Salon Interiors", title: "The styling floor" },
  { id: IMG.brideTikka, cat: "Makeup", title: "Maang tikka bridal glam", tall: true },
  { id: IMG.menBeardModern, cat: "Grooming", title: "Beard sculpting" },
  { id: IMG.skinClay, cat: "Skincare", title: "Clay detox facial" },
  { id: IMG.womanSmile, cat: "Haircuts", title: "Face-framing layers", tall: true },
  { id: IMG.interiorBackwash, cat: "Salon Interiors", title: "Backwash lounge" },
  { id: IMG.brideRed, cat: "Makeup", title: "Classic red bridal", tall: true },
  { id: IMG.menBarberStyle, cat: "Haircuts", title: "Textured crop" },
  { id: IMG.blowDry, cat: "Hair Styling", title: "Signature blow-dry" },
  { id: IMG.skinFacial, cat: "Skincare", title: "HydraFacial glow", tall: true },
  { id: IMG.menBeardDryer, cat: "Grooming", title: "Beard blow-out" },
  { id: IMG.interiorReception, cat: "Salon Interiors", title: "Reception" },
  { id: IMG.girlHaircut, cat: "Haircuts", title: "Kids' bob", tall: true },
  { id: IMG.brideGlam, cat: "Makeup", title: "Reception glam" },
  { id: IMG.menShave, cat: "Grooming", title: "Hot-towel shave", tall: true },
  { id: IMG.womanTraditional, cat: "Hair Styling", title: "Festive blowout" },
  { id: IMG.skinEyePatch, cat: "Skincare", title: "Under-eye ritual" },
  { id: IMG.interiorBarber, cat: "Salon Interiors", title: "Gentlemen's corner", tall: true },
  { id: IMG.colourFoil, cat: "Hair Styling", title: "Foil highlights" },
  { id: IMG.brideJewel, cat: "Makeup", title: "Traditional bride", tall: true },
  { id: IMG.manLongHair, cat: "Haircuts", title: "Long hair & beard" },
];

export const offers = [
  { title: "First Visit", value: "20% off", text: "On any hair or skin service above ₹999 for first-time guests.", code: "ROOP20" },
  { title: "Monsoon Hair Spa", value: "₹999", text: "Signature hair spa with anti-frizz ritual. Weekdays only.", code: "MONSOON" },
  { title: "Groom & Bride Combo", value: "Save ₹5,000", text: "Book bridal and groom packages together for the big day.", code: "SHAADI" },
];

export const memberships = [
  { name: "Silver", price: 2999, perks: ["10% off all services", "1 complimentary head massage", "Birthday surprise"], featured: false },
  { name: "Gold", price: 5999, perks: ["20% off all services", "2 hair spas & 1 facial free", "Priority weekend booking", "10% off on products"], featured: true },
  { name: "Platinum", price: 11999, perks: ["25% off all services", "Monthly grooming ritual", "Dedicated stylist", "Free home-delivery of products"], featured: false },
];
