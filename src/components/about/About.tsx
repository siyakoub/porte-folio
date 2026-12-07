import React from "react";
import './css/about.scss';
import Section from "../section/Section.tsx";

const stack = [
    { domain: 'Backend', tools: 'Kotlin, Spring Boot, Java, Python (Flask), API REST' },
    { domain: 'Front-end', tools: 'React, Next.js, TypeScript, Angular' },
    { domain: 'Mobile', tools: 'Flutter, Dart (iOS et Android)' },
    { domain: 'Tracking et RGPD', tools: 'Tealium, Adobe Analytics, Didomi, Contentsquare, CDP' },
    { domain: 'Expérimentation', tools: 'AB Tasty, Flagship, Cloudflare Workers' },
    { domain: 'Données', tools: 'PostgreSQL, MySQL, Oracle, MongoDB, DynamoDB' },
    { domain: 'DevOps', tools: 'Docker, CI/CD GitLab et GitHub, Nginx, Apache, Linux' },
    { domain: 'AWS', tools: 'EC2, Lambda, S3, CloudFront, RDS, DynamoDB, IAM, CloudWatch' },
    { domain: 'Microsoft Azure', tools: 'App Service, Functions, Virtual Machines, Azure SQL, Cosmos DB, Azure DevOps, Entra ID' },
    { domain: 'Google Cloud', tools: 'Compute Engine, Cloud Run, Cloud Functions, Cloud SQL, Firestore, Cloud Storage, IAM' },
];

const About: React.FC = () => {
    return (
        <Section id="about" title="À propos">
            <div className="about">
                <p className="about__lead">
                    Après plusieurs projets web, mobiles et backend, j’interviens aujourd’hui sur des
                    missions full-stack à fort enjeu technique.
                </p>
                <p className="about__text">
                    Mon rôle : concevoir, développer, tester, déployer et maintenir des solutions
                    robustes, en gardant la cohérence entre les besoins métier et les contraintes de
                    production. Je travaille en Agile Scrum, j’accompagne les développeurs par la
                    revue de code et je documente les choix d’architecture.
                </p>

                <h3 className="about__subtitle">Stack technique</h3>
                <dl className="about__stack">
                    {stack.map((row) => (
                        <div key={row.domain}>
                            <dt>{row.domain}</dt>
                            <dd>{row.tools}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Section>
    );
};

export default About;
