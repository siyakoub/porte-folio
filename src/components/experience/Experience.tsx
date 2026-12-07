import React from "react";
import './css/experience.scss';

interface Pillar {
    title: string;
    items: string[];
}

interface Job {
    company: string;
    location: string;
    period: string;
    current?: boolean;
    role: string;
    team: string;
    context: string;
    pillars?: Pillar[];
    missions?: string[];
    link?: { label: string; href: string };
    stack: string[];
}

const jobs: Job[] = [
    {
        company: "SNCF Connect",
        location: "Saint-Denis",
        period: "Juin 2025 — Aujourd’hui",
        current: true,
        role: "Tech Lead Kotlin / React / Flutter",
        team: "Équipe CRO",
        context:
            "Pilotage technique de l’optimisation de conversion, de l’A/B testing et du feature management sur les parcours Web, mobile et BFF, en garantissant la cohérence des expérimentations entre AB Tasty, Flagship, le BFF Kotlin, le front React / Next.js et l’application Flutter — dans le respect du tracking, du consentement RGPD et de la performance.",
        pillars: [
            {
                title: "Analyse & Pilotage",
                items: [
                    "Cadrage technique des expérimentations CRO avec les équipes produit, tracking et design system",
                    "Supervision des A/B tests : priorisation, découpage et sécurisation des parcours",
                    "Rédaction des DAT / ADR sur l’architecture Web, BFF et mobile",
                    "Accompagnement des développeurs, revues de code et partage des bonnes pratiques",
                ],
            },
            {
                title: "BFF & Feature Management",
                items: [
                    "POC BFF validé pour centraliser la décision d’expérimentation Web / Mobile",
                    "Refactoring du BFF Kotlin Spring Boot exposant les scénarios Flagship / AB Tasty",
                    "Feature flags, ciblage, rollout, visitorId, cookies et headers d’expérimentation",
                    "Tests unitaires et d’intégration sur les règles de décision et les mappings",
                ],
            },
            {
                title: "Front Web & Mobile",
                items: [
                    "Refactoring React / Next.js autour du provider Flagship et du stockage des flags",
                    "Intégration AB Tasty / Flagship sur le Web et alignement Flutter via ABTestSdk",
                    "Consentement Didomi avant activation des tags Tealium, Adobe Analytics, Contentsquare",
                    "Expérimentations sur carrousels, cartes produit, CTA et Xsell, suivi QA et monitoring",
                ],
            },
            {
                title: "Edge · Cloudflare Workers",
                items: [
                    "Décision d’expérimentation déportée en edge (Flagship BUCKETING_EDGE) sérialisée en cookie",
                    "Le worker décide, le navigateur expose : décision transmise au SDK React via initialFlagsData",
                    "Visitor ID unique, contexte de ciblage et version de bucketing comme clé de cache",
                    "Tests Vitest / Jest : requêtes parallèles, bots, exposition unique et consentement",
                ],
            },
        ],
        stack: [
            "Kotlin", "Spring Boot", "React", "Next.js", "TypeScript", "Flutter", "Cloudflare Workers",
            "AB Tasty", "Flagship", "Didomi", "Tealium", "Adobe Analytics", "GitLab CI/CD", "DynamoDB",
        ],
    },
    {
        company: "SNCF Connect",
        location: "Saint-Denis",
        period: "Mars 2025 — Juin 2025",
        role: "Développeur Full-Stack Kotlin / React / Flutter",
        team: "Équipe Webana · Data & outils",
        context:
            "Mise en place du tracking utilisateur sur de nouvelles offres et fonctionnalités pour mesurer la performance, optimiser les parcours et alimenter les outils métiers (Adobe Analytics, CDP, attribution), tout en gérant le consentement RGPD sur le site et l’application.",
        pillars: [
            {
                title: "Analyse",
                items: [
                    "Maturation Jira : analyse, estimation et affinage des besoins de tracking",
                    "Daily stand-up en Agile Scrum et coordination technique",
                    "Lecture critique et complétion des spécifications et règles métier",
                ],
            },
            {
                title: "Backend & Data",
                items: [
                    "Extension du DataLayer server-side vers le TMS Tealium",
                    "Intégration de la solution d’attribution marketing via SDK / API",
                    "Tests unitaires et d’intégration des pipelines de données",
                    "Logs, alertes et monitoring pour l’observabilité des flux",
                ],
            },
            {
                title: "Front Web & Mobile",
                items: [
                    "Tracking des parcours réservation, page produit, tunnel d’achat et Xsell",
                    "Enrichissement dynamique du DataLayer via les services Kotlin",
                    "Consentement Didomi en temps réel et respect strict du RGPD",
                    "Tracking Flutter / Dart des parcours iOS & Android vers Tealium et la CDP",
                ],
            },
        ],
        stack: [
            "Kotlin", "Spring Boot", "React", "TypeScript", "Flutter", "Tealium",
            "Adobe Analytics", "Didomi", "GitLab CI/CD", "DynamoDB",
        ],
    },
    {
        company: "Layer7",
        location: "Paris",
        period: "Septembre 2024 — Aujourd’hui",
        role: "Développeur Front-End React",
        team: "Site vitrine 3D interactif",
        context:
            "Refonte et développement d’un site vitrine React intégrant des éléments 3D interactifs : une vitrine moderne et dynamique alliant design UI/UX avancé, animations 3D et performance sur tous supports.",
        missions: [
            "Maquettes interactives et prototypes fonctionnels sur Figma",
            "Modélisation des assets 3D avec Spline3D, animations et interactions dynamiques",
            "Environnement de développement WebStorm et gestion des versions via Git",
            "Configuration DNS, Apache2 et certificats TLS",
            "Serveur SMTP pour les e-mails transactionnels et notifications",
            "Intégration des APIs gouvernementales Siren / Siret pour valider et enrichir les données",
            "Cloudflare Turnstile pour une sécurité anti-bot sans friction",
            "Tests de validation, mise en production et documentation technique",
        ],
        link: { label: "layer7.fr", href: "https://layer7.fr" },
        stack: ["React", "Spline3D", "Figma", "REST API", "Apache", "Linux", "Agile"],
    },
    {
        company: "ASY Conseil",
        location: "",
        period: "Janvier 2024 — Août 2024",
        role: "Développeur Full-Stack",
        team: "Application mobile de monitoring",
        context:
            "Conception et développement from scratch d’une application mobile de monitoring pour visualiser en temps réel des données techniques métier : conception technico-fonctionnelle, modélisation des données, backend Flask, frontend Flutter, CI/CD et déploiement sécurisé via Docker / Nginx.",
        missions: [
            "Analyse des besoins fonctionnels et techniques avec les parties prenantes",
            "Documentations technico-fonctionnelles et spécifications techniques",
            "Modèles de données conceptuel, logique, physique et diagrammes UML",
            "Mise en place de MySQL 8, Python 3.11, Flask 2.3 et Flutter 3.16",
            "SQL avancé : fonctions, procédures stockées et événements automatisés",
            "Optimisation des requêtes SQL sur des volumes importants",
            "Processus CI/CD garantissant la qualité du code et la fluidité des mises à jour",
            "Conteneurisation Docker, configuration DNS et serveurs Nginx",
        ],
        stack: ["Python", "Flask", "Flutter", "MySQL", "REST API", "Docker", "Nginx", "GitHub CI/CD"],
    },
    {
        company: "Saneli Technologies",
        location: "Asnières-sur-Seine",
        period: "Février 2020 — Décembre 2023",
        role: "Développeur Full-Stack Java / Angular",
        team: "Plateforme étudiants & universités",
        context:
            "Développement d’une plateforme web de mise en relation entre étudiants et universités africaines, pour favoriser l’accès aux formations et l’internationalisation des parcours. Architecture from scratch Spring Boot / Angular, PostgreSQL, API REST, CI/CD et conteneurisation.",
        missions: [
            "Analyse du cahier des charges et définition des besoins",
            "Documentation technico-fonctionnelle, processus métier et choix d’architecture",
            "Serveurs Nginx et conteneurisation Docker des services",
            "Modèles MCD / MLD et schéma physique PostgreSQL optimisé",
            "API Spring Boot en architecture Entity / Repository / DTO / Service / Controller",
            "Services backend robustes : sécurité et gestion des erreurs",
            "Front Angular 13 aux interfaces responsives et dynamiques",
            "Tests unitaires backend et documentation d’installation",
        ],
        stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "REST API", "Docker", "Nginx"],
    },
];

const Experience: React.FC = () => {
    return (
        <section className="experience" id="experience">
            <h2 className="experience__title">Expériences</h2>
            <p className="experience__intro">
                Du développement full-stack from scratch au pilotage technique des expérimentations
                chez SNCF Connect : mon parcours sur le Web, le mobile, le backend et l’edge.
            </p>

            <ol className="experience__timeline">
                {jobs.map((job) => (
                    <li className="job" key={job.period}>
                        <span className={`job__dot${job.current ? " job__dot--current" : ""}`} aria-hidden="true" />

                        <article className="job__card">
                            <header className="job__header">
                                <div>
                                    <p className="job__company">
                                        {job.company}
                                        {job.location && <span className="job__location"> · {job.location}</span>}
                                    </p>
                                    <h3 className="job__role">{job.role}</h3>
                                    <p className="job__team">{job.team}</p>
                                </div>
                                <span className={`job__period${job.current ? " job__period--current" : ""}`}>
                                    {job.period}
                                </span>
                            </header>

                            <p className="job__context">{job.context}</p>

                            {job.pillars && (
                                <div className="job__pillars">
                                    {job.pillars.map((pillar) => (
                                        <div className="pillar" key={pillar.title}>
                                            <h4 className="pillar__title">{pillar.title}</h4>
                                            <ul className="pillar__list">
                                                {pillar.items.map((item) => (
                                                    <li key={item}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {job.missions && (
                                <ul className="job__missions">
                                    {job.missions.map((mission) => (
                                        <li key={mission}>{mission}</li>
                                    ))}
                                </ul>
                            )}

                            {job.link && (
                                <a className="job__link" href={job.link.href} target="_blank" rel="noopener noreferrer">
                                    Voir le résultat · {job.link.label} ↗
                                </a>
                            )}

                            <ul className="job__stack" aria-label="Environnement technique">
                                {job.stack.map((tech) => (
                                    <li key={tech}>{tech}</li>
                                ))}
                            </ul>
                        </article>
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default Experience;
