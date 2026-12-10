import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, PhotoStrip, ProjectGrid, Rows, Statement, btn, h2Class, label, pad } from "../_components/ui";
import { site } from "../_lib/site";
import { tile } from "../_lib/work";

export const metadata: Metadata = {
  title: `Tile Showers, Backsplashes & Floors in ${site.location}`,
  description:
    "Custom tile showers, backsplashes and floors in Bluffton, SC — natural stone, recycled glass, ceramic and porcelain. Visit our showroom by appointment.",
};

const uses = [
  { title: "Showers", detail: "Walls, floors, niches and benches, from simple subway tile to full patterned walls." },
  { title: "Backsplashes", detail: "Chosen alongside your countertop so the two work together." },
  { title: "Floors", detail: "Porcelain for busy rooms, patterned tile for powder rooms and laundries." },
  { title: "Tub and fireplace surrounds", detail: "Tile that meets stone cleanly, planned before the countertop is made." },
];

const range = ["Natural stone", "Recycled glass", "Ceramic", "Porcelain"];

export default function TilePage() {
  return (
    <>
      <PageHero
        title="tile"
        srSuffix={`showers, backsplashes and floors in ${site.location}`}
        crumbs={[{ name: "Tile", href: "/tile" }]}
        lead={`Tile showers, backsplashes and floors in ${site.location}`}
        sub="Any size of project"
        subText="From a single backsplash to a full shower and the floor around it."
      />

      <PhotoStrip
        photos={[
          { src: "/images/work/blue-patterned-tile-shower.webp", alt: "Shower with blue patterned tile and blue subway tile" },
          { src: "/images/work/herringbone-tile-floor.webp", alt: "Herringbone tile floor" },
          { src: "/images/work/geometric-tile-backsplash.webp", alt: "White backsplash with gold geometric tile" },
        ]}
        band={["Showers", "Backsplashes", "Floors", "Surrounds"]}
      />

      <Statement
        id="tile-title"
        eyebrow="Where tile goes"
        title="Tile and countertops meet in almost every kitchen and bath. Choosing them together is how a room ends up looking planned rather than assembled."
      >
        <div className="hidden lg:block" />
        <div className="grid gap-10 md:grid-cols-[1fr_2.2fr]">
          <div>
            <p className="max-w-[14rem] text-[13px] leading-relaxed text-ink-soft">
              Tile comes in a wide range of colors and finishes:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {range.map((r) => (
                <li key={r} className="rounded-full border border-line px-3 py-1 text-[11px] text-ink-soft">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <Rows items={uses} />
        </div>
      </Statement>

      {/* Grey band — porcelain vs ceramic, photo, cleaning */}
      <section aria-labelledby="porcelain-title" className="bg-stone">
        <div className={`${pad} grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_1fr_1.1fr] md:gap-12`}>
          <div className="flex flex-col justify-between gap-10">
            <h2 id="porcelain-title" className={h2Class}>
              Porcelain or ceramic?
            </h2>
            <div>
              <p className="max-w-[17rem] text-[13px] leading-relaxed text-ink-soft">
                Both are clay fired in a kiln. Porcelain uses a more refined clay fired at higher
                temperatures, which makes it denser and more durable.
              </p>
              <a href="/contact-us" className={`${btn} mt-6 bg-paper`}>
                Book a visit <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden bg-paper">
            <Image
              src="/images/work/wave-tile-shower.webp"
              alt="Shower walls in white wave-textured tile"
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className={label}>Quick guide</p>
            <ul className="mt-6 space-y-8">
              <li>
                <h3 className="font-display text-lg font-medium tracking-[-0.01em]">Porcelain</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                  Recommended outdoors and in heavy-traffic areas where a tougher tile is needed.
                  Its color runs all the way through.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-medium tracking-[-0.01em]">Ceramic</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                  A good choice for backsplashes and wall tile.
                </p>
              </li>
              <li>
                <h3 className="font-display text-lg font-medium tracking-[-0.01em]">Cleaning</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                  Let a diluted vinegar-and-water solution sit for five to ten minutes, scrub with a
                  soft-bristle brush in two directions, rinse with hot water, then finish with a
                  damp mop.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="tile-work" className={`${pad} py-20 sm:py-24`}>
        <ProjectGrid
          heading="Tile projects"
          headingId="tile-work"
          link={{ label: "See the full gallery", href: "/gallery#tile" }}
          items={tile.slice(0, 6)}
        />
      </section>

      <CtaBand />
    </>
  );
}
