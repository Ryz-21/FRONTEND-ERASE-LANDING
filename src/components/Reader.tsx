import { Reveal } from './Reveal';
import { useI18n } from '../i18n/I18nProvider';

export function Reader() {
  const { t } = useI18n();

  return (
    <section className="section section--paper2" aria-labelledby="reader-title">
      <div className="container reader">
        <Reveal className="reader__mock-wrap">
          <div className="reader-mock" role="img" aria-label={t.reader.mockAria}>
            <div className="reader-mock__bar">
              <span className="reader-mock__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="reader-mock__chapter">{t.reader.chapter}</span>
              <span className="reader-mock__mark" aria-hidden="true">
                ▮
              </span>
            </div>
            <div className="reader-mock__page">
              <h3>{t.reader.pageTitle}</h3>
              <span className="reader-mock__rule" aria-hidden="true" />
              <p>{t.reader.excerpt}</p>
              <div className="reader-mock__progress">
                <span className="reader-mock__track">
                  <span className="reader-mock__fill" />
                </span>
                <span>{t.reader.progress}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="reader__copy">
          <span className="section-index">05</span>
          <p className="eyebrow">{t.reader.eyebrow}</p>
          <h2 id="reader-title">{t.reader.title}</h2>
          <p className="section-lead">{t.reader.lead}</p>

          <ul className="reader__features">
            {t.reader.features.map((feature) => (
              <li key={feature.text}>
                <span className="reader__key" aria-hidden="true">
                  {feature.key}
                </span>
                {feature.text}
              </li>
            ))}
          </ul>

          <a className="btn btn--outline" href="#acceso">
            {t.reader.discover}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
