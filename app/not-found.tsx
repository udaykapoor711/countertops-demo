import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="nf-title"
      className="grid gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-12"
    >
      <div>
        <p className="font-display text-[clamp(5rem,18vw,13rem)] font-medium leading-[0.85] tracking-[-0.06em] text-teal">
          404
        </p>
        <h1
          id="nf-title"
          className="mt-8 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em]"
        >
          This page isn’t here.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
          The link may be old or the address mistyped. The homepage has our latest work, or you can
          call the showroom directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/"
            className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-teal"
          >
            Back to the homepage
          </a>
          <a
            href="/contact-us"
            className="inline-flex items-center rounded-full border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Contact Denise or Brittney
          </a>
        </div>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        <Image
          src="/images/work/marble-kitchen-island.webp"
          alt="Marble kitchen island with a gas cooktop"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
