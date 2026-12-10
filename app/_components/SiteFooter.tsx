import Image from "next/image";
import { contactLink, nav, site } from "../_lib/site";

export default function SiteFooter() {
  const year = 2026;
  const left = nav.slice(0, 3);
  const right = [...nav.slice(3), contactLink];

  return (
    <footer className="bg-ink px-5 text-paper sm:px-8 lg:px-12">
      {/* Nav row split around a centred logo */}
      <div className="grid grid-cols-2 items-center gap-y-6 border-y border-paper/15 py-6 text-[11px] font-medium uppercase tracking-[0.08em] md:grid-cols-[1fr_auto_1fr]">
        <ul className="col-span-2 flex flex-wrap gap-x-8 gap-y-3 md:col-span-1 md:justify-around">
          {left.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-line text-paper/75 hover:text-paper">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/"
          aria-label={`${site.name} — home`}
          className="order-first col-span-2 md:order-none md:col-span-1 md:px-10"
        >
          <Image
            src="/images/brand/logo-light.png"
            alt={site.name}
            width={495}
            height={160}
            className="h-9 w-auto"
          />
        </a>
        <ul className="col-span-2 flex flex-wrap gap-x-8 gap-y-3 md:col-span-1 md:justify-around">
          {right.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-line text-paper/75 hover:text-paper">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-12 py-12 md:grid-cols-[1.2fr_1fr_auto]">
        <div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/70">
            Countertops and tile for kitchens, baths and outdoor spaces in {site.location}.
          </p>
          <ul className="mt-6 flex gap-3 text-xs">
            <li>
              <a
                href={site.instagram}
                rel="noopener"
                target="_blank"
                className="inline-block rounded-full border border-paper/30 px-4 py-2 transition-colors hover:bg-paper hover:text-ink"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.yelp}
                rel="noopener"
                target="_blank"
                className="inline-block rounded-full border border-paper/30 px-4 py-2 transition-colors hover:bg-paper hover:text-ink"
              >
                Yelp
              </a>
            </li>
          </ul>
        </div>

        <dl id="appointments" className="space-y-6 text-sm">
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-paper/50">
              Showroom
            </dt>
            <dd className="mt-1.5">
              {site.location} · by appointment only
            </dd>
          </div>
          {site.contacts.map((c) => (
            <div key={c.name}>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-paper/50">
                {c.name}
              </dt>
              <dd className="mt-1.5">
                <a href={c.phoneHref} className="link-line">
                  {c.phoneDisplay}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-paper/50">
              Email
            </dt>
            <dd className="mt-1.5">
              <a href={contactLink.href} className="link-line">
                Send a message
              </a>
            </dd>
          </div>
        </dl>

        <div className="relative hidden aspect-[3/4] w-40 overflow-hidden md:block">
          <Image
            src="/images/work/waterfall-island.webp"
            alt="Waterfall-edge island in white quartz with grey veining"
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      </div>

      <p className="border-t border-paper/15 py-6 text-xs text-paper/45">
        © {year} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
