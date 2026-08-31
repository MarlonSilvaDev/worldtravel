import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Travel Discover — Luxury Travel Agency",
    short_name: "Travel Discover",
    description:
      "Explore luxury travel destinations, iconic world landmarks, and simulated flight bookings.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0E11",
    theme_color: "#0B0E11",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
