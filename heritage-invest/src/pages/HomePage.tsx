import { Link } from 'react-router-dom';
import { ArrowRightIcon, BuildingIcon, MailIcon, PhoneIcon, ScrollIcon } from '../components/icons';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">Инвестиции в культурное наследие</span>
            <h1>Оцените инвестиционную привлекательность объекта культурного наследия за три шага</h1>
            <p className="hero__lede">
              Сервис автоматизирует сбор историко-культурной экспертизы, анализ охранных зон и
              предварительный расчёт сроков, затрат и окупаемости реставрационного проекта.
              Проект находится в разработке.
            </p>
            <div className="hero__actions">
              <Link to="/projects" className="btn btn-primary">
                Перейти к базе объектов
                <ArrowRightIcon size={18} />
              </Link>
              <a href="#how-it-works" className="btn btn-secondary">
                Как это будет работать
              </a>
            </div>
          </div>
          <div className="hero__art" aria-hidden="true">
            <div className="hero__art-glyph">
              <BuildingIcon size={96} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <span className="eyebrow">Как это будет работать</span>
          <h2 style={{ marginBottom: 32 }}>Три раздела — от поиска объекта до инвестиционного вывода</h2>
          <div className="grid-3">
            <div className="card feature-card">
              <div className="feature-card__num">1</div>
              <h3>База объектов</h3>
              <p>
                Поиск и фильтрация объектов, доступных для инвестирования, по наименованию и
                расположению. Карточка объекта откроет подробную информацию о нём.
              </p>
            </div>
            <div className="card feature-card">
              <div className="feature-card__num">2</div>
              <h3>Историко-культурная экспертиза</h3>
              <p>
                Сжатая или расширенная информация из актов историко-культурной экспертизы со
                ссылками на источники, а также анализ охранных зон объекта.
              </p>
            </div>
            <div className="card feature-card">
              <div className="feature-card__num">3</div>
              <h3>Выводы</h3>
              <p>
                Ориентировочные сроки, материальные затраты и сценарии окупаемости проекта с
                учётом эффекта историко-культурной ценности объекта.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" id="contacts-preview">
        <div className="container">
          <span className="eyebrow">Контакты</span>
          <h2 style={{ marginBottom: 24 }}>Остались вопросы о продукте?</h2>
          <div className="contact-grid">
            <div className="card contact-card">
              <div className="contact-card__icon">
                <MailIcon size={20} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>Электронная почта</h4>
                <p style={{ margin: 0 }}>info@heritage-invest.ru</p>
              </div>
            </div>
            <div className="card contact-card">
              <div className="contact-card__icon">
                <PhoneIcon size={20} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>Телефон</h4>
                <p style={{ margin: 0 }}>+7 (495) 000-00-00</p>
              </div>
            </div>
            <div className="card contact-card">
              <div className="contact-card__icon">
                <ScrollIcon size={20} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>Источники данных</h4>
                <p style={{ margin: 0 }}>Минкультуры России, ЕГРОКН, ПКК Росреестра</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
