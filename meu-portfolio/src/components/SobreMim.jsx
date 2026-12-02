import React from 'react';
import {useState} from 'react';
import setaE from '/assets/setaE.png'
import setaD from '/assets/setaD.png'
import { useLanguage } from '../context/LanguageContext';

function SobreMim({images}){
    const { t } = useLanguage();

    // estado pra controlar qual imagem tá sendo mostrada (começa na 0)
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
    const imageArray = images
    
    // função pra ir pra imagem anterior
    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => 
            prevIndex === 0 ? imageArray.length - 1 : prevIndex - 1 /* cria o efeito circular do carrossel */
        );
    };
    
    // função pra ir pra próxima imagem
    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => 
            prevIndex === imageArray.length - 1 ? 0 : prevIndex + 1
        );
    };

    return(
        <section className='sobre-mim'>

            <div className='sobre-text'>
                <h1>{t.about.title}</h1>
                {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}

            </div>

            <div className="sobre-mim-right">
  
                <div className="carrossel-pessoal">
                    
                    <img 
                        src={imageArray[currentImageIndex]} 
                        alt={t.about.imageAlts[currentImageIndex]}
                        className="carousel-image"
                    />
                
                    
                    <> {/* fragment - serve pra agrupar os elementos sem ter que criar uma div */}
                        <button 
                        className="carousel-button-prev"
                        onClick={prevImage}
                        aria-label={t.about.previousImage}
                        >
                            <img src={setaE} alt="" />
                        </button>
                    
                        <button 
                            className="carousel-button-next"
                            onClick={nextImage}
                            aria-label={t.about.nextImage}
                        >
                            <img src={setaD} alt="" />
                        </button>
                        
                        
                        <div className="carousel-indicators">
                            {imageArray.map((_, index) => (
                                <button
                                    key={index}
                                    className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                                    onClick={() => setCurrentImageIndex(index)}
                                    aria-label={t.about.showImage
                                        .replace('{number}', index + 1)
                                        .replace('{total}', imageArray.length)}
                                />
                            ))}
                        </div>
                    </> {/* fecho do fragment */}

                    
                </div>
                
                <div className="info-boxes">
                    
                    <div className="info-box idiomas">
                    <h3>{t.about.languagesTitle}</h3>
                    <ul>
                        {t.about.languages.map(({ name, level }) => (
                            <li key={name}><strong>{name}:</strong> {level}</li>
                        ))}
                    </ul>
                    </div>
                    
                    <div className="info-box educacao">
                    <h3>{t.about.educationTitle}</h3>
                    <ul className="education-list">
                        {t.about.education.map(({ period, name }) => (
                            <li key={period}><span>{period}</span><br />{name}</li>
                        ))}
                    </ul>
                    </div>

                    <div className="info-box skills">
                    <h3>{t.about.skillsTitle}</h3>
                    <ul>
                        {t.about.skills.map(({ label, items }) => (
                            <li key={label}><strong>{label}:</strong> {items}</li>
                        ))}
                    </ul>
                    </div>
                    
                </div>
                
            </div>

        </section>
    )
}

export default SobreMim