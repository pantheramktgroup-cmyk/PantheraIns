import { motion } from 'framer-motion'
import { mediaAssets, siteCopy } from '../../../content/siteCopy'
import AnimatedTextReveal from '../../ui/AnimatedTextReveal'
import Button from '../../ui/Button'
import MediaCard from '../../ui/MediaCard'
import NoiseOverlay from '../../ui/NoiseOverlay'
import SectionHeader from '../../ui/SectionHeader'
import { cardReveal, sectionReveal, staggerChildren } from '../../../lib/animations'

export function AboutHeroSection() {
  return (
    <section className="section-pad pt-28 lg:pt-32">
      <div className="container-panthera grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <SectionHeader eyebrow={siteCopy.about.hero.eyebrow} title={siteCopy.about.hero.title} subtitle={siteCopy.about.hero.subtitle} />
          <div className="mt-8">
            <Button href="/contacto" trackingLabel="about_hero_cta" trackingPage="about">
              {siteCopy.ctas.primary}
            </Button>
          </div>
        </div>
        <MediaCard src={mediaAssets.foundersImage} alt="Equipo Panthera Group" className="aspect-[4/5]" objectPosition="center top" />
      </div>
    </section>
  )
}

export function AboutStorySection() {
  return (
    <section className="section-pad bg-panthera-deep">
      <div className="container-panthera grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeader eyebrow="Origen" title={siteCopy.about.story.title} />
        <motion.div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-panthera-card p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <NoiseOverlay />
          <AnimatedTextReveal text={siteCopy.about.story.body} className="relative text-base leading-8 text-panthera-ash sm:text-lg" />
        </motion.div>
      </div>
    </section>
  )
}

export function AboutPrinciplesSection() {
  return (
    <section className="section-pad bg-black">
      <div className="container-panthera">
        <SectionHeader eyebrow="Filosofía" title="Principios que sostienen cada decisión." subtitle="La estrategia no es una capa. Es la lógica que ordena el sistema comercial completo." />
        <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4" variants={staggerChildren} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}>
          {siteCopy.about.principles.map((principle) => (
            <motion.article key={principle.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6" variants={cardReveal}>
              <h3 className="mb-3 text-lg font-medium tracking-[-0.04em] text-panthera-white">{principle.title}</h3>
              <p className="text-sm leading-7 text-panthera-ash">{principle.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function AboutTeamSection() {
  return (
    <section className="section-pad bg-panthera-deep">
      <div className="container-panthera grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="space-y-4">
          <SectionHeader eyebrow="Equipo" title={siteCopy.about.team.title} subtitle={siteCopy.about.team.text} />
          <div className="grid gap-4 sm:grid-cols-2">
            <MediaCard src={mediaAssets.founderOne} alt="Fundador Panthera Group" className="aspect-[4/5]" />
            <MediaCard src={mediaAssets.founderTwo} alt="Fundador Panthera Group" className="aspect-[4/5]" />
          </div>
        </div>
        <MediaCard src={mediaAssets.creationHand} alt="Proceso Panthera" className="aspect-[5/6]" objectPosition="center top" />
      </div>
    </section>
  )
}

export function AboutCtaSection() {
  return (
    <section className="section-pad bg-black">
      <div className="container-panthera">
        <motion.div className="rounded-[32px] border border-white/10 bg-panthera-card p-8 text-center sm:p-10 lg:p-14" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl leading-[0.95] tracking-[-0.06em] text-panthera-white sm:text-4xl lg:text-5xl">
            Conocé cómo podríamos estructurar tu sistema comercial.
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href="/contacto" trackingLabel="about_final_cta" trackingPage="about">
              {siteCopy.ctas.primary}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
