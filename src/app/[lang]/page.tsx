import { ClockIcon, CroissantIcon, CoffeeIcon, MapPinIcon, PhoneIcon, SunriseIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { Photo } from "@/components/photo";
import { type Locale, cafe, formatPrice, getText, isLocale } from "@/content/cafe";
import { gallerySlots, photoCredits } from "@/content/photos";

const highlightIcons = [CoffeeIcon, CroissantIcon, SunriseIcon];

export default async function Home() {
  const value = await lang();
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const t = getText(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-terracotta px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.nav.skip}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <a href="#top" className="font-serif text-2xl font-semibold text-espresso">
            {cafe.name}
          </a>
          <nav aria-label={t.nav.menu} className="ml-auto hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#menu" className="hover:text-terracotta">{t.nav.menu}</a>
            <a href="#about" className="hover:text-terracotta">{t.nav.about}</a>
            <a href="#visit" className="hover:text-terracotta">{t.nav.visit}</a>
          </nav>
          <nav aria-label={t.nav.language} className="ml-auto flex rounded-full border border-espresso/15 p-0.5 text-xs font-bold md:ml-0">
            {(["en", "es"] as const).map((l) => (
              <Link
                key={l}
                href={l === "en" ? "/" : "/es"}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                className={l === locale ? "rounded-full bg-espresso px-2.5 py-1.5 text-cream uppercase" : "rounded-full px-2.5 py-1.5 text-espresso/70 uppercase hover:text-terracotta"}
              >
                {l}
                <span className="sr-only"> ({l === "en" ? "English" : "Español"})</span>
              </Link>
            ))}
          </nav>
          <a
            href={cafe.phoneHref}
            className="hidden rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark sm:inline-flex"
          >
            {t.nav.order}
          </a>
          {/* On phones: one tap to call and order. */}
          <a
            href={cafe.phoneHref}
            aria-label={t.nav.order}
            className="grid size-10 place-items-center rounded-full bg-terracotta text-white sm:hidden"
          >
            <PhoneIcon className="size-4" aria-hidden />
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative isolate overflow-hidden">
          <Photo slot="hero" locale={locale} sizes="100vw" priority className="absolute inset-0 -z-10 h-full w-full" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-espresso/85 via-espresso/60 to-espresso/20" aria-hidden />
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
            <div className="max-w-xl text-cream">
              <h1 className="text-4xl leading-tight text-cream sm:text-6xl">{t.hero.title}</h1>
              <p className="mt-5 text-lg text-cream/90 sm:text-xl">{t.hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#menu" className="rounded-full bg-cream px-6 py-3 font-semibold text-espresso transition-colors hover:bg-latte">
                  {t.hero.menu}
                </a>
                <a
                  href={cafe.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-cream/60 px-6 py-3 font-semibold text-cream transition-colors hover:bg-cream/10"
                >
                  <PhoneIcon className="size-4" aria-hidden /> {t.hero.order}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="border-b border-espresso/10 bg-latte/60">
          <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
            {t.highlights.map(({ title, text }, i) => {
              const Icon = highlightIcons[i];
              return (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-terracotta">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="font-sans text-base font-bold tracking-normal">{title}</h2>
                    <p className="mt-0.5 text-sm text-muted">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 lg:gap-16">
            <Photo slot="about" locale={locale} sizes="(min-width: 768px) 540px, 92vw" className="aspect-4/3 w-full rounded-3xl" />
            <div>
              <p className="text-sm font-bold tracking-widest text-terracotta uppercase">{t.about.eyebrow}</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">{t.about.title}</h2>
              {t.about.text.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className="scroll-mt-16 bg-espresso text-cream">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="text-sm font-bold tracking-widest text-[#e8a47f] uppercase">{t.menu.eyebrow}</p>
            <h2 className="mt-2 text-3xl text-cream sm:text-4xl">{t.menu.title}</h2>
            <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-2">
              {t.menu.sections.map((section) => (
                <div key={section.title}>
                  <h3 className="border-b border-cream/20 pb-3 text-2xl text-cream">{section.title}</h3>
                  <ul className="mt-4 space-y-4">
                    {section.items.map((item) => (
                      <li key={item.name} className="flex items-baseline gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold">{item.name}</p>
                          {item.description && <p className="text-sm text-cream/70">{item.description}</p>}
                        </div>
                        <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-cream/25" />
                        <p className="font-semibold text-[#f0c09f] tabular-nums">{formatPrice(item.price)}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-12 text-sm text-cream/70">{t.menu.note}</p>
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="text-sm font-bold tracking-widest text-terracotta uppercase">{t.gallery.eyebrow}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">{t.gallery.title}</h2>
          <div className={`mt-10 grid gap-3 sm:gap-5 ${{ 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" }[gallerySlots.length] ?? "grid-cols-2 md:grid-cols-4"}`}>
            {gallerySlots.map((slot) => (
              <Photo
                key={slot}
                slot={slot}
                locale={locale}
                sizes={`(min-width: 1152px) ${Math.round(1100 / gallerySlots.length)}px, ${Math.round(100 / Math.min(gallerySlots.length, 3))}vw`}
                className="aspect-square w-full rounded-xl sm:aspect-4/5 sm:rounded-2xl"
              />
            ))}
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="scroll-mt-16 bg-latte/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="text-sm font-bold tracking-widest text-terracotta uppercase">{t.visit.eyebrow}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">{t.visit.title}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-cream p-6">
                <h3 className="flex items-center gap-2 font-sans text-base font-bold tracking-normal">
                  <ClockIcon className="size-5 text-terracotta" aria-hidden /> {t.visit.hoursTitle}
                </h3>
                <dl className="mt-4 space-y-2">
                  {t.visit.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 text-sm">
                      <dt className="text-muted">{h.days}</dt>
                      <dd className="text-right font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="rounded-3xl bg-cream p-6">
                <h3 className="flex items-center gap-2 font-sans text-base font-bold tracking-normal">
                  <MapPinIcon className="size-5 text-terracotta" aria-hidden /> {t.visit.addressTitle}
                </h3>
                <address className="mt-4 not-italic">
                  {cafe.address.line1}
                  <br />
                  {cafe.address.line2}
                </address>
              </div>
              <div className="rounded-3xl bg-cream p-6">
                <h3 className="flex items-center gap-2 font-sans text-base font-bold tracking-normal">
                  <PhoneIcon className="size-5 text-terracotta" aria-hidden /> {t.visit.phoneTitle}
                </h3>
                <p className="mt-4 text-lg font-semibold">{cafe.phone}</p>
                <a
                  href={cafe.phoneHref}
                  className="mt-4 inline-flex rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
                >
                  {t.visit.order}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer, with the honest note that this is a concept. */}
      <footer className="bg-espresso text-cream/80">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <p className="font-serif text-2xl text-cream">{cafe.name}</p>
          <div className="mt-6 rounded-2xl border border-cream/15 p-5 text-sm">
            <p className="font-bold tracking-wide text-[#f0c09f] uppercase">{t.concept.badge}</p>
            <p className="mt-2 leading-relaxed">{t.concept.text}</p>
            <p className="mt-3 text-xs text-cream/60">
              {locale === "es" ? "Fotos" : "Photos"}: {photoCredits.join(", ")} / Unsplash
            </p>
            <a href={cafe.logicynUrl[locale]} className="mt-3 inline-block font-semibold text-cream underline underline-offset-4 hover:text-[#f0c09f]">
              {t.concept.link} →
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
