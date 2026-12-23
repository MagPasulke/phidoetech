export const translations = {
    de: {
        langButton: 'EN',
        langButtonAria: 'Switch to English',
        brand: 'Developer & Architect',
        homeAria: 'Zur Startseite',
        navAria: 'Hauptnavigation',
        nav: {
            offerings: 'Mein Beitrag',
            career: 'Werdegang',
            blogs: 'Blog',
            contact: 'Kontakt'
        },
        intro: {
            skip: 'Überspringen',
            note: 'Alle Meldungen frei erfunden',
            claim: 'Wild.',
            offer: 'Machen wir bei euch\nlieber anders.',
            issue: 'Nr. 217',
            price: 'Preis: 1 Change Request',
            // Satire: Zeitungen, Firmen, Zahlen und Zitate sind frei erfunden.
            articles: {
                money: {
                    paper: 'Migrations-Anzeiger',
                    topic: 'S/4HANA',
                    headline: '84 Millionen Euro,\u00a0null Buchungen',
                    deck: 'S/4HANA-Projekt gescheitert. Vorstand: „Das Zielbild war sehr schön“',
                    body:
                        'Nach vier Jahren und 84 Millionen Euro hat ein Knopfhersteller sein S/4HANA-Projekt eingestellt. Im neuen System wurde kein einziger Beleg gebucht. „Wir haben viel gelernt“, erklärte der Vorstand. Was genau, soll ein Folgeprojekt klären. Zielarchitektur und Wirklichkeit seien sich in all den Jahren nie begegnet, heißt es aus dem Lenkungskreis. Das Altsystem läuft unterdessen weiter. Es hat von allem nichts mitbekommen.'
                },
                cutover: {
                    paper: 'Cutover-Kurier',
                    topic: 'S/4HANA',
                    headline: 'Cutover-Wochenende geht in die elfte Woche',
                    deck: 'Projektleitung spricht von einem „langen Samstag“',
                    body:
                        'Was an einem Freitagabend mit Pizza begann, dauert an. Das Cutover-Team eines Schirmherstellers hat den Projektraum seit elf Wochen nicht verlassen. „Wir sind bei Schritt 38 von 4.112“, sagt der Cutover-Manager. Der Plan sei gut, nur die Reihenfolge stimme nicht. Angehörige dürfen sonntags zu Besuch kommen. Einen Rückfallplan gibt es. Er liegt auf dem Laufwerk, das als Erstes migriert wurde.'
                },
                agent: {
                    paper: 'Der Tägliche Dump',
                    topic: 'SAP BAIP',
                    headline: 'KI\u2011Agent bestellt 40.000 Paletten Büroklammern',
                    deck: 'Die Freigabe erteilte ein zweiter Agent',
                    body:
                        'Der Einkaufsagent eines Schreibwarenhändlers hat in der Nacht zu Montag 40.000 Paletten Büroklammern bestellt. Auslöser war ein Meldebestand, den 2009 jemand zu Testzwecken gepflegt hatte. Um 3:14 Uhr gab ein zweiter Agent die Bestellung frei. Er lobte die „schlüssige Argumentation“ des ersten. Ein Berechtigungskonzept war für Phase zwei vorgesehen. Das Lager meldet Vollauslastung bis 2061.'
                },
                core: {
                    headline: 'Clean Core entdeckt, darunter 12.000 Z-Programme',
                    body:
                        'Bei Arbeiten am Fundament eines ERP-Systems sind Entwickler auf 12.000 Z-Programme gestoßen. Die ältesten Funde stammen aus dem Jahr 1997 und laufen täglich. Wofür, ist unklar. Ein Kommentar im Quelltext lautet „nur vorübergehend“. Der Clean Core selbst ist gut erhalten, allerdings sehr klein. Fachleute raten, vorerst nichts zu berühren.'
                },
                hypercare: {
                    headline: 'Hypercare feiert dritten Geburtstag',
                    body:
                        'Vier Wochen waren geplant, drei Jahre sind es geworden. Die Hypercare-Phase eines Kerzenherstellers feierte am Dienstag Geburtstag. 1.900 Tickets sind offen, alle mit Priorität eins, seit die übrigen Prioritäten aufgebraucht sind. „Stabil wird es nach dem nächsten Release“, sagt die Projektleitung. Das sagt sie seit dem ersten. Die Berater haben inzwischen eigene Parkplätze.'
                },
                fit: {
                    headline: 'Fit-to-Standard: Nichts passt',
                    body:
                        'Der Standard ist gut, nur das Unternehmen ist anders. Zu diesem Ergebnis kommt ein Hersteller von Kuckucksuhren nach 312 Workshops. Jede Abteilung konnte belegen, dass gerade ihr Prozess einzigartig ist. Allein für die Urlaubsfreigabe entstehen vier Erweiterungen. „Wir bleiben nah am Standard“, betont der Fachbereich. Gemeint ist der Standard von 1998.'
                },
                golive: {
                    headline: 'Go-live zum siebten Mal verschoben',
                    body:
                        'Der Go-live eines Drachenbauers verschiebt sich erneut. Grund sind Testdaten, die sich als echte Daten herausstellten, und echte Daten, die sich als Testdaten herausstellten. Der Projektstatus bleibt grün. „Grün bedeutet, dass wir eine Farbe haben“, erläutert das Projektbüro. Die Einladungen zur Go-live-Feier behalten ihre Gültigkeit. Das Buffet nicht.'
                },
                pilot: {
                    headline: 'BAIP-Pilot findet keine Landebahn',
                    body:
                        'Gestartet ist er mit großem Applaus, gelandet ist er nie. Der BAIP-Pilot eines Gartenzwergherstellers kreist seit dem Sommer über dem Produktivsystem. An Bord sind acht Use Cases und ein Lenkungskreis. „Die Aussicht ist fantastisch“, heißt es aus dem Cockpit. Für eine Landung fehlen Daten, Berechtigungen und jemand, der den Prozess kennt. Der Treibstoff reicht bis zum Ende des Geschäftsjahres.'
                }
            }
        },
        hero: {
            eyebrow: 'SAP Developer & Solutions Architect',
            title: 'Enterprise SAP Lösungen,\ndie echten Mehrwert schaffen.',
            lead: 'Über 10 Jahre Erfahrung in SAP Development & Architektur.',
            secondary:
                'Lösungsarchitekturen für Business-Anwendungen auf S/4HANA und der SAP Business Technology Platform (BTP).',
            modulesLabel: 'Funktionales Wissen',
            modules: ['WM', 'EWM', 'IM', 'SD'],
            ctaPrimary: 'Zusammenarbeit anfragen',
            ctaSecondary: 'Angebot entdecken',
            portraitAlt: 'Porträtfoto – SAP Developer & Solutions Architect',
            stats: [
                { value: '10+', label: 'Jahre SAP' },
                { value: 'S/4HANA', label: '& BTP' },
                { value: 'ABAP · CAP · UI5', label: 'Full Stack' }
            ]
        },
        pillars: {
            heading: 'Konzipieren. Übersetzen. Entwickeln.',
            subheading:
                'Von der Architektur bis zur Codezeile.',
            architect: {
                badge: 'Architektur & Projektleitung',
                title: 'Ich konzipiere',
                intro:
                    'Vom Zielbild zur tragfähigen Lösung. Über Systeme und Teams hinweg.',
                items: [
                    '(Teil-)Projektleitung von Entwicklungs- & Integrationsprojekten',
                    'Design plattformübergreifender Enterprise-IT-Lösungen',
                    'Technische Zielarchitekturen & Roadmaps'
                ]
            },
            translate: {
                badge: 'Vermittlung & Kommunikation',
                title: 'Ich übersetze',
                intro:
                    'Ich verbinde Welten, die selten dieselbe Sprache sprechen.',
                items: [
                    'Brücke zwischen SAP- und Non-SAP-Dev-Teams',
                    'Technische Sachverhalte für die Führungsebene übersetzt',
                    'Anforderungen und Machbarkeit in Einklang gebracht'
                ]
            },
            develop: {
                badge: 'Hands-on Development',
                title: 'Ich entwickle',
                intro:
                    'Modern, clean und cloud-ready – von der Schnittstelle bis zur fertigen App oder zum Agenten.',
                items: [
                    'Moderne ABAP (RAP) & BTP CAP (Node.js) Entwicklung',
                    'Interface Design & Development (OData, MQTT, SOAP, IDoc/ALE, Event Driven)',
                    'AI-Integration & MCP-Server für SAP'
                ]
            }
        },
        career: {
            eyebrow: 'Erfahrung im anspruchsvollen Automotive- & Beratungsumfeld',
            heading: 'Werdegang',
            educationLabel: 'Ausbildung',
            stations: [
                {
                    period: '2015 – 2022',
                    company: 'Robert Bosch GmbH',
                    role: 'Development Lead Intralogistics',
                    items: [
                        'Software-Architekt für SAP Warehousing – Anwendungen im Einsatz in über 70 Werken',
                        'Entwicklung von Standarderweiterungen, APIs, Fiori-Apps auf ECC & S/4HANA',
                        'Steuerung & Coaching von Near- und Offshore-Teams in Indien, China und Polen'
                    ]
                },
                {
                    period: '2023',
                    company: 'cbs Corporate Business Solutions',
                    role: 'Senior Solution Architect',
                    items: [
                        'S/4HANA-Architektur & Landscape-Design für Industrieunternehmen',
                        'Workstream Lead in S/4HANA-Transformationsprojekten',
                        'Fokus auf den Themen Entwicklungsprozesse und S/4HANA Extensibility'
                    ]
                },
                {
                    period: '2023 – 2026',
                    company: 'Dr. Ing. h.c. F. Porsche AG',
                    role: 'Solutions & Software Architekt',
                    items: [
                        'Teilprojektleitung & Architektur der S/4HANA Code Conversion der SAP-Produktionslogistik-Landschaft',
                        'Re-Design der SAP Release- und Deploymentprozesse',
                        'Topic Lead: AI-assisted ABAP Development',
                        'Entwicklung MCP-Server für S/4HANA & Cloud ALM auf der BTP'
                    ]
                },
                {
                    period: 'seit 08/2026',
                    company: 'Freiberuflich',
                    role: 'SAP-Entwickler & Solution Architect',
                    now: 'Heute',
                    items: [
                        'Entwicklung, Architektur und (Teil-)Projektleitung auf S/4HANA und der SAP BTP/BAIP',
                        'ABAP RAP, BTP CAP (Node.js), Fiori, Schnittstellenentwicklung, AI-Integration'
                    ]
                }
            ],
            meta: [
                'M.Sc. Business Information Technology, HTWG Konstanz',
                'B.Eng. Wirtschaftsingenieurwesen, DHBW Stuttgart'
            ]
        },
        strength: {
            label: 'Meine Stärke',
            claim: 'Vielseitigkeit über Rollen und Abstraktionsebenen hinweg',
            steps: [
                { link: 'von', text: 'Hands-on-Entwicklung' },
                { link: 'über', text: 'die Leitung von Entwicklungs- und Architekturprojekten' },
                { link: 'bis zum', text: 'Mentoring' }
            ],
            closing:
                'Tiefes technisches Know-how gepaart mit der Fähigkeit, Teams auf Augenhöhe zu führen.'
        },
        blogs: {
            eyebrow: 'Blog & Artikel',
            heading: 'Von der Werkbank',
            subheading: 'Experimente und Tech-Demos.',
            filterAll: 'Alle',
            filterLabel: 'Nach Thema filtern',
            readCta: 'Auf LinkedIn lesen'
        },
        contact: {
            heading: 'Lasst uns sprechen',
            body:
                'Ihr plant ein S/4HANA-Projekt, eine BTP-Erweiterung oder den Einsatz von AI Agenten? Oder braucht ihr Unterstützung bei eurer Clean-Core-Strategie? Ich freue mich auf eure Nachricht.',
            cta: 'E-Mail schreiben',
            linkedin: 'LinkedIn',
            github: 'GitHub'
        },
        impressum: {
            eyebrow: 'Rechtliches',
            heading: 'Impressum',
            providerLabel: 'Angaben gemäß § 5 DDG',
            contactLabel: 'Kontakt',
            back: 'Zurück zur Startseite'
        },
        // Beschreibt, was die Website tatsächlich tut: bei neuen Diensten, Cookies oder
        // externen Anfragen anpassen. \u00ad ist eine Trennstelle für schmale Displays.
        datenschutz: {
            heading: 'Datenschutz\u00aderklärung',
            updated: 'Stand: Dezember 2026',
            lead: 'Diese Website kommt ohne Cookies und ohne Tracking aus. Personenbezogene Daten fallen nur an, wenn Sie die Seite aufrufen oder mit mir Kontakt aufnehmen.',
            controller: 'Verantwortlicher',
            processing: [
                {
                    heading: 'Hosting',
                    text: [
                        'Diese Website liegt bei GitHub Pages, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA. Beim Aufruf überträgt Ihr Browser Daten an GitHub, darunter Ihre IP-Adresse, die angeforderte Datei und üblicherweise Angaben zu Browser und Betriebssystem. GitHub protokolliert und speichert die IP-Adresse nach eigenen Angaben zu Sicherheitszwecken.',
                        'Das ist nötig, um Ihnen die Website anzuzeigen und sie zu schützen. Ohne IP-Adresse lässt sie sich nicht ausliefern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f der Datenschutz-Grundverordnung (DSGVO). Mein berechtigtes Interesse ist der sichere und zuverlässige Betrieb dieser Website.',
                        'Empfänger sind GitHub und dessen Dienstleister. GitHub verarbeitet Daten auch in den USA. Grundlage der Übermittlung ist der Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework (Beschluss (EU) 2023/1795, Art. 45 DSGVO). GitHub ist dafür zertifiziert.',
                        'Eine konkrete Speicherdauer nennt GitHub nicht. Sie richtet sich laut GitHub nach dem Zweck der Erhebung und nach gesetzlichen Pflichten.'
                    ],
                    link: {
                        label: 'Datenschutz bei GitHub',
                        href: 'https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement'
                    }
                },
                {
                    heading: 'E-Mail und Telefon',
                    text: [
                        'Wenn Sie mir schreiben oder mich anrufen, verarbeite ich Ihre Kontaktdaten und den Inhalt Ihrer Anfrage, um sie zu beantworten. Ihre Angaben sind freiwillig. Ohne Kontaktdaten kann ich Ihnen aber nicht antworten.',
                        'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen Vertrag mit Ihnen oder dessen Vorbereitung geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist es, Anfragen zu beantworten. Daten erhalten dabei auch die beteiligten Mail- und Telefonanbieter.',
                        'Ich lösche Ihre Daten, sobald ich sie für Ihr Anliegen nicht mehr brauche. Gilt eine gesetzliche Aufbewahrungsfrist, lösche ich sie nach deren Ablauf, zum Beispiel Geschäftsbriefe nach sechs und Buchungsbelege nach acht Jahren (§ 147 Abgabenordnung, Art. 6 Abs. 1 lit. c DSGVO).'
                    ]
                },
                {
                    heading: 'Externe Links',
                    text: [
                        'Diese Website verlinkt auf andere Anbieter, zum Beispiel LinkedIn und GitHub. Erst wenn Sie einen Link anklicken, ruft Ihr Browser die fremde Seite auf. Dort gelten die Datenschutzhinweise des jeweiligen Anbieters.'
                    ]
                },
                {
                    heading: 'Cookies und Tracking',
                    text: [
                        'Diese Website setzt keine Cookies und legt nichts im Local Storage oder Session Storage Ihres Browsers ab. Sie enthält keine Analyse-, Werbe- oder Trackingdienste. Schriften, Bilder und Skripte gehören zur Website selbst. Beim Aufruf wird nichts von anderen Anbietern nachgeladen.'
                    ]
                }
            ],
            objection: {
                heading: 'Widerspruchs\u00adrecht',
                lead: 'Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit der Verarbeitung Ihrer Daten zu widersprechen, soweit sie auf Art. 6 Abs. 1 lit. f DSGVO beruht.',
                text: [
                    'Das betrifft das Hosting und Anfragen ohne Bezug zu einem Vertrag.',
                    'Nach einem Widerspruch verarbeite ich die Daten nicht mehr, es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Art. 21 DSGVO).'
                ],
                how: 'Eine formlose Nachricht genügt:'
            },
            rights: {
                heading: 'Weitere Rechte',
                text: ['Unter den gesetzlichen Voraussetzungen haben Sie mir gegenüber außerdem diese Rechte:'],
                items: [
                    { name: 'Auskunft', article: 'Art. 15 DSGVO' },
                    { name: 'Berichtigung', article: 'Art. 16 DSGVO' },
                    { name: 'Löschung', article: 'Art. 17 DSGVO' },
                    { name: 'Einschränkung der Verarbeitung', article: 'Art. 18 DSGVO' },
                    { name: 'Datenübertragbarkeit', article: 'Art. 20 DSGVO' }
                ]
            },
            complaint: {
                heading: 'Beschwerderecht',
                text: [
                    'Sind Sie der Ansicht, dass die Verarbeitung Ihrer Daten gegen die DSGVO verstößt, können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere in dem EU-Mitgliedstaat, in dem Sie leben oder arbeiten oder in dem der mutmaßliche Verstoß geschehen ist (Art. 77 DSGVO).',
                    'Für mich zuständig ist:'
                ],
                link: 'Website der Aufsichtsbehörde'
            }
        },
        footer: {
            role: 'SAP Developer & Solutions Architect',
            rights: 'Alle Rechte vorbehalten.',
            impressum: 'Impressum',
            datenschutz: 'Datenschutz'
        }
    },
    en: {
        langButton: 'DE',
        langButtonAria: 'Zu Deutsch wechseln',
        brand: 'Developer & Architect',
        homeAria: 'Home',
        navAria: 'Main navigation',
        nav: {
            offerings: 'How I contribute',
            career: 'Career',
            blogs: 'Blog',
            contact: 'Contact'
        },
        intro: {
            skip: 'Skip',
            note: 'All stories are made up',
            claim: 'Wild.',
            offer: 'Let’s do yours\ndifferently.',
            issue: 'No. 217',
            price: 'Price: 1 change request',
            articles: {
                money: {
                    paper: 'The Migration Monitor',
                    topic: 'S/4HANA',
                    headline: '€84 million spent, zero postings made',
                    deck: 'S/4HANA project fails. Board: “The target picture was beautiful”',
                    body:
                        'After four years and 84 million euros, a button maker has stopped its S/4HANA project. Not a single document was posted in the new system. “We learned a lot,” said the board. A follow-up project will establish what exactly. In all those years, target architecture and reality never met, sources on the steering committee say. The legacy system is still running. It did not notice any of this.'
                },
                cutover: {
                    paper: 'The Cutover Courier',
                    topic: 'S/4HANA',
                    headline: 'Cutover weekend enters its eleventh week',
                    deck: 'Project lead calls it “a long Saturday”',
                    body:
                        'What began one Friday evening with pizza is still going. The cutover team at an umbrella maker has not left the project room for eleven weeks. “We are on step 38 of 4,112,” says the cutover manager. The plan is sound, only the order is wrong. Relatives may visit on Sundays. There is a fallback plan. It is stored on the drive that was migrated first.'
                },
                agent: {
                    paper: 'The Daily Dump',
                    topic: 'SAP BAIP',
                    headline: 'AI agent orders 40,000 pallets of paper clips',
                    deck: 'Approval came from a second agent',
                    body:
                        'A stationery retailer’s purchasing agent ordered 40,000 pallets of paper clips on Sunday night. The trigger was a reorder point someone had entered as a test in 2009. At 3:14 a.m. a second agent approved the order, praising the first one’s “compelling reasoning”. An authorization concept was planned for phase two. The warehouse reports full utilization until 2061.'
                },
                core: {
                    headline: 'Clean core found, 12,000 Z\u00a0programs underneath',
                    body:
                        'While working on the foundations of an ERP system, developers have come across 12,000 Z programs. The oldest finds date from 1997 and run every day. What for is unclear. A comment in the source code reads “temporary”. The clean core itself is well preserved, though very small. Experts advise not touching anything for now.'
                },
                hypercare: {
                    headline: 'Hypercare celebrates its third birthday',
                    body:
                        'Four weeks were planned, it has now been three years. The hypercare phase at a candle maker celebrated its birthday on Tuesday. 1,900 tickets are open, all of them priority one since the other priorities ran out. “Things will be stable after the next release,” says the project lead. That is what was said before every release so far. The consultants now have their own parking spaces.'
                },
                fit: {
                    headline: 'Fit-to-standard: nothing fits',
                    body:
                        'The standard is good, it is the company that is different. That is the finding of a cuckoo clock maker after 312 workshops. Every department was able to prove that its own process is unique. Vacation approval alone requires four extensions. “We are staying close to the standard,” the business insists. It means the standard of 1998.'
                },
                golive: {
                    headline: 'Go-live postponed for the seventh time',
                    body:
                        'A kite maker’s go-live has been pushed back again. The cause is test data that turned out to be real data, and real data that turned out to be test data. Project status remains green. “Green means that we have a color,” the project office explains. Invitations to the go-live party remain valid. The buffet does not.'
                },
                pilot: {
                    headline: 'BAIP pilot can’t find a runway',
                    body:
                        'It took off to great applause and never landed. A garden gnome maker’s BAIP pilot has been circling the production system since summer. On board are eight use cases and a steering committee. “The view is fantastic,” says the cockpit. Landing would take data, authorizations and someone who knows the process. There is enough fuel to reach the end of the fiscal year.'
                }
            }
        },
        hero: {
            eyebrow: 'SAP Developer & Solutions Architect',
            title: 'Enterprise SAP systems\nthat drive real business value.',
            lead: 'Over 10 years of experience in SAP development & architecture.',
            secondary:
                'Solution architectures for business applications on S/4HANA and the SAP Business Technology Platform (BTP).',
            modulesLabel: 'Functional knowledge',
            modules: ['WM', 'EWM', 'IM', 'SD'],
            ctaPrimary: 'Start a conversation',
            ctaSecondary: 'Explore the offering',
            portraitAlt: 'Portrait photo – SAP Developer & Solutions Architect',
            stats: [
                { value: '10+', label: 'Years SAP' },
                { value: 'S/4HANA', label: '& BTP' },
                { value: 'ABAP · CAP · UI5', label: 'Full stack' }
            ]
        },
        pillars: {
            heading: 'Architect. Translate. Develop.',
            subheading:
                'From strategy down to the line of code.',
            architect: {
                badge: 'Architecture & Project Leadership',
                title: 'I architect',
                intro:
                    'From the target picture to a solution that holds. Across systems and teams.',
                items: [
                    '(Partial) lead of development & integration projects',
                    'Design of cross-platform enterprise IT solutions',
                    'Technical target architectures & roadmaps'
                ]
            },
            translate: {
                badge: 'Translation & Alignment',
                title: 'I translate',
                intro:
                    'I connect worlds that rarely speak the same language.',
                items: [
                    'Bridge between SAP and non-SAP dev teams',
                    'Technical topics translated for leadership',
                    'Requirements and feasibility brought into balance'
                ]
            },
            develop: {
                badge: 'Hands-on Development',
                title: 'I develop',
                intro:
                    'Modern, clean and cloud-ready – from the interface to the finished app or agent.',
                items: [
                    'Modern ABAP (RAP) & BTP CAP (Node.js) development',
                    'Interface design & development (OData, MQTT, SOAP, IDoc/ALE, event-driven)',
                    'AI integration & MCP servers for SAP'
                ]
            }
        },
        career: {
            eyebrow: 'Experience in demanding automotive & consulting environments',
            heading: 'Career',
            educationLabel: 'Education',
            stations: [
                {
                    period: '2015 – 2022',
                    company: 'Robert Bosch GmbH',
                    role: 'Development Lead Intralogistics',
                    items: [
                        'Software architect for SAP warehousing – applications running in more than 70 plants',
                        'Development of standard enhancements, APIs and Fiori apps on ECC & S/4HANA',
                        'Steering & coaching of near- and offshore teams in India, China and Poland'
                    ]
                },
                {
                    period: '2023',
                    company: 'cbs Corporate Business Solutions',
                    role: 'Senior Solution Architect',
                    items: [
                        'S/4HANA architecture & landscape design for industrial companies',
                        'Workstream lead in S/4HANA transformation projects',
                        'Focus on development processes and S/4HANA extensibility'
                    ]
                },
                {
                    period: '2023 – 2026',
                    company: 'Dr. Ing. h.c. F. Porsche AG',
                    role: 'Solutions & Software Architect',
                    items: [
                        'Sub-project lead & architecture for the S/4HANA code conversion of the SAP production logistics landscape',
                        'Re-design of the SAP release and deployment processes',
                        'Topic lead: AI-assisted ABAP development',
                        'Development of MCP servers for S/4HANA & Cloud ALM on BTP'
                    ]
                },
                {
                    period: 'since 08/2026',
                    company: 'Freelance',
                    role: 'SAP Developer & Solution Architect',
                    now: 'Today',
                    items: [
                        'Development, architecture and (sub-)project lead on S/4HANA and SAP BTP/BAIP',
                        'ABAP RAP, BTP CAP (Node.js), Fiori, interface development, AI integration'
                    ]
                }
            ],
            meta: [
                'M.Sc. Business Information Technology, HTWG Konstanz',
                'B.Eng. Industrial Engineering, DHBW Stuttgart'
            ]
        },
        strength: {
            label: 'My strength',
            claim: 'Versatility across roles and abstraction levels',
            steps: [
                { link: 'from', text: 'hands-on development' },
                { link: 'to', text: 'leading development and architecture projects' },
                { link: 'and', text: 'mentoring team members' }
            ],
            closing:
                'Deep technical know-how paired with the ability to lead teams on eye-level.'
        },
        blogs: {
            eyebrow: 'Blog & Articles',
            heading: 'From the Workbench',
            subheading: 'Experiments and tech demos.',
            filterAll: 'All',
            filterLabel: 'Filter by topic',
            readCta: 'Read on LinkedIn'
        },
        contact: {
            heading: 'Let’s talk',
            body:
                'Planning an S/4HANA project, a BTP extension, or putting AI agents to work? Or looking for support with your Clean Core strategy? I look forward to hearing from you.',
            cta: 'Write an email',
            linkedin: 'LinkedIn',
            github: 'GitHub'
        },
        impressum: {
            eyebrow: 'Legal',
            heading: 'Legal Notice',
            providerLabel: 'Information pursuant to § 5 DDG',
            contactLabel: 'Contact',
            back: 'Back to home'
        },
        datenschutz: {
            heading: 'Privacy Notice',
            updated: 'Last updated: December 2026',
            lead: 'This website works without cookies and without tracking. Personal data is only processed when you open the site or get in touch with me.',
            controller: 'Controller',
            processing: [
                {
                    heading: 'Hosting',
                    text: [
                        'This website is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA. When you open it, your browser sends data to GitHub, including your IP address, the file requested and usually details of your browser and operating system. GitHub states that it logs and stores the IP address for security purposes.',
                        'This is necessary to show you the website and to protect it. Without an IP address, it cannot be delivered. The legal basis is Article 6(1)(f) of the General Data Protection Regulation (GDPR). My legitimate interest is the secure and reliable operation of this website.',
                        'The recipients are GitHub and its service providers. GitHub also processes data in the United States. The transfer is based on the European Commission’s adequacy decision on the EU-US Data Privacy Framework (Decision (EU) 2023/1795, Article 45 GDPR). GitHub is certified under this framework.',
                        'GitHub does not state a specific retention period. According to GitHub, it depends on the purpose of collection and on legal obligations.'
                    ],
                    link: {
                        label: 'GitHub’s privacy statement',
                        href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'
                    }
                },
                {
                    heading: 'Email and phone',
                    text: [
                        'If you write to me or call me, I process your contact details and the content of your enquiry in order to answer it. Providing this information is voluntary. Without contact details, however, I cannot reply.',
                        'The legal basis is Article 6(1)(b) GDPR if your enquiry concerns a contract with you or steps towards one, otherwise Article 6(1)(f) GDPR. My legitimate interest is to answer enquiries. The email and phone providers involved also receive data in the process.',
                        'I delete your data as soon as I no longer need it for your enquiry. Where a statutory retention period applies, I delete it once that period ends, for example business letters after six years and accounting records after eight (Section 147 of the Fiscal Code of Germany, Article 6(1)(c) GDPR).'
                    ]
                },
                {
                    heading: 'External links',
                    text: [
                        'This website links to other providers, for example LinkedIn and GitHub. Your browser only opens their pages when you click a link. The privacy notice of the respective provider applies there.'
                    ]
                },
                {
                    heading: 'Cookies and tracking',
                    text: [
                        'This website sets no cookies and stores nothing in your browser’s local storage or session storage. It contains no analytics, advertising or tracking services. Fonts, images and scripts are part of the website itself. Nothing is loaded from other providers when you open it.'
                    ]
                }
            ],
            objection: {
                heading: 'Right to object',
                lead: 'You have the right to object at any time, on grounds relating to your particular situation, to the processing of your data where it is based on Article 6(1)(f) GDPR.',
                text: [
                    'This concerns the hosting and enquiries that do not relate to a contract.',
                    'Once you object, I will no longer process the data unless I can demonstrate compelling legitimate grounds that override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims (Article 21 GDPR).'
                ],
                how: 'An informal message is enough:'
            },
            rights: {
                heading: 'Other rights',
                text: ['Where the legal requirements are met, you also have these rights in relation to me:'],
                items: [
                    { name: 'Access', article: 'Article 15 GDPR' },
                    { name: 'Rectification', article: 'Article 16 GDPR' },
                    { name: 'Erasure', article: 'Article 17 GDPR' },
                    { name: 'Restriction of processing', article: 'Article 18 GDPR' },
                    { name: 'Data portability', article: 'Article 20 GDPR' }
                ]
            },
            complaint: {
                heading: 'Right to lodge a complaint',
                text: [
                    'If you believe that the processing of your data infringes the GDPR, you can lodge a complaint with a data protection supervisory authority, in particular in the EU member state where you live or work or where the alleged infringement took place (Article 77 GDPR).',
                    'The authority responsible for me is:'
                ],
                link: 'Authority website (in German)'
            }
        },
        footer: {
            role: 'SAP Developer & Solutions Architect',
            rights: 'All rights reserved.',
            impressum: 'Legal Notice',
            datenschutz: 'Privacy Notice'
        }
    }
};

// Sprachneutrale Kontaktdaten für Impressum und Datenschutzerklärung.
export const owner = {
    name: 'Philipp Dölker',
    street: 'Oberer Höhenweg 40',
    city: '72250 Freudenstadt',
    email: 'pd@philippdoelker.de',
    phone: '+49 176 30792194',
    phoneHref: '+4917630792194'
};

// Zuständig für nichtöffentliche Stellen mit Sitz in Baden-Württemberg (§ 40 BDSG).
export const supervisoryAuthority = {
    name: 'Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg',
    street: 'Heilbronner Straße 35',
    city: '70191 Stuttgart',
    url: 'https://www.baden-wuerttemberg.datenschutz.de/'
};

// Blog-Einträge sind sprachneutral (Titel/URL/Tags bleiben in Originalsprache).
// Tags stammen aus einem festen Vokabular; die Filterleiste wird daraus abgeleitet.
// Titel aus den LinkedIn-Slugs abgeleitet – bei Bedarf an die Originaltitel anpassen.
// Reihenfolge der Einträge = Anzeigereihenfolge auf der Seite (einfach umsortieren).
export const blogPosts = [
    {
        title: 'CAP Status-Transition Flows and Event-Driven Side Effects',
        url: 'https://www.linkedin.com/pulse/cap-status-transition-flows-event-driven-side-effects-philipp-d%C3%B6lker-drkae/',
        tags: ['CAP', 'BTP']
    },
    {
        title: 'A Ruleset that Fills Its Own Gaps: CAP MCP & CAP n8n',
        url: 'https://www.linkedin.com/pulse/ruleset-fills-its-own-gaps-cap-mcp-cap-n8n-philipp-d%C3%B6lker-6gixf/',
        tags: ['CAP', 'AI', 'BTP']
    },
    {
        title: 'Off-Stack ABAP: A Practical Example, Pt. 2',
        url: 'https://www.linkedin.com/pulse/off-stack-abap-practical-example-pt-2-philipp-d%C3%B6lker-od9pe/',
        tags: ['ABAP', 'AI']
    },
    {
        title: 'Off-Stack ABAP: A Practical Example',
        url: 'https://www.linkedin.com/pulse/off-stack-abap-practical-example-philipp-d%C3%B6lker-oacze/',
        tags: ['ABAP', 'AI']
    },
    {
        title: '4 Concepts Towards AI-Assisted ABAP',
        url: 'https://www.linkedin.com/pulse/4-concepts-towards-ai-assisted-abap-philipp-d%C3%B6lker-uljne/',
        tags: ['AI', 'ABAP']
    },
    {
        title: 'End-to-End Sandbox Setup for a SAP MCP Server on BTP',
        url: 'https://www.linkedin.com/pulse/end-to-end-sandbox-setup-sap-mcp-server-btp-philipp-d%C3%B6lker-ghxhe/',
        tags: ['AI', 'BTP']
    },
    {
        title: 'Automating SAP Support Workflows with a Custom Agent',
        url: 'https://www.linkedin.com/pulse/automating-sap-support-workflows-custom-agent-philipp-d%C3%B6lker-9tkue/',
        tags: ['AI']
    },
    {
        title: 'AWS SDK for ABAP: A Simple Integration Sample with S3 and SAP S/4HANA',
        url: 'https://www.linkedin.com/pulse/aws-sdk-abap-simple-integration-sample-s3-sap-s4-hana-d%C3%B6lker-pljne/',
        tags: ['ABAP', 'BTP']
    },
    {
        title: 'I Am Procrastinating: On Technology Without Purpose',
        url: 'https://www.linkedin.com/pulse/i-am-procrastinating-how-technology-without-purpose-philipp-d%C3%B6lker-bec3f/',
        tags: ['AI', 'ABAP']
    },
    {
        title: 'Back to Basics: Internal Enhancement Spots, BAdIs & Building Blocks',
        url: 'https://www.linkedin.com/pulse/back-basics-internal-enhancement-spots-badis-building-d%C3%B6lker-jgjrf/',
        tags: ['ABAP']
    }
];
