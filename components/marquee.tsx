const TOPICS = [
	'Ókor',
	'Középkor',
	'Mitológiák',
	'Tárlatvezetés',
	'Előadások',
	'Laravel',
	'PHP',
	'MySQL',
	'Redis',
	'Next.js',
]

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
	return (
		<div aria-hidden={hidden || undefined} className="flex items-center gap-10 pr-10">
			{TOPICS.map((topic) => (
				<span key={topic} className="flex items-center gap-10">
					<span className="whitespace-nowrap font-serif text-[1.55rem] italic leading-none text-surface-dark-foreground">
						{topic}
					</span>
					<span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-accent-soft" />
				</span>
			))}
		</div>
	)
}

export function TopicMarquee() {
	return (
		<section
			aria-label="Témák és technológiák"
			className="marquee overflow-hidden border-y border-foreground/10 bg-surface-dark py-5"
		>
			<div className="marquee-track">
				<MarqueeGroup />
				<MarqueeGroup hidden />
			</div>
		</section>
	)
}
