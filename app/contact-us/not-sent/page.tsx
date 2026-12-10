import type { Metadata } from "next";
import { btn, h2Class, pad } from "../../_components/ui";
import { site } from "../../_lib/site";

export const metadata: Metadata = {
  title: "Message not sent",
  robots: { index: false, follow: false },
};

export default function NotSentPage() {
  return (
    <section className={`${pad} py-20 sm:py-28`}>
      <p className="font-display text-[17cqw] font-medium leading-[0.9] tracking-[-0.055em] text-teal lowercase">
        not sent
      </p>
      <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center">
        <h1 className={h2Class}>Your message didn’t go through.</h1>
        <div className="max-w-md text-[14px] leading-relaxed text-ink-soft">
          <p>
            Please check that your name, email and message are filled in and try again — or call us
            directly:
          </p>
          <ul className="mt-4 space-y-1">
            {site.contacts.map((c) => (
              <li key={c.name}>
                {c.name}{" "}
                <a href={c.phoneHref} className="link-line font-semibold text-ink">
                  {c.phoneDisplay}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a href="/contact-us" className={btn}>
          Back to the form <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
