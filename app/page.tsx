import Image from "next/image";
import type { CSSProperties } from "react";
import { CtaBand, ProjectGrid } from "./_components/ui";
import { site } from "./_lib/site";

const heroPhotos = [
  {
    src: "/images/work/kitchen-island-wine-fridge.webp",
    alt: "White kitchen island with a marble-look countertop and built-in wine fridge",
  },
  {
    src: "/images/work/marble-look-tile-shower.webp",
    alt: "Walk-in shower with marble-look wall tile and a patterned mosaic floor",
  },
  {
    src: "/images/work/green-quartzite-kitchen.webp",
    alt: "Kitchen island and backsplash in green quartzite with natural wood cabinets",
  },
];

const heroBand = ["Kitchens", "Vanities", "Tile showers", "Backsplashes", "Outdoor kitchens"];

const storyPoints = [
  {
    title: "Showroom by appointment",
    detail: "Time set aside for your project and your questions.",
  },
  {
    title: "Choose in person",
    detail: "See the color and veining of a surface before you decide.",
  },
  {
    title: "Countertops and tile together",
    detail: "Surfaces chosen side by side so the room works as one.",
  },
  {
    title: "Kitchens to patios",
    detail: "From a single vanity to a full kitchen and the bar outside.",
  },
];

const services = [
  {
    title: "Kitchen countertops",
    href: "/countertops",
    detail: "Islands and perimeter runs for new kitchens and remodels.",
    tags: ["Islands", "Perimeters", "Waterfall edges"],
  },
  {
    title: "Bathrooms and tile",
    href: "/tile",
    detail: "Vanity tops alongside the tile around them.",
    tags: ["Vanities", "Showers", "Backsplashes"],
  },
  {
    title: "Outdoor living",
    href: "/gallery#outdoor",
    detail: "Counters for the bar, grill and patio kitchen.",
    tags: ["Bars", "Grill stations", "Patio kitchens"],
  },
];

const projects = [
  {
    src: "/images/work/open-kitchen-island.webp",
    alt: "Open-plan white kitchen with a large veined island, range hood and tray ceiling",
    title: "Open-plan kitchen",
    kind: "Island and perimeter",
  },
  {
    src: "/images/work/recycled-glass-vanity.webp",
    alt: "White bathroom vanity with a speckled recycled glass countertop and round mirror",
    title: "Recycled glass vanity",
    kind: "Bathroom",
  },
  {
    src: "/images/work/outdoor-bar-countertop.webp",
    alt: "Outdoor bar with a dark countertop, built-in grill and brick and wood walls",
    title: "Outdoor bar",
    kind: "Outdoor",
  },
  {
    src: "/images/work/quartzite-kitchen-peninsula.webp",
    alt: "Kitchen peninsula in a veined quartzite under pendant lights",
    title: "Quartzite peninsula",
    kind: "Kitchen",
  },
  {
    src: "/images/work/tile-shower-niche.webp",
    alt: "Shower wall in hexagon tile with a recessed niche",
    title: "Hexagon tile shower",
    kind: "Tile",
  },
  {
    src: "/images/work/blue-tile-backsplash.webp",
    alt: "Blue glass tile backsplash behind a white veined countertop",
    title: "Blue tile backsplash",
    kind: "Tile",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  telephone: site.contacts.map((c) => c.phoneHref.replace("tel:", "")),
  areaServed: site.location,
  description:
    "Countertops and tile for kitchens, baths and outdoor spaces. Showroom open by appointment only.",
  sameAs: [site.instagram, site.yelp],
};

const label = "text-[11px] font-semibold uppercase tracking-[0.08em]";
const pad = "px-5 sm:px-8 lg:px-12";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero — one-line wordmark, three-part intro row, edge-to-edge photos */}
      <section aria-labelledby="hero-title">
        <div className={pad}>
          <h1
            id="hero-title"
            className="whitespace-nowrap pt-4 font-display text-[9.45cqw] font-medium leading-[0.95] tracking-[-0.055em] lowercase"
          >
            coastal countertops <span className="text-teal">&amp; tile</span>
          </h1>

          <div className="grid gap-5 py-8 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-8">
            <p className="max-w-[14rem] text-[13px] leading-snug text-ink-soft">
              Countertops and tile in {site.location}
            </p>
            <div className="max-w-[17rem]">
              <p className="text-[12px] font-semibold">{site.instagramHandle}</p>
              <p className="mt-1 text-[12px] leading-snug text-ink-soft">
                Kitchens, baths and outdoor spaces. Showroom open by appointment only.
              </p>
            </div>
            <a
              href="/contact-us"
              className={`${label} inline-flex w-fit items-center gap-2 border border-ink px-5 py-3 press hover:bg-ink hover:text-paper`}
            >
              Book a visit <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="relative grid grid-cols-3 gap-1">
          {heroPhotos.map((p, i) => (
            <div
              key={p.src}
              style={{ "--delay": `${i * 60}ms` } as CSSProperties}
              className="reveal relative aspect-[3/4] overflow-hidden bg-stone xl:aspect-[4/5]"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                preload={i === 0}
                sizes="33vw"
                className="object-cover"
              />
            </div>
          ))}

          {/* Drifting caption across the photos, like the names in the reference */}
          <div
            aria-hidden="true"
            className="band-mask band-in pointer-events-none absolute inset-x-0 bottom-[14%] overflow-hidden"
          >
            <div className="drift flex w-max whitespace-nowrap font-display text-[7cqw] font-medium leading-none tracking-[-0.04em] text-paper/80">
              {[0, 1].map((k) => (
                <span key={k} className="pr-[3cqw]">
                  {heroBand.map((w) => `${w} — `).join("")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section id="story" aria-labelledby="story-title" className={`${pad} py-20 sm:py-28`}>
        <div className="grid gap-6 lg:grid-cols-[1fr_3fr]">
          <p className={label}>Our story</p>
          <h2
            id="story-title"
            className="max-w-3xl font-display text-[clamp(1.6rem,3.3vw,2.7rem)] font-normal leading-[1.15] tracking-[-0.02em]"
          >
            A countertop is the surface you touch every day — it should look right, feel right and
            fit the room it lives in.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_3fr]">
          <div className="relative order-last hidden aspect-square w-32 self-end overflow-hidden bg-stone lg:order-none lg:block">
            <Image
              src="/images/work/porcelain-fireplace.webp"
              alt="Living room fireplace surround in large-format porcelain"
              fill
              sizes="128px"
              className="object-cover"
            />
          </div>

          <div className="grid gap-10 md:grid-cols-[1fr_2.2fr]">
            <p className="max-w-[13rem] text-[13px] leading-relaxed text-ink-soft">
              Every project starts with a conversation at our showroom, so the choices are made
              with the real thing in front of you.
            </p>
            <ul>
              {storyPoints.map((s) => (
                <li
                  key={s.title}
                  className="grid gap-1 border-b border-line py-4 first:pt-0 sm:grid-cols-[1.1fr_1fr] sm:gap-8"
                >
                  <h3 className="text-[13px] font-semibold">{s.title}</h3>
                  <p className="text-[12px] leading-snug text-ink-soft">{s.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services — grey band: heading + CTA, tall photo, service list */}
      <section id="services" aria-labelledby="services-title" className="bg-stone">
        <div className={`${pad} grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_1fr_1.1fr] md:gap-12`}>
          <div className="flex flex-col justify-between gap-10">
            <h2
              id="services-title"
              className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.025em]"
            >
              See the stone before it’s yours
            </h2>
            <div>
              <p className="max-w-[16rem] text-[13px] leading-relaxed text-ink-soft">
                Color and veining look different in person than on a screen. Bring your layout and
                rough measurements, and we’ll talk it through at the showroom.
              </p>
              <a
                href="/contact-us"
                className={`${label} mt-6 inline-flex items-center gap-2 border border-ink bg-paper px-5 py-3 press hover:bg-ink hover:text-paper`}
              >
                Book a visit <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden bg-paper">
            <Image
              src="/images/work/dark-cabinet-kitchen.webp"
              alt="Kitchen with dark wood cabinets, white countertops and a tile backsplash"
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className={label}>What we do</p>
            <ul className="mt-6 space-y-9">
              {services.map((s) => (
                <li key={s.title}>
                  <h3 className="font-display text-lg font-medium tracking-[-0.01em]">
                    <a href={s.href} className="link-line">
                      {s.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-[12px] text-ink-soft">{s.detail}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-paper px-3 py-1 text-[11px] text-ink-soft"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-title" className="pt-20 sm:pt-28">
        <div className={`${pad} text-center`}>
          <p className={label}>See our work</p>
          <h2
            id="work-title"
            className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium tracking-[-0.03em]"
          >
            A look at our craft.
          </h2>
        </div>

        {/* Featured project — full-width photo with the wordmark laid over it */}
        <figure className="mt-10">
          <div className="relative aspect-[16/10] overflow-hidden bg-stone sm:aspect-[2/1]">
            <Image
              src="/images/work/waterfront-outdoor-kitchen.webp"
              alt="Outdoor kitchen with a long stone countertop and sink, open to the water and blue sky"
              fill
              sizes="100vw"
              className="object-cover object-[center_35%]"
            />
            <p
              aria-hidden="true"
              className="absolute inset-x-0 top-[4%] text-center font-display text-[25cqw] font-semibold leading-none tracking-[-0.075em] text-paper/90 [text-shadow:0_2px_40px_rgba(16,48,46,0.25)]"
            >
              coastal
            </p>
          </div>

          <figcaption className={`${pad} pt-8`}>
            <div className="grid gap-4 md:grid-cols-[1fr_2.4fr]">
              <p className={label}>
                Featured
                <br />
                project
              </p>
              <p className="max-w-2xl font-display text-[clamp(1.05rem,1.7vw,1.35rem)] leading-snug tracking-[-0.01em]">
                An outdoor kitchen on the water. One long stone countertop carries the sink, the
                grill and the prep space, so cooking happens facing the view.
              </p>
            </div>
            <dl className="mt-8 flex flex-wrap justify-between gap-6 text-[13px]">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-ink-soft">Space</dt>
                <dd className="mt-1 font-semibold">Outdoor kitchen</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-ink-soft">Scope</dt>
                <dd className="mt-1 font-semibold">Countertop and sink</dd>
              </div>
              <div className="sm:text-right">
                <dt className="text-[10px] uppercase tracking-[0.08em] text-ink-soft">Setting</dt>
                <dd className="mt-1 font-semibold">Waterfront</dd>
              </div>
            </dl>
          </figcaption>
        </figure>

        {/* Project grid */}
        <div className={`${pad} pb-20 pt-14 sm:pb-24`}>
          <ProjectGrid
            heading="Recent projects"
            link={{ label: "See the full gallery", href: "/gallery" }}
            items={projects}
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
