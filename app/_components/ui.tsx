import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { site } from "../_lib/site";

/* Shared design tokens used across every page */
export const pad = "px-5 sm:px-8 lg:px-12";
export const label = "text-[11px] font-semibold uppercase tracking-[0.08em]";
export const btn = `${label} inline-flex w-fit items-center gap-2 border border-ink px-5 py-3 press hover:bg-ink hover:text-paper`;
export const h2Class =
  "font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.025em]";

export type Photo = { src: string; alt: string };
export type Crumb = { name: string; href: string };

const ORIGIN = "https://coastalcountertopssc.com";

export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/* Small breadcrumb trail + BreadcrumbList structured data */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${ORIGIN}${c.href}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="pt-2 text-[11px] text-ink-soft">
        <ol className="flex flex-wrap gap-1.5">
          {all.map((c, i) => (
            <li key={c.href} className="flex gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              ) : (
                <a href={c.href} className="link-line hover:text-ink">
                  {c.name}
                </a>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/*
 * Page hero in the homepage pattern: a giant lowercase title that spans the
 * page, then a three-part row (lead line · bold sub + text · outlined button).
 */
export function PageHero({
  title,
  srSuffix,
  crumbs,
  lead,
  sub,
  subText,
  cta = { label: "Book a visit", href: "/contact-us" },
}: {
  title: string;
  srSuffix?: string;
  crumbs: Crumb[];
  lead: string;
  sub: string;
  subText: string;
  cta?: { label: string; href: string } | null;
}) {
  // Scale the title so it fills the line, but keep very short words in check.
  const size = Math.min(188 / title.length, 17);
  return (
    <section aria-labelledby="page-title" className={pad}>
      <Breadcrumbs items={crumbs} />
      <h1
        id="page-title"
        style={{ fontSize: `${size.toFixed(2)}cqw` }}
        className="whitespace-nowrap pt-2 font-display font-medium leading-[0.95] tracking-[-0.055em] lowercase"
      >
        {title}
        {srSuffix && <span className="sr-only"> {srSuffix}</span>}
      </h1>

      <div className="grid gap-5 py-8 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-8">
        <p className="max-w-[16rem] text-[13px] leading-snug text-ink-soft">{lead}</p>
        <div className="max-w-[19rem]">
          <p className="text-[12px] font-semibold">{sub}</p>
          <p className="mt-1 text-[12px] leading-snug text-ink-soft">{subText}</p>
        </div>
        {cta && (
          <a href={cta.href} className={btn}>
            {cta.label} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </section>
  );
}

/* Three photos edge to edge, optionally with the drifting word band */
export function PhotoStrip({ photos, band }: { photos: Photo[]; band?: string[] }) {
  return (
    <div className="relative grid grid-cols-3 gap-1">
      {photos.map((p, i) => (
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
      {band && (
        <div
          aria-hidden="true"
          className="band-mask band-in pointer-events-none absolute inset-x-0 bottom-[14%] overflow-hidden"
        >
          <div className="drift flex w-max whitespace-nowrap font-display text-[7cqw] font-medium leading-none tracking-[-0.04em] text-paper/80">
            {[0, 1].map((k) => (
              <span key={k} className="pr-[3cqw]">
                {band.map((w) => `${w} — `).join("")}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* Label on the left, large statement on the right — the "Our story" pattern */
export function Statement({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`${pad} py-20 sm:py-24`}>
      <div className="grid gap-6 lg:grid-cols-[1fr_3fr]">
        <p className={label}>{eyebrow}</p>
        <h2
          id={id}
          className="max-w-3xl font-display text-[clamp(1.5rem,3vw,2.5rem)] font-normal leading-[1.18] tracking-[-0.02em]"
        >
          {title}
        </h2>
      </div>
      {children && <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_3fr]">{children}</div>}
    </section>
  );
}

/* Title / description rows separated by hairlines */
export function Rows({ items }: { items: { title: string; detail: ReactNode }[] }) {
  return (
    <ul>
      {items.map((s) => (
        <li
          key={s.title}
          className="grid gap-1 border-b border-line py-4 first:pt-0 sm:grid-cols-[1.1fr_1.4fr] sm:gap-8"
        >
          <h3 className="text-[13px] font-semibold">{s.title}</h3>
          <p className="text-[13px] leading-relaxed text-ink-soft">{s.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export type Project = Photo & { title: string; kind: string };

export function ProjectGrid({
  items,
  heading,
  link,
  headingId,
}: {
  items: Project[];
  heading?: string;
  headingId?: string;
  link?: { label: string; href: string; external?: boolean };
}) {
  return (
    <div>
      {(heading || link) && (
        <div className="flex items-baseline justify-between gap-4">
          {heading && (
            <h3 id={headingId} className="text-[12px] font-semibold">
              {heading}
            </h3>
          )}
          {link && (
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
              className={`${label} link-line`}
            >
              {link.label}
            </a>
          )}
        </div>
      )}
      <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.src}>
            <figure>
              <div className="photo-zoom relative aspect-[4/5] overflow-hidden bg-stone">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.04em]">
                  {p.title}
                </span>
                <span className="block text-[11px] text-ink-soft">{p.kind}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Black closing band with the oversized "Book a visit" link */
export function CtaBand({
  title = (
    <>
      Choose your stone
      <br />
      in person
    </>
  ),
}: {
  title?: ReactNode;
}) {
  return (
    <section id="contact" aria-labelledby="cta-title" className="bg-ink text-paper">
      <div className={`${pad} grid gap-8 py-14 md:grid-cols-[1fr_2.2fr] md:items-center md:gap-0`}>
        <h2
          id="cta-title"
          className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.02em] md:border-r md:border-paper/20 md:pr-10"
        >
          {title}
        </h2>
        <div className="md:pl-10">
          <a
            href="/contact-us"
            className="block w-fit border-b-[3px] border-paper pb-2 font-display text-[clamp(2.4rem,6.6cqw,5.6rem)] font-semibold uppercase leading-none tracking-[-0.03em] press hover:border-sage hover:text-sage"
          >
            Book a visit
          </a>
          <p className="mt-5 text-[13px] text-paper/65">
            Call{" "}
            {site.contacts.map((c, i) => (
              <span key={c.name}>
                {i > 0 && " or "}
                {c.name}{" "}
                <a href={c.phoneHref} className="link-line text-paper">
                  {c.phoneDisplay}
                </a>
              </span>
            ))}
            , or send us a message.
          </p>
        </div>
      </div>
    </section>
  );
}

/* Accessible no-JS accordion item used for FAQs and checklists */
export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="disclosure border-b border-line">
      <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
        <h3 className="disclosure-title font-display text-[clamp(1.05rem,1.5vw,1.25rem)] font-medium tracking-[-0.01em]">
          {title}
        </h3>
        <span aria-hidden="true" className="disclosure-icon text-xl leading-none text-ink-soft">
          +
        </span>
      </summary>
      <div className="max-w-3xl pb-6 text-[14px] leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}
