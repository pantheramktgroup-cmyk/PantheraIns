import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { siteCopy, mediaAssets } from '../../content/siteCopy'
import Button from '../ui/Button'
import { cn } from '../../lib/utils'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all duration-300',
        isScrolled ? 'border-white/10 bg-black/75 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="container-panthera flex h-20 items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-3">
          <img src={mediaAssets.pantheraMark} alt="Panthera Group" className="h-8 w-8 rounded-full object-cover" />
          <div className="flex flex-col leading-none">
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-panthera-green">Panthera Group</span>
            <span className="text-[11px] text-panthera-ash">Sistemas comerciales</span>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-8 lg:flex">
          {siteCopy.nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'text-[12px] uppercase tracking-[0.2em] transition-colors duration-200 hover:text-panthera-white',
                  isActive ? 'text-panthera-white' : 'text-panthera-white/55',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contacto" variant="primary" trackingLabel="agendar_diagnostico_nav" trackingPage={location.pathname}>
            {siteCopy.ctas.primary}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="border-t border-white/10 bg-black/95 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container-panthera flex flex-col gap-6 py-6">
              <div className="grid gap-4">
                {siteCopy.nav.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        'rounded-2xl border border-white/10 px-4 py-4 text-sm uppercase tracking-[0.18em] transition-colors',
                        isActive ? 'bg-white/8 text-white' : 'text-white/70',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <Button href="/contacto" variant="primary" className="w-full" trackingLabel="agendar_diagnostico_mobile" trackingPage={location.pathname}>
                {siteCopy.ctas.primary}
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}