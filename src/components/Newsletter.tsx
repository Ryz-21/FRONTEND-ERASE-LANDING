import { useState, type FormEvent } from 'react';
import { useI18n } from '../i18n/I18nProvider';

export function Newsletter() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email || !accepted) return;
    setSent(true);
    setEmail('');
    setAccepted(false);
  }

  return (
    <section className="section newsletter" id="acceso" aria-labelledby="newsletter-title">
      <div className="container">
        <div className="newsletter__card">
          <div className="newsletter__copy">
            <p className="eyebrow">{t.newsletter.eyebrow}</p>
            <h2 id="newsletter-title">
              {t.newsletter.titleLine}
              <br />
              <em>{t.newsletter.titleAccent}</em>
            </h2>
            <p>{t.newsletter.lead}</p>
          </div>

          <form className="newsletter__form" onSubmit={handleSubmit}>
            {sent ? (
                <p className="newsletter__sent" role="status">{t.newsletter.sent}</p>
              ) : (
                <>
                  <label className="field">
                  <span>{t.newsletter.email}</span>
                  <div className="field__row">
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={t.newsletter.emailPlaceholder}
                      autoComplete="email"
                      required
                    />
                    <button className="btn btn--red btn--sm" type="submit" disabled={!accepted}>
                      {t.newsletter.submit}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </label>

                <label className="check">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                  />
                  <span>
                    {t.newsletter.accept}
                  </span>
                </label>
              </>
            )}

            <p className="newsletter__note">
              {t.newsletter.note}
            </p>
          </form>
        </div>

        <div className="recommend">
          <div>
            <p className="eyebrow">{t.newsletter.recommendEyebrow}</p>
            <h3>{t.newsletter.recommendTitle}</h3>
          </div>
          <a className="link-arrow" href="#biblioteca">
            {t.newsletter.recommendAction}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
