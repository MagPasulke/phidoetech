import { useLanguage } from '../i18n/LanguageContext.jsx';
import portrait from '../assets/portrait.jpeg';
import Icon from './Icon.jsx';
import './Hero.css';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="hero" id="top">
            <div className="container">
                <p className="meta hero__eyebrow">{t.hero.eyebrow}</p>
                <h1 className="hero__title">
                    {t.hero.title.split('\n').map((line) => (
                        <span key={line} className="hero__title-line">
                            {line}{' '}
                        </span>
                    ))}
                </h1>

                <div className="grid hero__body">
                    <div className="hero__content">
                        <p className="hero__lead">{t.hero.lead}</p>
                        <p className="hero__secondary">{t.hero.secondary}</p>

                        <div className="hero__actions">
                            <a className="button button--primary" href="#contact">
                                {t.hero.ctaPrimary}
                            </a>
                            <a className="button button--quiet" href="#offering">
                                {t.hero.ctaSecondary}
                                <Icon name="arrow-down" />
                            </a>
                        </div>

                        <dl className="hero__facts">
                            {t.hero.stats.map((stat) => (
                                <div key={stat.value} className="hero__fact">
                                    <dt>{stat.value}</dt>
                                    <dd>{stat.label}</dd>
                                </div>
                            ))}
                            <div className="hero__fact">
                                <dt>
                                    <ul className="hero__modules">
                                        {t.hero.modules.map((module) => (
                                            <li key={module}>{module}</li>
                                        ))}
                                    </ul>
                                </dt>
                                <dd>{t.hero.modulesLabel}</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="hero__portrait">
                        <img src={portrait} alt={t.hero.portraitAlt} width="800" height="800" />
                    </div>
                </div>
            </div>
        </section>
    );
}
