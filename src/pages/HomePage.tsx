import { Creator } from '../components/Creator'
import { Dreams } from '../components/sections/Dreams'
import { Hero } from '../components/sections/Hero'
import { Thoughts } from '../components/sections/Thoughts'
import { Together } from '../components/sections/Together'
import { VillageCity } from '../components/sections/VillageCity'

export function HomePage() {
  return (
    <>
      <Hero />
      <Dreams />
      <VillageCity />
      <Thoughts />
      <Together />
      <Creator />
    </>
  )
}
