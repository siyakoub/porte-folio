import React from 'react';
import './css/home.scss';

const facts = [
    { term: 'Poste actuel', value: 'Tech Lead CRO chez SNCF Connect' },
    { term: 'Développeur depuis', value: '2020' },
    { term: 'Stack principale', value: 'Kotlin, React, Flutter' },
    { term: 'Langues', value: 'Français, anglais courant' },
];

const Home: React.FC = () => {
    return (
        <section className="hero" id="home">
            <div className="container">
                <h1 className="hero__name">
                    <span>Mourad</span>{' '}
                    <span>Si-Yakoub</span>
                </h1>

                <p className="hero__lead">
                    Développeur full-stack et Tech Lead. Je conçois et fais évoluer des produits
                    web et mobiles, du backend Kotlin jusqu’à l’interface React ou Flutter, avec
                    une attention particulière à la qualité du code, à la performance et au RGPD.
                </p>

                <div className="hero__actions">
                    <a href="#contact" className="btn btn--primary">Me contacter</a>
                    <a href="#experience" className="btn btn--ghost">Voir mon parcours</a>
                </div>

                <dl className="hero__facts">
                    {facts.map((fact) => (
                        <div key={fact.term}>
                            <dt>{fact.term}</dt>
                            <dd>{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default Home;
