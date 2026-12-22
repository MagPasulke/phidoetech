import { useLanguage } from '../i18n/LanguageContext.jsx';
import Icon from './Icon.jsx';
import './Header.css';

export default function Header() {
    const { t, toggleLang } = useLanguage();

    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <a href="#top" className="brand" aria-label={`PD ${t.brand} – ${t.homeAria}`}>
                    <span className="brand__mark">PD</span>
                    <span className="brand__text">{t.brand}</span>
                </a>

                <nav className="site-nav" aria-label={t.navAria}>
                    <a href="#offering">{t.nav.offerings}</a>
                    <a href="#career">{t.nav.career}</a>
                    <a href="#blogs">{t.nav.blogs}</a>
                    <a href="#contact">{t.nav.contact}</a>
                </nav>

                <button
                    type="button"
                    className="lang-toggle"
                    onClick={toggleLang}
                    aria-label={`${t.langButton} – ${t.langButtonAria}`}
                >
                    <Icon name="globe-simple" />
                    {t.langButton}
                </button>
            </div>
        </header>
    );
}
