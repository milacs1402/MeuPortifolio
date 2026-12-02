import { useLanguage } from '../context/LanguageContext';

function Header({ activeSection, setSection }) {
    const { language, setLanguage, t } = useLanguage();

    return(
    <header className="cabecalho">
      <div className="logo">
        <img src="favicon.svg" alt="" />
        {t.nav.brand}
      </div>
      <nav>
        <ul className="nav-links">
          <li>
            <button
              type="button"
              onClick={() => setSection('home')}
              className={activeSection === 'home' ? 'active' : ''}
              aria-current={activeSection === 'home' ? 'page' : undefined}
            >
              {t.nav.home}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setSection('about')}
              className={activeSection === 'about' ? 'active' : ''}
              aria-current={activeSection === 'about' ? 'page' : undefined}
            >
              {t.nav.about}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setSection('projects')}
              className={activeSection === 'projects' ? 'active' : ''}
              aria-current={activeSection === 'projects' ? 'page' : undefined}
            >
              {t.nav.projects}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setSection('contact')}
              className={activeSection === 'contact' ? 'active' : ''}
              aria-current={activeSection === 'contact' ? 'page' : undefined}
            >
              {t.nav.contact}
            </button>
          </li>
          <li>
            <button
              className="language-switch"
              type="button"
              onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
              aria-label={t.nav.toggleLanguage}
              aria-pressed={language === 'en'}
            >
              <span className={language === 'pt' ? 'current' : ''}>{t.nav.languagePortuguese}</span>
              <span aria-hidden="true"> | </span>
              <span className={language === 'en' ? 'current' : ''}>{t.nav.languageEnglish}</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header