import { Reveal } from './Reveal';
import { useI18n } from '../i18n/I18nProvider';

export function Benefits() {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="benefits-title">
      <div className="container">
        <header className="section-head section-head--center">
          <span className="section-index">03</span>
          <div className="section-head__text">
            <p className="eyebrow">{t.benefits.eyebrow}</p>
            <h2 id="benefits-title">{t.benefits.title}</h2>
            <p className="section-lead">{t.benefits.lead}</p>
          </div>
        </header>

        <div className="benefits">
          {t.benefits.items.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 80} className="benefits__cell">
              <article>
                <span className="benefits__index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
                <span className="benefits__note">{benefit.note}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
