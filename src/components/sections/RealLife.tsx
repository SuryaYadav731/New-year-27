import { LIFE } from '../../data/stories'
import { Reveal } from '../ui/Reveal'
import { PlusMark, RevealCard } from '../ui/RevealCard'
import { Section } from '../ui/Section'

export function RealLife() {
  return (
    <Section id="life" level={1} title="BEHIND EVERY SMILE, THERE IS A STORY." intro="These are things people say with a smile. Open a card to read what they may be carrying.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LIFE.map((l, i) => (
          <Reveal key={l.topic} delay={(i % 3) * 0.08}>
            <RevealCard
              className="min-h-[17rem] p-6"
              front={<>
                <span className="font-semibold text-accent">{l.topic}</span>
                <span className="mt-4 block text-[clamp(1.4rem,2.1vw,1.8rem)] font-semibold leading-tight tracking-tight">{l.smile}</span>
                <span className="mt-auto flex justify-end pt-6"><PlusMark /></span>
              </>}
              back={<>
                <span className="font-semibold text-[#a9e8ff]">{l.topic}</span>
                <span className="mt-4 block text-[1.15rem] font-medium leading-relaxed">{l.story}</span>
              </>}
            />
          </Reveal>
        ))}
        <Reveal className="flex min-h-[17rem] items-center rounded-[28px] bg-[linear-gradient(135deg,#0c7fd0,#3a35e0)] p-6 text-white">
          <p className="display text-[clamp(1.3rem,1.9vw,1.65rem)] leading-[1.15]">Never judge someone’s potential by their current situation.</p>
        </Reveal>
      </div>
    </Section>
  )
}
