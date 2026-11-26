import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <h4>НаследиеИнвест</h4>
            <p>
              Веб-приложение для автоматизированного анализа инвестиционной привлекательности
              объектов культурного наследия. Проект находится на раннем этапе разработки.
            </p>
          </div>
          <div>
            <h4>Разделы</h4>
            <ul>
              <li>
                <Link to="/">Главная</Link>
              </li>
              <li>
                <Link to="/projects">База объектов (скоро)</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Контакты</h4>
            <ul>
              <li>info@heritage-invest.ru</li>
              <li>+7 (495) 000-00-00</li>
              <li>г. Москва, Милютинский пер., д. 1</li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          © {new Date().getFullYear()} НаследиеИнвест. Учебный прототип, черновая версия.
        </div>
      </div>
    </footer>
  );
}
