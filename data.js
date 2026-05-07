/* ===========================================================
   HEARTHLINE — DATA
   Features, non-negotiables, style images, mock listings
   =========================================================== */

// ---------- 01 · RANKABLE FEATURES ----------
const FEATURES = [
  { id: "sqft",        label: "Generous square footage",     desc: "Room to spread out — 2,000+ sq ft" },
  { id: "openfloor",   label: "Open floor plan",             desc: "Flowing kitchen / dining / living" },
  { id: "basement",    label: "Finished basement",           desc: "Bonus living space below grade" },
  { id: "kitchen",     label: "Updated kitchen",             desc: "Modern appliances, real counter space" },
  { id: "primary",     label: "Large primary suite",         desc: "King bed + walk-in + ensuite" },
  { id: "yard",        label: "Real backyard",               desc: "Fenced, usable outdoor space" },
  { id: "garage",      label: "Two-car garage",              desc: "Attached, with storage" },
  { id: "office",      label: "Dedicated home office",       desc: "Door that closes, not a corner" },
  { id: "natural",     label: "Natural light",               desc: "South-facing windows, high ceilings" },
  { id: "character",   label: "Architectural character",     desc: "Original details, not builder-grade" },
  { id: "outdoor",     label: "Covered outdoor living",      desc: "Porch, deck, or patio" },
  { id: "newer",       label: "Newer construction",          desc: "Built in 2000 or later" }
];

// ---------- 02 · NON-NEGOTIABLES ----------
const NONNEG = [
  { id: "min3bd",      label: "At least 3 bedrooms" },
  { id: "min2ba",      label: "At least 2 full bathrooms" },
  { id: "garage_attached", label: "Attached garage (no detached)" },
  { id: "no_hoa",      label: "No HOA fees" },
  { id: "central_ac",  label: "Central air conditioning" },
  { id: "no_flood",    label: "Not in a flood zone" },
  { id: "good_school", label: "A-rated school district" },
  { id: "move_in",     label: "Move-in ready (no major reno)" },
  { id: "fenced_yard", label: "Fenced backyard" },
  { id: "no_main_road",label: "Not on a major road" },
  { id: "min_1500",    label: "Minimum 1,500 sq ft" },
  { id: "laundry_main",label: "Laundry on main or upper level" }
];

// ---------- 03 · STYLE IMAGES ----------
// Curated Unsplash photos. Direct CDN links — no API call.
// Each image is tagged with style attributes used for scoring.
const STYLES = [
  // KITCHENS
  { id:"k1", room:"Kitchen", name:"Warm modern · wood + brass",
    img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop",
    tags:{ modern:0.7, traditional:0.2, warm:0.9, minimal:0.4, dark:0.0, light:0.7, ornate:0.1 }},
  { id:"k2", room:"Kitchen", name:"All-white minimalist",
    img:"https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop",
    tags:{ modern:0.9, traditional:0.1, warm:0.2, minimal:0.95, dark:0.0, light:0.95, ornate:0.0 }},
  { id:"k3", room:"Kitchen", name:"Moody black + marble",
    img:"https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&auto=format&fit=crop",
    tags:{ modern:0.85, traditional:0.15, warm:0.3, minimal:0.6, dark:0.9, light:0.1, ornate:0.2 }},
  { id:"k4", room:"Kitchen", name:"Farmhouse classic",
    img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop",
    tags:{ modern:0.3, traditional:0.85, warm:0.8, minimal:0.3, dark:0.1, light:0.7, ornate:0.5 }},
  { id:"k5", room:"Kitchen", name:"Sage green + natural wood",
    img:"https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?w=800&auto=format&fit=crop",
    tags:{ modern:0.5, traditional:0.5, warm:0.85, minimal:0.6, dark:0.1, light:0.7, ornate:0.2 }},
  { id:"k6", room:"Kitchen", name:"Industrial loft",
    img:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&auto=format&fit=crop",
    tags:{ modern:0.85, traditional:0.1, warm:0.4, minimal:0.7, dark:0.6, light:0.4, ornate:0.0 }},

  // BATHROOMS
  { id:"b1", room:"Bathroom", name:"Modern black + white",
    img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop",
    tags:{ modern:0.95, traditional:0.05, warm:0.1, minimal:0.9, dark:0.5, light:0.5, ornate:0.0 }},
  { id:"b2", room:"Bathroom", name:"Green + brushed gold",
    img:"https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&auto=format&fit=crop",
    tags:{ modern:0.8, traditional:0.3, warm:0.7, minimal:0.6, dark:0.3, light:0.6, ornate:0.4 }},
  { id:"b3", room:"Bathroom", name:"Wood + stone spa",
    img:"https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&auto=format&fit=crop",
    tags:{ modern:0.7, traditional:0.4, warm:0.95, minimal:0.7, dark:0.2, light:0.7, ornate:0.1 }},
  { id:"b4", room:"Bathroom", name:"Classic clawfoot",
    img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&sat=-30",
    tags:{ modern:0.1, traditional:0.95, warm:0.6, minimal:0.4, dark:0.1, light:0.8, ornate:0.8 }},
  { id:"b5", room:"Bathroom", name:"Concrete + minimal",
    img:"https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop",
    tags:{ modern:0.9, traditional:0.0, warm:0.2, minimal:0.95, dark:0.5, light:0.5, ornate:0.0 }},
  { id:"b6", room:"Bathroom", name:"Vintage tile + brass",
    img:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&auto=format&fit=crop",
    tags:{ modern:0.3, traditional:0.8, warm:0.7, minimal:0.3, dark:0.2, light:0.7, ornate:0.7 }},

  // LIVING ROOMS
  { id:"l1", room:"Living", name:"Mid-century modern",
    img:"https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800&auto=format&fit=crop",
    tags:{ modern:0.85, traditional:0.2, warm:0.8, minimal:0.5, dark:0.3, light:0.7, ornate:0.1 }},
  { id:"l2", room:"Living", name:"Scandinavian light",
    img:"https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&auto=format&fit=crop",
    tags:{ modern:0.8, traditional:0.2, warm:0.6, minimal:0.9, dark:0.0, light:0.95, ornate:0.0 }},
  { id:"l3", room:"Living", name:"Dark academia library",
    img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop",
    tags:{ modern:0.2, traditional:0.9, warm:0.7, minimal:0.1, dark:0.85, light:0.15, ornate:0.85 }},
  { id:"l4", room:"Living", name:"Contemporary neutral",
    img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop",
    tags:{ modern:0.85, traditional:0.2, warm:0.5, minimal:0.8, dark:0.1, light:0.8, ornate:0.0 }},
  { id:"l5", room:"Living", name:"Bohemian layered",
    img:"https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&auto=format&fit=crop",
    tags:{ modern:0.4, traditional:0.5, warm:0.95, minimal:0.1, dark:0.3, light:0.5, ornate:0.7 }},
  { id:"l6", room:"Living", name:"Industrial concrete",
    img:"https://images.unsplash.com/photo-1618219740975-d40978bb7378?w=800&auto=format&fit=crop",
    tags:{ modern:0.9, traditional:0.0, warm:0.3, minimal:0.7, dark:0.7, light:0.3, ornate:0.0 }},

  // EXTERIORS
  { id:"e1", room:"Exterior", name:"Modern farmhouse",
    img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop",
    tags:{ modern:0.6, traditional:0.6, warm:0.6, minimal:0.5, dark:0.1, light:0.8, ornate:0.3 }},
  { id:"e2", room:"Exterior", name:"Classic brick colonial",
    img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop",
    tags:{ modern:0.1, traditional:0.95, warm:0.7, minimal:0.3, dark:0.4, light:0.5, ornate:0.6 }},
  { id:"e3", room:"Exterior", name:"Black contemporary",
    img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop",
    tags:{ modern:0.95, traditional:0.0, warm:0.2, minimal:0.85, dark:0.95, light:0.05, ornate:0.0 }},
  { id:"e4", room:"Exterior", name:"Craftsman bungalow",
    img:"https://images.unsplash.com/photo-1605276373954-0c4a0dac5b12?w=800&auto=format&fit=crop",
    tags:{ modern:0.2, traditional:0.85, warm:0.85, minimal:0.3, dark:0.3, light:0.6, ornate:0.6 }},
  { id:"e5", room:"Exterior", name:"Mid-century ranch",
    img:"https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800&auto=format&fit=crop",
    tags:{ modern:0.8, traditional:0.3, warm:0.7, minimal:0.7, dark:0.2, light:0.7, ornate:0.1 }},
  { id:"e6", room:"Exterior", name:"Victorian ornate",
    img:"https://images.unsplash.com/photo-1577492192262-2bb8a9efddca?w=800&auto=format&fit=crop",
    tags:{ modern:0.0, traditional:0.95, warm:0.6, minimal:0.0, dark:0.4, light:0.5, ornate:0.95 }}
];

// ---------- STYLE PROFILES ----------
const STYLE_PROFILES = {
  warm_modern: {
    name: "Warm Modernist",
    desc: "You like clean lines but not cold ones. Wood grain, soft daylight, restrained color, and a sense that someone actually lives there. Think mid-century with a modern hand.",
    weights: { modern:0.75, warm:0.85, minimal:0.6, light:0.7, traditional:0.25, dark:0.2, ornate:0.15 }
  },
  refined_minimal: {
    name: "Refined Minimalist",
    desc: "Less, but better. Crisp white, monochrome neutrals, hidden hardware, generous negative space. The room says everything by saying very little.",
    weights: { modern:0.9, warm:0.3, minimal:0.95, light:0.85, traditional:0.1, dark:0.2, ornate:0.0 }
  },
  moody_modern: {
    name: "Moody Contemporary",
    desc: "Black walls, deep contrast, dramatic stone. You want a home that looks great at night with one lamp on. Architectural and confident.",
    weights: { modern:0.9, warm:0.4, minimal:0.7, light:0.2, traditional:0.1, dark:0.85, ornate:0.1 }
  },
  classic_traditional: {
    name: "Classic Traditionalist",
    desc: "Crown molding, real hardwood, brick that's earned its weather. You read houses for their history. The bones matter more than the trend cycle.",
    weights: { modern:0.15, warm:0.7, minimal:0.3, light:0.6, traditional:0.9, dark:0.3, ornate:0.7 }
  },
  layered_eclectic: {
    name: "Layered Eclectic",
    desc: "Color, texture, plants, books. Nothing matches and everything works. You'd rather have personality than perfection.",
    weights: { modern:0.4, warm:0.9, minimal:0.15, light:0.55, traditional:0.5, dark:0.4, ornate:0.7 }
  },
  industrial_loft: {
    name: "Industrial Loft",
    desc: "Concrete, exposed brick, steel windows, factory ceilings. The architecture is the decoration. Form follows function follows you.",
    weights: { modern:0.85, warm:0.4, minimal:0.7, light:0.4, traditional:0.1, dark:0.65, ornate:0.05 }
  }
};

// ---------- MOCK ST. LOUIS LISTINGS ----------
// 60 listings spread across the metro. Each has a profile vector for scoring.
// Lat/lng roughly correspond to real STL neighborhoods.
const STL_NEIGHBORHOODS = [
  { name:"Tower Grove South", lat:38.5970, lng:-90.2570 },
  { name:"Soulard",           lat:38.6080, lng:-90.2090 },
  { name:"Lafayette Square",  lat:38.6160, lng:-90.2100 },
  { name:"Central West End",  lat:38.6440, lng:-90.2580 },
  { name:"The Hill",          lat:38.6155, lng:-90.2627 },
  { name:"Shaw",              lat:38.6160, lng:-90.2530 },
  { name:"Tower Grove East",  lat:38.5970, lng:-90.2470 },
  { name:"Benton Park",       lat:38.6020, lng:-90.2160 },
  { name:"Botanical Heights", lat:38.6195, lng:-90.2440 },
  { name:"Webster Groves",    lat:38.5926, lng:-90.3573 },
  { name:"Kirkwood",          lat:38.5834, lng:-90.4068 },
  { name:"Maplewood",         lat:38.6125, lng:-90.3242 },
  { name:"Clayton",           lat:38.6426, lng:-90.3236 },
  { name:"Brentwood",         lat:38.6178, lng:-90.3490 },
  { name:"Richmond Heights",  lat:38.6295, lng:-90.3287 },
  { name:"University City",   lat:38.6557, lng:-90.3098 },
  { name:"Ladue",             lat:38.6481, lng:-90.3848 },
  { name:"Chesterfield",      lat:38.6630, lng:-90.5771 },
  { name:"Ballwin",           lat:38.5950, lng:-90.5462 },
  { name:"O'Fallon",          lat:38.8106, lng:-90.6998 },
  { name:"St. Charles",       lat:38.7881, lng:-90.4974 },
  { name:"Wildwood",          lat:38.5828, lng:-90.6610 },
  { name:"Affton",            lat:38.5481, lng:-90.3320 },
  { name:"Crestwood",         lat:38.5567, lng:-90.3789 }
];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function generateListings() {
  const rand = seededRandom(42);
  const styles = ["warm_modern","refined_minimal","moody_modern","classic_traditional","layered_eclectic","industrial_loft"];
  const listings = [];

  STL_NEIGHBORHOODS.forEach((nbhd, i) => {
    // 2-3 listings per neighborhood
    const count = 2 + Math.floor(rand() * 2);
    for (let j = 0; j < count; j++) {
      const styleKey = styles[Math.floor(rand() * styles.length)];
      const baseProfile = STYLE_PROFILES[styleKey].weights;
      // Add some noise to the profile
      const profile = {};
      Object.keys(baseProfile).forEach(k => {
        profile[k] = Math.max(0, Math.min(1, baseProfile[k] + (rand() - 0.5) * 0.2));
      });

      // Price tiers vary by neighborhood
      const priceTiers = {
        "Ladue": [750000, 1800000], "Clayton": [600000, 1400000],
        "Chesterfield": [400000, 850000], "Webster Groves": [380000, 750000],
        "Kirkwood": [400000, 800000], "Central West End": [350000, 700000],
        "Lafayette Square": [400000, 750000], "Wildwood": [450000, 900000],
        "Brentwood": [350000, 650000], "Richmond Heights": [350000, 650000],
        "U City": [300000, 600000]
      };
      const [lo, hi] = priceTiers[nbhd.name] || [180000, 480000];
      const price = Math.round((lo + rand() * (hi - lo)) / 1000) * 1000;

      const sqft = 1100 + Math.floor(rand() * 2400);
      const beds = 2 + Math.floor(rand() * 4);
      const baths = 1 + Math.floor(rand() * 3) * 0.5 + 1;
      const year = 1900 + Math.floor(rand() * 124);
      const lotAcres = (0.1 + rand() * 0.9).toFixed(2);

      // Feature presence (0 or 1) — used to score against rankings & non-negotiables
      const features = {
        sqft: sqft >= 2000 ? 1 : sqft / 2000,
        openfloor: rand() > 0.4 ? 1 : 0,
        basement: rand() > 0.35 ? 1 : 0,
        kitchen: rand() > 0.5 ? 1 : 0,
        primary: rand() > 0.5 ? 1 : 0,
        yard: rand() > 0.3 ? 1 : 0,
        garage: rand() > 0.35 ? 1 : 0,
        office: rand() > 0.5 ? 1 : 0,
        natural: rand() > 0.4 ? 1 : 0,
        character: year < 1960 ? (rand() > 0.3 ? 1 : 0.5) : (rand() > 0.7 ? 1 : 0.2),
        outdoor: rand() > 0.4 ? 1 : 0,
        newer: year >= 2000 ? 1 : 0
      };

      // Non-negotiable presence
      const nonneg = {
        min3bd: beds >= 3 ? 1 : 0,
        min2ba: baths >= 2 ? 1 : 0,
        garage_attached: features.garage && rand() > 0.3 ? 1 : 0,
        no_hoa: rand() > 0.3 ? 1 : 0,
        central_ac: rand() > 0.1 ? 1 : 0,
        no_flood: rand() > 0.08 ? 1 : 0,
        good_school: ["Ladue","Clayton","Webster Groves","Kirkwood","Chesterfield"].includes(nbhd.name) ? 1 : (rand() > 0.5 ? 1 : 0),
        move_in: rand() > 0.3 ? 1 : 0,
        fenced_yard: features.yard && rand() > 0.4 ? 1 : 0,
        no_main_road: rand() > 0.2 ? 1 : 0,
        min_1500: sqft >= 1500 ? 1 : 0,
        laundry_main: rand() > 0.4 ? 1 : 0
      };

      // Address generator
      const streets = ["Magnolia","Russell","Hartford","Arsenal","Gravois","Kingshighway","Manchester","Big Bend","Forest Park","Lindbergh","Olive","Delmar","Hampton","Chouteau","Jefferson"];
      const street = streets[Math.floor(rand() * streets.length)];
      const houseNum = 1000 + Math.floor(rand() * 7900);

      // Slight position variation around neighborhood center
      const lat = nbhd.lat + (rand() - 0.5) * 0.02;
      const lng = nbhd.lng + (rand() - 0.5) * 0.025;

      // Pick a stock house photo
      const housePics = [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1605276373954-0c4a0dac5b12?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&auto=format&fit=crop"
      ];

      listings.push({
        id: `L${i}-${j}`,
        address: `${houseNum} ${street} ${rand() > 0.5 ? "Ave" : "St"}`,
        neighborhood: nbhd.name,
        lat, lng,
        price,
        sqft,
        beds,
        baths: Math.round(baths * 10) / 10,
        year,
        lotAcres: parseFloat(lotAcres),
        hoa: nonneg.no_hoa ? 0 : 50 + Math.floor(rand() * 250),
        features,
        nonneg,
        styleProfile: profile,
        primaryStyle: styleKey,
        photo: housePics[Math.floor(rand() * housePics.length)]
      });
    }
  });

  return listings;
}

const LISTINGS = generateListings();
