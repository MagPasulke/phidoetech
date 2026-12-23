import { useEffect, useState } from 'react';
import Intro from './components/Intro.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Pillars from './components/Pillars.jsx';
import Stations from './components/Stations.jsx';
import Strength from './components/Strength.jsx';
import Blogs from './components/Blogs.jsx';
import Contact from './components/Contact.jsx';
import Impressum from './components/Impressum.jsx';
import Datenschutz from './components/Datenschutz.jsx';
import Footer from './components/Footer.jsx';

// Eigene Seiten je Route, alles andere zeigt die Startseite.
const PAGES = {
    '/impressum': Impressum,
    '/datenschutz': Datenschutz
};

// Nur Hashes mit führendem Slash sind Routen (#/impressum). Ankerlinks wie
// #career bleiben davon unberührt – sonst würde jeder Nav-Klick die Seite neu
// rendern und den nativen Ankersprung des Browsers abbrechen.
function readRoute() {
    const hash = window.location.hash.replace('#', '');
    return hash.startsWith('/') ? hash : '';
}

function useRoute() {
    const [route, setRoute] = useState(readRoute);

    useEffect(() => {
        const onHashChange = () => setRoute(readRoute());
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    return route;
}

export default function App() {
    const route = useRoute();
    const Page = PAGES[route];

    useEffect(() => {
        // Anker selbst anspringen: Beim Direktaufruf (/#career) und beim Wechsel von einer
        // eigenen Seite gibt es das Ziel erst nach dem Rendern, der Browser findet es nicht.
        const { hash } = window.location;
        const target =
            hash && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null;

        if (target) {
            target.scrollIntoView({ behavior: 'instant' });
        } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, [Page]);

    return (
        <>
            <Intro />
            <Header />
            {Page ? (
                <Page />
            ) : (
                <main>
                    <Hero />
                    <Strength />
                    <Pillars />
                    <Stations />
                    <Blogs />
                    <Contact />
                </main>
            )}
            <Footer />
        </>
    );
}
