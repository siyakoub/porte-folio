import React from "react";

interface SectionProps {
    id: string;
    title: string;
    intro?: string;
    children: React.ReactNode;
}

/** Section en deux colonnes : titre collant à gauche, contenu à droite. */
const Section: React.FC<SectionProps> = ({ id, title, intro, children }) => (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
        <div className="container section__grid">
            <div className="section__heading">
                <h2 className="section__title" id={`${id}-title`}>{title}</h2>
                {intro && <p className="section__intro">{intro}</p>}
            </div>
            <div className="section__body">{children}</div>
        </div>
    </section>
);

export default Section;
