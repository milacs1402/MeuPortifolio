import React from 'react';
import foto from '/assets/fotoHero.png';
import SocialIncons from './SocialIcons';
import { useLanguage } from '../context/LanguageContext';

function Hero({ onNavigate }){
    const { language, t } = useLanguage();

    return(
        <section className="hero">
            <div className="hero-text">
                <h1>{t.home.greeting}<br />{t.home.name}</h1>
                <p className="hero-role">{t.home.role}</p>
                <p className="hero-tagline">{t.home.tagline}</p>
                <SocialIncons />
                <div className="hero-actions">
                    <button
                        className="resume-link hero-projects-link"
                        type="button"
                        onClick={() => onNavigate('projects')}
                    >
                        {t.home.viewProjects}
                    </button>
                    <a
                        className="resume-link"
                        href={language === 'pt' ? '/Camila_Silva_CV.docx' : '/assets/Camila_Silva_EN_CV.docx'}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {t.home.downloadResume}
                    </a>
                </div>
            </div>

            <div className="hero-img">
                <img src={foto} alt={t.home.portraitAlt} />
            </div>

        </section>
    )
}

export default Hero