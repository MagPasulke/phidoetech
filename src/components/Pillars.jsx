import { useLanguage } from '../i18n/LanguageContext.jsx';
import Illustration from './Illustration.jsx';
import Reveal from './Reveal.jsx';
import './Pillars.css';

export default function Pillars() {
    const { t } = useLanguage();
    const { architect, translate, develop } = t.pillars;

    return (
        <section className="section pillars" id="offering">
            <div className="container">
                <Reveal className="grid section-head">
                    <p className="meta section-head__note">{t.nav.offerings}</p>
                    <div className="section-head__body">
                        <h2 className="pillars__heading">
                            {t.pillars.heading.split(' ').map((word) => (
                                <span key={word}>{word} </span>
                            ))}
                        </h2>
                        <p className="section-sub">{t.pillars.subheading}</p>
                    </div>
                </Reveal>

                <div className="pillars__list">
                    <Pillar data={architect} drawing="layers" tone="blue" />
                    <Pillar data={translate} drawing="signal" tone="yellow" />
                    <Pillar data={develop} drawing="code" tone="green" />
                </div>
            </div>
        </section>
    );
}

function Pillar({ data, drawing, tone }) {
    return (
        <article className="grid pillar">
            <Reveal className="pillar__drawing">
                <Illustration name={drawing} />
            </Reveal>
            <Reveal className="pillar__content" index={1}>
                <span className={`tag tag--${tone}`}>{data.badge}</span>
                <h3 className="pillar__title">{data.title}</h3>
                <p className="pillar__intro">{data.intro}</p>
                <ul className="pillar__items">
                    {data.items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </Reveal>
        </article>
    );
}
