import Image from "next/image";
import { getMaterial, materials, type MaterialSlug } from "../_lib/materials";
import { site } from "../_lib/site";
import { CtaBand, PageHero, PhotoStrip, Rows, Statement, btn, h2Class, label, pad } from "./ui";

export default function MaterialPage({ slug }: { slug: MaterialSlug }) {
  const mat = getMaterial(slug);
  const others = materials.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero
        title={mat.name}
        srSuffix={`countertops in ${site.location}`}
        crumbs={[
          { name: "Countertops", href: "/countertops" },
          { name: mat.name, href: `/countertops/${slug}` },
        ]}
        lead={`${mat.name} countertops in ${site.location}`}
        sub={mat.kind}
        subText={mat.summary}
      />

      <PhotoStrip photos={mat.photos} />

      <Statement id="about-title" eyebrow={`About ${mat.name.toLowerCase()}`} title={mat.intro}>
        <div className="hidden lg:block" />
        <div className="grid gap-10 md:grid-cols-[1fr_2.2fr]">
          <dl className="grid max-w-[15rem] grid-cols-2 gap-x-6 gap-y-5 self-start text-[13px]">
            {(
              [
                ["Origin", mat.traits.origin],
                ["Sealing", mat.traits.sealing],
                ["Heat", mat.traits.heat],
                ["Look", mat.traits.look],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-ink-soft">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <Rows items={mat.basics} />
        </div>
      </Statement>

      {/* Grey band: heading + CTA · examples · care or finishes */}
      <section aria-labelledby="care-title" className="bg-stone">
        <div className={`${pad} grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_1.2fr_1.1fr] md:gap-12`}>
          <div className="flex flex-col justify-between gap-10">
            <h2 id="care-title" className={h2Class}>
              {mat.care.heading}
            </h2>
            <div>
              <p className="max-w-[16rem] text-[13px] leading-relaxed text-ink-soft">
                Every slab is different. The best way to choose is with the stone in front of you —
                ask about current {mat.name.toLowerCase()} options at your appointment.
              </p>
              <a href="/contact-us" className={`${btn} mt-6 bg-paper`}>
                Book a visit <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div>
            <p className={label}>A few examples</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {mat.examples.slice(0, 4).map((e) => (
                <li key={e.name}>
                  <div className="relative aspect-square overflow-hidden bg-paper">
                    <Image
                      src={e.src}
                      alt={`${e.name} ${mat.name.toLowerCase()} slab`}
                      fill
                      sizes="(min-width: 768px) 15vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.04em]">
                    {e.name}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-ink-soft">
              Shown as examples. Availability changes, so we’ll confirm options with you.
            </p>
          </div>

          <ul className="space-y-8">
            {mat.care.points.map((p) => (
              <li key={p.title}>
                <h3 className="font-display text-lg font-medium tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other materials */}
      <section aria-labelledby="others-title" className={`${pad} py-20 sm:py-24`}>
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="others-title" className="text-[12px] font-semibold">
            Compare other materials
          </h2>
          <a href="/countertops" className={`${label} link-line`}>
            All countertops
          </a>
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <a href={`/countertops/${o.slug}`} className="group block">
                <div className="photo-zoom relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src={o.examples[0].src}
                    alt={`${o.name} slab`}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 font-display text-xl font-medium tracking-[-0.01em]">
                  <span className="link-line">{o.name}</span>
                </p>
                <p className="mt-1 text-[12px] text-ink-soft">{o.summary}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}

export function materialMetadata(slug: MaterialSlug) {
  const mat = getMaterial(slug);
  return { title: `${mat.name} Countertops in ${site.location}`, description: mat.description };
}
