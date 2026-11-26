import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container not-found">
      <h1>Страница не найдена</h1>
      <p>Раздел ещё не реализован или адрес введён неверно.</p>
      <Link to="/" className="btn btn-primary">
        На главную
      </Link>
    </div>
  );
}
