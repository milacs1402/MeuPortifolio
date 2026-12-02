import React from "react";
import { projectsData } from "../projectsData";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "../context/LanguageContext";

function Projetos() {
    const { t } = useLanguage();

    return(
        <section className="projetos">
            <h1>{t.projects.title}</h1>

            <div className="projetos-container">

                {projectsData.map((project) => (

                <ProjectCard 
                    key={project.id}
                    title={project.title}
                    description={t.projects.descriptions[project.translationKey]}
                    image={project.image}
                    images={project.images}
                    githubLink={project.githubLink}
                    techs={project.techs}
                    isPrivate={project.isPrivate}
                />
                ))}

            </div>

        </section>
    )
}

export default Projetos;