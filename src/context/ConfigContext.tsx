import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_CONFIG,
  type SiteConfig,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatPhoneDisplay,
} from '../config/siteConfig';

const STORAGE_KEY = 'abi_cars_demo_config_v3';

interface ConfigContextValue {
  config: SiteConfig;
  updateConfig: (partial: Partial<SiteConfig>) => void;
  updateFareRates: (partial: Partial<SiteConfig['fareRates']>) => void;
  resetConfig: () => void;
  isCustomized: boolean;
  // Derived helpers ready to drop into any component
  phoneDisplay: string;
  telHref: string;
  whatsAppHref: (message: string) => string;
  mailtoHref: (subject: string, body: string) => string;
  isSettingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
}

const ConfigContext = createContext<ConfigContextValue | null>(null);

function loadSavedConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    const savedDigits = (parsed.phoneDigits || '').replace(/\D/g, '');
    const safePhoneDigits =
      savedDigits.length >= 10
        ? savedDigits
        : DEFAULT_SITE_CONFIG.phoneDigits;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      phoneDigits: safePhoneDigits,
      fareRates: {
        ...DEFAULT_SITE_CONFIG.fareRates,
        ...(parsed.fareRates || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [config, setConfig] = useState<SiteConfig>(() => loadSavedConfig());
  const [isSettingsOpen, setSettingsOpen] = useState(false);

  const isCustomized =
    JSON.stringify(config) !== JSON.stringify(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    document.title = `${config.brandName} ${config.brandHighlight} — ${config.tagline}`;
  }, [config.brandName, config.brandHighlight, config.tagline]);

  const updateConfig = (partial: Partial<SiteConfig>) => {
    setConfig((prev) => ({
      ...prev,
      ...partial,
      fareRates: partial.fareRates
        ? { ...prev.fareRates, ...partial.fareRates }
        : prev.fareRates,
    }));
  };

  const updateFareRates = (partial: Partial<SiteConfig['fareRates']>) => {
    setConfig((prev) => ({
      ...prev,
      fareRates: {
        ...prev.fareRates,
        ...partial,
      },
    }));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const value: ConfigContextValue = {
    config,
    updateConfig,
    updateFareRates,
    resetConfig,
    isCustomized,
    phoneDisplay: formatPhoneDisplay(config.phoneDigits),
    telHref: buildTelHref(config.countryCode, config.phoneDigits),
    whatsAppHref: (msg: string) =>
      buildWhatsAppHref(config.countryCode, config.phoneDigits, msg),
    mailtoHref: (subject: string, body: string) =>
      buildMailtoHref(config.email, subject, body),
    isSettingsOpen,
    setSettingsOpen,
  };

  return (
    <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
  );
};

export function useSiteConfig(): ConfigContextValue {
  const ctx = useContext(ConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used inside ConfigProvider');
  }
  return ctx;
}
