import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, ProjectGrid, label, pad } from "../_components/ui";
import { site } from "../_lib/site";
import { bathrooms, kitchens, outdoor, tile } from "../_lib/work";

export const metadata: Metadata = {
  title: "Gallery — Kitchen, Bath, Tile & Outdoor Projects",
  description:
    "Countertop and tile projects: kitchens, bathroom vanities, tile showers, backsplashes and outdoor kitchens. Coastal Countertops & Tile, Bluffton, SC.",
};

const sections = [
  { id: "kitchens", name: "Kitchens", items: kitchens },
  { id: "bathrooms", name: "Bathrooms", items: bathrooms },
  { id: "tile", name: "Tile", items: tile },
  { id: "outdoor", name: "Outdoor", items: outdoor },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="gallery"
        srSuffix="of countertop and tile projects"
        crumbs={[{ name: "Gallery", href: "/gallery" }]}
        lead="Some of our work"
        sub={site.instagramHandle}
        subText="Kitchens, bathrooms, tile and outdoor spaces. More projects on Instagram."
        cta={{ label: "Follow on Instagram", href: site.instagram }}
      />

      {/* Featured photo, full width */}
      <figure>
        <div className="reveal relative aspect-[16/10] overflow-hidden bg-stone sm:aspect-[2/1]">
          <Image
            src="/images/work/open-kitchen-island.webp"
            alt="Open-plan white kitchen with a large veined island, range hood and tray ceiling"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </figure>

      {/* Jump links */}
      <nav aria-label="Gallery sections" className={`${pad} sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur`}>
        <ul className={`${label} flex gap-6 overflow-x-auto py-4 sm:gap-10`}>
          <li className="text-ink-soft">Jump to</li>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="link-line whitespace-nowrap">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`${pad} pt-16 sm:pt-20`}>
          <h2
            id={`${s.id}-title`}
            className="font-display text-[clamp(2rem,5cqw,4rem)] font-medium leading-none tracking-[-0.04em] lowercase"
          >
            {s.name}
          </h2>
          <ProjectGrid items={s.items} />
        </section>
      ))}

      <div className={`${pad} py-16 text-center`}>
        <a href={site.instagram} target="_blank" rel="noopener" className={`${label} link-line`}>
          More on Instagram {site.instagramHandle}
        </a>
      </div>

      <CtaBand title={<>Seen something<br />you like?</>} />
    </>
  );
}
