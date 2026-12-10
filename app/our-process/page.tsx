import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, Disclosure, PageHero, PhotoStrip, Statement, btn, h2Class, label, pad } from "../_components/ui";

export const metadata: Metadata = {
  title: "Our Process — From Showroom Visit to Installation",
  description:
    "How a countertop project works with Coastal Countertops & Tile in Bluffton, SC: design meeting, templating and installation, plus a checklist to get your home ready.",
};

const steps = [
  {
    title: "Design meeting",
    detail:
      "Meet us at the showroom to choose your material, and talk through edges, sinks, backsplashes and anything else on your mind. Bring rough measurements or a layout — once you’ve made your selections we can put together a rough estimate.",
    photo: { src: "/images/work/waterfall-island.webp", alt: "Waterfall-edge island in white quartz" },
  },
  {
    title: "Templating",
    detail:
      "We come to your home to take final measurements, then go over the template with you so the color and movement of the stone fall where you want them. Cabinets and anything mounted must be finished and secure first.",
    photo: { src: "/images/work/kitchen-island-wine-fridge.webp", alt: "White kitchen island with a marble-look top" },
  },
  {
    title: "Fabrication and installation",
    detail:
      "Your countertops are cut to the template and installed. We’ll confirm your installation date with you once templating is done.",
    photo: { src: "/images/work/open-kitchen-island.webp", alt: "Finished open-plan kitchen with a large island" },
  },
];

const checklist: { title: string; items: string[] }[] = [
  {
    title: "Cabinets",
    items: [
      "New and free-standing cabinets are permanently set and secured to the wall or floor.",
      "Cabinets are level and structurally sound — we can’t adjust cabinets.",
      "End panels and bead board are attached and all cabinet work is complete.",
      "Cabinet tops are completely cleared off.",
      "If you’re having a raised bar, the knee wall is built.",
      "Cabinets can’t be moved or adjusted after templating. Cabinets added afterwards mean a new template and installation date.",
    ],
  },
  {
    title: "Countertop design",
    items: [
      "Overhangs, curves, bump-outs, corners and farmhouse sink reveals are decided at the template by you or your builder.",
      "Overhangs need support. Decorative supports such as corbels must be installed — and level — before the template.",
    ],
  },
  {
    title: "Sinks",
    items: [
      "Sinks you supply are at the house, in the right room and labeled.",
      "Measure the sink cabinet before ordering, allowing for clips, faucet holes, cabinet thickness and backsplash.",
      "Farmhouse and apron-front sinks are set before the template.",
      "Tell us about cast iron sinks, and whether you want undermount or drop-in where both are possible.",
      "Tell us about vessel sinks, and whether they are semi-recessed or sit on the countertop.",
    ],
  },
  {
    title: "Faucets",
    items: [
      "Faucet spread (single hole, 4″ or 8″) and placement are decided before fabrication.",
      "Locations for extra holes — reverse osmosis, soap dispenser, disposal button — are known before the template.",
    ],
  },
  {
    title: "Appliances",
    items: [
      "Appliances are in place for the template: range, refrigerator, microwave and dishwasher.",
      "A cooktop is in the kitchen for the template.",
      "For a full-height backsplash in the countertop material, hoods and microwaves are installed.",
    ],
  },
  {
    title: "Electrical",
    items: [
      "Power is available on installation day for tools and equipment.",
      "All electrical work, including moving or adding outlets, is finished before the template.",
    ],
  },
  {
    title: "Old countertops versus new",
    items: [
      "Stone is usually thinner than laminate or cultured marble, and sits directly on the cabinets. Sheetrock, paint and touch-ups may be needed afterwards.",
      "Keeping an existing tile backsplash? The thickness change can leave gaps or crack tile. Replacing tile, sheetrock and touch-ups isn’t included.",
    ],
  },
  {
    title: "Access to the house",
    items: [
      "If nobody will be home for the template, the house is unlocked or we have a key, lock box or garage code.",
      "In a gated community, we have the gate code or permission to enter.",
      "There’s a clear path to the rooms, and any stairs are in place and safe.",
    ],
  },
  {
    title: "Inside the home",
    items: [
      "Other trades are out of the rooms being templated.",
      "Paint on cabinets and walls is dry.",
      "Sheetrock, knee walls, demolition and trim are complete.",
      "Floors are laid or refinished and can be walked on.",
      "Mirrors that touch a backsplash or countertop are removed.",
    ],
  },
  {
    title: "Outside the home",
    items: [
      "Concrete work — driveways, walkways, pavers — is scheduled before or after installation, not during.",
      "For upper-floor installs that need a crane or lull, the path is clear of railings, trailers, vehicles and equipment.",
    ],
  },
  {
    title: "Tile work",
    items: [
      "Let us know about tile anywhere the countertop will meet it — fireplace surrounds, hearths, knee walls, shower benches, tub surrounds. It affects overhangs and fabrication.",
      "Where cabinets touch a knee wall that will be tiled, the tile goes on after the countertop is installed.",
    ],
  },
  {
    title: "Demolition",
    items: [
      "Existing stone or quartz countertops are removed before the template unless we’ve agreed otherwise.",
      "Tile countertops are removed and the cabinets left level before the template.",
    ],
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="our process"
        srSuffix="for countertop projects"
        crumbs={[{ name: "Our process", href: "/our-process" }]}
        lead="What to expect, from first visit to installation"
        sub="Step by step"
        subText="Renovations are exciting and stressful. We’ll walk you through each step so you always know what’s next."
      />

      <PhotoStrip
        photos={[
          { src: "/images/work/quartz-kitchen-mint-island.webp", alt: "Kitchen with a quartz countertop on a mint-green island" },
          { src: "/images/work/marble-look-bathroom.webp", alt: "Bathroom finished in marble-look tile and stone" },
          { src: "/images/work/curved-quartz-island.webp", alt: "Curved quartz island in a bright kitchen" },
        ]}
      />

      <Statement
        id="process-title"
        eyebrow="What to expect"
        title="Most people come in knowing roughly what they want, and leave knowing exactly. Here is how a project moves from there."
      />

      {/* Steps — image · title · description rows */}
      <section aria-label="Project steps" className={`${pad} pb-20 sm:pb-24`}>
        <ol className="border-t border-line">
          {steps.map((s) => (
            <li
              key={s.title}
              className="grid items-start gap-6 border-b border-line py-8 sm:grid-cols-[12rem_1fr_1.6fr] sm:gap-10"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 640px) 192px, 100vw" className="object-cover" />
              </div>
              <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-tight tracking-[-0.025em]">
                {s.title}
              </h2>
              <p className="max-w-xl text-[14px] leading-relaxed text-ink-soft">{s.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Checklist */}
      <section aria-labelledby="checklist-title" className="bg-stone">
        <div className={`${pad} grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_2.4fr]`}>
          <div className="flex flex-col gap-6 md:sticky md:top-8 md:self-start">
            <p className={label}>Before we template</p>
            <h2 id="checklist-title" className={h2Class}>
              Project checklist
            </h2>
            <p className="max-w-[17rem] text-[13px] leading-relaxed text-ink-soft">
              Before we come to measure, please read through the sections that apply to your job.
              Anything that isn’t ready can mean rescheduling your template and installation.
            </p>
            <a href="/contact-us" className={`${btn} bg-paper`}>
              Questions? Get in touch <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="border-t border-line">
            {checklist.map((c) => (
              <Disclosure key={c.title} title={c.title}>
                <ul className="list-disc space-y-2 pl-5 marker:text-teal">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </Disclosure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={<>Ready to start<br />your project?</>} />
    </>
  );
}
