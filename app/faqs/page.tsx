import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CtaBand, Disclosure, JsonLd, PageHero, btn, h2Class, label, pad } from "../_components/ui";
import { site } from "../_lib/site";

export const metadata: Metadata = {
  title: "Countertop & Tile FAQs",
  description:
    "Answers about appointments, sealing, cutting on stone, quartz vs granite, marble vs granite, porcelain vs ceramic tile and pricing. Coastal Countertops & Tile, Bluffton, SC.",
};

// `text` is the plain-text answer used for FAQPage structured data.
const faqs: { q: string; a: ReactNode; text: string }[] = [
  {
    q: "Do I need an appointment?",
    text: "Yes. Our showroom is open by appointment only, so the time is set aside for your project. Call Denise at 248-760-1948 or Brittney at 843-540-2900, or send us a message through the contact page.",
    a: (
      <>
        Yes. Our showroom is open by appointment only, so the time is set aside for your project.
        Call {site.contacts.map((c, i) => (
          <span key={c.name}>
            {i > 0 && " or "}
            {c.name} at{" "}
            <a href={c.phoneHref} className="link-line text-ink">
              {c.phoneDisplay}
            </a>
          </span>
        ))}
        , or{" "}
        <a href="/contact-us" className="link-line text-ink">
          send us a message
        </a>
        .
      </>
    ),
  },
  {
    q: "Can I cut on my countertops?",
    text: "We strongly discourage cutting directly on natural stone — it can scratch and damage the surface. Always use a cutting board. Marble in particular is porous and can stain, so wipe it down after each use and keep it dry. Periodic sealing lowers the chance of staining and scratching.",
    a: "We strongly discourage cutting directly on natural stone — it can scratch and damage the surface. Always use a cutting board. Marble in particular is porous and can stain, so wipe it down after each use and keep it dry. Periodic sealing lowers the chance of staining and scratching.",
  },
  {
    q: "How often should I seal natural stone?",
    text: "We recommend sealing natural stone — granite, marble and quartzite — at least once a year. If you reseal it yourself, use a natural stone sealer without harsh or abrasive chemicals. Quartz is non-porous and never needs sealing.",
    a: "We recommend sealing natural stone — granite, marble and quartzite — at least once a year. If you reseal it yourself, use a natural stone sealer without harsh or abrasive chemicals. Quartz is non-porous and never needs sealing.",
  },
  {
    q: "Should I choose quartz over granite or marble?",
    text: "Quartz looks similar to granite and marble but is engineered, so it is non-porous and its color is consistent through the slab. It resists bacteria, is easy to maintain and never needs sealing. It handles everyday heat, but direct heat of 400°F or more can damage it, so use a trivet.",
    a: "Quartz looks similar to granite and marble but is engineered, so it is non-porous and its color is consistent through the slab. It resists bacteria, is easy to maintain and never needs sealing. It handles everyday heat, but direct heat of 400°F or more can damage it, so use a trivet.",
  },
  {
    q: "What’s the difference between marble and granite?",
    text: "Both are natural stones and can chip or stain without proper care. Granite is more durable and less prone to stains and scratches than marble. Both can be used outdoors with proper sealing, and cost varies with the color and look you choose in either.",
    a: "Both are natural stones and can chip or stain without proper care. Granite is more durable and less prone to stains and scratches than marble. Both can be used outdoors with proper sealing, and cost varies with the color and look you choose in either.",
  },
  {
    q: "Will granite stain?",
    text: "Granite is dense and does not stain easily, but it is still porous. Seal it at least once a year — unsealed granite is more likely to stain. Clean it after each use with mild soap and water or a neutral cleaner, and avoid strong detergents and abrasive sponges.",
    a: "Granite is dense and does not stain easily, but it is still porous. Seal it at least once a year — unsealed granite is more likely to stain. Clean it after each use with mild soap and water or a neutral cleaner, and avoid strong detergents and abrasive sponges.",
  },
  {
    q: "What’s the difference between porcelain and ceramic tile?",
    text: "Porcelain is a type of ceramic. It is denser and less porous, and its color runs all the way through, so it suits high-traffic areas and outdoor use. Ceramic works well for wall tile and backsplashes. Porcelain can cost a little more because of its durability.",
    a: "Porcelain is a type of ceramic. It is denser and less porous, and its color runs all the way through, so it suits high-traffic areas and outdoor use. Ceramic works well for wall tile and backsplashes. Porcelain can cost a little more because of its durability.",
  },
  {
    q: "Which is most affordable — granite, quartz or marble?",
    text: "Granite is often the most economical stone. Quartz usually prices higher. In every material, price depends on the color you choose, the amount of material needed and the size of the project, so we’ll give you a rough estimate once you’ve made your selections.",
    a: "Granite is often the most economical stone. Quartz usually prices higher. In every material, price depends on the color you choose, the amount of material needed and the size of the project, so we’ll give you a rough estimate once you’ve made your selections.",
  },
  {
    q: "What needs to be ready before you measure?",
    text: "Cabinets set, level and cleared; sinks and appliances on site; faucet and sink decisions made; electrical work done. Our process page has the full checklist.",
    a: (
      <>
        Cabinets set, level and cleared; sinks and appliances on site; faucet and sink decisions
        made; electrical work done.{" "}
        <a href="/our-process" className="link-line text-ink">
          See the full project checklist
        </a>
        .
      </>
    ),
  },
];

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.text },
          })),
        }}
      />

      <PageHero
        title="faqs"
        srSuffix="about countertops and tile"
        crumbs={[{ name: "FAQs", href: "/faqs" }]}
        lead="Questions we hear most often"
        sub="Care, materials and visits"
        subText="Can’t find your answer? Ask us at your appointment or send a message."
      />

      <section aria-labelledby="faq-title" className={`${pad} grid gap-10 border-t border-line pb-20 pt-14 sm:pb-24 md:grid-cols-[1fr_2.4fr]`}>
        <div className="flex flex-col gap-6 md:sticky md:top-8 md:self-start">
          <p className={label}>Frequently asked</p>
          <h2 id="faq-title" className={h2Class}>
            Good to know before you choose
          </h2>
          <a href="/countertops" className={btn}>
            Compare materials <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="border-t border-line">
          {faqs.map((f) => (
            <Disclosure key={f.q} title={f.q}>
              <p>{f.a}</p>
            </Disclosure>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
