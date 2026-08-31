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
      "A blend of ancient traditions and futuristic innovation, featuring historic temples and natural wonders.",
    landmarks: [
      {
        name: "Mount Fuji",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
        description: "Japan's highest and most revered peak, surrounded by scenic lakes.",
      },
      {
        name: "Kyoto Temples",
        image: "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?q=80&w=1200&auto=format&fit=crop",
        description: "Ancient wooden temples, serene Zen rock gardens, and traditional tea houses.",
      },
    ],
  },
  {
    id: 3,
    country: "Iceland",
    description:
      "The land of fire and ice, offering otherworldly volcanic landscapes, glaciers, and northern lights.",
    landmarks: [
      {
        name: "Blue Lagoon",
        image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop",
        description: "Geothermal spa situated in a lava field with mineral-rich milky blue waters.",
      },
      {
        name: "Skógafoss",
        image: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?q=80&w=1200&auto=format&fit=crop",
        description: "One of the biggest and most beautiful waterfalls in Iceland with frequent rainbows.",
      },
    ],
  },
];
