import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, PhotoStrip, btn, h2Class, pad } from "../_components/ui";
import { site } from "../_lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Read what customers say about Coastal Countertops & Tile in Bluffton, SC, and share your own experience on Yelp.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        title="reviews"
        srSuffix="of Coastal Countertops & Tile"
        crumbs={[{ name: "Reviews", href: "/reviews" }]}
        lead="What our customers say"
        sub="Yelp and Instagram"
        subText="Our reviews live where customers leave them. Read them, or add your own."
        cta={{ label: "Read reviews on Yelp", href: site.yelp }}
      />

      <PhotoStrip
        photos={[
          { src: "/images/work/kitchen-island-wine-fridge.webp", alt: "White kitchen island with a marble-look top" },
          { src: "/images/work/recycled-glass-double-vanity.webp", alt: "Double vanity with a recycled glass countertop" },
          { src: "/images/work/outdoor-bar-countertop.webp", alt: "Outdoor bar with a dark countertop" },
        ]}
      />

      <section aria-labelledby="share-title" className={`${pad} grid gap-12 py-20 sm:py-24 md:grid-cols-2`}>
        <div className="border-t border-ink pt-6">
          <h2 id="share-title" className={h2Class}>
            Worked with us?
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ink-soft">
            A few words about your project help the next homeowner decide. Leave a review on Yelp.
          </p>
          <a href={site.yelp} target="_blank" rel="noopener" className={`${btn} mt-8`}>
            Write a review <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="border-t border-ink pt-6">
          <h2 className={h2Class}>See the finished work</h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ink-soft">
            Photos of recent kitchens, baths and outdoor spaces, on the site and on Instagram.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/gallery" className={btn}>
              View the gallery <span aria-hidden="true">→</span>
            </a>
            <a href={site.instagram} target="_blank" rel="noopener" className={btn}>
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      <figure className="relative aspect-[16/10] overflow-hidden bg-stone sm:aspect-[21/9]">
        <Image
          src="/images/work/green-quartzite-kitchen.webp"
          alt="Kitchen island and backsplash in green quartzite with natural wood cabinets"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </figure>

      <CtaBand />
    </>
  );
}
