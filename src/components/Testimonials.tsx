import { Reveal } from './Reveal';
import { useI18n } from '../i18n/I18nProvider';

export function Testimonials() {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <header className="section-head section-head--center">
          <span className="section-index">06</span>
          <div className="section-head__text">
            <p className="eyebrow">{t.testimonials.eyebrow}</p>
            <h2 id="testimonials-title">{t.testimonials.title}</h2>
            <p className="section-lead">{t.testimonials.lead}</p>
          </div>
        </header>

        <div className="quotes">
          {t.testimonials.items.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 80}>
              <figure className="quote">
                <span className="quote__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.detail}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
