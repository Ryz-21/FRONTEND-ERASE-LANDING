import { Route, Routes } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { useI18n } from './i18n/I18nProvider';

export default function App() {
  const { transitionPhase } = useI18n();
// comentario de prueba
  return (
    <div
      className={`i18n-shell language-${transitionPhase}`}
      aria-busy={transitionPhase !== 'idle'}
    >
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </div>
  );
}
