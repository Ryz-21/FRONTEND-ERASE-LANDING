import { BookCover } from './BookCover';
import { Reveal } from './Reveal';
import { featuredBooks } from '../data/content';
import { useI18n } from '../i18n/I18nProvider';

export function Featured() {
  const { t } = useI18n();

  return (
    <section className="section" id="biblioteca" aria-labelledby="featured-title">
      <div className="container">
        <header className="section-head">
          <span className="section-index">01</span>
          <div className="section-head__text">
            <p className="eyebrow">{t.featured.eyebrow}</p>
            <h2 id="featured-title">{t.featured.title}</h2>
            <p className="section-lead">{t.featured.lead}</p>
          </div>
          <a className="link-arrow section-head__link" href="#generos">
            {t.featured.seeAll}
            <span aria-hidden="true">→</span>
          </a>
        </header>

        <div className="featured-grid">
          {featuredBooks.map((book, index) => (
            <Reveal key={book.title} delay={index * 70}>
              <article className="book-card">
                <div className="book-card__stage">
                  <BookCover title={book.title} author={book.author} tone={book.tone} />
                </div>
                <div className="book-card__meta">
            <p className="book-card__genre">{t.featured.genres[index]}</p>
                  <h3 className="book-card__title">{book.title}</h3>
                  <div className="book-card__row">
                    <span>{book.author}</span>
                    <span className="book-card__cta" aria-hidden="true">
                      {t.featured.read} →
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="shelf-line" aria-hidden="true" />
      </div>
    </section>
  );
}
