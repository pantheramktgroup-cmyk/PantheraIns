import { NavLink } from 'react-router-dom'
import { siteCopy, mediaAssets } from '../../content/siteCopy'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container-panthera grid gap-10 py-14 lg:grid-cols-[1.1fr_1fr_auto] lg:items-start">
        <div className="max-w-sm">
          <div className="mb-4 flex items-center gap-3">
            <img src={mediaAssets.pantheraMark} alt="Panthera Group" className="h-9 w-9 rounded-full object-cover" />
            <div className="text-sm font-medium uppercase tracking-[0.24em] text-panthera-white">Panthera Group</div>
          </div>
          <p className="text-sm leading-7 text-panthera-ash">{siteCopy.footer.text}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {siteCopy.nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className="text-[12px] uppercase tracking-[0.18em] text-panthera-white/55 transition-colors hover:text-panthera-white"
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="text-[11px] uppercase tracking-[0.22em] text-panthera-white/35">© Panthera Group</div>
      </div>
    </footer>
  )
}