import { motion } from 'framer-motion'
import { BarChart3, Database, Gauge, Layers3, Search, ShieldCheck, Target, Workflow } from 'lucide-react'
import { mediaAssets, siteCopy } from '../../../content/siteCopy'
import AnimatedWords from '../../ui/AnimatedWords'
import AnimatedTextReveal from '../../ui/AnimatedTextReveal'
import Button from '../../ui/Button'
import MediaCard from '../../ui/MediaCard'
import NoiseOverlay from '../../ui/NoiseOverlay'
import SectionHeader from '../../ui/SectionHeader'
import { cardReveal, sectionReveal, staggerChildren } from '../../../lib/animations'
import { cn } from '../../../lib/utils'

const serviceIcons = [Target, Layers3, Database, BarChart3]

export function HomeHeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-24">
      <div className="absolute inset-0">
        <MediaCard src={mediaAssets.heroVideo} type="video" className="h-full min-h-[100svh] rounded-none border-0" objectPosition="center center" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(227,247,141,0.18),transparent_30%)]" />
      <NoiseOverlay />

      <div className="container-panthera relative flex min-h-[calc(100svh-6rem)] items-end pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-5xl">
          <motion.p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-panthera-green" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>
            {siteCopy.home.hero.eyebrow}
          </motion.p>

          <h1 className="max-w-4xl text-balance font-display text-5xl font-medium leading-[0.9] tracking-[-0.07em] text-panthera-white sm:text-6xl md:text-7xl lg:text-[7rem]">
            <AnimatedWords text={siteCopy.home.hero.title} className="block" />
          </h1>

          <motion.p className="mt-6 max-w-2xl text-sm leading-7 text-panthera-ash sm:text-base" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}>
            {siteCopy.home.hero.subtitle}
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}>
            <Button href="/contacto" trackingLabel="hero_primary_cta" trackingPage="home">
              {siteCopy.ctas.primary}
            </Button>
            <Button href="/servicios" variant="secondary" trackingLabel="hero_secondary_cta" trackingPage="home">
              {siteCopy.ctas.secondary}
            </Button>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-2">
            {siteCopy.home.hero.badges.map((badge) => (
              <span key={badge} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-panthera-white/70">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeManifestoSection() {
  return (
    <section className="section-pad relative bg-panthera-deep">
      <div className="container-panthera grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <SectionHeader eyebrow={siteCopy.home.manifesto.eyebrow} title={siteCopy.home.manifesto.title} />
        <motion.div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-panthera-card p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-panthera-green/5" />
          <NoiseOverlay />
          <AnimatedTextReveal text={siteCopy.home.manifesto.body} className="relative max-w-2xl text-base leading-8 text-panthera-ash sm:text-lg" delay={0.08} />
        </motion.div>
      </div>
    </section>
  )
}

export function HomeServicesPreviewSection() {
  return (
    <section className="section-pad bg-black">
      <div className="container-panthera">
        <SectionHeader eyebrow={siteCopy.home.servicesPreview.eyebrow} title={siteCopy.home.servicesPreview.title} subtitle="Arquitectura, captación, operación y optimización alineadas a la misma estrategia." />
        <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4" variants={staggerChildren} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}>
          {siteCopy.home.servicesPreview.items.map((item, index) => {
            const Icon = serviceIcons[index]

            return (
              <motion.article key={item.title} className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-panthera-green/40 hover:bg-white/[0.07]" variants={cardReveal}>
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/35 text-panthera-green transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 text-lg font-medium tracking-[-0.04em] text-panthera-white">{item.title}</h3>
                <p className="text-sm leading-7 text-panthera-ash">{item.text}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export function HomeApexSection() {
  return (
    <section className="section-pad relative overflow-hidden bg-panthera-deep">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-panthera-green/40 to-transparent" />
      <div className="container-panthera">
        <SectionHeader eyebrow={siteCopy.home.apex.eyebrow} title={siteCopy.home.apex.title} subtitle="Un sistema ordenado en fases para que la estrategia no dependa de improvisación ni esfuerzo manual continuo." />
        <motion.div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4" variants={staggerChildren} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}>
          {siteCopy.home.apex.phases.map((phase) => (
            <motion.article key={phase.number} className="rounded-[24px] border border-white/10 bg-white/5 p-5" variants={cardReveal}>
              <div className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-panthera-green">{phase.number}</div>
              <h3 className="mb-3 text-lg font-medium tracking-[-0.04em] text-panthera-white">{phase.title}</h3>
              <p className="text-sm leading-7 text-panthera-ash">{phase.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function HomeFinalCtaSection() {
  return (
    <section className="section-pad bg-black">
      <div className="container-panthera">
        <motion.div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-panthera-card px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(227,247,141,0.12),transparent_35%)]" />
          <NoiseOverlay />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-balance font-display text-3xl leading-[0.95] tracking-[-0.06em] text-panthera-white sm:text-4xl lg:text-6xl">
              {siteCopy.home.finalCta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-panthera-ash sm:text-base">{siteCopy.home.finalCta.text}</p>
            <div className="mt-8 flex justify-center">
              <Button href="/contacto" trackingLabel="home_final_cta" trackingPage="home">
                {siteCopy.home.finalCta.cta}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
