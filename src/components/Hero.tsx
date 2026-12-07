import { useEffect, useState } from 'react';
import { BookCover } from './BookCover';
import { shelfBooks } from '../data/content';
import { statsService } from '../services/stats.service';
import { useI18n } from '../i18n/I18nProvider';

interface HeroStats {
  titles: number | null;
  readers: number | null;
  languages: number | null;
}

export function Hero() {
  const { language, t } = useI18n();
  const [stats, setStats] = useState<HeroStats>({ titles: null, readers: null, languages: null });

  useEffect(() => {
    let active = true;

    void Promise.allSettled([statsService.library(), statsService.community()]).then(
      ([library, community]) => {
        if (!active) return;
        setStats({
          titles: library.status === 'fulfilled' ? library.value.titles : null,
          languages: library.status === 'fulfilled' ? library.value.languages : null,
          readers: community.status === 'fulfilled' ? community.value.readers : null,
        });
      },
    );

    return () => {
      active = false;
    };
  }, []);

  const number = (value: number | null) =>
    value === null
      ? '—'
      : new Intl.NumberFormat(language === 'es' ? 'es-PE' : language === 'en' ? 'en-US' : 'ru-RU').format(value);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          {t.hero.eyebrow}
        </p>

        <h1 id="hero-title" className="hero__title">
          {t.hero.titleLine}
          <br />
          <em>{t.hero.titleAccent}</em>
        </h1>

        <p className="hero__lead">{t.hero.lead}</p>

        <div className="hero__actions">
          <a className="btn btn--red" href="#biblioteca">
            {t.hero.explore}
            <span aria-hidden="true">→</span>
          </a>
          <a className="link-arrow" href="#como-funciona">
            {t.hero.how}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <dl className="hero__stats" aria-label={t.hero.statsAria}>
          <div>
            <dt>{t.hero.titles}</dt>
            <dd>{number(stats.titles)}</dd>
          </div>
          <div>
            <dt>{t.hero.readers}</dt>
            <dd>{number(stats.readers)}</dd>
          </div>
          <div>
            <dt>{t.hero.languages}</dt>
            <dd>{number(stats.languages)}</dd>
          </div>
        </dl>

        <p className="hero__note">
          {t.hero.projectNote} <a href="#apoyar">{t.hero.donateLink}</a>
        </p>
      </div>

      <div className="hero__showcase" aria-label={t.hero.showcaseAria}>
        <div className="hero__stack">
          {shelfBooks.map((book, index) => (
            <BookCover
              key={book.title}
              title={book.title}
              author={book.author}
              tone={book.tone}
              className={`hero__book hero__book--${index + 1}`}
            />
          ))}
        </div>

        <div className="hero__caption">
          <span>{t.hero.latest}</span>
          <span className="hero__caption-line" aria-hidden="true" />
          <span>{t.hero.volume}</span>
        </div>

        <div className="stamp" aria-hidden="true">
          <span>{t.hero.stamp}</span>
          <strong>Érase</strong>
          <span>{t.hero.year}</span>
        </div>
      </div>
    </section>
  );
}
