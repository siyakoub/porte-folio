import React from "react";
import './css/footer.scss';
import Logo from "../logo/Logo.tsx";

const Footer: React.FC = () => (
    <footer className="footer">
        <div className="container footer__inner">
            <div className="footer__brand">
                <Logo size={28} />
                <span>Mourad Si-Yakoub, développeur full-stack</span>
            </div>
            <a href="https://github.com/siyakoub" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
    </footer>
);

export default Footer;
