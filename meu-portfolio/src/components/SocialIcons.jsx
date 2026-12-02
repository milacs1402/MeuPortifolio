import React from 'react';
import iconInsta from '/assets/logotipo-do-instagram.png'
import iconGithub from '/assets/github.png'
import iconLinkedin from '/assets/linkedin.png'
import { useLanguage } from '../context/LanguageContext';

function SocialLinks() {
  const { t } = useLanguage();

  return (
    <div className="social-container">
      <a href="https://www.instagram.com/cami_kaze.4/" target="_blank" rel="noreferrer" aria-label={t.social.instagram}>
        <img src={iconInsta} alt="" />
      </a>
      <a href="https://github.com/milacs1402" target="_blank" rel="noreferrer" aria-label={t.social.github}>
        <img src={iconGithub} alt="" />
      </a>
      <a href="https://www.linkedin.com/in/camila-silva-089167273/" target="_blank" rel="noreferrer" aria-label={t.social.linkedin}>
        <img src={iconLinkedin} alt="" />
      </a>
    </div>
  )
}

export default SocialLinks