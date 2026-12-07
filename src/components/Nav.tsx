import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Nav() {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const links = [
    { label: t.nav.library, href: '#biblioteca' },
    { label: t.nav.genres, href: '#generos' },
    { label: t.nav.how, href: '#como-funciona' },
    { label: t.nav.support, href: '#apoyar' },
  ];

  return (
    <header className="site-head" id="top">
      <div className="announce">
        <span>{t.nav.announce}</span>
        <span className="announce__dot" aria-hidden="true" />
        <a href="#apoyar">{t.nav.donations}</a>
      </div>

      <nav className="nav" aria-label={t.nav.aria}>
        <a className="brand" href="#top" aria-label={t.nav.brandHome}>
          Érase<span className="brand__dot">.</span>
        </a>

        <div className="nav__links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav__actions">
          <LanguageSwitcher />
          <Link className="nav__login" to="/login">
            {t.nav.login}
          </Link>
          <Link className="btn btn--red btn--sm" to="/registro">
            {t.nav.signup}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <button
          className="nav__burger"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div id="mobile-menu" className={`nav__mobile ${open ? 'is-open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
            <span aria-hidden="true">→</span>
          </a>
        ))}
        <Link to="/registro" onClick={() => setOpen(false)}>
          {t.nav.signup}
          <span aria-hidden="true">→</span>
        </Link>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
