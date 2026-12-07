import React from "react";
import './css/portefolio.scss';
import Section from "../section/Section.tsx";
import logoSncfConnect from '../../assets/img/logoSncfConnect.png';
import logoLayer7 from '../../assets/img/logoLayer7.png';
import logoSoigneMoi from '../../assets/img/logoSoigneMoi.png';
import logoOneForce from '../../assets/img/logoOneForce.png';

const projects = [
    {
        name: 'SNCF Connect',
        desc: 'Site et application de réservation de trains (client). A/B testing, tracking et consentement RGPD sur le Web et le mobile.',
        logo: logoSncfConnect,
        fill: true, // le logo a son propre fond : il remplit le visuel
        href: 'https://www.sncf-connect.com/',
        cta: 'Voir le site',
    },
    {
        name: 'Layer7',
        desc: 'Site vitrine React avec éléments 3D interactifs (Spline3D), déployé en production.',
        logo: logoLayer7,
        href: 'https://layer7.fr/',
        cta: 'Voir le site',
    },
    {
        name: 'SoigneMoi',
        desc: 'Front-end web de l’application SoigneMoi.',
        logo: logoSoigneMoi,
        href: 'https://github.com/siyakoub/soignemoifrontweb/tree/main',
        cta: 'Voir le code',
    },
    {
        name: 'One Force Réno',
        desc: 'Site vitrine pour une entreprise de rénovation.',
        logo: logoOneForce,
        href: 'https://github.com/siyakoub/one_force_reno_vitrine',
        cta: 'Voir le code',
    },
];

const Portefolio: React.FC = () => {
    return (
        <Section id="portfolio" title="Projets" intro="Une sélection de réalisations personnelles et clients.">
            <ul className="projects">
                {projects.map((project) => (
                    <li key={project.name}>
                        <a className="project" href={project.href} target="_blank" rel="noopener noreferrer">
                            <div className={`project__visual${project.fill ? " project__visual--fill" : ""}`}>
                                <img src={project.logo} alt="" loading="lazy" />
                            </div>
                            <div className="project__body">
                                <h3 className="project__name">{project.name}</h3>
                                <p className="project__desc">{project.desc}</p>
                                <span className="project__cta">{project.cta}</span>
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default Portefolio;
