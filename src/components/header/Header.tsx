import React from 'react';
import './css/header.scss';
import Logo from '../logo/Logo.tsx';

const links = [
    { href: '#about', label: 'À propos' },
    { href: '#experience', label: 'Expériences' },
    { href: '#service', label: 'Services' },
    { href: '#portfolio', label: 'Projets' },
];

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="container header__inner">
                <a href="#home" className="header__brand" aria-label="Mourad Si-Yakoub, retour en haut de page">
                    <Logo size={36} />
                    <span className="header__name">Mourad Si-Yakoub</span>
                </a>

                <nav className="header__nav" aria-label="Navigation principale">
                    {links.map((link) => (
                        <a key={link.href} href={link.href}>{link.label}</a>
                    ))}
                </nav>

                <a href="#contact" className="btn btn--primary btn--sm header__cta">
                    Me contacter
                </a>
            </div>
        </header>
    );
};

export default Header;
