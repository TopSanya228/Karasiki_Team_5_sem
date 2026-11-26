import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="brand">
          <span className="brand__mark">НИ</span>
          <span className="brand__name">
            Наследие<span>Инвест</span>
          </span>
        </NavLink>
        <nav className="site-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Главная
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>
            База объектов
          </NavLink>
          <Link to="/#contacts">Контакты</Link>
        </nav>
      </div>
    </header>
  );
}
