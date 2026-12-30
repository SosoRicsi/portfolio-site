import { ArrowUpRight } from 'lucide-react'
import { CopyEmailButton } from '@/components/copy-email-button'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const EMAIL = 'jarkorichard@gmail.com'

const DETAILS = [
  { label: 'Hely', value: 'Győr, Magyarország' },
  { label: 'Fókusz', value: 'Történelem & webfejlesztés' },
  { label: 'Múzeumi időszak', value: '2026. jún. 23. — okt. 31.' },
]

export function ContactSection() {
  return (
    <section
      id="kapcsolat"
      aria-labelledby="kapcsolat-cim"
      className="relative border-t border-line bg-paper py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel>Kapcsolat</SectionLabel>
            </Reveal>

            <Reveal delay={80}>
              <h2
                id="kapcsolat-cim"
                className="mt-5 font-serif text-[clamp(2.9rem,6.8vw,5.6rem)] font-medium leading-[0.95] tracking-[-0.015em] text-foreground"
              >
                Keress <span className="italic text-accent">bátran.</span>
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-6 max-w-xl text-[1.01rem] leading-[1.78] text-muted-foreground">
                Kérdésed van a történelemről, vagy webes projekten gondolkodsz? Írj bátran —
                örömmel hallok felőled.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-3 font-serif text-[clamp(1.45rem,3.3vw,2.5rem)] leading-none text-foreground underline decoration-accent/50 decoration-1 underline-offset-[10px] transition-colors duration-200 hover:text-accent hover:decoration-accent"
                >
                  {EMAIL}
                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <CopyEmailButton email={EMAIL} />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={220}>
              <dl className="border-y border-line">
                {DETAILS.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-4 last:border-b-0"
                  >
                    <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                      {detail.label}
                    </dt>
                    <dd className="text-right font-serif text-[1.25rem] leading-snug text-foreground">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
