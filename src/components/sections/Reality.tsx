import { REALITIES } from '../../data/realities'
import { RealityArt } from '../RealityArt'
import { Reveal } from '../ui/Reveal'
import { PlusMark, RevealCard } from '../ui/RevealCard'
import { Section } from '../ui/Section'

const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5']

export function Reality() {
  return (
    <Section id="it-reality" title="The reality of the IT industry" intro="Six things people in technology talk about quietly. Open a card to read what is underneath." className="bg-bg2">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
        {REALITIES.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 0.1} className={SPANS[i]}>
            <RevealCard
              front={<>
                <RealityArt name={item.art} />
                <span className="mt-auto flex items-end justify-between gap-4 pt-8">
                  <span className="min-w-0">
                    <span className="display block text-[clamp(1.35rem,2.3vw,1.9rem)]">{item.title}</span>
                    <span className="mt-3 block max-w-[44ch] text-muted">{item.teaser}</span>
                  </span>
                  <PlusMark />
                </span>
              </>}
              back={<>
                <span className="display block text-[clamp(1.35rem,2.3vw,1.9rem)] leading-[1.1]">{item.headline}</span>
                <span className="my-5 block max-w-[58ch] text-[1.05rem] leading-relaxed">{item.message}</span>
              </>}
              footer={item.carry}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
