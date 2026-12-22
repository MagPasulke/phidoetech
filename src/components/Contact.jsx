import { useLanguage } from '../i18n/LanguageContext.jsx';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import './Contact.css';

const EMAIL = 'pd@philippdoelker.de';
const LINKEDIN = 'https://www.linkedin.com/in/philipp-d%C3%B6lker-9665a4377/';
const GITHUB = 'https://github.com/MagPasulke';

export default function Contact() {
    const { t } = useLanguage();

    return (
        <section className="section contact" id="contact">
            <div className="container">
                <Reveal className="grid section-head contact__head">
                    <p className="meta section-head__note">{t.nav.contact}</p>
                    <div className="section-head__body">
                        <h2 className="contact__heading">{t.contact.heading}</h2>
                        <p className="section-sub contact__body">{t.contact.body}</p>

                        <div className="contact__mail">
                            <a className="button button--primary" href={`mailto:${EMAIL}`}>
                                <Icon name="envelope-simple" />
                                {t.contact.cta}
                            </a>
                            <a className="contact__address" href={`mailto:${EMAIL}`}>
                                {EMAIL}
                            </a>
                        </div>

                        <ul className="contact__socials">
                            <SocialLink href={LINKEDIN} icon="linkedin" label={t.contact.linkedin} />
                            <SocialLink href={GITHUB} icon="github" label={t.contact.github} />
                        </ul>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

function SocialLink({ href, icon, label }) {
    return (
        <li>
            <a className="contact__social" href={href} target="_blank" rel="noopener noreferrer">
                <Icon name={icon} />
                {label}
                <Icon name="arrow-up-right" />
            </a>
        </li>
    );
}
