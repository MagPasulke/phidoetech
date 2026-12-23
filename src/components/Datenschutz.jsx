import { useLanguage } from '../i18n/LanguageContext.jsx';
import { owner, supervisoryAuthority } from '../i18n/translations.js';
import Icon from './Icon.jsx';
// Seitenrahmen, Zurück-Link und Zeilen sind dieselben wie im Impressum
import './Impressum.css';
import './Datenschutz.css';

// Hält Fundstellen wie „Art. 6“ oder „lit. f“ in einer Zeile zusammen
const bind = (text) => text.replace(/(Art\.|Abs\.|lit\.|§|\(EU\)|Article|Section) /g, '$1\u00a0');

export default function Datenschutz() {
    const { t } = useLanguage();
    const { heading, updated, lead, controller, processing, objection, rights, complaint } =
        t.datenschutz;

    return (
        <main className="impressum-page">
            <div className="container">
                <a className="impressum__back" href="#top">
                    <Icon name="arrow-left" />
                    {t.impressum.back}
                </a>

                <div className="grid section-head">
                    <p className="meta section-head__note">
                        {t.impressum.eyebrow}
                        <br />
                        {updated}
                    </p>
                    <div className="section-head__body">
                        <h1 className="section-heading">{heading}</h1>
                        <p className="section-sub">{lead}</p>
                    </div>
                </div>

                <Section heading={controller}>
                    <address className="datenschutz__address">
                        {owner.name}
                        <br />
                        {owner.street}
                        <br />
                        {owner.city}
                        <br />
                        <a href={`mailto:${owner.email}`}>{owner.email}</a>
                        <br />
                        <a href={`tel:${owner.phoneHref}`}>{owner.phone}</a>
                    </address>
                </Section>

                {processing.map((topic) => (
                    <Section key={topic.heading} heading={topic.heading} text={topic.text}>
                        {topic.link && (
                            <ExternalLink href={topic.link.href}>{topic.link.label}</ExternalLink>
                        )}
                    </Section>
                ))}

                <Section
                    className="datenschutz__section--objection"
                    heading={objection.heading}
                    lead={objection.lead}
                    text={objection.text}
                >
                    <p>
                        {objection.how} <a href={`mailto:${owner.email}`}>{owner.email}</a>
                    </p>
                </Section>

                <Section heading={rights.heading} text={rights.text}>
                    <ul className="datenschutz__rights">
                        {rights.items.map(({ name, article }) => (
                            <li key={article}>
                                {name} <span className="meta">{article}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section heading={complaint.heading} text={complaint.text}>
                    <p className="datenschutz__address" lang="de">
                        {supervisoryAuthority.name}
                        <br />
                        {supervisoryAuthority.street}
                        <br />
                        {supervisoryAuthority.city}
                    </p>
                    <ExternalLink href={supervisoryAuthority.url}>{complaint.link}</ExternalLink>
                </Section>
            </div>
        </main>
    );
}

function Section({ heading, lead, text = [], className = '', children }) {
    return (
        <section className={`grid impressum__row datenschutz__section ${className}`.trim()}>
            <h2 className="datenschutz__heading">{heading}</h2>
            <div className="datenschutz__text">
                {lead && <p className="datenschutz__lead">{bind(lead)}</p>}
                {text.map((paragraph) => (
                    <p key={paragraph}>{bind(paragraph)}</p>
                ))}
                {children}
            </div>
        </section>
    );
}

function ExternalLink({ href, children }) {
    return (
        <a className="datenschutz__link" href={href} target="_blank" rel="noopener noreferrer">
            {children}
            <Icon name="arrow-up-right" />
        </a>
    );
}
