import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, h2Class, label, pad } from "../_components/ui";
import { site } from "../_lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Book a Showroom Appointment",
  description:
    "Book a showroom appointment with Coastal Countertops & Tile in Bluffton, SC. Call Denise at 248-760-1948 or Brittney at 843-540-2900, or send us a message.",
};

const field =
  "mt-2 w-full border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 text-[15px] outline-none transition-colors placeholder:text-ink-soft/60 focus:border-teal";
const fieldLabel = "text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-soft";

const projectTypes = [
  "Kitchen countertops",
  "Bathroom vanity",
  "Tile",
  "Outdoor kitchen or bar",
  "Something else",
];
const materialOptions = ["Granite", "Marble", "Quartzite", "Quartz", "Not sure yet"];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="contact us"
        srSuffix={`— ${site.name}, ${site.location}`}
        crumbs={[{ name: "Contact us", href: "/contact-us" }]}
        lead={`Showroom in ${site.location}`}
        sub="Open by appointment only"
        subText="For an appointment, send us a message or call Denise or Brittney."
        cta={null}
      />

      <section aria-label="Contact" className={`${pad} grid gap-14 border-t border-line pb-20 pt-14 sm:pb-24 lg:grid-cols-[1fr_1.6fr]`}>
        {/* Direct contacts */}
        <div className="flex flex-col gap-12">
          <div>
            <h2 className={h2Class}>Call for an appointment</h2>
            <ul className="mt-8 space-y-6">
              {site.contacts.map((c) => (
                <li key={c.name} className="border-t border-line pt-4">
                  <p className={fieldLabel}>{c.name}</p>
                  <a
                    href={c.phoneHref}
                    className="mt-1 inline-block font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-none tracking-[-0.03em] transition-colors hover:text-teal"
                  >
                    {c.phoneDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <dl className="grid grid-cols-2 gap-6 text-[13px]">
            <div>
              <dt className={fieldLabel}>Showroom</dt>
              <dd className="mt-1.5 font-semibold">{site.location}</dd>
              <dd className="text-ink-soft">By appointment only</dd>
            </div>
            <div>
              <dt className={fieldLabel}>Follow</dt>
              <dd className="mt-1.5 space-y-1">
                <a href={site.instagram} target="_blank" rel="noopener" className="link-line block w-fit font-semibold">
                  Instagram
                </a>
                <a href={site.yelp} target="_blank" rel="noopener" className="link-line block w-fit font-semibold">
                  Yelp
                </a>
              </dd>
            </div>
          </dl>

          <div className="relative hidden aspect-[4/3] overflow-hidden bg-stone lg:block">
            <Image
              src="/images/work/quartz-kitchen-island.webp"
              alt="White quartz island with pendant lights"
              fill
              sizes="35vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Message form — posts to a route handler; works without JavaScript */}
        <div className="bg-stone p-6 sm:p-10">
          <h2 className={h2Class}>Send a message</h2>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink-soft">
            Tell us a little about your project and we’ll get back to you to set up a time.
            Fields marked * are required.
          </p>

          <form action="/api/contact" method="post" className="mt-10 grid gap-8 sm:grid-cols-2">
            <label className="block">
              <span className={fieldLabel}>Name *</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className={fieldLabel}>Email *</span>
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="block">
              <span className={fieldLabel}>Phone</span>
              <input name="phone" type="tel" autoComplete="tel" className={field} />
            </label>
            <label className="block">
              <span className={fieldLabel}>Project</span>
              <select name="project" defaultValue="" className={`${field} cursor-pointer`}>
                <option value="" disabled>
                  Choose one
                </option>
                {projectTypes.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>

            <fieldset className="sm:col-span-2">
              <legend className={fieldLabel}>Materials you’re considering</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {materialOptions.map((m) => (
                  <label key={m} className="cursor-pointer">
                    <input type="checkbox" name="materials" value={m} className="peer sr-only" />
                    <span className="inline-block rounded-full border border-ink/25 bg-paper px-4 py-2 text-[12px] transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-teal">
                      {m}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block sm:col-span-2">
              <span className={fieldLabel}>Message *</span>
              <textarea name="message" required rows={4} className={`${field} resize-y`} />
            </label>

            {/* Spam trap: hidden from people, filled in by bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className={`${label} inline-flex cursor-pointer items-center gap-2 bg-ink px-7 py-4 text-paper transition-colors hover:bg-teal`}
              >
                Send message <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
