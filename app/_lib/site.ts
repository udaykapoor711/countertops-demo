// Appointment contacts confirmed by the client.
export const site = {
  name: "Coastal Countertops & Tile",
  location: "Bluffton, SC",
  contacts: [
    { name: "Denise", phoneDisplay: "248-760-1948", phoneHref: "tel:+12487601948" },
    { name: "Brittney", phoneDisplay: "843-540-2900", phoneHref: "tel:+18435402900" },
  ],
  instagram: "https://www.instagram.com/coastalcountertopssc",
  instagramHandle: "@coastalcountertopssc",
  yelp: "https://www.yelp.com/biz/duJE-n4-x6_0KZ3Jzpdqxw",
} as const;

// Plain <a> links (not next/link) so every navigation is a full page load.
export const nav = [
  { label: "Countertops", href: "/countertops" },
  { label: "Tile", href: "/tile" },
  { label: "Our process", href: "/our-process" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQs", href: "/faqs" },
] as const;

export const contactLink = { label: "Contact us", href: "/contact-us" } as const;
