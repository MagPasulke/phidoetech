# AGENTS.md — Dev Agent Guidelines

Guidelines für die Entwicklung an dieser Homepage. Diese Datei richtet sich an KI-Coding-Agents und Entwickler:innen.

## Projektüberblick

Statische Single-Page-Homepage für einen freiberuflichen SAP-Softwareentwickler & -Architekten.
Gehostet über **GitHub Pages** mit eigener Domain. Zweisprachig (Deutsch/Englisch), umschaltbar per Button.
Ziel: hochwertiger, ruhiger Auftritt im **minimalistischen Editorial-Stil** (warmes Monochrom, Serifen-Überschriften, sparsame Pastelltöne).

## Tech-Stack

- **Build:** Vite 8 (`vite.config.js`, `base: '/'` wegen Custom Domain)
- **UI:** React 19 (function components + hooks, keine Klassen)
- **Komponentenbibliothek:** keine, nur eigene Komponenten
- **Schriften:** Newsreader, Geist, Geist Mono (OFL), selbst gehostet in `src/assets/fonts/`
- **Icons:** Phosphor (Bold, MIT) als Inline-SVG in `Icon.jsx`
- **Styling:** plain CSS pro Komponente + globale Design-Tokens (kein CSS-Framework, kein CSS-in-JS)
- **i18n:** eigener React-Context, keine externe Library

## Projektstruktur

```
index.html                     Einstiegspunkt, Meta/SEO, Favicon, Font-Preload
vite.config.js                 Vite-Konfiguration
public/                        CNAME, favicon.svg
src/
  main.jsx                     Root-Render, globale Styles, LanguageProvider
  App.jsx                      Seitengerüst: Routing, Ankersprünge, Section-Reihenfolge
  i18n/
    LanguageContext.jsx        LanguageProvider + useLanguage()-Hook, Default-Sprache 'de'
    translations.js            ALLE Texte (de/en) + Kontaktdaten + Blogartikel, Single Source of Truth
  components/                  je .jsx + .css, in Seitenreihenfolge
    Intro                      Start-Animation: Titelseiten, dann „Wild.“, geht in die Homepage über
    FrontPage                  Titelseite einer erfundenen Zeitung, nur für das Intro
    Header                     Sticky-Nav, Marke, Ankerlinks, Sprach-Toggle
    Hero                       Überschrift über volle Breite, Fakten links, Porträt rechts
    Strength                   Meine Stärke: Aussage links, drei Stufen rechts
    Pillars                    Drei Schwerpunkte mit je einer Zeichnung
    Stations                   Werdegang als Register, neueste Station zuerst, mit Jahresleiste
    Blogs                      LinkedIn-Artikel als Liste mit Themenfilter
    Contact                    CTA (E-Mail) + Social-Links (LinkedIn, GitHub)
    Footer                     Marke, Copyright, Links zu Impressum und Datenschutz
    Impressum                  Eigene Seite unter der Hash-Route #/impressum
    Datenschutz                Eigene Seite unter der Hash-Route #/datenschutz
    Icon                       Inline-SVG-Icons (Phosphor + Markenzeichen)
    Illustration               Eigene Strichzeichnungen zu den Schwerpunkten
    Reveal                     Einblenden beim Scrollen
  styles/
    global.css                 @font-face, Design-Tokens, Reset, Utilities
  assets/
    fonts/                     woff2-Dateien + OFL-Lizenztexte
    portrait.jpeg              Porträtbild
```

### Konventionen

- **Eine Komponente = ein Ordnerpaar** `ComponentName.jsx` + `ComponentName.css`. CSS wird oben in der `.jsx` importiert.
- Komponenten sind **PascalCase**, benannte Datei = Default-Export.
- CSS-Klassen folgen **BEM-ähnlich**: `block`, `block__element`, `block--modifier` (z. B. `hero__title`, `station__year--active`).
- **Neue Icons** als Phosphor-Bold-Pfad in `Icon.jsx` ergänzen und per `<Icon name="…" />` nutzen. Kein Icon-Paket installieren.
- **Neue Station:** Kalenderjahre auch in `SPANS` (`Stations.jsx`) ergänzen, gleiche Reihenfolge wie in `translations.js`.
- **Neuer Blog-Tag:** Farbe in `TONES` (`Blogs.jsx`) zuordnen.
- **Intro:** läuft nur beim frischen Aufruf der Startseite, nicht beim Neuladen, Zurückgehen, über Direktlinks oder bei reduzierter Bewegung. Nichts im Browser speichern, um es zu steuern. Zum Ansehen einen neuen Tab öffnen.
- **Neue Titelseite:** Text in `intro.articles` (`translations.js`), Zeichnung in `DRAWINGS` (`FrontPage.jsx`), Zeitpunkt in `PAGES` (`Intro.jsx`), überall mit derselben ID.
- Keine neuen Dependencies ohne Not — Stack bewusst schlank halten.

## Inhalte & i18n

- **Niemals Texte in Komponenten hardcoden.** Alle sichtbaren Strings gehören nach `translations.js` unter `de` und `en` — beide Sprachen immer parallel pflegen.
- Struktur der Übersetzungen spiegelt die Sektionen (`nav`, `intro`, `hero`, `strength`, `pillars`, `career`, `blogs`, `contact`, `impressum`, `datenschutz`, `footer`).
- Aufzählungen/Listen als Arrays (`hero.modules`, `hero.stats`, `strength.steps`, `pillars.*.items`, `career.stations`) und im JSX per `.map()` rendern.
- Zugriff im Component: `const { t } = useLanguage();` → `t.hero.lead`.
- Default-Sprache ist **Deutsch** (`getInitialLang` in `LanguageContext.jsx`).
- `intro.articles` ist Satire: Zeitungen, Firmen, Zahlen und Zitate frei erfinden, nie an echte Kunden oder Projekte anlehnen. Der Hinweis `intro.note` bleibt immer sichtbar.

## Styling & Design

Vor jeder Änderung an Aussehen, Layout oder CSS den Skill `pd-corp-design` laden (`.agents/skills/pd-corp-design/SKILL.md`). Dort stehen alle Gestaltungsregeln, Tokens, Utilities, Breakpoints und Vorgaben zu Bewegung und Barrierefreiheit. Er baut auf `minimalist-ui` auf und hat bei Widersprüchen Vorrang.

Gestaltungsregeln nur dort pflegen, nicht hier. `minimalist-ui` stammt von Dritten und bleibt unverändert.

## Tonfall (Content)

- Deutsch: professionell, präzise, selbstbewusst — **nicht überheblich**. Partnerschaftlich, „auf Augenhöhe".
- Anrede auf der Homepage: „ihr“ und „euch“. Rechtstexte wie das Impressum siezen.
- Kurze, aktive Sätze; Fachbegriffe (ABAP, RAP, CAP, BTP, Fiori) korrekt und konsistent schreiben.
- Englische Version sinngemäß, nicht wörtlich — idiomatisch und gleichwertig knapp.
- Marketing-Floskeln vermeiden; Substanz und konkrete Fähigkeiten in den Vordergrund.

## Workflow

- **Dev-Server:** `npm run dev` — **Build:** `npm run build` — **Preview:** `npm run preview`.
- Nach Änderungen den Build grün halten (`npm run build`) bevor committet wird.
- **Commits:** immer nach [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <beschreibung>`, Scope optional. Kurz und präzise, Bulletpoints für Details im Body.
  - Typen: `feat`, `fix`, `content` (Texte, Blogartikel), `docs`, `style`, `refactor`, `perf`, `build`, `ci`, `chore`
  - Beispiele: `feat(hero): add portrait`, `content(blogs): add article on CAP flows`
- **PR-Titel:** gleiches Format. PRs werden per Squash gemergt, der PR-Titel wird zur Commit-Message auf `main`.
- **Branches:** Feature-Arbeit auf `feat/<thema>`, Default-Branch ist `main`.
- Keine `dist/` oder `node_modules/` committen (siehe `.gitignore`).

## Deployment

- Ziel: **GitHub Pages** + Custom Domain, daher `base: '/'` beibehalten.
- Nur statische Assets — keine serverseitige Logik, keine Secrets im Repo.

## Do / Don't

- ✅ Neue Sektion = neues Komponentenpaar + Eintrag in `App.jsx` + Texte in `translations.js` (de/en).
- ✅ Vor UI-Änderungen `pd-corp-design` laden.
- ❌ Keine hardcodierten Texte, keine Inline-Styles für Wiederverwendbares, keine UI-Frameworks (auch kein UI5).
- ❌ Keine Über-Abstraktion — die Seite ist bewusst einfach und statisch.
