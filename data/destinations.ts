export interface Landmark {
  name: string;
  image: string;
  description: string;
}

export interface Destination {
  id: number;
  country: string;
  description: string;
  landmarks: Landmark[];
}

export const destinations: Destination[] = [
  {
    id: 1,
    country: "Italy",
    description:
      "Italy is the fifth most visited country in international tourism arrivals, known for its art, culture, and iconic landmarks.",
    landmarks: [
      {
        name: "Colosseum",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop",
        description: "An iconic symbol of Imperial Rome and one of the New 7 Wonders of the World.",
      },
      {
        name: "Amalfi Coast",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
        description: "A breathtaking coastline featuring dramatic cliffs, pastel villages, and sparkling waters.",
      },
      {
        name: "Venice Canals",
        image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=1200&auto=format&fit=crop",
        description: "The floating city famous for its romantic gondola rides and historic bridges.",
      },
    ],
  },
  {
    id: 2,
    country: "Japan",
    description:
      "A blend of ancient traditions and futuristic innovation, featuring historic temples, serene gardens, and natural wonders.",
    landmarks: [
      {
        name: "Mount Fuji",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
        description: "Japan's highest and most revered peak, surrounded by scenic lakes and cherry blossoms.",
      },
      {
        name: "Kyoto Temples",
        image: "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?q=80&w=1200&auto=format&fit=crop",
        description: "Ancient wooden temples, serene Zen rock gardens, and traditional tea ceremony houses.",
      },
      {
        name: "Tokyo Skyline",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&auto=format&fit=crop",
        description: "A dazzling metropolis where neon-lit futuristic towers harmonize with tranquil historic shrines.",
      },
    ],
  },
  {
    id: 3,
    country: "Iceland",
    description:
      "The land of fire and ice, offering otherworldly volcanic landscapes, majestic glaciers, and glowing northern lights.",
    landmarks: [
      {
        name: "Blue Lagoon",
        image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop",
        description: "Geothermal spa situated in a lava field with mineral-rich milky blue waters.",
      },
      {
        name: "Skógafoss",
        image: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?q=80&w=1200&auto=format&fit=crop",
        description: "One of the biggest and most beautiful waterfalls in Iceland with frequent rainbow displays.",
      },
      {
        name: "Black Sand Beach",
        image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1200&auto=format&fit=crop",
        description: "Reynisfjara, a world-famous volcanic beach with dramatic basalt columns and crashing Atlantic waves.",
      },
    ],
  },
  {
    id: 4,
    country: "Switzerland",
    description:
      "Renowned for majestic Alpine peaks, emerald glacial lakes, picturesque chalets, and scenic railway journeys.",
    landmarks: [
      {
        name: "Matterhorn Zermatt",
        image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop",
        description: "The pyramid-shaped Alpine colossus overlooking pristine ski slopes and alpine pastures.",
      },
      {
        name: "Lauterbrunnen Valley",
        image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=1200&auto=format&fit=crop",
        description: "A fairytale glacial valley flanked by 72 plunging waterfalls and towering limestone cliffs.",
      },
      {
        name: "Lake Lucerne",
        image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200&auto=format&fit=crop",
        description: "Crystal clear fjord-like lake framed by dramatic mountains and historic covered wooden bridges.",
      },
    ],
  },
  {
    id: 5,
    country: "Greece",
    description:
      "A sun-drenched sanctuary of ancient mythology, whitewashed cliffside villages, and azure Aegean waters.",
    landmarks: [
      {
        name: "Santorini Caldera",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200&auto=format&fit=crop",
        description: "Iconic blue-domed churches and panoramic volcanic caldera sunsets in the Cyclades.",
      },
      {
        name: "Acropolis of Athens",
        image: "https://images.unsplash.com/photo-1555993539-1732916b8235?q=80&w=1200&auto=format&fit=crop",
        description: "The crowning glory of ancient classical civilization standing proudly over Athens.",
      },
      {
        name: "Navagio Shipwreck Bay",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
        description: "Secluded cove with electric turquoise water and sheer white cliffs on Zakynthos island.",
      },
    ],
  },
  {
    id: 6,
    country: "France",
    description:
      "The global epicenter of fine art, Haute cuisine, timeless castles, and glamorous Mediterranean coastlines.",
    landmarks: [
      {
        name: "Eiffel Tower Paris",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
        description: "The sparkling architectural masterpiece rising above the romantic Parisian skyline.",
      },
      {
        name: "Mont Saint-Michel",
        image: "https://images.unsplash.com/photo-1509024644558-2f56ce76c490?q=80&w=1200&auto=format&fit=crop",
        description: "A gravity-defying medieval abbey perched atop a tidal island in Normandy.",
      },
      {
        name: "French Riviera",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
        description: "Glamorous Mediterranean coastline renowned for yacht harbors and sunlit promenades.",
      },
    ],
  },
  {
    id: 7,
    country: "Norway",
    description:
      "Deep glacial fjords, dramatic Arctic archipelagos, midnight sun, and legendary Scandinavian aurora borealis.",
    landmarks: [
      {
        name: "Geirangerfjord",
        image: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1200&auto=format&fit=crop",
        description: "UNESCO-protected majestic fjord surrounded by towering snow-capped peaks and cascades.",
      },
      {
        name: "Lofoten Islands",
        image: "https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?q=80&w=1200&auto=format&fit=crop",
        description: "Striking red rorbu fishing cabins beneath jagged Arctic alpine peaks.",
      },
      {
        name: "Tromsø Northern Lights",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop",
        description: "The gateway to the Arctic Circle offering celestial displays of dancing emerald auroras.",
      },
    ],
  },
  {
    id: 8,
    country: "Peru",
    description:
      "Ancient Incan empires, cloud forest citadels, and rich Andean culinary traditions.",
    landmarks: [
      {
        name: "Machu Picchu",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=1200&auto=format&fit=crop",
        description: "The legendary 15th-century Inca citadel built high in the Andes mountains above the Urubamba River.",
      },
      {
        name: "Sacred Valley",
        image: "https://images.unsplash.com/photo-1589802829985-817e51171b92?q=80&w=1200&auto=format&fit=crop",
        description: "Terraced agricultural wonders, colonial Andean villages, and ancient fortress ruins.",
      },
      {
        name: "Vinicunca Mountain",
        image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=1200&auto=format&fit=crop",
        description: "The multi-colored Rainbow Mountain displaying mineral bands of lavender, gold, and turquoise.",
      },
    ],
  },
  {
    id: 9,
    country: "Egypt",
    description:
      "The cradle of ancient civilization, monumental pharaonic pyramids, and legendary Nile River cruises.",
    landmarks: [
      {
        name: "Pyramids of Giza",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=1200&auto=format&fit=crop",
        description: "The oldest and sole surviving Wonder of the Ancient World, guarding the desert plateau.",
      },
      {
        name: "Abu Simbel Temples",
        image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?q=80&w=1200&auto=format&fit=crop",
        description: "Massive rock temples carved into a mountainside during the reign of Pharaoh Ramesses II.",
      },
      {
        name: "Luxor & Karnak",
        image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=1200&auto=format&fit=crop",
        description: "The world's greatest open-air museum filled with towering papyrus columns and hieroglyphs.",
      },
    ],
  },
];
