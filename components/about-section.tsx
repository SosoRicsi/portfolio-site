import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const INTERESTS = ['Ókor', 'Középkor', 'Görög mitológia']

export function AboutSection() {
	return (
		<section id="rolam" aria-labelledby="rolam-cim" className="relative bg-paper py-24 sm:py-32">
			<div className="mx-auto max-w-7xl px-5 sm:px-8">
				<div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
					<div className="lg:col-span-5">
						<Reveal>
							<figure className="relative">
								<span
									aria-hidden="true"
									className="absolute -left-3 -top-3 hidden h-20 w-20 border-l border-t border-accent/60 sm:block"
								/>
								<div className="relative border border-foreground/10 bg-background p-2.5 shadow-[0_40px_70px_-45px_rgba(35,26,18,0.55)]">
									<Image
										src="/images/jr.jpeg"
										alt="Jarkó Richárd"
										width={1000}
										height={1000}
										sizes="(min-width: 1024px) 40vw, 90vw"
										className="aspect-[4/5] w-full object-cover"
									/>
								</div>
							</figure>
						</Reveal>
					</div>

					<div className="lg:col-span-6 lg:col-start-7">
						<Reveal>
							<SectionLabel>Rólam</SectionLabel>
						</Reveal>

						<Reveal delay={80}>
							<h2
								id="rolam-cim"
								className="mt-5 text-balance font-serif text-[clamp(2.4rem,4.6vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.01em] text-foreground"
							>
								Győri fiatal, akit a <span className="italic text-accent">történelem</span> hívott.
							</h2>
						</Reveal>

						<Reveal delay={140}>
							<div className="mt-7 space-y-5 text-[1.01rem] leading-[1.78] text-muted-foreground">
								<p>
									Győri fiatal, akit már gyerekkora óta érdekel a történelem.
									Különösen a mitológiák, de nem áll messze tőlem az ókor sem, azon belül is a Görög-Római korszak.
								</p>
								<p>
									<span className="text-foreground">
										2026. június 23. és október 31. között
									</span>{' '}
									a győri Rómer Flóris Művészeti és Történeti Múzeum tárlatvezetője voltam. Ez
									idő alatt látogatókat és iskolás csoportokat vezettem, előadásokat tartottam,
									augusztus 20-án pedig szakvezetést is vállaltam.{' '}
									<span className="text-foreground">Jelenleg nem vagyok a múzeum munkatársa.</span>
								</p>
								<p>
									A történelem mellett a webfejlesztés is foglalkoztat: Laravellel, PHP-val,
									MySQL-lel, Redisszel és Next.js-szel dolgozom.
								</p>
							</div>
						</Reveal>

						<Reveal delay={200}>
							<div className="mt-10 border-t border-line pt-7">
								<p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted-foreground">
									Érdeklődési kör
								</p>
								<ul className="mt-3 grid gap-x-8 sm:grid-cols-3">
									{INTERESTS.map((interest) => (
										<li
											key={interest}
											className="flex items-center gap-2.5 border-b border-line/70 py-3 font-serif text-[1.35rem] text-foreground"
										>
											<span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
											{interest}
										</li>
									))}
								</ul>
							</div>
						</Reveal>
					</div>
				</div>
			</div>
		</section>
	)
}
