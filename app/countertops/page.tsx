import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, PhotoStrip, Statement, btn, h2Class, label, pad } from "../_components/ui";
import { edges, materials } from "../_lib/materials";
import { site } from "../_lib/site";

export const metadata: Metadata = {
  title: `Countertops in ${site.location} — Granite, Marble, Quartzite & Quartz`,
  description:
    "Granite, marble, quartzite and quartz countertops for kitchens, vanities and outdoor spaces in Bluffton, SC. Compare materials and book a showroom visit.",
};

export default function CountertopsPage() {
  return (
    <>
      <PageHero
        title="countertops"
        srSuffix={`in ${site.location}`}
        crumbs={[{ name: "Countertops", href: "/countertops" }]}
        lead={`Granite, marble, quartzite and quartz in ${site.location}`}
        sub="Kitchens, vanities and bars"
        subText="Four materials, each with its own look, care and character. We’ll help you match one to the way you live."
      />

      <PhotoStrip
        photos={[
          { src: "/images/work/marble-waterfall-island.webp", alt: "Marble waterfall island with bar seating" },
          { src: "/images/work/quartz-kitchen-perimeter.webp", alt: "White kitchen with a long quartz perimeter countertop" },
          { src: "/images/work/green-quartzite-island.webp", alt: "Kitchen island in green quartzite" },
        ]}
        band={["Granite", "Marble", "Quartzite", "Quartz"]}
      />

      <Statement
        id="choose-title"
        eyebrow="Choosing a surface"
        title="Natural stone brings movement no factory can copy. Engineered quartz brings consistency and easy care. The right choice depends on the room and how you use it."
      />

      {/* Material rows */}
      <section aria-label="Materials" className={`${pad} pb-20 sm:pb-24`}>
        <ul className="border-t border-line">
          {materials.map((mat) => (
            <li key={mat.slug} className="border-b border-line">
              <a
                href={`/countertops/${mat.slug}`}
                className="group grid items-center gap-6 py-6 sm:grid-cols-[10rem_1fr_1.3fr_auto] sm:gap-10"
              >
                <div className="photo-zoom relative aspect-[4/3] w-full overflow-hidden bg-stone sm:w-40">
                  <Image
                    src={mat.examples[0].src}
                    alt={`${mat.name} slab`}
                    fill
                    sizes="(min-width: 640px) 160px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-none tracking-[-0.03em]">
                    {mat.name}
                  </h2>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                    {mat.kind}
                  </p>
                </div>
                <p className="max-w-md text-[13px] leading-relaxed text-ink-soft">{mat.summary}</p>
                <span className={`${label} link-line w-fit`}>
                  Explore {mat.name.toLowerCase()} <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Comparison table */}
      <section aria-labelledby="compare-title" className="bg-stone">
        <div className={`${pad} py-16 sm:py-20`}>
          <div className="grid gap-6 md:grid-cols-[1fr_2.4fr]">
            <h2 id="compare-title" className={h2Class}>
              At a glance
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-ink/20">
                    <th scope="col" className="py-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
                      Material
                    </th>
                    {["Origin", "Sealing", "Heat", "Look"].map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="py-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-soft"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {materials.map((mat) => (
                    <tr key={mat.slug} className="border-b border-line">
                      <th scope="row" className="py-4 pr-4 font-semibold">
                        <a href={`/countertops/${mat.slug}`} className="link-line">
                          {mat.name}
                        </a>
                      </th>
                      <td className="py-4 pr-4 text-ink-soft">{mat.traits.origin}</td>
                      <td className="py-4 pr-4 text-ink-soft">{mat.traits.sealing}</td>
                      <td className="py-4 pr-4 text-ink-soft">{mat.traits.heat}</td>
                      <td className="py-4 pr-4 text-ink-soft">{mat.traits.look}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Edge profiles */}
      <section aria-labelledby="edges-title" className={`${pad} py-20 sm:py-24`}>
        <div className="grid gap-10 md:grid-cols-[1fr_2.4fr]">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <h2 id="edges-title" className={h2Class}>
                Edge profiles
              </h2>
              <p className="mt-4 max-w-[17rem] text-[13px] leading-relaxed text-ink-soft">
                The edge changes how a countertop reads from across the room. A simple pencil edge
                keeps things clean; an ogee or stepped edge adds detail. We’ll talk edges, sinks
                and backsplashes when you visit.
              </p>
            </div>
            <a href="/our-process" className={btn}>
              How a project works <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {edges.map((e) => (
              <li key={e.file} className="border-t border-line pt-5">
                <Image
                  src={`/images/edges/${e.file}.png`}
                  alt={`${e.name} edge profile`}
                  width={600}
                  height={400}
                  className="h-24 w-auto max-w-full object-contain object-left"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
