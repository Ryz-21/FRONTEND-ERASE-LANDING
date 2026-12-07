import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

interface AuthLayoutProps {
  kicker: string;
  title: ReactNode;
  lead: string;
  asideQuote: string;
  asideCaption: string;
  children: ReactNode;
}

export function AuthLayout({
  kicker,
  title,
  lead,
  asideQuote,
  asideCaption,
  children,
}: AuthLayoutProps) {
  const { t } = useI18n();

  return (
    <main className="auth">
      <section className="auth__panel">
        <div className="auth__inner">
          <header className="auth__head">
            <Link className="brand" to="/" aria-label={t.auth.brandHome}>
              Érase<span className="brand__dot">.</span>
            </Link>
            <div className="auth__head-actions">
              <LanguageSwitcher />
              <Link className="auth__back" to="/">
                <span aria-hidden="true">←</span> {t.auth.backToLibrary}
              </Link>
            </div>
          </header>

          <div className="auth__intro">
            <p className="eyebrow">{kicker}</p>
            <h1>{title}</h1>
            <p className="auth__lead">{lead}</p>
          </div>

          {children}
        </div>
      </section>

      <aside className="auth__aside" aria-hidden="true">
        <span className="auth__aside-mark">É</span>
        <figure>
          <blockquote>“{asideQuote}”</blockquote>
          <figcaption>{asideCaption}</figcaption>
        </figure>
      </aside>
    </main>
  );
}
