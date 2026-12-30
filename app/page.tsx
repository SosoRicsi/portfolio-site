import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { DevSection } from '@/components/dev-section'
import { Hero } from '@/components/hero'
import { TopicMarquee } from '@/components/marquee'
import { MuseumSection } from '@/components/museum-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-foreground focus:px-4 focus:py-2.5 focus:text-[0.7rem] focus:uppercase focus:tracking-[0.18em] focus:text-background"
      >
        Ugrás a tartalomhoz
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <TopicMarquee />
        <AboutSection />
        <MuseumSection />
        <DevSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
