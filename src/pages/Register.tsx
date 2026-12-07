import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { authService } from '../services/auth.service';
import { useI18n } from '../i18n/I18nProvider';
import { angularAppUrl } from '../services/app-redirect.service';

export function Register() {
  const { language, t } = useI18n();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password || !confirm) {
      setNotice(t.auth.register.validation);
      return;
    }
    if (password !== confirm) {
      setNotice(t.auth.register.passwordMismatch);
      return;
    }
    if (!terms) {
      setNotice(t.auth.register.termsRequired);
      return;
    }

    setLoading(true);
    setNotice('');
    try {
      await authService.register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      const destination = angularAppUrl(language);
      if (!destination) {
        setNotice(t.auth.register.redirectUnavailable);
        return;
      }
      window.location.assign(destination);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : t.auth.register.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      kicker={t.auth.register.kicker}
      title={
        <>
          {t.auth.register.titleLine}
          <br />
          <em>{t.auth.register.titleAccent}</em>
        </>
      }
      lead={t.auth.register.lead}
      asideQuote={t.auth.register.quote}
      asideCaption={t.auth.register.caption}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-field">
            <span>{t.auth.register.name}</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
              placeholder={t.auth.register.namePlaceholder}
            autoComplete="name"
            required
          />
        </label>

        <label className="auth-field">
            <span>{t.auth.register.email}</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
              placeholder={t.auth.register.emailPlaceholder}
            autoComplete="email"
            required
          />
        </label>

        <div className="auth-form__grid">
          <label className="auth-field">
              <span>{t.auth.register.password}</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
                placeholder={t.auth.register.passwordPlaceholder}
              autoComplete="new-password"
              required
            />
          </label>
          <label className="auth-field">
              <span>{t.auth.register.confirm}</span>
            <input
              type="password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
                placeholder={t.auth.register.passwordPlaceholder}
              autoComplete="new-password"
              required
            />
          </label>
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={terms}
            onChange={(event) => setTerms(event.target.checked)}
          />
          <span>{t.auth.register.terms}</span>
        </label>

        {notice && (
          <p className="auth-notice" role="status">
            {notice}
          </p>
        )}

        <button className="btn btn--red auth-submit" type="submit" disabled={loading}>
          {loading ? t.auth.register.submitting : t.auth.register.submit}
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="auth-switch">
        {t.auth.register.hasAccount} <Link to="/login">{t.auth.register.login}</Link>
      </p>
    </AuthLayout>
  );
}
