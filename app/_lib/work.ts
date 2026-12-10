import type { Project } from "../_components/ui";

// Project photography grouped for the gallery. Captions describe what is
// visible in each photo; no client names, dates or locations are implied.
const w = (file: string) => `/images/work/${file}.webp`;

export const kitchens: Project[] = [
  { src: w("open-kitchen-island"), alt: "Open-plan white kitchen with a large veined island and tray ceiling", title: "Open-plan kitchen", kind: "Island and perimeter" },
  { src: w("kitchen-island-wine-fridge"), alt: "White kitchen island with a marble-look top and built-in wine fridge", title: "Island with wine fridge", kind: "Kitchen" },
  { src: w("dark-cabinet-kitchen"), alt: "Kitchen with dark wood cabinets, white countertops and a tile backsplash", title: "Dark cabinet kitchen", kind: "Kitchen" },
  { src: w("waterfall-island"), alt: "Waterfall-edge island in white quartz with grey veining", title: "Waterfall island", kind: "Kitchen" },
  { src: w("green-quartzite-island"), alt: "Long kitchen island in green quartzite with a matching backsplash", title: "Green quartzite island", kind: "Quartzite" },
  { src: w("marble-waterfall-island"), alt: "Marble waterfall island with bold grey veining and bar seating", title: "Marble waterfall island", kind: "Marble" },
  { src: w("quartz-kitchen-island"), alt: "White quartz island with pendant lights and a wood base", title: "Quartz island", kind: "Quartz" },
  { src: w("quartzite-kitchen-peninsula"), alt: "Kitchen peninsula in veined quartzite under pendant lights", title: "Quartzite peninsula", kind: "Quartzite" },
  { src: w("quartz-kitchen-perimeter"), alt: "White kitchen with a long quartz perimeter countertop and marble-look backsplash", title: "Quartz perimeter", kind: "Quartz" },
  { src: w("white-kitchen-island-seating"), alt: "White kitchen island with seating for four under lantern pendants", title: "Island with seating", kind: "Kitchen" },
  { src: w("quartz-kitchen-mint-island"), alt: "Kitchen with a mint-green island and a speckled quartz countertop", title: "Two-tone kitchen", kind: "Quartz" },
  { src: w("blue-cabinet-kitchen"), alt: "Kitchen with blue upper cabinets and white countertops", title: "Blue cabinet kitchen", kind: "Kitchen" },
];

export const bathrooms: Project[] = [
  { src: w("recycled-glass-vanity"), alt: "White vanity with a speckled recycled glass countertop and round mirror", title: "Recycled glass vanity", kind: "Vanity" },
  { src: w("recycled-glass-double-vanity"), alt: "Double vanity with a recycled glass countertop and two black mirrors", title: "Double vanity", kind: "Vanity" },
  { src: w("marble-vanity"), alt: "Marble vanity top with a wall-mounted faucet on dark cabinets", title: "Marble vanity", kind: "Marble" },
  { src: w("quartz-vanity-wavy-mirror"), alt: "White quartz vanity under a wavy-edged mirror", title: "Quartz vanity", kind: "Quartz" },
  { src: w("tile-shower-quartz-vanity"), alt: "Bathroom with a quartz vanity next to a glass tile shower", title: "Vanity and shower", kind: "Quartz and tile" },
  { src: w("wood-vanity-palm-wallpaper"), alt: "Carved wood double vanity with a stone top and palm wallpaper", title: "Double vanity", kind: "Vanity" },
  { src: w("quartz-bathroom-freestanding-tub"), alt: "Bright bathroom with a freestanding tub and quartz vanity", title: "Primary bath", kind: "Quartz" },
  { src: w("white-vanity-lamp"), alt: "White vanity with a stone countertop and a table lamp", title: "Vanity with lamp", kind: "Vanity" },
];

export const tile: Project[] = [
  { src: w("marble-look-tile-shower"), alt: "Walk-in shower with marble-look wall tile and a patterned mosaic floor", title: "Marble-look shower", kind: "Shower" },
  { src: w("tile-shower-niche"), alt: "Shower wall in hexagon tile with a recessed niche", title: "Hexagon tile shower", kind: "Shower" },
  { src: w("blue-tile-backsplash"), alt: "Blue glass tile backsplash behind a white veined countertop", title: "Blue tile backsplash", kind: "Backsplash" },
  { src: w("blue-patterned-tile-shower"), alt: "Shower with blue patterned tile and a blue subway tile wall", title: "Patterned shower", kind: "Shower" },
  { src: w("herringbone-tile-floor"), alt: "Herringbone tile floor in a laundry room", title: "Herringbone floor", kind: "Floor" },
  { src: w("geometric-tile-backsplash"), alt: "White backsplash with gold geometric tile above a sink", title: "Geometric backsplash", kind: "Backsplash" },
  { src: w("wave-tile-shower"), alt: "Shower walls in white wave-textured tile with a niche", title: "Wave tile shower", kind: "Shower" },
  { src: w("hexagon-mosaic-shower-floor"), alt: "Shower floor in grey and white hexagon mosaic", title: "Mosaic shower floor", kind: "Floor" },
  { src: w("glass-tile-range-backsplash"), alt: "Glass tile backsplash with a framed inset above a range", title: "Range backsplash", kind: "Backsplash" },
  { src: w("tile-tub-surround-niche"), alt: "Tub surround in grey tile with a recessed niche and window", title: "Tub surround", kind: "Tub" },
  { src: w("blue-tile-tub-surround"), alt: "Tub surround in blue glazed tile", title: "Blue tub surround", kind: "Tub" },
  { src: w("hexagon-tile-powder-room"), alt: "Powder room floor in black and white hexagon tile", title: "Powder room floor", kind: "Floor" },
];

export const outdoor: Project[] = [
  { src: w("outdoor-bar-countertop"), alt: "Outdoor bar with a dark countertop, built-in grill and brick and wood walls", title: "Outdoor bar", kind: "Bar" },
  { src: w("waterfront-outdoor-kitchen"), alt: "Outdoor kitchen with a long stone countertop and sink by the water", title: "Waterfront kitchen", kind: "Outdoor kitchen" },
  { src: w("covered-outdoor-kitchen"), alt: "Covered outdoor kitchen with a stone bar and seating", title: "Covered patio kitchen", kind: "Outdoor kitchen" },
  { src: w("stacked-stone-outdoor-fireplace"), alt: "Outdoor fireplace in stacked stone on a screened porch", title: "Outdoor fireplace", kind: "Stone" },
  { src: w("porcelain-fireplace"), alt: "Living room fireplace surround in large-format porcelain", title: "Fireplace surround", kind: "Porcelain" },
];
