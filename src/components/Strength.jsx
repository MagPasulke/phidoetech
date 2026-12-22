import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from './Reveal.jsx';
import './Strength.css';

export default function Strength() {
    const { t } = useLanguage();

    return (
        <section className="strength">
            <Reveal className="container">
                <p className="strength__text">{t.hero.strength}</p>
            </Reveal>
        </section>
    );
}
