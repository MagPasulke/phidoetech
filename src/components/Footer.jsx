import { useLanguage } from '../i18n/LanguageContext.jsx';
import './Footer.css';

export default function Footer() {
    const { t } = useLanguage();
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="container site-footer__inner">
                <p className="site-footer__role">{t.footer.role}</p>
                <p>
                    © {year} · {t.footer.rights}
                </p>
                <a className="site-footer__link" href="#/impressum">
                    {t.footer.impressum}
                </a>
            </div>
        </footer>
    );
}
