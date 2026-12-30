import { Braces, Database, Globe, Layers, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

type StackItem = {
  name: string
  tag: string
  description: string
  icon: LucideIcon
}

const STACK: StackItem[] = [
  {
    name: 'Laravel',
    tag: 'PHP · backend keretrendszer',
    description:
      'Backend alkalmazások építése a Laravel keretrendszerrel: útvonalak, adatbázis-kapcsolatok és API-k.',
    icon: Layers,
  },
  {
    name: 'PHP',
    tag: 'Szerveroldali nyelv',
    description:
      'Szerveroldali logika és dinamikus webalkalmazások PHP-val, modern keretrendszeri környezetben.',
    icon: Braces,
  },
  {
    name: 'MySQL',
    tag: 'Relációs adatbázis',
    description:
      'Adatmodellek tervezése, táblák és kapcsolatok kezelése, lekérdezések írása.',
    icon: Database,
  },
  {
    name: 'Redis',
    tag: 'Gyorsítótár · adatstruktúrák',
    description:
      'Gyorsítótárazás és háttérfeladatok, hogy az alkalmazás gyors és terhelhető maradjon.',
    icon: Zap,
  },
  {
    name: 'Next.js',
    tag: 'React keretrendszer',
    description:
      'Modern, gyors weboldalak és webalkalmazások szerveroldali rendereléssel, jó keresőbarát felületekkel.',
    icon: Globe,
  },
]

const CAPABILITIES = [
  'Webalkalmazások',
  'REST API-k',
  'Adatbázis-kezelés',
  'Teljesítményoptimalizálás',
]

export function DevSection() {
  return (
    <section
      id="programozas"
      aria-labelledby="programozas-cim"
      className="relative bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Programozási tapasztalatok</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="programozas-cim"
              className="mt-5 text-balance font-serif text-[clamp(2.4rem,4.6vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.01em] text-foreground"
            >
              A digitális <span className="italic text-accent">műhely.</span>
            </h2>
          </Reveal>
          <Reveal delay={130}>
            <p className="mt-6 text-pretty text-[1.01rem] leading-[1.78] text-muted-foreground">
              A történelem mellett webes rendszerek építése is része a munkámnak. Ezekkel a
              technológiákkal dolgozom:
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <ul className="border-t border-foreground/15">
                {STACK.map((item) => {
                  const Icon = item.icon
                  return (
                    <li
                      key={item.name}
                      className="group border-b border-foreground/15 transition-colors duration-300 hover:bg-paper"
                    >
                      <article className="grid gap-x-6 gap-y-2 px-1 py-7 sm:grid-cols-12 sm:items-start sm:py-8">
                        <div className="flex items-center gap-4 sm:col-span-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-foreground/15 text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
                            <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <h3 className="font-serif text-[2rem] font-medium leading-none tracking-[-0.01em] text-foreground">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-[0.94rem] leading-[1.7] text-muted-foreground sm:col-span-5">
                          {item.description}
                        </p>
                        <p className="text-[0.6rem] font-medium uppercase leading-relaxed tracking-[0.2em] text-muted-foreground sm:col-span-3 sm:pt-2 sm:text-right">
                          {item.tag}
                        </p>
                      </article>
                    </li>
                  )
                })}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.64rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {CAPABILITIES.map((capability) => (
                  <li key={capability} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-verdigris" />
                    {capability}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <aside
                aria-label="Technológiai stack leltára"
                className="overflow-hidden border border-surface-dark bg-surface-dark text-surface-dark-foreground shadow-[0_35px_70px_-45px_rgba(35,26,18,0.7)] lg:sticky lg:top-28"
              >
                <div className="flex items-center justify-between border-b border-surface-dark-foreground/12 px-6 py-4">
                  <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-accent-soft">
                    Stack · leltár
                  </p>
                  <span aria-hidden="true" className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rotate-45 bg-surface-dark-muted" />
                    <span className="h-1 w-1 rotate-45 bg-surface-dark-muted" />
                    <span className="h-1 w-1 rotate-45 bg-accent-soft" />
                  </span>
                </div>

                <div className="overflow-x-auto px-6 py-7">
                  <pre className="font-mono text-[0.78rem] leading-[2] text-surface-dark-foreground/90 sm:text-[0.8rem]">
                    <code>
                      <span className="text-surface-dark-muted">{'{'}</span>
                      {'\n  '}
                      <span className="text-accent-soft">&quot;backend&quot;</span>
                      <span className="text-surface-dark-muted">: [</span>
                      {'\n    '}
                      <span>&quot;PHP&quot;</span>
                      <span className="text-surface-dark-muted">, </span>
                      <span>&quot;Laravel&quot;</span>
                      <span className="text-surface-dark-muted">,</span>
                      {'\n    '}
                      <span>&quot;MySQL&quot;</span>
                      <span className="text-surface-dark-muted">, </span>
                      <span>&quot;Redis&quot;</span>
                      {'\n  '}
                      <span className="text-surface-dark-muted">],</span>
                      {'\n  '}
                      <span className="text-accent-soft">&quot;frontend&quot;</span>
                      <span className="text-surface-dark-muted">: [</span>
                      {'\n    '}
                      <span>&quot;Next.js&quot;</span>
                      {'\n  '}
                      <span className="text-surface-dark-muted">],</span>
                      {'\n  '}
                      <span className="text-accent-soft">&quot;fókusz&quot;</span>
                      <span className="text-surface-dark-muted">: [</span>
                      {'\n    '}
                      <span>&quot;webalkalmazások&quot;</span>
                      <span className="text-surface-dark-muted">,</span>
                      {'\n    '}
                      <span>&quot;API-k&quot;</span>
                      <span className="text-surface-dark-muted">,</span>
                      {'\n    '}
                      <span>&quot;adatbázisok&quot;</span>
                      {'\n  '}
                      <span className="text-surface-dark-muted">]</span>
                      {'\n'}
                      <span className="text-surface-dark-muted">{'}'}</span>
                    </code>
                  </pre>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-surface-dark-foreground/12 px-6 py-4 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-surface-dark-muted">
                  <span>Folyamatosan bővülő eszköztár</span>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
