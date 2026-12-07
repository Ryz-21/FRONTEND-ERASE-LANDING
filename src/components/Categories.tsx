import { Reveal } from './Reveal';
import { useI18n } from '../i18n/I18nProvider';

export function Categories() {
  const { t } = useI18n();

  return (
    <section className="section section--paper2" id="generos" aria-labelledby="categories-title">
      <div className="container categories">
        <div className="categories__intro">
          <span className="section-index">02</span>
          <p className="eyebrow">{t.categories.eyebrow}</p>
          <h2 id="categories-title">
            {t.categories.titleBefore} <em>{t.categories.titleEmphasis}</em> {t.categories.titleAfter}
          </h2>
          <p className="section-lead">{t.categories.lead}</p>
          <a className="link-arrow" href="#biblioteca">
            {t.categories.followInstinct}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <ol className="category-list">
          {t.categories.items.map((category, index) => (
            <li key={category.name}>
              <Reveal delay={index * 40}>
                <a className="category-row" href="#biblioteca">
                  <span className="category-row__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="category-row__name">{category.name}</span>
                  <span className="category-row__count">{category.count} {t.categories.titlesCount}</span>
                  <span className="category-row__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
