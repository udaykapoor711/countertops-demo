// Countertop material content, adapted from the Coastal Countertops & Tile
// material guides. Location-specific details (stock lists, slab yard, hours)
// are left out; slab examples are shown as examples, not as stock.

export type MaterialSlug = "granite" | "marble" | "quartzite" | "quartz";

export type Material = {
  slug: MaterialSlug;
  name: string;
  kind: string;
  summary: string;
  intro: string;
  basics: { title: string; detail: string }[];
  care: { heading: string; points: { title: string; detail: string }[] };
  traits: { origin: string; sealing: string; heat: string; look: string };
  examples: { name: string; src: string }[];
  photos: { src: string; alt: string }[];
  description: string;
};

const m = (file: string) => `/images/materials/${file}.webp`;
const w = (file: string) => `/images/work/${file}.webp`;

export const materials: Material[] = [
  {
    slug: "granite",
    name: "Granite",
    kind: "Natural stone",
    summary: "Hard, durable natural stone with color and movement no two slabs share.",
    description:
      "Granite countertops in Bluffton, SC. A hard, durable natural stone in polished, honed and leathered finishes. Visit our showroom by appointment.",
    intro:
      "Granite is cut straight from the earth and polished with nothing added. It is one of the hardest natural materials there is, and no piece will ever match another exactly.",
    basics: [
      {
        title: "What it is",
        detail:
          "A naturally occurring igneous rock, formed as molten material cools and hardens. That process is what makes it so dense.",
      },
      {
        title: "Why people choose it",
        detail:
          "It is hard, durable and resists scratches and everyday damage, which makes it a natural fit for kitchens and vanities.",
      },
      {
        title: "Color and pattern",
        detail:
          "Granite comes in a wide range of colors and slab sizes. Every slab carries its own movement, so the piece you choose is the piece you get.",
      },
    ],
    care: {
      heading: "Finishes",
      points: [
        {
          title: "Polished",
          detail: "Smooth, shiny and reflective. A polish draws out the color of the stone.",
        },
        {
          title: "Honed",
          detail: "Smooth with a matte, buffed look that cuts down on glare.",
        },
        {
          title: "Leathered",
          detail: "A textured, non-reflective surface you can feel under your hand.",
        },
      ],
    },
    traits: {
      origin: "Natural, igneous",
      sealing: "Seal periodically",
      heat: "Handles heat well",
      look: "Speckled to flowing",
    },
    examples: [
      { name: "Azul Platino", src: m("granite-azul-platino") },
      { name: "Typhoon Bordeaux", src: m("granite-typhoon-bordeaux") },
      { name: "Steel Gray Leathered", src: m("granite-steel-gray-leathered") },
      { name: "Blue Pearl", src: m("granite-blue-pearl") },
    ],
    photos: [
      { src: w("dark-cabinet-kitchen"), alt: "Kitchen with dark wood cabinets and white countertops" },
      { src: m("granite-typhoon-bordeaux"), alt: "Close-up of Typhoon Bordeaux granite" },
      { src: w("open-kitchen-island"), alt: "Open-plan kitchen with a large veined stone island" },
    ],
  },
  {
    slug: "marble",
    name: "Marble",
    kind: "Natural stone",
    summary: "Timeless veining in a softer, porous stone that rewards a little care.",
    description:
      "Marble countertops in Bluffton, SC. Natural veining, honest care guidance and help choosing the right slab. Visit our showroom by appointment.",
    intro:
      "Marble is a natural metamorphic stone quarried all over the world. Each slab is unique. It is timeless and beautiful, and it is softer and more porous than granite, so it asks for routine sealing and gentle care.",
    basics: [
      {
        title: "What it is",
        detail:
          "A natural metamorphic stone. Its softness is part of its character, and the reason it develops a lived-in look over time.",
      },
      {
        title: "Natural characteristics",
        detail:
          "Expect color and pattern variation, hairline fissures that can look like cracks, water spots, small pits, dull spots and clusters of mineral deposits.",
      },
      {
        title: "What to know first",
        detail:
          "Marble can scratch, stain and etch. Choosing it with that in mind is how you end up loving it for years.",
      },
    ],
    care: {
      heading: "Caring for marble",
      points: [
        {
          title: "Everyday cleaning",
          detail:
            "Use a soft cloth or sponge with warm water and soap, or a cleaner made for marble. Wipe spills up straight away.",
        },
        {
          title: "Avoid",
          detail:
            "Ammonia, vinegar and general store-bought cleaners. Take care with acidic food and drink: wine, coffee, citrus and tomato sauce.",
        },
        {
          title: "Protect the surface",
          detail:
            "Don’t cut directly on the stone, stand on it, or set tools and heavy equipment on it. Keep hot pans off.",
        },
      ],
    },
    traits: {
      origin: "Natural, metamorphic",
      sealing: "Routine sealing",
      heat: "Keep hot pans off",
      look: "Soft, flowing veins",
    },
    examples: [
      { name: "Calacatta Calenzi", src: m("marble-calacatta-calenzi") },
      { name: "Carrara", src: m("marble-carrara") },
      { name: "Fantasy Brown", src: m("marble-fantasy-brown") },
    ],
    photos: [
      { src: w("marble-waterfall-island"), alt: "Marble waterfall island with bold grey veining" },
      { src: m("marble-calacatta-calenzi"), alt: "Close-up of Calacatta Calenzi marble" },
      { src: w("marble-vanity"), alt: "Marble vanity top on dark cabinets" },
    ],
  },
  {
    slug: "quartzite",
    name: "Quartzite",
    kind: "Natural stone",
    summary: "Natural stone made mostly of quartz — hard, scratch resistant and dramatic.",
    description:
      "Quartzite countertops in Bluffton, SC. A hard, scratch-resistant natural stone, with care and sealing guidance. Visit our showroom by appointment.",
    intro:
      "Quartzite is a natural metamorphic rock made mostly of quartz. It is known for its hardness and its resistance to scratching, with the kind of movement only natural stone has.",
    basics: [
      {
        title: "What it is",
        detail:
          "A natural metamorphic stone, primarily quartz. Not to be confused with engineered quartz, which is a manufactured surface.",
      },
      {
        title: "Etching",
        detail:
          "Quartzite should not etch from normal kitchen acids like lemon juice. If a surface does etch, it is most likely a marble or dolomitic marble sold under the wrong name.",
      },
      {
        title: "Sealing",
        detail:
          "Porosity varies by color, so some quartzites need sealing more often than others. Darkening around the sink from water is a sign it is time to reseal.",
      },
    ],
    care: {
      heading: "Caring for quartzite",
      points: [
        {
          title: "Do",
          detail:
            "Clean with a soft cloth or sponge, warm water and a mild soap or natural stone cleaner. Wipe spills up straight away. Clean and dry the stone fully before resealing.",
        },
        {
          title: "Don’t",
          detail:
            "Use ammonia, vinegar or general store-bought cleaners, or let concentrated soap build up into a film or streaks.",
        },
        {
          title: "Avoid",
          detail:
            "Abrasive cleaners and sponges, heat, cutting directly on the stone, standing on it, and leaving acidic food or drink to sit.",
        },
      ],
    },
    traits: {
      origin: "Natural, metamorphic",
      sealing: "Varies by color",
      heat: "Use trivets",
      look: "Bold, linear movement",
    },
    examples: [
      { name: "Taj Mahal", src: m("quartzite-taj-mahal") },
      { name: "Sea Pearl", src: m("quartzite-sea-pearl") },
      { name: "Fusion", src: m("quartzite-fusion") },
    ],
    photos: [
      { src: w("green-quartzite-island"), alt: "Long kitchen island in green quartzite" },
      { src: m("quartzite-taj-mahal"), alt: "Close-up of Taj Mahal quartzite" },
      { src: w("quartzite-kitchen-peninsula"), alt: "Kitchen peninsula in veined quartzite" },
    ],
  },
  {
    slug: "quartz",
    name: "Quartz",
    kind: "Engineered surface",
    summary: "Engineered, non-porous and consistent — no sealing, easy everyday care.",
    description:
      "Quartz countertops in Bluffton, SC. An engineered, non-porous surface that never needs sealing. Visit our showroom by appointment.",
    intro:
      "Quartz is an engineered surface: natural ground quartz, one of the hardest materials on earth, bound together with resin. The result is durable and non-porous, with color that runs consistently through the slab.",
    basics: [
      {
        title: "What it is",
        detail:
          "Ground natural quartz bound with resin. Because it is made, color and pattern stay consistent from slab to slab.",
      },
      {
        title: "No sealing",
        detail:
          "Quartz is non-porous, so it never needs sealing — the main reason people choose it for busy kitchens and baths.",
      },
      {
        title: "Heat",
        detail:
          "Quartz resists scratches, stains and heat, but direct heat of 400°F or more can damage it. Use a trivet under hot pans.",
      },
    ],
    care: {
      heading: "Caring for quartz",
      points: [
        {
          title: "Everyday cleaning",
          detail: "Warm water, a mild soap and a soft cloth are all it needs.",
        },
        {
          title: "Avoid",
          detail: "Harsh chemicals, abrasive cleaners and scouring sponges.",
        },
        {
          title: "Stains",
          detail:
            "Quartz is stain resistant, not stain proof. Don’t leave spills sitting on the surface for long periods.",
        },
      ],
    },
    traits: {
      origin: "Engineered",
      sealing: "Never needed",
      heat: "Trivets above 400°F",
      look: "Consistent color",
    },
    examples: [
      { name: "Calacatta Idillio", src: m("quartz-calacatta-idillio") },
      { name: "Azur De Mar", src: m("quartz-azur-de-mar") },
      { name: "Montgomery", src: m("quartz-montgomery") },
    ],
    photos: [
      { src: w("quartz-kitchen-island"), alt: "White quartz island with pendant lights" },
      { src: m("quartz-calacatta-idillio"), alt: "Close-up of Calacatta Idillio quartz" },
      { src: w("quartz-vanity-wavy-mirror"), alt: "White quartz vanity under a wavy-edged mirror" },
    ],
  },
];

export const getMaterial = (slug: MaterialSlug) => materials.find((x) => x.slug === slug)!;

export const edges = [
  { name: "Pencil", file: "pencil" },
  { name: "Quarter bevel", file: "quarter-bevel" },
  { name: "Half bevel", file: "half-bevel" },
  { name: "Half bullnose", file: "half-bullnose" },
  { name: "Full bullnose", file: "full-bullnose" },
  { name: "Ogee", file: "ogee" },
  { name: "Stepped", file: "stepped" },
  { name: "Laminated", file: "laminated" },
  { name: "Mitered", file: "miter" },
];
