import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { siteCopy } from '../../../content/siteCopy'
import Button from '../../ui/Button'
import SectionHeader from '../../ui/SectionHeader'
import { sectionReveal, staggerChildren, cardReveal } from '../../../lib/animations'
import { cn } from '../../../lib/utils'

type FormState = {
  name: string
  email: string
  whatsapp: string
  site: string
  message: string
}

const initialState: FormState = {
  name: '',
  email: '',
  whatsapp: '',
  site: '',
  message: '',
}

export function ContactHeroSection() {
  return (
    <section className="section-pad pt-28 lg:pt-32">
      <div className="container-panthera text-center">
        <SectionHeader align="center" eyebrow={siteCopy.contact.hero.eyebrow} title={siteCopy.contact.hero.title} subtitle={siteCopy.contact.hero.subtitle} />
      </div>
    </section>
  )
}

export function ContactFormSection() {
  const [form, setForm] = useState<FormState>(initialState)
  const [feedback, setFeedback] = useState<string | null>(null)
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL as string | undefined

  const summary = useMemo(() => {
    return [
      `Nombre: ${form.name}`,
      `Email: ${form.email}`,
      `WhatsApp: ${form.whatsapp}`,
      `Sitio: ${form.site}`,
      `Mensaje: ${form.message}`,
    ].join('\n')
  }, [form])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (contactEmail) {
      const subject = encodeURIComponent('Solicitud de diagnóstico Panthera Group')
      const body = encodeURIComponent(summary)
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
      return
    }

    await navigator.clipboard.writeText(summary)
    setFeedback('Resumen copiado al portapapeles. Define VITE_CONTACT_EMAIL para enviar por correo.')
  }

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  return (
    <section className="section-pad bg-panthera-deep">
      <div className="container-panthera grid gap-8 lg:grid-cols-[1fr_0.95fr]">
        <motion.form className="rounded-[28px] border border-white/10 bg-white/5 p-6 sm:p-8" onSubmit={handleSubmit} variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-panthera-green">{siteCopy.contact.form.title}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['name', 'Nombre'],
              ['email', 'Email'],
              ['whatsapp', 'WhatsApp'],
              ['site', 'Sitio o Instagram'],
            ].map(([field, label]) => (
              <label key={field} className="grid gap-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-panthera-white/50">{label}</span>
                <input
                  className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-panthera-white placeholder:text-white/25 focus:border-panthera-green/40"
                  value={form[field as keyof FormState]}
                  onChange={(event) => updateField(field as keyof FormState, event.target.value)}
                  placeholder={label}
                />
              </label>
            ))}
          </div>
          <label className="mt-4 grid gap-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-panthera-white/50">Mensaje</span>
            <textarea
              className="min-h-[160px] rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-panthera-white placeholder:text-white/25 focus:border-panthera-green/40"
              value={form.message}
              onChange={(event) => updateField('message', event.target.value)}
              placeholder="Contanos tu contexto y qué querés resolver."
            />
          </label>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button type="submit" trackingLabel="contact_form_submit" trackingPage="contact">
              {siteCopy.contact.form.cta}
            </Button>
            <span className="text-xs leading-6 text-panthera-white/45">{siteCopy.contact.form.note}</span>
          </div>
          {feedback ? <p className="mt-4 text-sm text-panthera-green">{feedback}</p> : null}
        </motion.form>

        <div className="grid gap-4">
          <motion.div className="rounded-[28px] border border-white/10 bg-white/5 p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
            <SectionHeader eyebrow="FAQ" title="Preguntas frecuentes" subtitle="Una lectura rápida del proceso y del tipo de negocio para el que Panthera suele encajar mejor." />
            <div className="mt-8 space-y-4">
              {siteCopy.contact.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-white/10 bg-black/25 p-5">
                  <h3 className="text-sm font-medium tracking-[-0.02em] text-panthera-white">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-panthera-ash">{faq.answer}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="rounded-[28px] border border-white/10 bg-white/5 p-6 sm:p-8" variants={sectionReveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-panthera-green">Siguiente paso</p>
            <h3 className="mt-3 text-2xl font-display tracking-[-0.05em] text-panthera-white">Hablemos con contexto.</h3>
            <p className="mt-4 text-sm leading-7 text-panthera-ash">
              Contanos en qué etapa está tu negocio y evaluamos si Panthera puede ayudarte a construir un sistema comercial más predecible.
            </p>
            <div className="mt-6">
              <Button href="/servicios" variant="secondary" trackingLabel="contact_services_cta" trackingPage="contact">
                Ver servicios
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
