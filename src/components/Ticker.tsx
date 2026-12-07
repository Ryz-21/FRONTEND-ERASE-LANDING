import { useI18n } from '../i18n/I18nProvider';

export function Ticker() {
  const { t } = useI18n();
  const items = t.ticker.items;
  const row = [...items, ...items, ...items];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {row.map((item, index) => (
              <span key={`${copy}-${index}`}>
                {item}
                <span className="ticker__sep">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
