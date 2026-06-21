import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import AnimatedTextReveal from './AnimatedTextReveal'

type SectionHeaderProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left', className }: SectionHeaderProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <motion.p
          className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-panthera-green"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <AnimatedTextReveal
        text={title}
        className={cn(
          'text-balance font-display text-3xl font-medium leading-[0.96] tracking-[-0.06em] text-panthera-white sm:text-4xl lg:text-6xl',
          align === 'center' && 'mx-auto',
        )}
        align={align === 'center' ? 'center' : 'left'}
        delay={0.05}
      />
      {subtitle ? (
        <motion.p
          className={cn('mt-5 max-w-2xl text-sm leading-7 text-panthera-ash sm:text-base', align === 'center' && 'mx-auto')}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  )
}