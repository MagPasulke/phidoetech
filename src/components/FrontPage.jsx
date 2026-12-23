import { useLanguage } from '../i18n/LanguageContext.jsx';
import './FrontPage.css';

// Pressezeichnungen als Pfade: tone = Fläche im Druckraster, paper = Fläche in Papierfarbe.
const DRAWINGS = {
    // Die Kosten verlassen das Diagramm, der Plan (gestrichelt) nicht.
    money: {
        tone: 'M84 252C158 248 204 236 240 200S300 96 318-10H480V268H84Z',
        dashed: 'M84 252 420 214',
        line: 'M84 40V268H430M84 252C158 248 204 236 240 200S300 96 318-10',
        fine: 'M76 96h8M76 148h8M76 200h8M150 268v8M216 268v8M282 268v8M348 268v8'
    },
    // Strichliste: elf Wochen.
    cutover: {
        tone: 'M306 48a104 104 0 1 0 .1 0Z',
        line: 'M88 82c-4 50 4 102-1 154M120 78c3 54-4 106 1 160M152 84c-3 50 3 100-1 152M183 80c4 52-3 104 1 156M66 214C108 184 158 138 206 104M244 80c-3 54 4 104 0 158M276 84c4 50-3 102 1 152M308 78c-3 54 3 106-1 160M339 82c4 52-4 102 0 154M222 216c44-32 92-76 140-114M404 80c-4 54 3 104-1 156'
    },
    // Eine Büroklammer, geliefert auf der Palette.
    agent: {
        tone: 'M240 24a106 106 0 1 0 .1 0Z',
        paper: 'M104 226h272v16H104ZM104 272h272v14H104ZM116 242h36v30h-36ZM222 242h36v30h-36ZM328 242h36v30h-36Z',
        line: 'M224 92v82a16 16 0 0 0 32 0V62a29 29 0 0 0-58 0v126a42 42 0 0 0 84 0V84M104 226h272v16H104ZM104 272h272v14H104ZM116 242v30h36v-30M222 242v30h36v-30M328 242v30h36v-30'
    }
};

function PressDrawing({ name }) {
    const { tone, dashed, paper, line, fine } = DRAWINGS[name];
    const pattern = `front-page-tone-${name}`;

    return (
        <svg className="front-page__drawing" viewBox="0 0 480 320" focusable="false">
            <pattern
                id={pattern}
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
            >
                <circle cx="3.5" cy="3.5" r="2.1" />
            </pattern>
            <path className="front-page__tone" fill={`url(#${pattern})`} d={tone} />
            {dashed && <path className="front-page__dashed" d={dashed} />}
            {paper && <path className="front-page__paper" d={paper} />}
            <path d={line} />
            {fine && <path className="front-page__fine" d={fine} />}
        </svg>
    );
}

// Titelseite einer erfundenen Zeitung für das Intro: Kopf, Aufmacher und zwei kleine Meldungen.
// Bewusst ohne Überschriften-Elemente, die Satire gehört nicht in die Gliederung der Seite.
export default function FrontPage({ id, more }) {
    const { issue, price, articles } = useLanguage().t.intro;
    const { paper, topic, headline, deck, body } = articles[id];

    return (
        <div className="front-page">
            <div className="front-page__masthead">
                <p className="front-page__name">{paper}</p>
                <p className="front-page__meta">
                    <span>{issue}</span>
                    <span>{price}</span>
                </p>
            </div>
            <p className="front-page__topic">{topic}</p>
            <p className="front-page__headline">{headline}</p>
            <p className="front-page__deck">{deck}</p>
            <div className="front-page__lead">
                <PressDrawing name={id} />
                <p>{body}</p>
            </div>
            <div className="front-page__more">
                {more.map((other) => (
                    <div key={other}>
                        <p className="front-page__title">{articles[other].headline}</p>
                        <p>{articles[other].body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
