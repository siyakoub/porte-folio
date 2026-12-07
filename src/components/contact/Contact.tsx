import React, { useState } from "react";
import './css/contact.scss';
import Section from "../section/Section.tsx";

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
        // Ajoute ici la logique pour envoyer le message (ex: API ou service d’e-mail)
    };

    return (
        <Section
            id="contact"
            title="Contact"
            intro="Une mission, un projet ou une question technique ? Écrivez-moi, je réponds rapidement."
        >
            <form className="contact" onSubmit={handleSubmit}>
                <div className="contact__row">
                    <label className="contact__field">
                        <span>Nom complet</span>
                        <input type="text" name="name" autoComplete="name"
                               value={formData.name} onChange={handleChange} required />
                    </label>
                    <label className="contact__field">
                        <span>E-mail</span>
                        <input type="email" name="email" autoComplete="email"
                               value={formData.email} onChange={handleChange} required />
                    </label>
                </div>
                <label className="contact__field">
                    <span>Téléphone <em>(facultatif)</em></span>
                    <input type="tel" name="phone" autoComplete="tel"
                           value={formData.phone} onChange={handleChange} />
                </label>
                <label className="contact__field">
                    <span>Message</span>
                    <textarea name="message" rows={6}
                              value={formData.message} onChange={handleChange} required />
                </label>
                <button type="submit" className="btn btn--primary contact__submit">
                    Envoyer le message
                </button>
            </form>
        </Section>
    );
};

export default Contact;
