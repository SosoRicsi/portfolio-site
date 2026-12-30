import { ArrowUp } from 'lucide-react'
import { Monogram } from '@/components/monogram'

const FOOTER_LINKS = [
  { href: '#rolam', label: 'Rólam' },
  { href: '#muzeum', label: 'Múzeum' },
  { href: '#programozas', label: 'Programozás' },
  { href: '#kapcsolat', label: 'Kapcsolat' },
]

export function SiteFooter() {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Monogram className="h-10 w-10 text-[1.05rem] text-accent-soft" />
              <span className="font-serif text-2xl font-medium">Jarkó Richárd</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-surface-dark-muted">
              Történelem, tárlatvezetés és webfejlesztés — Győrből.
            </p>
          </div>

          <nav
            aria-label="Lábléc navigáció"
            className="flex flex-wrap gap-x-6 gap-y-2 text-[0.64rem] font-medium uppercase tracking-[0.18em] text-surface-dark-muted"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-surface-dark-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-surface-dark-foreground/15 pt-6 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-surface-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jarkó Richárd · Győr, Magyarország</p>
          <a
            href="#kezdolap"
            className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-surface-dark-foreground"
          >
            Vissza a tetejére
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
