import { motion } from 'framer-motion'
import { BarChart3, Database, Gauge, Layers3, Search, ShieldCheck, Target, Workflow } from 'lucide-react'
import { siteCopy } from '../../../content/siteCopy'
import Button from '../../ui/Button'
import SectionHeader from '../../ui/SectionHeader'
import { cardReveal, sectionReveal, staggerChildren } from '../../../lib/animations'

const serviceIcons = [Target, Layers3, Search, Database, Gauge, BarChart3, ShieldCheck, Workflow]

export function ServicesHeroSection() {
  return (
    <section className="section-pad pt-28 lg:pt-32">
      <div className="container-panthera">
        <SectionHeader eyebrow={siteCopy.services.hero.eyebrow} title={siteCopy.services.hero.title} subtitle={siteCopy.services.hero.subtitle} />
      </div>
    </section>
  )
}

export function ServicesGridSection() {
  return (
    <section className="section-pad bg-panthera-deep">
      <div className="container-panthera">
        <motion.div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" variants={staggerChildren} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}>
          {siteCopy.services.items.map((item, index) => {
            const Icon = serviceIcons[index]

            return (
              <motion.article key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6" variants={cardReveal}>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/30 text-panthera-green">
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

export function ServicesFitSection() {
  return (
    <section className="section-pad bg-black">
      <div className="container-panthera grid gap-8 lg:grid-cols-2">
        <motion.div className="rounded-[28px] border border-white/10 bg-white/5 p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-panthera-green">Para quién es</p>
          <h2 className="text-2xl font-display tracking-[-0.05em] text-panthera-white sm:text-3xl">{siteCopy.services.fit.title}</h2>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-panthera-ash">
            {siteCopy.services.fit.good.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-panthera-green" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="rounded-[28px] border border-white/10 bg-white/5 p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-panthera-green">No es para</p>
          <ul className="space-y-4 text-sm leading-7 text-panthera-ash">
            {siteCopy.services.fit.bad.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/contacto" trackingLabel="services_fit_cta" trackingPage="services">
              {siteCopy.ctas.primary}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
