'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Monogram } from '@/components/monogram'

const NAV_ITEMS = [
  { id: 'kezdolap', label: 'Kezdőlap' },
  { id: 'rolam', label: 'Rólam' },
  { id: 'muzeum', label: 'Múzeum' },
  { id: 'programozas', label: 'Programozás' },
  { id: 'kapcsolat', label: 'Kapcsolat' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('kezdolap')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)

      const probe = window.innerHeight * 0.38
      let current = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= probe) current = item.id
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const primaryItems = NAV_ITEMS.slice(0, 4)
  const contactItem = NAV_ITEMS[NAV_ITEMS.length - 1]

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled || open
            ? 'border-b border-foreground/10 bg-background/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#kezdolap"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
            aria-label="Jarkó Richárd — Kezdőlap"
          >
            <Monogram className="h-10 w-10 text-[1.05rem] text-foreground transition-colors duration-300 group-hover:text-accent" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.35rem] font-semibold tracking-[0.01em] text-foreground">
                Jarkó Richárd
              </span>
              <span className="mt-1.5 hidden text-[0.56rem] font-medium uppercase tracking-[0.26em] text-muted-foreground sm:block">
                Történelem &amp; kód
              </span>
            </span>
          </a>

          <nav aria-label="Fő navigáció" className="hidden items-center gap-8 lg:flex">
            {primaryItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
                className={cn(
                  'relative py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors duration-200',
                  active === item.id
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-accent transition-all duration-300',
                    active === item.id ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                  )}
                />
              </a>
            ))}
            <a
              href={`#${contactItem.id}`}
              aria-current={active === contactItem.id ? 'location' : undefined}
              className={cn(
                'inline-flex items-center border px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300',
                active === contactItem.id
                  ? 'border-accent bg-accent text-paper'
                  : 'border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background',
              )}
            >
              {contactItem.label}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
            className="flex h-10 w-10 items-center justify-center border border-foreground/20 text-foreground transition-colors duration-200 hover:border-foreground lg:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-background transition-all duration-300 lg:hidden',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <nav
          aria-label="Mobil navigáció"
          className="flex min-h-full flex-col justify-between px-5 pb-10 pt-6 sm:px-8"
        >
          <ul className="border-t border-line">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="border-b border-line">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="font-serif text-[2.4rem] font-medium leading-none text-foreground transition-colors duration-200 group-hover:text-accent">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-10">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Győr, Magyarország
            </p>
            <a
              href="mailto:jarkorichard@gmail.com"
              className="mt-2 inline-block font-serif text-2xl text-foreground underline decoration-accent/50 underline-offset-4"
            >
              jarkorichard@gmail.com
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
