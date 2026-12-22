import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from './Reveal.jsx';
import './Strength.css';

export default function Strength() {
    const { t } = useLanguage();
    const { label, claim, steps, closing } = t.strength;

    return (
        <section className="section strength">
            <div className="container">
                <Reveal className="grid section-head strength__head">
                    <p className="meta section-head__note">{label}</p>
                    <div className="section-head__body">
                        <h2 className="strength__claim">{claim}</h2>

                        <ul className="strength__steps">
                            {steps.map((step) => (
                                <li key={step.link} className="strength__step">
                                    <span className="meta strength__link">{step.link} </span>
                                    <span>{step.text}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="section-sub strength__closing">{closing}</p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
