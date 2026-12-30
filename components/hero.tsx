import Image from 'next/image'
import { ArrowDownRight, Code2 } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="kezdolap"
      aria-labelledby="hero-cim"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-24 pt-32 lg:pb-28 lg:pt-28"
    >
      <div aria-hidden="true" className="cartographic-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="hero-rise flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.26em] text-accent">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Jarkó Richárd — Győr
          </p>

          <h1
            id="hero-cim"
            className="hero-rise mt-6 text-balance font-serif text-[clamp(2.9rem,7.6vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.015em] text-foreground"
            style={{ animationDelay: '90ms' }}
          >
            A múlt megértése
            <br />
            <span className="italic text-accent">a jelen</span> kulcsa.
          </h1>

          <p
            className="hero-rise mt-7 max-w-xl text-pretty text-[1.04rem] leading-[1.75] text-muted-foreground"
            style={{ animationDelay: '190ms' }}
          >
            Győri fiatal vagyok, akit gyerekkora óta lenyűgöz a múlt. 2026 nyarán és őszén a
            Rómer Flóris Múzeum tárlatvezetőjeként vezettem látogatókat és iskolás csoportokat —
            ma a történelem és a webfejlesztés között építek hidat.
          </p>

          <div
            className="hero-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '280ms' }}
          >
            <a
              href="#rolam"
              className="group inline-flex items-center gap-2.5 bg-foreground px-6 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-background transition-colors duration-300 hover:bg-accent"
            >
              Ismerj meg
              <ArrowDownRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="#programozas"
              className="group inline-flex items-center gap-2.5 border border-foreground/25 px-6 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-foreground hover:bg-paper"
            >
              <Code2 size={16} aria-hidden="true" className="text-accent" />
              Programozás
            </a>
          </div>

          <ul
            className="hero-rise mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:gap-x-4 sm:text-[0.64rem] sm:tracking-[0.22em]"
            style={{ animationDelay: '360ms' }}
          >
            {['Történelem', 'Tárlatvezetés', 'Webfejlesztés'].map((item, index) => (
              <li key={item} className="flex items-center gap-3 sm:gap-4">
                {index > 0 && (
                  <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-accent" />
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pb-10 lg:col-span-5 lg:pb-0">
          <div
            className="hero-rise relative mx-auto w-full max-w-[29rem] lg:max-w-none"
            style={{ animationDelay: '340ms' }}
          >
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-4 hidden h-full w-full border border-accent/45 sm:block"
            />

            <figure className="relative rotate-[1.4deg]">
              <div className="bg-paper p-3 shadow-[0_45px_80px_-40px_rgba(35,26,18,0.6)] ring-1 ring-foreground/10">
                <div className="relative overflow-hidden border border-foreground/10 bg-background">
                  <Image
                    src="/images/map.jpg"
                    alt="Régi Európa-térkép metszete"
                    width={1800}
                    height={1314}
                    priority
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="aspect-[5/4] w-full object-cover object-[46%_48%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(35,26,18,0.2)_100%)]"
                  />
                </div>
                <figcaption className="flex items-center gap-3 px-1 pb-0.5 pt-3.5 font-serif text-[0.95rem] italic text-muted-foreground">
                  <span>Európa régi metszeten</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                  <span className="text-[0.58rem] font-medium uppercase not-italic tracking-[0.2em]">
                    Tab. I.
                  </span>
                </figcaption>
              </div>

              <div className="absolute -bottom-12 left-1 w-[min(20rem,92%)] rotate-[-2deg] border border-foreground/12 bg-paper p-5 pr-14 shadow-[0_30px_50px_-30px_rgba(35,26,18,0.55)] sm:-left-8">
                <p className="text-[0.58rem] font-medium uppercase tracking-[0.24em] text-accent">
                  Személyes archívum
                </p>
                <p className="mt-2 font-serif text-[1.65rem] font-semibold leading-none text-foreground">
                  Jarkó Richárd
                </p>
                <p className="mt-2.5 whitespace-nowrap text-[0.56rem] font-medium uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
                  Történelem · Tárlatvezetés · Kód
                </p>
                <p className="mt-3 border-t border-line pt-2.5 text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground">
                  Győr, Magyarország
                </p>
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-1/2 flex h-14 w-14 -translate-y-1/2 rotate-12 items-center justify-center rounded-full border border-accent/80 text-accent"
                >
                  <span className="absolute inset-[4px] rounded-full border border-accent/40" />
                  <span className="font-serif text-base font-semibold">JR</span>
                </span>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
