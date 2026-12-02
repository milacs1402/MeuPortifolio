import React from 'react';
import {useState} from 'react';
import setaE from '/assets/setaE.png'
import setaD from '/assets/setaD.png'

function SobreMim({images}){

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
                <h1>Sobre Mim</h1>

                <p>
                    Olá! Sou a Camila, desenvolvedora front-end apaixonada por criar experiências digitais funcionais e bonitas. Acredito que programação e design caminham juntos para construir interfaces envolventes.
                </p>

                <p>
                    Atualmente sou estagiária de tecnologia na Shopper, onde participo do desenvolvimento de um aplicativo com IA. Uso ferramentas de IA no dia a dia para desenvolver e refatorar código e automatizar tarefas.
                </p>

                <p>
                    Além da tecnologia, adoro desenhar, explorar a confeitaria e participar de atividades extracurriculares. Tenho uma conexão especial com os animais e gosto de unir design a causas sociais: já atuei no marketing do CVU (Centro de Voluntariado Universitário) e participei de visitas a idosos e crianças. Busco levar empatia e arte a tudo o que faço.
                </p>

            </div>

            <div className="sobre-mim-right">
  
                <div className="carrossel-pessoal">
                    
                    <img 
                        src={imageArray[currentImageIndex]} 
                        alt={`imagens Sobre Mim`}
                        className="carousel-image"
                    />
                
                    
                    <> {/* fragment - serve pra agrupar os elementos sem ter que criar uma div */}
                        <button 
                        className="carousel-button-prev"
                        onClick={prevImage}
                        >
                            <img src={setaE} alt="seta prev" />
                        </button>
                    
                        <button 
                            className="carousel-button-next"
                            onClick={nextImage}
                        >
                            <img src={setaD} alt="seta next" />
                        </button>
                        
                        
                        <div className="carousel-indicators">
                            {imageArray.map((_, index) => (
                                <button
                                    key={index}
                                    className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                                    onClick={() => setCurrentImageIndex(index)}
                                />
                            ))}
                        </div>
                    </> {/* fecho do fragment */}

                    
                </div>
                
                <div className="info-boxes">
                    
                    <div className="info-box idiomas">
                    <h3>Idiomas</h3>
                    <ul>
                        <li><strong>Português:</strong> Fluente</li>
                        <li><strong>Inglês:</strong> Fluente</li>
                        <li><strong>Espanhol:</strong> Iniciante</li>
                        <li><strong>Libras:</strong> Iniciante</li>
                    </ul>
                    </div>
                    
                    <div className="info-box educacao">
                    <h3>Educação</h3>
                    <ul>
                        <li> 2019 - 2021 <br />Ensino Médio (Agostiniano Mendel/Texas Tech)</li>
                        <br />
                        <li>2023 - 2027<br />Bacharelado em Ciência da Computação (Unesp Bauru)</li>
                        <br />
                        <li>2026<br />Web Development (Cisco Networking Academy) </li>
                    </ul>
                    </div>

                    <div className="info-box skills">
                    <h3>Skills</h3>
                    <ul>
                        <li> <strong>Front-end/Outros:</strong> HTML5, CSS3, JavaScript, React, TypeScript, Node.js.</li>
                        <li><strong>IA:</strong> Claude Code, Claude Cowork, OpenAI Codex.</li>
                        <li><strong>Design:</strong> Figma, Canva, Photoshop/GIMP.</li>
                        <li><strong>Ferramentas:</strong> Git, GitHub, VS Code.</li>
                    </ul>
                    </div>
                    
                </div>
                
            </div>

        </section>
    )
}

export default SobreMim