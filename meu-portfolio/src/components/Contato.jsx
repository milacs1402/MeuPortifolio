import React from "react";
import pin from "/assets/pin.png"
import email from "/assets/email.png"
import linkedin from "/assets/linkedin.png"
import github from "/assets/github.png"
import wpp from "/assets/wpp.png"
import { useLanguage } from '../context/LanguageContext';

function Contato () {
    const { t } = useLanguage();

    return(
        <section className="contato-section">
            <div className="contato">

                <div className="contato-frase">
                    <h1>
                        {t.contact.heading.map((line, index) => (
                            <span key={line}>{line}{index < t.contact.heading.length - 1 && <br />}</span>
                        ))}
                    </h1>
                </div>

                <div className="contato-info">

                    <p>{t.contact.message}</p>

                    <div className="line">
                        <span ></span>
                        <hr/>
                        <span></span>
                    </div>

                    <div className="itens">
                        <div className="contato-item">
                            <img src={pin} alt="" />
                            <span>{t.contact.location}</span>
                        </div>

                        <div className="contato-item">
                            <img src={email} alt="" />
                            <a href="mailto:camilacs1402@gmail.com">{t.contact.email}</a>
                        </div>

                        <div className="contato-item">
                            <img src={linkedin} alt="" />
                            <a href="https://www.linkedin.com/in/camila-silva-089167273/" target="_blank" rel="noopener noreferrer">{t.contact.linkedinName}</a>
                        </div>

                        <div className="contato-item">
                            <img src={github} alt="" />
                            <a href="https://github.com/milacs1402" target="_blank" rel="noopener noreferrer">{t.contact.github}</a>
                        </div>

                        <div className="contato-item">
                            <img src={wpp} alt="" />
                            <a href="https://wa.me/5511919171087" target="_blank" rel="noopener noreferrer">{t.contact.phone}</a>
                        </div>
                    </div>

                    

                </div>

            </div>
        </section>
    )
}

export default Contato;