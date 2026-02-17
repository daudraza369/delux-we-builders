import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';

const exploreLinks = [
  { to: '/gallery', label: 'Kitchens' },
  { to: '/gallery', label: 'Bathrooms' },
  { to: '/gallery', label: 'Exteriors' },
  { to: '/gallery', label: 'Custom Carpentry' },
];

export function Footer() {
  const settings = useSettings();
  return (
    <footer className="bg-background-dark border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 min-w-0">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 inline-block">
              <img src={settings.logo_url || '/fullfinalllogo.svg'} alt={settings.site_name || 'D-Lux We Builders'} className="h-20 sm:h-24 w-auto" />
            </Link>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              {settings.footer_text || 'Transforming houses into dream homes with precision, quality, and a deluxe touch. Serving North Bellmore and the greater Long Island area.'}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {exploreLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-primary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="material-icons-outlined text-base">phone</span>
                <a href={`tel:${(settings.contact_phone || '').replace(/\D/g, '')}`} className="hover:text-primary">{settings.contact_phone || '516-790-2544'}</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-icons-outlined text-base">email</span>
                <a href={`mailto:${settings.contact_email || 'dluxwebuilder786@gmail.com'}`} className="hover:text-primary">
                  {settings.contact_email || 'dluxwebuilder786@gmail.com'}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-icons-outlined text-base">place</span>
                <span>{settings.address || '1503 Bellmore Ave, North Bellmore, NY 11710'}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} D-Lux We Builders. All rights reserved. Website by{' '}
            <a
              href="https://activedigitalsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Active Digital Solution
            </a>
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
