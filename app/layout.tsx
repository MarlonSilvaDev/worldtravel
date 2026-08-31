import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0E11",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://traveldiscover.com"
  ),
  title: {
    default: "Travel Discover — Experience the Wonders of the World",
    template: "%s | Travel Discover",
  },
  description:
    "Discover breathtaking destinations, curated luxury travel experiences, simulated flights, and iconic world landmarks in Italy, Japan, Iceland, and beyond.",
  applicationName: "Travel Discover",
  authors: [{ name: "Travel Discover Team", url: "https://traveldiscover.com" }],
  generator: "Next.js",
  keywords: [
    "Travel Discover",
    "Luxury Travel",
    "World Travel",
    "Destinations",
    "Italy Tourism",
    "Japan Travel",
    "Iceland Tours",
    "Flight Search",
    "Hotel Booking",
    "Travel Agency",
    "Vacation Planner",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Travel Discover",
  publisher: "Travel Discover",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "pt-BR": "/pt-BR",
    },
  },
  openGraph: {
    title: "Travel Discover — Experience the Wonders of the World",
    description:
      "Explore curated luxury itineraries, simulated flight reservations, and unforgettable landmarks across the globe.",
    url: "https://traveldiscover.com",
    siteName: "Travel Discover",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Travel Discover — Explore the World",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Discover — Experience the Wonders of the World",
    description:
      "Explore curated luxury itineraries, simulated flight reservations, and unforgettable landmarks.",
    images: ["/og-image.jpg"],
    creator: "@traveldiscover",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  category: "travel",
};

// Schema.org Structured Data for Google Rich Snippets
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": "https://traveldiscover.com/#agency",
      "name": "Travel Discover",
      "url": "https://traveldiscover.com",
      "logo": "https://traveldiscover.com/logo.png",
      "image": "https://traveldiscover.com/og-image.jpg",
      "description": "Luxury travel discovery agency offering curated tours and world-class destinations.",
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      },
      "sameAs": [
        "https://twitter.com/traveldiscover",
        "https://instagram.com/traveldiscover"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://traveldiscover.com/#website",
      "url": "https://traveldiscover.com",
      "name": "Travel Discover",
      "description": "Explore top travel destinations and simulate flight and hotel searches.",
      "publisher": {
        "@id": "https://traveldiscover.com/#agency"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://traveldiscover.com/?search={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-base text-text-primary font-body">
        {children}
      </body>
    </html>
  );
}
