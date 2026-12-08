// All photography sourced from Pexels (free licence). Real photographs only.
export const px = (id: number, w = 900, h?: number, ext: "jpeg" | "png" = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=${w}${h ? `&h=${h}&fit=crop` : ""}`;

export const IMG = {
  // Women – hair & portraits (TONI&GUY Pondicherry, India)
  womanLongHair: 18367697,
  womanTraditional: 17163945,
  womanSmile: 18367686,
  womanWavy: 20046793,
  girlHaircut: 16098689,
  // Bridal
  bridalApply: 34025162,
  brideMakeup: 19679199,
  brideRed: 29368877,
  brideClose: 30825617,
  brideTikka: 11742214,
  brideJewel: 14847827,
  brideGlam: 17125530,
  brideTrad: 36519701,
  brideRed2: 29368881,
  // Men
  menShaveVaranasi: 36873730,
  menBarberStyle: 8867400,
  menBeardTrim: 8867538,
  menBeardDryer: 7518707,
  menShave: 6007403,
  menBeardModern: 5853395,
  menBeardShape: 27497972,
  manBeardSmile: 7397453,
  manGlasses: 35325042,
  manLongHair: 7276146,
  manBW: 4763665,
  manHoodie: 23229229,
  manPlaid: 12755311,
  manHairWash: 7447130,
  // Interiors
  interiorChic: 13068377,
  interiorBackwash: 7195800,
  interiorReception: 7195809,
  interiorMirrors: 7750114,
  interiorBackwash2: 7195801,
  interiorBarber: 7195803,
  interiorReception2: 7195806,
  interiorLounge: 6899544,
  // Skin
  skinEyePatch: 5938217,
  skinClay: 12115040,
  skinFacial: 7581075,
  skinMask: 8740310,
  skinSpa: 37229309,
  // Colour, spa, styling
  colourFoil: 8468126,
  colourBrush: 8468125,
  colourApply: 2799605,
  hairWash: 7755473,
  hairWash2: 23349910,
  blowDry: 10028673,
  blowDry2: 3993467,
  blowDry3: 14615061,
  // Nails & threading
  nailFile: 16041439,
  nailCare: 6135675,
  nailRed: 3997384,
  nailGloves: 3738377,
  threading: 6135615,
  threadingSmile: 5178023,
  threadingSide: 8558244,
  // People portraits
  womanPortrait: 7688183,
  womanSari: 17450830,
  womanBlazer: 7580822,
  womanGreen: 40407265,
  womanSaree2: 15416958,
} as const;

export const FALLBACK_IMG = px(IMG.interiorMirrors, 900);

/** Verified backup photographs tried in order if a primary image fails. */
export const FALLBACK_POOL: number[] = [IMG.interiorReception, IMG.interiorBackwash, IMG.womanWavy];
