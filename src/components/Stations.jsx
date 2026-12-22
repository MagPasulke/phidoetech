import { useLanguage } from '../i18n/LanguageContext.jsx';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import './Stations.css';

// Kalenderjahre je Station, Reihenfolge wie in translations.js:
// Bosch, cbs, Porsche, freiberuflich (läuft bis heute).
const CURRENT_YEAR = new Date().getFullYear();
const SPANS = [
    [2015, 2022],
    [2023, 2023],
    [2023, 2026],
    [2026, CURRENT_YEAR]
];
const FIRST_YEAR = SPANS[0][0];
const YEARS = Array.from({ length: CURRENT_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

export default function Stations() {
    const { t } = useLanguage();
    // Aktuelle Station zuerst
    const stations = t.career.stations
        .map((station, i) => ({ ...station, span: SPANS[i] }))
        .reverse();

    return (
        <section className="section stations" id="career">
            <div className="container">
                <Reveal className="grid section-head">
                    <p className="meta section-head__note">{t.career.eyebrow}</p>
                    <h2 className="section-heading section-head__body">{t.career.heading}</h2>
                </Reveal>

                <ol className="stations__list" reversed>
                    {/* Index statt Firmenname: Der ist übersetzt und würde beim
                        Sprachwechsel neu einhängen und erneut einblenden. */}
                    {stations.map((station, i) => (
                        <Station key={i} data={station} />
                    ))}
                </ol>

                <Reveal className="grid station stations__education">
                    <p className="meta stations__education-label">
                        <Icon name="graduation-cap" />
                        {t.career.educationLabel}
                    </p>
                    <ul className="stations__degrees">
                        {t.career.meta.map((text) => (
                            <li key={text}>{text}</li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}

function Station({ data }) {
    const [from, to] = data.span;

    return (
        <Reveal as="li" className="grid station">
            <div className="station__time">
                <p className="meta station__period">
                    {data.period}
                    {data.now && <span className="tag tag--yellow">{data.now}</span>}
                </p>
                <div className="station__years" aria-hidden="true">
                    {YEARS.map((year) => (
                        <span
                            key={year}
                            className={`station__year${year >= from && year <= to ? ' station__year--active' : ''}`}
                        />
                    ))}
                </div>
            </div>

            <div className="station__who">
                <h3 className="station__company">{data.company}</h3>
                <p className="station__role">{data.role}</p>
            </div>

            <ul className="station__items">
                {data.items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </Reveal>
    );
}
