import { Reveal } from './Reveal';
import { useI18n } from '../i18n/I18nProvider';

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section className="section section--ink" id="como-funciona" aria-labelledby="how-title">
      <div className="container">
        <header className="section-head section-head--center section-head--light">
          <span className="section-index">04</span>
          <div className="section-head__text">
            <p className="eyebrow">{t.how.eyebrow}</p>
            <h2 id="how-title">{t.how.title}</h2>
            <p className="section-lead">{t.how.lead}</p>
          </div>
        </header>

        <ol className="steps">
          {t.how.steps.map((step, index) => (
            <li className="step" key={step.title}>
              <Reveal delay={index * 90}>
                <span className="step__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="how__foot">
          <a className="btn btn--paper" href="#acceso">
            {t.how.createAccount}
            <span aria-hidden="true">→</span>
          </a>
          <span className="how__scribble" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
