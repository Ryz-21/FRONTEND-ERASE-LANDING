import { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';

type AmountOption = 'ten' | 'twentyFive' | 'fifty' | 'other';
const amountOptions: AmountOption[] = ['ten', 'twentyFive', 'fifty', 'other'];

export function Support() {
  const { language, t } = useI18n();
  const [amount, setAmount] = useState<AmountOption>('twentyFive');
  const amountLabel = t.support.amounts[amount];

  return (
    <section className="section section--red" id="apoyar" aria-labelledby="support-title">
      <div className="container support">
        <div className="support__copy">
          <span className="section-index section-index--light">07</span>
          <p className="eyebrow eyebrow--light">{t.support.eyebrow}</p>
          <h2 id="support-title">
            {t.support.titleLine}
            <br />
            <em>{t.support.titleAccent}</em>
          </h2>
          <p>{t.support.lead}</p>
          <ul className="support__facts">
            {t.support.facts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="donate-card">
          <p className="donate-card__kicker">{t.support.cardEyebrow}</p>
          {language === 'es' && (
            <>
              <h3>{t.support.chooseAmount}</h3>
              <div className="donate-card__amounts" role="group" aria-label={t.support.amountAria}>
                {amountOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={amount === option ? 'is-selected' : ''}
                    aria-pressed={amount === option}
                    onClick={() => setAmount(option)}
                  >
                    {t.support.amounts[option]}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="donate-card__methods">
            {language === 'es' && (
              <a className="btn btn--ink" href="#donar-yape">
                {t.support.donateYape.replace('{amount}', amountLabel)}
                <span aria-hidden="true">→</span>
              </a>
            )}
            <a className="btn btn--outline" href="#donar-paypal">
              {t.support.paypal}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <p className="donate-card__note">{t.support.note}</p>
        </div>
      </div>
    </section>
  );
}
