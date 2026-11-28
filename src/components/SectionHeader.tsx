import React from 'react';
import { Home } from 'lucide-react';
import { Lang } from '../data/projects';
import { COPY } from '../data/i18n';
import { MascotLogoMark } from './BoyCoyArt';

interface SectionHeaderProps {
  activeSection: 'home' | 'projects' | 'about' | 'contact';
  lang: Lang;
  onToggleLang: () => void;
  variant?: 'light' | 'dark';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  activeSection,
  lang,
  onToggleLang,
  variant = 'dark',
}) => {
  const t = COPY[lang].nav;

  return (
    <header className={`section-header section-header--${variant}`}>
      <div className="header-inner">
        <a href="#home" className="brand-link" aria-label="dropt1m home">
          <MascotLogoMark size={38} />
          <span className="brand-wordmark">
            dropt1m<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="section-nav" aria-label="Primary navigation">
          <a
            href="#home"
            className={`nav-home-btn ${activeSection === 'home' ? 'is-active' : ''}`}
            aria-label="Home"
            title="Home"
          >
            <Home size={16} strokeWidth={2.3} />
          </a>

          <a
            href="#projects"
            className={`nav-pill-link ${activeSection === 'projects' ? 'is-active' : ''}`}
          >
            {t.projects}
          </a>

          <a
            href="#about"
            className={`nav-pill-link ${activeSection === 'about' ? 'is-active' : ''}`}
          >
            {t.about}
          </a>

          <a
            href="#contact"
            className={`nav-pill-link ${activeSection === 'contact' ? 'is-active' : ''}`}
          >
            {t.contact}
          </a>

          <button
            type="button"
            className="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label="Switch language"
          >
            <span className={lang === 'ru' ? 'is-current' : ''}>RU</span>
            <span className="lang-sep">/</span>
            <span className={lang === 'en' ? 'is-current' : ''}>EN</span>
          </button>
        </nav>
      </div>
      <div className="header-rule" />
    </header>
  );
};
