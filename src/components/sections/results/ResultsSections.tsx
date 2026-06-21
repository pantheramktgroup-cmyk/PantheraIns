import { motion } from 'framer-motion'
import { mediaAssets, siteCopy } from '../../../content/siteCopy'
import MediaCard from '../../ui/MediaCard'
import SectionHeader from '../../ui/SectionHeader'
import { cardReveal, sectionReveal, staggerChildren } from '../../../lib/animations'

export function ResultsHeroSection() {
  return (
    <section className="section-pad pt-28 lg:pt-32">
      <div className="container-panthera">
        <SectionHeader eyebrow={siteCopy.results.hero.eyebrow} title={siteCopy.results.hero.title} subtitle={siteCopy.results.hero.subtitle} />
      </div>
    </section>
  )
}

export function ResultsGridSection() {
  return (
    <section className="section-pad bg-panthera-deep">
      <div className="container-panthera">
        <motion.div className="grid gap-4 lg:grid-cols-3" variants={staggerChildren} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}>
          {siteCopy.results.cases.map((item, index) => (
            <motion.article key={item.name} className="rounded-[28px] border border-white/10 bg-white/5 p-6" variants={cardReveal}>
              {index === 0 ? (
                <MediaCard src={mediaAssets.strategyRoom} alt={item.name} className="mb-5 aspect-[4/3]" objectPosition="center center" />
              ) : null}
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-panthera-green">Caso / placeholder</p>
              <h3 className="mt-3 text-xl font-medium tracking-[-0.04em] text-panthera-white">{item.name}</h3>
              <p className="mt-1 text-sm uppercase tracking-[0.18em] text-panthera-white/45">{item.role}</p>
              <p className="mt-4 text-sm leading-7 text-panthera-ash">{item.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function ResultsNoteSection() {
  return (
    <section className="section-pad bg-black">
      <div className="container-panthera">
        <motion.div className="rounded-[28px] border border-white/10 bg-panthera-card p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <p className="text-sm leading-7 text-panthera-ash">{siteCopy.results.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
