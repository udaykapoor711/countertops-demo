import Image from "next/image";
import { contactLink, nav, site } from "../_lib/site";

export default function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <header className="relative z-40 px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between gap-6 sm:h-20">
          <a href="/" aria-label={`${site.name} — home`} className="shrink-0">
            <Image
              src="/images/brand/logo.png"
              alt={site.name}
              width={495}
              height={160}
              preload
              className="h-9 w-auto sm:h-10"
            />
          </a>

          {/* Desktop: links spread across the bar, as in the reference */}
          <nav aria-label="Primary" className="hidden flex-1 lg:block">
            <ul className="flex items-center justify-around text-[11px] font-medium uppercase tracking-[0.08em]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-line text-ink/80 hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={contactLink.href}
            className="hidden border border-ink px-4 py-2 text-[11px] font-medium uppercase tracking-[0.08em] press hover:bg-ink hover:text-paper lg:inline-block"
          >
            {contactLink.label}
          </a>

          {/* Mobile: no-JS disclosure menu */}
          <details className="group relative lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <ul className="menu-panel absolute right-0 top-9 w-48 border border-line bg-paper py-2 text-sm shadow-[0_12px_30px_-12px_rgba(0,0,0,0.25)]">
              {[{ label: "Home", href: "/" }, ...nav, contactLink].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="block px-4 py-2 transition-colors hover:bg-stone">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </header>
    </>
  );
}
