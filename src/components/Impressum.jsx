import { useLanguage } from '../i18n/LanguageContext.jsx';
import { owner } from '../i18n/translations.js';
import Icon from './Icon.jsx';
import './Impressum.css';

export default function Impressum() {
    const { t } = useLanguage();

    return (
        <main className="impressum-page">
            <div className="container">
                <a className="impressum__back" href="#top">
                    <Icon name="arrow-left" />
                    {t.impressum.back}
                </a>

                <div className="grid section-head">
                    <p className="meta section-head__note">{t.impressum.eyebrow}</p>
                    <h1 className="section-heading section-head__body">{t.impressum.heading}</h1>
                </div>

                <dl className="impressum__list">
                    <div className="grid impressum__row">
                        <dt className="meta">{t.impressum.providerLabel}</dt>
                        <dd>
                            {owner.name}
                            <br />
                            {owner.street}
                            <br />
                            {owner.city}
                        </dd>
                    </div>
                    <div className="grid impressum__row">
                        <dt className="meta">{t.impressum.contactLabel}</dt>
                        <dd>
                            <a href={`mailto:${owner.email}`}>{owner.email}</a>
                            <br />
                            <a href={`tel:${owner.phoneHref}`}>{owner.phone}</a>
                        </dd>
                    </div>
                </dl>
            </div>
        </main>
    );
}
