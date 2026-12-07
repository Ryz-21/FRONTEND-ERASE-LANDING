import { LANGUAGES } from '../i18n';
import { useI18n } from '../i18n/I18nProvider';

export function LanguageSwitcher() {
  const { language, transitionPhase, changeLanguage, t } = useI18n();
  const currentIndex = LANGUAGES.indexOf(language);
  const nextLanguage = LANGUAGES[(currentIndex + 1) % LANGUAGES.length];

  return (
    <button
      className="language-switch"
      type="button"
      aria-label={`${t.language.switchTo} ${t.language.names[nextLanguage]}`}
      title={`${t.language.switchTo} ${t.language.names[nextLanguage]}`}
      disabled={transitionPhase !== 'idle'}
      onClick={() => changeLanguage(nextLanguage)}
    >
      {language.toUpperCase()}
    </button>
  );
}
