import { Link } from 'react-router-dom';
import { HourglassIcon } from '../components/icons';

/**
 * Заглушка для разделов 1–3, пока не реализованы модель данных объектов,
 * поиск/фильтрация, историко-культурная экспертиза и расчёт выводов.
 */
export default function ComingSoonPage() {
  return (
    <div className="container section">
      <span className="eyebrow">Раздел 1</span>
      <h1 style={{ marginBottom: 8 }}>База доступных проектов под инвестирование</h1>

      <div className="card" style={{ padding: 32, textAlign: 'center', maxWidth: 560, margin: '24px auto' }}>
        <div
          style={{
            width: 56,
            height: 56,
            margin: '0 auto 16px',
            borderRadius: '999px',
            background: 'var(--accent-soft)',
            color: 'var(--accent-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <HourglassIcon size={26} />
        </div>
        <h3 style={{ marginBottom: 8 }}>Раздел в разработке</h3>
        <p style={{ marginBottom: 0 }}>
          Здесь появится база объектов культурного наследия, доступных для инвестирования, с
          поиском по названию и расположению, а также переход к историко-культурной экспертизе
          и выводам по каждому объекту.
        </p>
        <Link to="/" className="btn btn-secondary" style={{ marginTop: 20 }}>
          На главную
        </Link>
      </div>
    </div>
  );
}
