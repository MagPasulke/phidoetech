import { useLanguage } from '../i18n/LanguageContext.jsx';
import Icon from './Icon.jsx';
import './Impressum.css';

const NAME = 'Philipp Dölker';
const STREET = 'Oberer Höhenweg 40';
const CITY = '72250 Freudenstadt';
const EMAIL = 'pd@philippdoelker.de';
const PHONE = '+49 176 30792194';
const PHONE_HREF = '+4917630792194';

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
                            {NAME}
                            <br />
                            {STREET}
                            <br />
                            {CITY}
                        </dd>
                    </div>
                    <div className="grid impressum__row">
                        <dt className="meta">{t.impressum.contactLabel}</dt>
                        <dd>
                            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                            <br />
                            <a href={`tel:${PHONE_HREF}`}>{PHONE}</a>
                        </dd>
                    </div>
                </dl>
            </div>
        </main>
    );
}
