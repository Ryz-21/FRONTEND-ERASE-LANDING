import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { authService } from '../services/auth.service';
import { useI18n } from '../i18n/I18nProvider';
import { angularAppUrl } from '../services/app-redirect.service';

export function Login() {
  const { language, t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setNotice(t.auth.login.validation);
      return;
    }

    setLoading(true);
    setNotice('');
    try {
      await authService.login({ email: email.trim(), password });
      const destination = angularAppUrl(language);
      if (!destination) {
        setNotice(t.auth.login.redirectUnavailable);
        return;
      }
      window.location.assign(destination);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : t.auth.login.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      kicker={t.auth.login.kicker}
      title={
        <>
          {t.auth.login.titleLine}
          <br />
          <em>{t.auth.login.titleAccent}</em>
        </>
      }
      lead={t.auth.login.lead}
      asideQuote={t.auth.login.quote}
      asideCaption={t.auth.login.caption}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-field">
          <span>{t.auth.login.email}</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t.auth.login.emailPlaceholder}
            autoComplete="email"
            required
          />
        </label>

        <label className="auth-field">
          <span>{t.auth.login.password}</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </label>

        <div className="auth-form__row">
          <label className="check">
            <input type="checkbox" /> {t.auth.login.remember}
          </label>
          <a href="#recuperar">{t.auth.login.forgot}</a>
        </div>

        {notice && (
          <p className="auth-notice" role="status">
            {notice}
          </p>
        )}

        <button className="btn btn--red auth-submit" type="submit" disabled={loading}>
          {loading ? t.auth.login.submitting : t.auth.login.submit}
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="auth-switch">
        {t.auth.login.noAccount} <Link to="/registro">{t.auth.login.createAccount}</Link>
      </p>
    </AuthLayout>
  );
}
