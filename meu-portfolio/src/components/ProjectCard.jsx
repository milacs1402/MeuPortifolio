import React, {useState} from 'react';
import roundIconGit from '/assets/RoundGitIcon.png'
import setaE from '/assets/setaE.png'
import setaD from '/assets/setaD.png'

function ProjectCard({title, description, image, images, githubLink, techs, isPrivate}) {
    
    // estado pra controlar qual imagem tá sendo mostrada (começa na 0)
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
    // se não tiver array de images, usa só a image única
    const imageArray = images && images.length > 0 ? images : [image]; 
    /* operador ternario
    condição ? seVerdadeiro : seFalso */
    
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
        <div className="project-card">
        
            <div className="card-img">

                <div className="carousel-container">

                    {imageArray[currentImageIndex].endsWith('.mp4') ? (
                        // Se for vídeo (.mp4)
                        <video 
                            src={imageArray[currentImageIndex]}
                            poster={image}
                            className="carousel-image"
                            controls
                            muted
                            loop
                            preload="none"
                            width="1600"
                            height="900"
                        />
                    ) : (
                        // Se for imagem
                        <img 
                            src={imageArray[currentImageIndex]} 
                            alt={`${title} - imagem ${currentImageIndex + 1}`}
                            className="carousel-image"
                            loading="lazy"
                            width="1600"
                            height="900"
                        />
                    )}
                    

                    {imageArray.length > 1 && ( /* só mostra as setinhas se tiver mais de uma img */
                        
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
                        </> /* fecho do fragment */
                    )}
                    
                </div>
            </div>
            
            <div className="card-content">  
                <h2>{title}</h2>  
                <p>{description}</p>
                
                {techs && techs.length > 0 && (
                <div className="project-techs">
                    {techs.map((tech, index) => (
                    <span key={index} className="tech-badge">
                        {tech}
                    </span>
                    ))}
                </div>
                )}
                
                {githubLink ? (
                    <a href={githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        <span><img src={roundIconGit} alt="ícone GitHub" /></span> Visualizar projeto
                    </a>
                ) : isPrivate ? (
                    <span className="project-link project-link-private">Repositório privado</span>
                ) : null}
                
            </div>
        </div>
    );
}

export default ProjectCard;