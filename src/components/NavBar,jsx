import { NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

function PortalLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Portal logo"
      role="img"
    >
      <circle cx="18" cy="18" r="17" stroke="#97CE4C" strokeWidth="2" opacity="0.3" />
      <circle cx="18" cy="18" r="13" stroke="#97CE4C" strokeWidth="2" opacity="0.5" />
      <circle cx="18" cy="18" r="9" stroke="#97CE4C" strokeWidth="2" opacity="0.7" />
      <circle cx="18" cy="18" r="5" fill="#97CE4C" />
      <circle cx="18" cy="18" r="2" fill="#0A0A0F" />
    </svg>
  )
}

export default function Navbar() {
  const { favorites } = useFavorites()

  const linkClass = ({ isActive }) =>
    `font-mono text-sm tracking-widest uppercase transition-colors duration-200 ${
      isActive
        ? 'text-portal-accent'
        : 'text-gray-400 hover:text-white'
    }`

  return (
    <header role="banner" className="sticky top-0 z-50 bg-portal-dark/80 backdrop-blur-md border-b border-portal-border">
      <nav
        role="navigation"
        aria-label="Navegación principal"
        className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between"
      >
        <NavLink to="/" className="flex items-center gap-3 group" aria-label="Inicio">
          <div className="group-hover:scale-110 transition-transform duration-300">
            <PortalLogo />
          </div>
          <span className="font-display text-2xl text-white tracking-widest hidden sm:block">
            EXPLORADOR
          </span>
        </NavLink>

        <ul className="flex items-center gap-6" role="list">
          <li>
            <NavLink to="/" end className={linkClass}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/explorar" className={linkClass}>
              Explorar
            </NavLink>
          </li>
          <li>
            <NavLink to="/favoritos" className={linkClass}>
              <span className="relative">
                Favoritos
                {favorites.length > 0 && (
                  <span
                    aria-label={`${favorites.length} favoritos`}
                    className="absolute -top-2 -right-4 bg-portal-accent text-portal-dark text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {favorites.length}
                  </span>
                )}
              </span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contacto" className={linkClass}>
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}