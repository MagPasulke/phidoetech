import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from './Reveal.jsx';
import './Strength.css';

export default function Strength() {
    const { t } = useLanguage();
    const { label, claim, steps, closing } = t.strength;

    return (
        <section className="strength">
            <div className="container grid">
                <Reveal className="strength__main">
                    <p className="meta">{label}</p>
                    <h2 className="strength__claim">{claim}</h2>
                </Reveal>

                <Reveal className="strength__detail" index={1}>
                    <ul className="strength__steps">
                        {steps.map((step) => (
                            <li key={step.link} className="strength__step">
                                <span className="meta strength__link">{step.link}</span>{' '}
                                <span>{step.text}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="strength__closing">{closing}</p>
                </Reveal>
            </div>
        </section>
    );
}
