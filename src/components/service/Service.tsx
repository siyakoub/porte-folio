import React from "react";
import './css/service.scss';
import Section from "../section/Section.tsx";

const services = [
    {
        title: 'Applications web',
        desc: 'Interfaces React / Next.js et Angular, rendu serveur, performance et parcours pensés pour l’utilisateur.',
    },
    {
        title: 'Applications mobiles',
        desc: 'Applications Flutter / Dart pour iOS et Android, alignées avec le web quand le produit le demande.',
    },
    {
        title: 'Backend et API',
        desc: 'APIs Kotlin / Spring Boot, Java ou Python, modélisation des données, tests et intégration continue.',
    },
    {
        title: 'Expérimentation et tracking',
        desc: 'A/B testing, feature flags, tracking et gestion du consentement conformes au RGPD.',
    },
];

const Service: React.FC = () => {
    return (
        <Section id="service" title="Services" intro="Ce que je peux prendre en charge sur votre projet.">
            <ul className="services">
                {services.map((service) => (
                    <li className="services__item" key={service.title}>
                        <h3 className="services__name">{service.title}</h3>
                        <p className="services__desc">{service.desc}</p>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default Service;
