import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const settings = useSettings();
  const closeMenu = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/80 dark:bg-background-dark/80 border-b border-slate-200 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex-shrink-0 flex items-center" onClick={closeMenu}>
            <img src={settings.logo_url || '/weblogo.svg'} alt={settings.site_name || 'D-Lux We Builders'} className="h-16 sm:h-20 w-auto logo-theme" />
          </Link>

          <div className="hidden md:flex items-baseline space-x-8">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive
                    ? 'text-primary bg-primary/10 px-3 py-2 rounded-md text-sm font-bold transition-colors'
                    : 'text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors'
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2"
            >
              Get a Quote
              <span className="material-icons-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className="material-icons-outlined">{open ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden w-full bg-surface-dark/95 border-t border-white/5 px-6 py-4 flex flex-col gap-1">
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className="min-h-[44px] flex items-center text-slate-300 hover:text-white text-base font-medium py-2 -mx-2 px-4 rounded-lg hover:bg-white/5 transition-colors" onClick={closeMenu}>
              {label}
            </Link>
          ))}
          <Link to="/contact" className="min-h-[44px] flex items-center justify-center px-6 py-3 mt-2 bg-primary hover:bg-primary-dark text-white text-base font-semibold rounded-lg w-full" onClick={closeMenu}>
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  );
}
