import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import portrait from '../assets/portrait.jpeg';
import FrontPage from './FrontPage.jsx';
import './Intro.css';

// at = Start in Sekunden, turn = Schieflage in Grad, more = die kleinen Meldungen darunter
const PAGES = [
    { id: 'money', more: ['core', 'hypercare'], at: 0, turn: -5 },
    { id: 'cutover', more: ['fit', 'golive'], at: 1.65, turn: 4 },
    { id: 'agent', more: ['pilot', 'fit'], at: 3.2, turn: -3 }
];
const SHEET_AT = 4.95; // Das eigene Blatt gleitet herein
const OFFER_AT = 6.1; // Der zweite Satz erscheint
const GROW_AT = 7.7; // Das Blatt beginnt zu wachsen

// Millisekunden
const GROW = 900; // Das Blatt wächst zur Seite
const REVEAL = 550; // Die Homepage erscheint
const LEAVE = 300; // Übersprungen, wie .intro--leaving
const FONT_TIMEOUT = 800;

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const FONTS = ['400 1em "Newsreader Display"', '400 1em "Geist"', '400 1em "Geist Mono"'];
const MODIFIERS = ['Shift', 'Control', 'Alt', 'Meta'];

// Nur beim frischen Aufruf der Startseite: nicht beim Neuladen, Zurückgehen oder über
// Direktlinks wie #career. Dafür muss nichts im Browser gespeichert werden.
// color-mix ist die jüngste genutzte CSS-Funktion, Browser ohne sie zeigen gleich die Homepage.
function shouldPlay() {
    const [visit] = performance.getEntriesByType('navigation');

    return (
        visit?.type === 'navigate' &&
        !window.location.hash &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
        CSS.supports('color', 'color-mix(in srgb, red, red)')
    );
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const tabVisible = () =>
    new Promise((resolve) => {
        if (document.hidden) {
            document.addEventListener('visibilitychange', resolve, { once: true });
        } else {
            resolve();
        }
    });

// Los geht es, sobald der Tab zu sehen ist und die Schriften geladen sind. Sonst springen die
// Schlagzeilen mitten im Flug um.
function useReady() {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let active = true;
        const fonts = Promise.allSettled(FONTS.map((font) => document.fonts.load(font)));
        Promise.all([tabVisible(), Promise.race([fonts, wait(FONT_TIMEOUT)])]).then(() => {
            if (active) setReady(true);
        });
        return () => {
            active = false;
        };
    }, []);

    return ready;
}

// Wer tippt, scrollt, wischt oder navigiert, will zur Seite: Jede dieser Eingaben überspringt.
function useSkip(onDone) {
    const [leaving, setLeaving] = useState(false);

    const skip = useCallback(() => {
        setLeaving(true);
        setTimeout(onDone, LEAVE);
    }, [onDone]);

    useEffect(() => {
        const listeners = new AbortController();
        const { signal } = listeners;
        const onKey = ({ key }) => {
            if (!MODIFIERS.includes(key)) skip();
        };
        window.addEventListener('keydown', onKey, { signal });
        ['wheel', 'touchmove', 'hashchange'].forEach((type) =>
            window.addEventListener(type, skip, { passive: true, signal })
        );
        return () => listeners.abort();
    }, [skip]);

    return [leaving, skip];
}

function boxOf(element) {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { left, top, width, height };
}

// Transform, der ein Element vom Zielrechteck auf das Startrechteck legt
const onto = (from, to) =>
    `translate(${from.left - to.left}px, ${from.top - to.top}px) ` +
    `scale(${from.width / to.width}, ${from.height / to.height})`;

// Titelseiten wirbeln ins Bild wie im alten Kino. Das eigene Blatt kommt anders, ruhig und
// gerade, mit zwei Schlägen: „Wild.“, Pause, Angebot. Dann wird es zur Homepage: Es wächst,
// Marke und Porträt wandern an ihren Platz.
function Show({ onDone }) {
    const { t } = useLanguage();
    const { skip, note, claim, offer } = t.intro;
    const ready = useReady();
    const [leaving, leave] = useSkip(onDone);
    const [targets, setTargets] = useState(null); // Plätze auf der Homepage, sobald das Blatt wächst
    const root = useRef(null);

    // Währenddessen nicht scrollen
    useLayoutEffect(() => {
        const { classList } = document.documentElement;
        classList.add('is-intro');
        return () => classList.remove('is-intro');
    }, []);

    useEffect(() => {
        if (!ready) return undefined;
        const timer = setTimeout(() => {
            setTargets({
                mark: boxOf(document.querySelector('.site-header .brand__mark')),
                portrait: boxOf(document.querySelector('.hero__portrait img'))
            });
        }, GROW_AT * 1000);
        return () => clearTimeout(timer);
    }, [ready]);

    // Erst wachsen, dann ausblenden: Schon eine wartende Deckkraft-Animation auf voller Fläche
    // ließ die Homepage in Firefox durchblitzen.
    useLayoutEffect(() => {
        if (!targets) return undefined;
        const find = (name) => root.current.querySelector(`.${name}`);
        const running = [];
        const animate = (element, keyframes, duration, easing) => {
            const animation = element.animate(keyframes, { duration, easing, fill: 'both' });
            running.push(animation);
            return animation.finished;
        };
        const travel = (name, from) => {
            const element = find(name);
            const start = onto(boxOf(from), boxOf(element));
            return animate(element, [{ transform: start }, { transform: 'none' }], GROW, EASE);
        };

        let active = true;
        const grow = async () => {
            await Promise.all([
                travel('intro__cover', find('intro__sheet')),
                travel('intro__fly--mark', find('intro__mark')),
                travel('intro__fly--portrait', find('intro__photo').firstElementChild),
                // Der Text bleibt beim Wachsen noch kurz stehen, das schenkt ihm Lesezeit.
                animate(
                    find('intro__page--own'),
                    [{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0, offset: 0.8 }, { opacity: 0 }],
                    GROW
                )
            ]);
            find('intro__stage').hidden = true;
            await animate(find('intro__cover'), [{ opacity: 1 }, { opacity: 0 }], REVEAL, 'ease-out');
            if (active) onDone();
        };
        grow().catch(() => {}); // abgebrochen, weil übersprungen

        return () => {
            active = false;
            running.forEach((animation) => animation.cancel());
        };
    }, [targets, onDone]);

    const states = [ready && 'playing', targets && 'growing', leaving && 'leaving'];
    const className = ['intro', ...states.filter(Boolean).map((state) => `intro--${state}`)].join(' ');

    return (
        <div ref={root} className={className} data-nosnippet="">
            <button type="button" className="intro__skip" onClick={leave}>
                {skip}
            </button>
            <div aria-hidden="true">
                <div className="intro__stage">
                    {PAGES.map(({ id, more, at, turn }) => (
                        <div
                            key={id}
                            className="intro__page"
                            style={{ '--at': `${at}s`, '--turn': `${turn}deg` }}
                        >
                            <FrontPage id={id} more={more} />
                        </div>
                    ))}
                </div>
                {targets && <div className="intro__cover" />}
                <div
                    className="intro__page intro__page--own"
                    style={{ '--at': `${SHEET_AT}s`, '--offer-at': `${OFFER_AT}s` }}
                >
                    <div className="intro__sheet">
                        <p className="intro__masthead">
                            <span className="intro__mark">PD</span>
                        </p>
                        <p className="intro__claim">{claim}</p>
                        <p className="intro__offer">{offer}</p>
                        <div className="intro__photo">
                            <img src={portrait} alt="" width="800" height="800" />
                        </div>
                    </div>
                </div>
                {targets && (
                    <>
                        <span className="brand__mark intro__fly intro__fly--mark" style={targets.mark}>
                            PD
                        </span>
                        <img
                            className="intro__fly intro__fly--portrait"
                            src={portrait}
                            alt=""
                            style={targets.portrait}
                        />
                    </>
                )}
                <p className="meta intro__note">{note}</p>
            </div>
        </div>
    );
}

// Start-Animation vor der Homepage
export default function Intro() {
    const [playing, setPlaying] = useState(shouldPlay);
    const finish = useCallback(() => setPlaying(false), []);

    return playing ? <Show onDone={finish} /> : null;
}
