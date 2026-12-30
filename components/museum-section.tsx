import Image from 'next/image'
import { Compass, ExternalLink, Flag, GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const EXPERIENCES = [
	{
		icon: Compass,
		title: 'Tárlatvezetés',
		description:
			'A <b>HALHATATLAN HARCOSOK – Az első kínai császár agyagkatonái</b> című kiállításba tárlatvezetések különböző korosztályoknak és csoportoknak.',
	},
	{
		icon: GraduationCap,
		title: 'Előadások iskolás csoportoknak',
		description:
			'Előadások tartása többek között iskolás csoportoknak, hogy a kiállítás a nevek és évszámok helyett élmény legyen.',
	},
	{
		icon: Flag,
		title: 'Szakvezetés augusztus 20-án',
		description:
			'Ünnepi szakvezetés a nemzeti ünnep alkalmából, a történeti összefüggések részletes bemutatásával.',
	},
]

export function MuseumSection() {
	return (
		<section
			id="muzeum"
			aria-labelledby="muzeum-cim"
			className="relative overflow-x-clip bg-surface-dark py-24 text-surface-dark-foreground sm:py-32"
		>
			<div aria-hidden="true" className="cartographic-grid-dark absolute inset-0" />

			<div className="relative mx-auto max-w-7xl px-5 sm:px-8">
				<div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
					<div className="lg:col-span-7">
						<Reveal>
							<SectionLabel tone="dark">Múzeumi tapasztalat</SectionLabel>
						</Reveal>

						<Reveal delay={80}>
							<h2
								id="muzeum-cim"
								className="mt-5 max-w-3xl text-balance font-serif text-[clamp(2.4rem,4.6vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.01em]"
							>
								Tárlatvezető a <span className="italic text-accent-soft">Rómer Flóris</span>{' '}
								Múzeumban.
							</h2>
						</Reveal>

						<Reveal delay={130}>
							<div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-4 border-y border-surface-dark-foreground/15 py-6">
								<div>
									<p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-surface-dark-muted">
										Az együttműködés ideje
									</p>
									<p className="mt-2.5 font-serif text-[clamp(1.7rem,3.2vw,2.45rem)] leading-none">
										2026. június 23. — október 31.
									</p>
								</div>
							</div>
						</Reveal>

						<Reveal delay={170}>
							<p className="mt-6 max-w-xl text-[1.01rem] leading-[1.78] text-surface-dark-muted">
								A győri Rómer Flóris Művészeti és Történeti Múzeumnál 2026 nyarán és őszén
								dolgoztam tárlatvezetőként. Ez az időszak 2026. október 31-én lezárult —{' '}
								<span className="text-surface-dark-foreground">
									jelenleg nem vagyok a múzeum munkatársa.
								</span>
							</p>
						</Reveal>

						<Reveal delay={220}>
							<ul className="mt-10 divide-y divide-surface-dark-foreground/12 border-y border-surface-dark-foreground/15">
								{EXPERIENCES.map((experience) => {
									const Icon = experience.icon
									return (
										<li
											key={experience.title}
											className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-6"
										>
											<span className="mt-1.5 flex h-10 w-10 items-center justify-center border border-surface-dark-foreground/20 text-accent-soft">
												<Icon size={18} strokeWidth={1.6} aria-hidden="true" />
											</span>
											<div>
												<h3 className="font-serif text-[1.55rem] leading-tight">
													{experience.title}
												</h3>
												<p className="mt-1.5 max-w-lg text-[0.95rem] leading-[1.7] text-surface-dark-muted" dangerouslySetInnerHTML={{ __html: experience.description}} />
											</div>
										</li>
									)
								})}
							</ul>
						</Reveal>

						<Reveal delay={260}>
							<a
								href="https://romer.hu"
								target="_blank"
								rel="noopener noreferrer"
								className="mt-8 inline-flex items-center gap-2.5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-surface-dark-foreground underline decoration-accent-soft/60 underline-offset-[6px] transition-colors duration-200 hover:text-accent-soft"
							>
								Rómer Flóris Múzeum
								<ExternalLink size={14} aria-hidden="true" />
							</a>
						</Reveal>
					</div>

					<div className="lg:col-span-5">
						<Reveal delay={150}>
							<figure>
								<div className="border border-surface-dark-foreground/15 bg-surface-dark p-2">
									<Image
										src="/images/kiallito_ter.jpeg"
										alt="Illusztráció: barokk kiállítótér római kori kőemlékekkel és üveges vitrinben elhelyezett középkori kézirattal"
										width={1500}
										height={1000}
										sizes="(min-width: 1024px) 34vw, 90vw"
										className="aspect-[4/3] w-full object-cover saturate-[0.85] sepia-[0.12] lg:aspect-[5/4]"
									/>
								</div>
								<figcaption className="mt-4 flex items-center gap-4 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-surface-dark-muted">
									<span>Illusztráció · kiállítótér</span>
									<span aria-hidden="true" className="h-px flex-1 bg-surface-dark-foreground/15" />
									<span>Győr · 2026</span>
								</figcaption>
							</figure>
						</Reveal>

						<Reveal delay={220}>
							<div className="mt-8 border border-surface-dark-foreground/15 p-6">
								<p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-accent-soft">
									Szerepkör
								</p>
								<p className="mt-2 font-serif text-[1.8rem] leading-none">Tárlatvezető</p>
								<p className="mt-2 text-sm leading-relaxed text-surface-dark-muted">
									Rómer Flóris Művészeti és Történeti Múzeum, Győr
								</p>
							</div>
						</Reveal>
					</div>
				</div>
			</div>
		</section>
	)
}
