import { useI18n } from '../i18n/I18nProvider';

export function Footer() {
  const { language, t } = useI18n();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand brand--footer" href="#top">
              Érase<span className="brand__dot">.</span>
            </a>
            <p>{t.footer.description}</p>
            <div className="footer__social" aria-label={t.footer.socialAria}>
              {['Instagram', 'YouTube', 'Spotify'].map((network) => (
                <a key={network} href="#top">
                  {network}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          {t.footer.columns.map((column) => (
            <nav className="footer__col" key={column.title} aria-label={column.title}>
              <p>{column.title}</p>
              {column.links.map((link) => (
                <a key={link} href="#top">
                  {link}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="footer__legal">
          <span>{t.footer.legal}</span>
          <div>
            <a href="#top">{t.footer.privacy}</a>
            <a href="#top">{t.footer.cookies}</a>
            <a href="#top">{t.footer.terms}</a>
          </div>
          <span>
            {t.language.names[language]} · {language.toUpperCase()}
          </span>
        </div>
      </div>
    </footer>
  );
}
