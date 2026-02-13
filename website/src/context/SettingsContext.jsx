import { createContext, useContext, useState, useEffect } from 'react';
import { getSettings } from '../api/client';

const defaultSettings = {
  logo_url: '/fullfinalllogo.svg',
  site_name: 'D-Lux We Builders',
  contact_phone: '516-790-2544',
  contact_email: 'dluxwebuilder786@gmail.com',
  address: '1503 Bellmore Ave, North Bellmore, NY 11710',
  footer_text: 'Transforming houses into dream homes with precision, quality, and a deluxe touch. Serving North Bellmore and the greater Long Island area.',
};

const SettingsContext = createContext(defaultSettings);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(defaultSettings);
  useEffect(() => {
    getSettings().then((data) => {
      if (data && Object.keys(data).length) setSettings((s) => ({ ...s, ...data }));
    });
  }, []);
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}
