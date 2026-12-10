import React from 'react';
import { CONTACT_LINKS } from './data';
import '../../css/contact.css';

function Contact() {
    return (
        <div className="page">
            <h1 className="page__title">Contact<span className="page__dot">.</span></h1>
            <p className="page__intro">Fort Lauderdale, FL. Open to talking about agents, GraphQL, or EVE.</p>
            <div className="contact__list">
                {CONTACT_LINKS.map(({ label, href, external }) => (
                    <a
                        key={label}
                        className="contact__link"
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                        <span>{label}</span>
                        <span className="contact__arrow" aria-hidden="true">{external ? '↗' : '→'}</span>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default Contact;
