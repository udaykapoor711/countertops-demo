import type { Metadata } from "next";
import { btn, h2Class, pad } from "../../_components/ui";

export const metadata: Metadata = {
  title: "Message sent",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className={`${pad} py-20 sm:py-28`}>
      <p className="font-display text-[17cqw] font-medium leading-[0.9] tracking-[-0.055em] lowercase">
        thank you
      </p>
      <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-[1fr_1.4fr_auto] sm:items-center">
        <h1 className={h2Class}>Your message is on its way.</h1>
        <p className="max-w-md text-[14px] leading-relaxed text-ink-soft">
          We’ll get back to you to set up a showroom appointment. In the meantime, have a look
          through our recent work.
        </p>
        <a href="/gallery" className={btn}>
          View the gallery <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
