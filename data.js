/*
  Das Lese-Raumschiff 3, Kurs auf den Mond: alle Inhalte (Texte, Szenen, Steuer-Aufgaben, Fragen)
  Diese Datei gehört zusammen mit index.html in denselben Ordner.

  Hinweise zum Ändern:
  * Bitte Anführungszeichen ('), Kommas und Klammern stehen lassen.
  * Absätze sind Listen von Sätzen: ['Satz 1.', 'Satz 2.'].
  * Fundstellen (wo): A1 bis A4 = Absatz 1 bis 4 des Sachtexts.
    Grafiken haben ein Kürzel (kurz): Z = Flugplan, N = Bordchat, B = Bahnskizze, P = Landekarte.
    Z3 heißt Zeile 3 des Flugplans, N4 Nachricht 4 im Bordchat, B3 Punkt 3 der Bahnskizze,
    PC3 das Planquadrat C3 der Landekarte. Nur der Buchstabe (zum Beispiel B) heißt: die ganze Grafik.
  * Check-Fragen: stufe 1 = Informationen entnehmen, 2 = Zusammenhänge herstellen, 3 = Schlussfolgerung ziehen.
    Pro Stufe zwei Fragen. Bei jeder Frage ist genau eine Antwort mit ok: true markiert.
    rechnen: true steht bei Fragen, deren Antwort man ausrechnen muss (sie steht nicht wörtlich im Text).
  * Wortspeicher (woerter): Das Wort genau so eintragen, wie es im Text steht (gleiche Endung).
*/
window.MOND_DATA = {
  version: 1,

  intro: [
    'Hallo, {name}! Schön, dass du wieder an Bord bist. Ich bin LEO, dein Bordroboter.',
    'Unser neuer Auftrag: Wir bringen Ausrüstung zur Mondstation Lichtrand am Südpol des Mondes. Du sitzt wieder am Steuer.',
    'Diesmal fliegt die kleine Reporter-Drohne Pling mit. Pling schreibt gern Neuigkeiten. Aber stimmt auch alles? Das prüfst du mit den Texten.',
    'Nach jeder Etappe zeige ich dir einen Speichercode. Schreib ihn in dein Heft! Damit kannst du auf jedem Gerät weiterspielen.',
    'Übrigens: Unsere Reise ist ausgedacht. Was in den Sachtexten steht, stimmt aber wirklich.'
  ],

  figuren: {
    leo: { name: 'LEO', rolle: 'Bordroboter' },
    selin: { name: 'Selin', rolle: 'Funkerin der Bodenstation' },
    pling: { name: 'Pling', rolle: 'Reporter-Drohne' },
    sato: { name: 'Dr. Sato', rolle: 'Mondgeologin in der Station Lichtrand' }
  },

  werkzeugNamen: {
    ueberfliegen: 'Überfliegen',
    fragen: 'Fragen stellen',
    klaeren: 'Wörter klären',
    markieren: 'Markieren',
    zusammenfassen: 'Zusammenfassen'
  },

  etappen: [
    /* ================================================================ */
    {
      id: 'kurs', nr: 1, name: 'Mondkurs', code: 'KURS', color: '#9fd0ff',
      titel: 'Der richtige Moment',
      textsorte: 'Flugplan (Zeittabelle) und Sachtext',
      leseanforderung: 'Eine Zeile in einer Tabelle finden, Zeitangaben einem Ereignis zuordnen und Zeitspannen ausrechnen.',
      lehrkraft: 'Mission im Cockpit: Flugplan im Fach finden und auf das Lesepult legen. Lesen: Sachtext „Der Weg zum Mond“ und Flugplan mit den gerundeten Zeiten von Apollo 11. Steuern: Zündzeit und Dauer für den Mondkurs aus dem Flugplan programmieren, die anderen Zeilen sind Ablenker.',
      minuten: 10,
      aussicht: 'erdorbit',
      ankunft: {
        zeit: 'Bordzeit 2:20',
        zeilen: [
          ['selin', 'Hier Bodenstation. Ihr kreist jetzt um die Erde. Gleich müsst ihr das Triebwerk für den Mondkurs zünden. Den genauen Zeitpunkt programmiert ihr selbst. Er steht im Flugplan.'],
          ['leo', 'Schau mal aus dem Fenster! Die Erde ist riesig. Und irgendwo da vorne wartet der Mond.', 'staunen']
        ]
      },
      szene: {
        intro: 'Das Raumschiff kreist um die Erde. Um das Triebwerk richtig zu zünden, brauchst du den Flugplan. Tippe auf Dinge im Bild.',
        goal: 'Der Flugplan liegt auf dem Lesepult. Jetzt kannst du nachlesen, wann das Triebwerk zündet!',
        items: { flugplan: { name: 'Flugplan', icon: 'flugplan' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Unter dir liegt die Erde. Du siehst Meere, Wolken und Land. Darüber ist der Himmel schwarz.',
            takeNo: 'Die Erde einpacken? Die ist ein bisschen zu groß für deinen Rucksack.',
            talkNo: 'Du winkst der Erde zu. Irgendwo da unten winkt bestimmt jemand zurück.' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 67, y: 18, w: 15, h: 32,
            look: 'Herbert ist wieder dabei. Seine Blätter zeigen zur Erde.',
            takeNo: 'Herbert bleibt am Fenster. Er mag die Aussicht.',
            talkNo: 'Du flüsterst: „Diesmal geht es zum Mond, Herbert.“ Herbert raschelt zufrieden.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 16, h: 38,
            look: 'Das Funkgerät. Selin von der Bodenstation ist gut zu hören.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talk: 'selin' },
          { id: 'pult', name: 'Lesepult', art: 'pult', x: 21, y: 60, w: 17, h: 36,
            look: 'Das Lesepult ist leer. Hier fehlt etwas zum Lesen.',
            takeNo: 'Das Lesepult ist festgeschraubt. Es soll ja nicht durchs Cockpit schweben.',
            talkNo: 'Das Lesepult schweigt. Es liest lieber.',
            use: { flugplan: { text: 'Du klemmst den Flugplan an das Lesepult.', goal: true } },
            useNo: 'Auf das Lesepult gehört etwas zum Lesen.' },
          { id: 'fach', name: 'Fach unter dem Sitz', label: 'Fach', art: 'fach', x: 41, y: 60, w: 17, h: 36,
            look: 'Im Fach liegt ein Klemmbrett. Darauf steht: Flugplan.',
            after: 'Ein leeres Fach. Hier lag der Flugplan.',
            take: { item: 'flugplan', text: 'Du nimmst den Flugplan aus dem Fach. Ab in den Rucksack!' },
            talkNo: 'Du sprichst mit dem Fach. Es klappert nur leise.' },
          { id: 'schirm', name: 'Datenbildschirm', label: 'Daten', art: 'screen', x: 61, y: 58, w: 20, h: 36,
            look: 'Auf dem Bildschirm steht: Bordzeit 2:20. Nächstes Manöver: Kurs auf den Mond. Zündzeit: bitte programmieren.',
            takeNo: 'Der Bildschirm ist fest eingebaut.',
            talkNo: 'Der Bildschirm zeigt nur Zahlen. Reden kann er nicht.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'staunen', x: 84, y: 52, w: 15, h: 44,
            look: 'LEO staunt die Erde an. Seine Augen sind ganz rund.',
            takeNo: 'LEO piept: „Ich bin doch kein Gepäck!“',
            talk: 'leo' }
        ],
        dialogs: {
          selin: { start: 'a', nodes: {
            a: { say: 'Hier Bodenstation, Selin. Schön, dass ihr wieder fliegt!', choices: [
              { t: 'Wann müssen wir das Triebwerk zünden?', reply: 'Das steht im Flugplan. Lies die richtige Zeile genau, denn im Flugplan stehen viele Zeiten.' },
              { t: 'Wo ist der Flugplan?', reply: 'LEO hat ihn bestimmt wieder ins Fach gelegt.' },
              { t: 'Ende.', reply: 'Ende! Guten Flug zum Mond.', end: true }
            ] }
          } },
          leo: { start: 'a', nodes: {
            a: { say: 'Piep! Bereit für den Mond?', choices: [
              { t: 'Kannst du nicht einfach das Triebwerk zünden?', reply: 'Ich bin nur der Roboter. Am Steuer sitzt du! Ich helfe dir aber beim Lesen.' },
              { t: 'Wo ist der Flugplan?', reply: 'Im Fach. Da habe ich ihn ordentlich hingelegt. Ordentlich für einen Roboter.' },
              { t: 'Bis gleich, LEO!', reply: 'Ich bin hier, wenn du mich brauchst.', end: true }
            ] }
          } }
        },
        hints: [
          'Frag Selin oder LEO, wo der Flugplan ist.',
          'Der Flugplan liegt im Fach. Tippe auf das Fach und dann auf „Nehmen“.',
          'Tippe auf das Lesepult und dann auf „Benutzen: Flugplan“.'
        ],
        solution: [{ h: 'fach', a: 'take' }, { h: 'pult', a: 'use', item: 'flugplan' }]
      },
      text: {
        titel: 'Der Weg zum Mond',
        absaetze: [
          ['Der Mond ist im Durchschnitt etwa 384 400 Kilometer von der Erde entfernt.', 'Das ist fast zehnmal so weit wie einmal um die ganze Erde herum.'],
          ['Ein Raumschiff fliegt nicht sofort zum Mond.', 'Zuerst kreist es einige Zeit um die Erde.', 'Dann zündet es sein Triebwerk noch einmal.', 'Erst damit nimmt es Kurs auf den Mond.'],
          ['Die Reise zum Mond dauert ungefähr drei Tage.', 'So lange braucht im Juli 1969 auch Apollo 11.', 'Mit diesem Raumschiff landen die ersten Menschen auf dem Mond.'],
          ['Funksignale brauchen vom Mond bis zur Erde nur gut eine Sekunde.', 'Die Crew kann deshalb fast ohne Wartezeit mit der Bodenstation sprechen.', 'Wann das Triebwerk zündet, steht im Flugplan.']
        ],
        grafiken: [
          { art: 'zeitplan', kurz: 'Z', name: 'Flugplan', zeileWort: 'Zeile', titel: 'Flugplan',
            spalten: ['Bordzeit', 'Was passiert'],
            zeilen: [
              { zeit: '0:00', text: 'Start von der Erde.' },
              { zeit: '0:12', text: 'Das Raumschiff kreist um die Erde.' },
              { zeit: '2:44', text: 'Triebwerk zünden: Kurs auf den Mond. Dauer: 6 Minuten.' },
              { zeit: '26:45', text: 'Kleine Kurskorrektur. Dauer: 3 Sekunden.' },
              { zeit: '75:50', text: 'Bremsen hinter dem Mond. Dauer: 6 Minuten.' },
              { zeit: '102:45', text: 'Landung auf dem Mond.' }
            ],
            fussnote: 'Bordzeit: Stunden und Minuten seit dem Start. Die Zeiten stammen vom Flug von Apollo 11 und sind gerundet.' }
        ]
      },
      woerter: [
        { w: 'Durchschnitt', erklaerung: 'Der Mond ist nicht immer gleich weit weg. Der Durchschnitt ist der Wert in der Mitte zwischen nah und fern.' },
        { w: 'Triebwerk', erklaerung: 'Der Motor eines Raumschiffs. Er stößt heiße Gase aus und schiebt das Schiff so an.' },
        { w: 'Kurs', erklaerung: 'Die Richtung, in die ein Schiff oder ein Raumschiff fliegt.' },
        { w: 'Funksignale', erklaerung: 'Nachrichten, die per Funk durch die Luft und durch das Weltall geschickt werden.' },
        { w: 'Bordzeit', erklaerung: 'Die Uhr an Bord. Sie zählt die Stunden und Minuten seit dem Start.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Lies die Überschrift, die ersten Sätze und die Spaltenköpfe des Flugplans. Dann weißt du: Es geht um den Weg zum Mond und um Zeiten.',
        fragen: 'Frag den Flugplan: Wann geht es Richtung Mond? Wie lange zündet das Triebwerk dabei?',
        klaeren: 'Was Bordzeit heißt, steht direkt unter dem Flugplan. Unterstrichene Wörter kannst du antippen.',
        markieren: 'Im Flugplan stehen viele Zeiten. Merk dir nur die Zeile, in der „Kurs auf den Mond“ steht.',
        zusammenfassen: 'Ein Satz reicht: Erst kreist das Raumschiff um die Erde, dann zündet es das Triebwerk, und nach etwa drei Tagen ist es am Mond.'
      },
      steuern: {
        art: 'zeitpunkt', titel: 'Zündung programmieren', kosten: 'treibstoff',
        anzeige: ['Bordzeit: 2:30', 'Nächstes Manöver: Kurs auf den Mond'],
        auftrag: 'Programmiere die Zündung für den Mondkurs. Wähle die Zündzeit und die Dauer aus dem Flugplan. Dann tippe auf „Programm starten“.',
        gruppen: [
          { id: 'zeit', frage: 'Zündung um (Bordzeit)', optionen: ['0:12', '2:44', '26:45', '75:50'], richtig: '2:44',
            fehler: {
              '0:12': { wo: ['Z2'], text: 'Um 0:12 beginnt erst der Flug um die Erde. Lies Zeile 3 im Flugplan: Wann geht es Richtung Mond?' },
              '26:45': { wo: ['Z4'], text: 'Um 26:45 ist nur die kleine Kurskorrektur. Lies Zeile 3 im Flugplan.' },
              '75:50': { wo: ['Z5'], text: 'Um 75:50 bremst das Schiff schon hinter dem Mond. Lies Zeile 3 im Flugplan.' }
            } },
          { id: 'dauer', frage: 'Dauer der Zündung', optionen: ['3 Sekunden', '6 Minuten', '45 Minuten'], richtig: '6 Minuten',
            fehler: {
              '3 Sekunden': { wo: ['Z4'], text: '3 Sekunden dauert nur die kleine Kurskorrektur. Lies Zeile 3 im Flugplan.' },
              '45 Minuten': { wo: ['Z3'], text: '45 Minuten stehen nirgends im Flugplan. Lies Zeile 3.' }
            } }
        ],
        starten: 'Programm starten',
        tipps: [
          'Such im Flugplan die Zeile, in der „Kurs auf den Mond“ steht.',
          'Es ist Zeile 3. Dort stehen die Bordzeit und die Dauer.',
          'Zündung um 2:44, Dauer 6 Minuten.'
        ],
        erfolg: 'Programm gespeichert. Um 2:44 zündet das Triebwerk für 6 Minuten!'
      },
      folge: {
        animation: 'mondkurs', titel: 'Kurs auf den Mond!',
        text: 'Das Triebwerk brummt genau sechs Minuten lang. Dann ist es still. Die Erde wird kleiner, und das Raumschiff fliegt Richtung Mond.',
        echt: 'Den Zeitpunkt für die Zündung berechnet bei echten Flügen der Bordcomputer. Unsere Zeiten stammen aber vom echten Flug von Apollo 11.'
      },
      check: [
        { id: 'ku1', stufe: 1, wo: ['A1'], q: 'Wie weit ist der Mond im Durchschnitt von der Erde entfernt?',
          options: [{ t: 'etwa 384 400 Kilometer', ok: true }, { t: 'etwa 3 844 Kilometer' }, { t: 'etwa 38 Millionen Kilometer' }] },
        { id: 'ku2', stufe: 1, wo: ['Z5'], q: 'Wann bremst das Raumschiff laut Flugplan hinter dem Mond?',
          options: [{ t: 'bei Bordzeit 2:44' }, { t: 'bei Bordzeit 75:50', ok: true }, { t: 'bei Bordzeit 102:45' }] },
        { id: 'ku3', stufe: 2, wo: ['A2'], q: 'Was muss passieren, damit das Raumschiff Kurs auf den Mond nimmt?',
          options: [{ t: 'Es wartet, bis der Mond näher kommt.' }, { t: 'Es landet zuerst wieder auf der Erde.' }, { t: 'Es zündet sein Triebwerk noch einmal.', ok: true }] },
        { id: 'ku4', stufe: 2, wo: ['A4'], q: 'Warum kann die Crew fast ohne Wartezeit mit der Erde sprechen?',
          options: [{ t: 'Funksignale brauchen vom Mond nur gut eine Sekunde.', ok: true }, { t: 'Auf dem Mond steht eine Funkstation.' }, { t: 'Die Bodenstation fliegt mit.' }] },
        { id: 'ku5', stufe: 3, wo: ['Z2', 'Z3'], rechnen: true, q: 'Wie lange kreist das Raumschiff um die Erde, bevor es Kurs auf den Mond nimmt?',
          options: [{ t: 'etwa zwölf Minuten' }, { t: 'etwa zweieinhalb Stunden', ok: true }, { t: 'etwa drei Tage' }] },
        { id: 'ku6', stufe: 3, wo: ['A3', 'Z5'], q: 'Passt der Flugplan zur Reisedauer im Text?',
          options: [{ t: 'Nein, laut Flugplan dauert die Reise drei Wochen.' }, { t: 'Nein, laut Flugplan landet das Schiff nach drei Stunden.' }, { t: 'Ja, das Bremsen am Mond ist gut drei Tage nach dem Start.', ok: true }] }
      ]
    },

    /* ================================================================ */
    {
      id: 'fakt', nr: 2, name: 'Gerüchte', code: 'FAKT', color: '#c9b8ff',
      titel: 'Stimmt das?',
      textsorte: 'Chatverlauf und Sachtext',
      leseanforderung: 'Behauptungen am Sachtext prüfen: stimmt laut Text, stimmt nicht oder steht nicht im Text. Erkennen, dass eine wahre Aussage trotzdem nicht im Text stehen kann.',
      lehrkraft: 'Mission im Cockpit: Pling gibt einen Speicherstick mit dem Mond-Text, der Stick kommt in den Bordchat-Bildschirm. Lesen: Sachtext „Unser Mond“ und sechs Chat-Nachrichten von Pling. Steuern: jede Nachricht einordnen (zwei stimmen, zwei stimmen nicht, zwei stehen nicht im Text, sind aber wahr).',
      minuten: 11,
      aussicht: 'erdemond',
      ankunft: {
        zeit: 'Ein Tag nach dem Start',
        zeilen: [
          ['pling', 'Pling! Pling! Ich habe tolle Neuigkeiten über den Mond in den Bordchat geschrieben. Lies sie alle!'],
          ['leo', 'Moment! Der Bordcomputer will alles ins Logbuch übernehmen. Aber stimmt das auch alles?', 'warnen']
        ]
      },
      szene: {
        intro: 'Pling schwirrt aufgeregt durch das Cockpit. Der Bordchat ist voller Nachrichten. Um sie zu prüfen, brauchst du einen Sachtext über den Mond.',
        goal: 'Der Sachtext über den Mond ist geladen. Jetzt kannst du Plings Nachrichten prüfen!',
        items: { stick: { name: 'Speicherstick', icon: 'stick' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Links leuchtet die Erde, rechts der Mond. Beide sehen aus wie runde Scheiben.',
            takeNo: 'Weder Erde noch Mond passen in deinen Rucksack.',
            talkNo: 'Du rufst: „Hallo, Mond!“ Der Mond ist noch zu weit weg, um zu antworten.' },
          { id: 'pling', name: 'Reporter-Drohne Pling', label: 'Pling', art: 'pling', x: 67, y: 10, w: 16, h: 36,
            look: 'Das ist Pling, eine kleine Reporter-Drohne. Pling schreibt schneller, als Pling liest.',
            takeNo: 'Pling summt: „Ich bin doch kein Gepäck, ich bin eine Reporter-Drohne!“',
            talk: 'pling' },
          { id: 'chat', name: 'Bordchat-Bildschirm', label: 'Bordchat', art: 'screen', x: 2, y: 58, w: 20, h: 36,
            look: 'Auf dem Bildschirm stehen sechs neue Nachrichten von Pling. Darunter blinkt: Sachtext zum Prüfen fehlt.',
            takeNo: 'Der Bildschirm ist fest eingebaut.',
            talkNo: 'Du sprichst mit dem Bildschirm. Er blinkt nur: Sachtext zum Prüfen fehlt.',
            use: { stick: { text: 'Du steckst den Speicherstick ein. Neben dem Bordchat erscheint der Sachtext „Unser Mond“.', goal: true } },
            useNo: 'Der Bildschirm braucht einen Sachtext zum Prüfen.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 25, y: 58, w: 16, h: 38,
            look: 'Das Funkgerät. Selin hört bestimmt mit.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talkNo: 'Selin funkt: „Ein Rat von der Bodenstation: Glaubt nicht alles, was im Chat steht!“' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 44, y: 58, w: 15, h: 38,
            look: 'Herbert hat ein neues Blatt. Pling hat es schon fotografiert.',
            takeNo: 'Herbert bleibt auf seinem Platz.',
            talkNo: 'Herbert sagt nichts. Er verbreitet auch keine Gerüchte.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'warnen', x: 84, y: 52, w: 15, h: 44,
            look: 'LEO macht sein Warn-Gesicht. Er traut den Nachrichten nicht.',
            takeNo: 'LEO piept: „Ich bleibe lieber auf meinem Platz!“',
            talk: 'leo' }
        ],
        dialogs: {
          pling: { start: 'a', nodes: {
            a: { say: 'Pling! Hast du meine Nachrichten gelesen? Die sind alle total spannend!', choices: [
              { t: 'Woher hast du deine Neuigkeiten?', reply: 'Aus einem Text über den Mond. Den habe ich nur überflogen. Hier ist der Speicherstick mit dem Text.', give: 'stick', flag: 'stick', hideIf: 'stick' },
              { t: 'Stimmt das auch alles?', reply: 'Bestimmt! Na ja, fast bestimmt. Ziemlich bestimmt.' },
              { t: 'Bis später, Pling!', reply: 'Pling! Ich schreibe inzwischen noch ein paar Nachrichten.', end: true }
            ] }
          } },
          leo: { start: 'a', nodes: {
            a: { say: 'Achtung! Bevor etwas ins Logbuch kommt, müssen wir es prüfen.', choices: [
              { t: 'Wie prüfe ich eine Nachricht?', reply: 'Du vergleichst sie mit einem Sachtext. Steht dort das Gleiche, stimmt sie. Steht dort das Gegenteil, stimmt sie nicht. Und manches steht gar nicht im Text.' },
              { t: 'Wo finde ich einen Sachtext?', reply: 'Frag Pling. Pling hat die Neuigkeiten ja irgendwoher.' },
              { t: 'Danke, LEO!', reply: 'Gern! Und prüf ganz genau.', end: true }
            ] }
          } }
        },
        hints: [
          'Pling hat die Neuigkeiten aus einem Text. Frag Pling danach.',
          'Sprich mit Pling und frag, woher die Neuigkeiten kommen. Pling gibt dir einen Speicherstick.',
          'Tippe auf den Bordchat-Bildschirm und dann auf „Benutzen: Speicherstick“.'
        ],
        solution: [{ h: 'pling', a: 'talk', choices: ['Woher hast du deine Neuigkeiten?', 'Bis später, Pling!'] }, { h: 'chat', a: 'use', item: 'stick' }]
      },
      text: {
        titel: 'Unser Mond',
        absaetze: [
          ['Der Mond ist viel kleiner als die Erde.', 'Knapp vier Monde nebeneinander wären so breit wie die Erde.', 'Auf dem Mond wiegt alles nur etwa ein Sechstel so viel wie auf der Erde.'],
          ['Der Mond leuchtet nicht selbst.', 'Die Sonne strahlt ihn an, und er wirft ihr Licht zurück.', 'Seine dunklen Flecken hielt man früher für Meere.', 'Doch sie sind riesige Ebenen aus erstarrter Lava.'],
          ['Der Mond zeigt der Erde immer dieselbe Seite.', 'Seine Rückseite sehen wir von der Erde aus nie.', 'Trotzdem ist sie nicht immer dunkel.', 'Auch dort wechseln sich Tag und Nacht ab.'],
          ['Auf dem Mond gibt es fast keine Luft.', 'Deshalb gibt es dort keinen Wind und kein Wetter.', 'Die Fußspuren der Astronauten sind darum bis heute erhalten.']
        ],
        grafiken: [
          { art: 'chat', kurz: 'N', name: 'Bordchat', zeileWort: 'Nachricht', titel: 'Bordchat', kopf: 'Neuigkeiten von Pling',
            zeilen: [
              { von: 'Pling', zeit: '09:14', text: 'Der Mond leuchtet selbst, wie eine riesige Lampe!' },
              { von: 'Pling', zeit: '09:15', text: 'Auf der Rückseite des Mondes ist es immer dunkel.' },
              { von: 'Pling', zeit: '09:17', text: 'Auf dem Mond weht nie Wind.' },
              { von: 'Pling', zeit: '09:18', text: 'Der Mond ist ungefähr 4,5 Milliarden Jahre alt.' },
              { von: 'Pling', zeit: '09:20', text: 'Ein Rucksack wiegt auf dem Mond nur etwa ein Sechstel so viel wie auf der Erde.' },
              { von: 'Pling', zeit: '09:21', text: 'Auf dem Mond gibt es auch hohe Berge.' }
            ] }
        ]
      },
      woerter: [
        { w: 'Sechstel', erklaerung: 'Ein Sechstel bekommst du, wenn du etwas in sechs gleiche Teile teilst und einen Teil nimmst.' },
        { w: 'Ebenen', erklaerung: 'Große, flache Gebiete ohne Berge.' },
        { w: 'Lava', erklaerung: 'Heißes, flüssiges Gestein aus dem Inneren eines Himmelskörpers. Wenn es abkühlt, wird es fest.' },
        { w: 'Rückseite', erklaerung: 'Die Seite des Mondes, die von der Erde weg zeigt.' },
        { w: 'Astronauten', erklaerung: 'Menschen, die ins Weltall fliegen.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Die ersten Sätze der Absätze sagen dir, worum es geht: Größe, Licht, Rückseite und Luft des Mondes.',
        fragen: 'Frag bei jeder Nachricht: Wo im Text steht etwas dazu? Sagt der Text das Gleiche oder das Gegenteil? Oder steht gar nichts dazu im Text?',
        klaeren: 'Was die dunklen Flecken sind, erklärt der letzte Satz von Absatz 2. Unterstrichene Wörter kannst du antippen.',
        markieren: 'Unterstreiche in Gedanken das wichtigste Wort jeder Nachricht, zum Beispiel „leuchtet“, „Rückseite“ oder „Wind“. Dann such dieses Wort im Text.',
        zusammenfassen: 'Der Mond ist kleiner als die Erde, wird von der Sonne angestrahlt, zeigt uns immer dieselbe Seite und hat fast keine Luft.'
      },
      steuern: {
        art: 'pruefen', titel: 'Der Gerüchtefilter', kosten: 'treibstoff',
        auftrag: 'Prüfe jede Nachricht von Pling mit dem Sachtext. Tippe bei jeder Nachricht auf eine Antwort. Dann starte den Filter.',
        urteile: { stimmt: 'Stimmt laut Text', nicht: 'Stimmt nicht', fehlt: 'Steht nicht im Text' },
        loesung: ['nicht', 'nicht', 'stimmt', 'fehlt', 'stimmt', 'fehlt'],
        hinweise: [
          { wo: ['A2', 'N1'], text: 'Nachricht 1: Lies Absatz 2. Leuchtet der Mond wirklich selbst?' },
          { wo: ['A3', 'N2'], text: 'Nachricht 2: Lies Absatz 3. Was steht dort über die Rückseite?' },
          { wo: ['A4', 'N3'], text: 'Nachricht 3: Lies Absatz 4. Was steht dort über den Wind?' },
          { wo: ['N4'], text: 'Nachricht 4: Such im Sachtext nach dem Alter des Mondes. Findest du dazu eine Zahl?' },
          { wo: ['A1', 'N5'], text: 'Nachricht 5: Lies Absatz 1. Wie viel wiegt etwas auf dem Mond?' },
          { wo: ['N6'], text: 'Nachricht 6: Such im Sachtext nach Bergen. Steht dort etwas darüber?' }
        ],
        starten: 'Filter starten',
        tipps: [
          'Lies jede Nachricht und such die passende Stelle im Sachtext.',
          'Sagt der Text das Gegenteil, stimmt die Nachricht nicht. Findest du gar nichts dazu, steht es nicht im Text.',
          'Nachricht 3 und 5 stimmen. Nachricht 1 und 2 stimmen nicht. Zu Nachricht 4 und 6 steht nichts im Text.'
        ],
        erfolg: 'Der Gerüchtefilter ist fertig. Nur geprüfte Fakten kommen ins Logbuch!'
      },
      folge: {
        animation: 'fakten', titel: 'Gerüchte geprüft!',
        text: 'Im Logbuch stehen jetzt nur geprüfte Fakten. Pling lässt die Propeller hängen: „Oh. Ab jetzt lese ich erst und schreibe dann.“',
        echt: 'Pling ist ausgedacht. Das Gerücht von der „dunklen Seite des Mondes“ gibt es aber wirklich. Dabei scheint auf der Rückseite genauso oft die Sonne wie auf der Vorderseite.'
      },
      check: [
        { id: 'fa1', stufe: 1, wo: ['A2'], q: 'Woher hat der Mond sein Licht?',
          options: [{ t: 'Die Sonne strahlt ihn an.', ok: true }, { t: 'Er leuchtet selbst.' }, { t: 'Die Lampen der Mondstation beleuchten ihn.' }] },
        { id: 'fa2', stufe: 1, wo: ['A1'], q: 'Wie viel wiegt ein Rucksack auf dem Mond im Vergleich zur Erde?',
          options: [{ t: 'genauso viel' }, { t: 'etwa ein Sechstel', ok: true }, { t: 'doppelt so viel' }] },
        { id: 'fa3', stufe: 2, wo: ['A4'], q: 'Warum sind die Fußspuren der Astronauten bis heute erhalten?',
          options: [{ t: 'Die Astronauten haben sie festgeklebt.' }, { t: 'Es regnet dort nur sehr selten.' }, { t: 'Es gibt dort keinen Wind und kein Wetter.', ok: true }] },
        { id: 'fa4', stufe: 2, wo: ['A2'], q: 'Was sind die dunklen Flecken auf dem Mond?',
          options: [{ t: 'riesige Ebenen aus erstarrter Lava', ok: true }, { t: 'Meere voller Wasser' }, { t: 'Schatten von Wolken' }] },
        { id: 'fa5', stufe: 3, wo: ['A3', 'N2'], q: 'Pling schreibt: „Auf der Rückseite des Mondes ist es immer dunkel.“ Was stimmt?',
          options: [{ t: 'Das stimmt, denn wir sehen die Rückseite nie.' }, { t: 'Das stimmt nicht, denn auch dort wechseln sich Tag und Nacht ab.', ok: true }, { t: 'Darüber steht nichts im Text.' }] },
        { id: 'fa6', stufe: 3, wo: ['N4'], q: 'Pling schreibt: „Der Mond ist ungefähr 4,5 Milliarden Jahre alt.“ Was sagt der Sachtext dazu?',
          options: [{ t: 'Der Sachtext sagt, dass das stimmt.' }, { t: 'Der Sachtext sagt, dass das nicht stimmt.' }, { t: 'Darüber steht nichts im Sachtext.', ok: true }] }
      ]
    },

    /* ================================================================ */
    {
      id: 'orbit', nr: 3, name: 'Funkschatten', code: 'ORBIT', color: '#b8c4d9',
      titel: 'Hinter dem Mond',
      textsorte: 'Bahnskizze (Schaubild mit Legende) und Sachtext',
      leseanforderung: 'Zwei Bedingungen aus dem Text auf ein Schaubild übertragen und ähnliche Zahlen auseinanderhalten (6 Minuten Bremsen, 45 Minuten Funkstille).',
      lehrkraft: 'Mission im Cockpit: Bahnskizze aus dem Kartenfach nehmen und in den Datenbildschirm stecken. Lesen: Sachtext „Funkschatten hinter dem Mond“ und Bahnskizze mit sechs Punkten. Steuern: den Bremspunkt wählen (hinter dem Mond und dem Mond am nächsten), dann die Bremsdauer (6 Minuten, nicht die 45 Minuten Funkstille).',
      minuten: 10,
      aussicht: 'mondnah',
      ankunft: {
        zeit: 'Drei Tage nach dem Start',
        zeilen: [
          ['leo', 'Da ist der Mond! So groß habe ich ihn noch nie gesehen. Jetzt müssen wir bremsen, sonst fliegen wir vorbei.', 'staunen'],
          ['selin', 'Hier Bodenstation. Wenn ihr hinter dem Mond seid, hören wir euch nicht mehr. Ihr schafft das!']
        ]
      },
      szene: {
        intro: 'Drei Tage nach dem Start ist der Mond ganz nah. Gleich musst du bremsen. Wo und wie lange, zeigt dir die Bahnskizze.',
        goal: 'Die Bahnskizze leuchtet auf dem Bildschirm. Lies jetzt Text und Skizze genau!',
        items: { skizze: { name: 'Bahnskizze', icon: 'skizze' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Der Mond füllt fast das ganze Fenster. Du siehst graue Krater, so weit das Auge reicht.',
            takeNo: 'Den Mond einpacken? Da bräuchtest du einen sehr, sehr großen Rucksack.',
            talkNo: 'Du rufst: „Hallo, Mond!“ Der Mond antwortet nicht. Er ist ein guter Zuhörer.' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 67, y: 18, w: 15, h: 32,
            look: 'Herbert drückt seine Blätter an die Scheibe. Auch er staunt über den Mond.',
            takeNo: 'Herbert bleibt am Fenster.',
            talkNo: 'Du sagst: „Gleich wird es still im Funk, Herbert.“ Herbert raschelt leise.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 16, h: 38,
            look: 'Das Funkgerät. Noch ist Selin gut zu hören.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talk: 'selin' },
          { id: 'kartenfach', name: 'Kartenfach', art: 'mapbox', x: 22, y: 60, w: 18, h: 36,
            look: 'Im Kartenfach steckt eine zusammengerollte Bahnskizze.',
            after: 'Ein leeres Kartenfach. Die Bahnskizze hast du schon.',
            take: { item: 'skizze', text: 'Du nimmst die Bahnskizze aus dem Kartenfach. Ab in den Rucksack!' },
            talkNo: 'Das Kartenfach raschelt. Mehr hat es nicht zu sagen.' },
          { id: 'schirm', name: 'Datenbildschirm', label: 'Daten', art: 'screen', x: 46, y: 58, w: 20, h: 36,
            look: 'Auf dem Bildschirm blinkt: Bitte Bahnskizze einlegen.',
            takeNo: 'Der Bildschirm ist fest eingebaut.',
            talkNo: 'Der Bildschirm blinkt nur: Bitte Bahnskizze einlegen.',
            use: { skizze: { text: 'Du schiebst die Bahnskizze in den Leseschlitz. Der Bordcomputer zeigt sie groß an.', goal: true } },
            useNo: 'Der Bildschirm braucht die Bahnskizze.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'staunen', x: 84, y: 52, w: 15, h: 44,
            look: 'LEO staunt. Seine Augen sind so rund wie der Mond.',
            takeNo: 'LEO piept: „Ich bleibe lieber auf meinem Platz!“',
            talk: 'leo' }
        ],
        dialogs: {
          selin: { start: 'a', nodes: {
            a: { say: 'Hier Bodenstation. Noch hören wir euch gut!', choices: [
              { t: 'Warum hört ihr uns hinter dem Mond nicht?', reply: 'Das steht in eurem Text über den Funkschatten. Lest ihn, bevor es losgeht.' },
              { t: 'Wann meldet ihr euch wieder?', reply: 'Sobald ihr hinter dem Mond hervorkommt.' },
              { t: 'Ende.', reply: 'Ende! Wir drücken euch die Daumen.', end: true }
            ] }
          } },
          leo: { start: 'a', nodes: {
            a: { say: 'Piep! Der Mond ist riesig! Wo bremsen wir?', choices: [
              { t: 'Weißt du, wo wir bremsen?', reply: 'Nein, aber die Bahnskizze weiß es. Sie liegt im Kartenfach.' },
              { t: 'Kannst du bremsen?', reply: 'Ich bin nur der Roboter. Am Steuer sitzt du! Ich helfe dir beim Lesen.' },
              { t: 'Bis gleich, LEO!', reply: 'Ich bin hier, wenn du mich brauchst.', end: true }
            ] }
          } }
        },
        hints: [
          'Die Bahnskizze liegt im Kartenfach.',
          'Tippe auf das Kartenfach und dann auf „Nehmen“.',
          'Tippe auf den Datenbildschirm und dann auf „Benutzen: Bahnskizze“.'
        ],
        solution: [{ h: 'kartenfach', a: 'take' }, { h: 'schirm', a: 'use', item: 'skizze' }]
      },
      text: {
        titel: 'Funkschatten hinter dem Mond',
        absaetze: [
          ['Nach etwa drei Tagen erreicht das Raumschiff den Mond.', 'Damit es um den Mond kreisen kann, muss es bremsen.', 'Dafür zündet es sein Triebwerk etwa sechs Minuten lang.'],
          ['Dieses Bremsmanöver findet hinter dem Mond statt.', 'Dort kommt das Raumschiff dem Mond am nächsten.', 'Von der Erde aus gesehen ist es dann verdeckt.'],
          ['Funkwellen können nicht durch den Mond hindurch.', 'Solange das Schiff hinter dem Mond ist, gibt es deshalb keinen Funkkontakt.', 'Die Crew muss das Bremsmanöver allein schaffen.'],
          ['Bei Apollo 8 dauert diese Funkstille bei jeder Runde um den Mond etwa 45 Minuten.', 'Erst danach erfährt die Bodenstation, ob alles geklappt hat.']
        ],
        grafiken: [
          { art: 'bahn', kurz: 'B', name: 'Bahnskizze', zeileWort: 'Punkt', titel: 'Bahnskizze: Der Weg um den Mond',
            punkte: [
              { nr: 1, lage: 'Anflug, auf der Seite der Erde', funk: 'ja', abstand: 'groß', x: 15, y: 16 },
              { nr: 2, lage: 'über dem Mond, auf der Seite der Erde', funk: 'ja', abstand: 'mittel', x: 47, y: 13 },
              { nr: 3, lage: 'hinter dem Mond', funk: 'nein', abstand: 'am kleinsten', x: 64, y: 50 },
              { nr: 4, lage: 'hinter dem Mond', funk: 'nein', abstand: 'mittel', x: 62, y: 69 },
              { nr: 5, lage: 'unter dem Mond, auf der Seite der Erde', funk: 'ja', abstand: 'mittel', x: 32, y: 69 },
              { nr: 6, lage: 'auf der Seite der Erde', funk: 'ja', abstand: 'mittel', x: 32, y: 32 }
            ] }
        ]
      },
      woerter: [
        { w: 'Bremsmanöver', erklaerung: 'Ein geplantes Bremsen. Das Raumschiff wird dabei mit dem Triebwerk langsamer.' },
        { w: 'verdeckt', erklaerung: 'Etwas ist verdeckt, wenn etwas anderes davor ist und man es deshalb nicht sehen kann.' },
        { w: 'Funkwellen', erklaerung: 'Unsichtbare Wellen, mit denen Funkgeräte Nachrichten verschicken.' },
        { w: 'Funkkontakt', erklaerung: 'Man hat Funkkontakt, wenn man sich über Funk hören und miteinander sprechen kann.' },
        { w: 'Funkstille', erklaerung: 'Eine Zeit, in der niemand über Funk sprechen kann.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Schau zuerst auf die Bahnskizze: Wo ist die Erde, wo ist der graue Funkschatten? Dann lies den Text.',
        fragen: 'Frag dich: Wo bremst das Schiff? Wie lange bremst es? Und wie lange dauert die Funkstille?',
        klaeren: 'Was Funkstille heißt, erklärt Absatz 3: Hinter dem Mond gibt es keinen Funkkontakt.',
        markieren: 'Merk dir zwei Zahlen und was sie bedeuten: 6 Minuten Bremsen und 45 Minuten Funkstille. Nicht verwechseln!',
        zusammenfassen: 'Das Schiff bremst etwa sechs Minuten lang hinter dem Mond. Dort gibt es keinen Funk, deshalb muss die Crew es allein schaffen.'
      },
      steuern: {
        art: 'bahnpunkt', titel: 'Der Bremspunkt', kosten: 'treibstoff',
        auftragA: 'Such auf der Bahnskizze den Punkt, an dem das Raumschiff bremsen soll. Tippe unter der Skizze auf diesen Punkt und bestätige ihn.',
        punkt: 3,
        fehlerPunkt: {
          1: { wo: ['A2', 'B1'], text: 'Punkt 1 ist noch weit weg vom Mond, und dort gibt es Funk. Lies Absatz 2: Wo findet das Bremsmanöver statt?' },
          2: { wo: ['A2', 'B2'], text: 'An Punkt 2 gibt es noch Funk zur Erde. Das Bremsen findet aber hinter dem Mond statt. Lies Absatz 2.' },
          4: { wo: ['A2', 'B4'], text: 'Hinter dem Mond, das stimmt. Aber lies Absatz 2 noch einmal: Wo kommt das Schiff dem Mond am nächsten?' },
          5: { wo: ['A2', 'B5'], text: 'An Punkt 5 gibt es Funk zur Erde. Das Bremsen findet aber hinter dem Mond statt. Lies Absatz 2.' },
          6: { wo: ['A2', 'B6'], text: 'An Punkt 6 gibt es Funk zur Erde. Das Bremsen findet aber hinter dem Mond statt. Lies Absatz 2.' }
        },
        auftragB: 'Wie lange soll das Triebwerk bremsen? Wähle die Dauer und tippe auf „Bremsen“.',
        dauerOptionen: ['6 Sekunden', '6 Minuten', '45 Minuten'], dauer: '6 Minuten',
        fehlerDauer: {
          '6 Sekunden': { wo: ['A1'], text: 'Das ist viel zu kurz. Lies Absatz 1: Wie lange zündet das Triebwerk zum Bremsen?' },
          '45 Minuten': { wo: ['A1', 'A4'], text: '45 Minuten dauert die Funkstille, nicht das Bremsen. Lies Absatz 1.' }
        },
        tippsA: [
          'Lies Absatz 2: Wo findet das Bremsmanöver statt?',
          'Hinter dem Mond liegen Punkt 3 und Punkt 4. Welcher ist dem Mond am nächsten?',
          'Punkt 3 liegt hinter dem Mond und ist dem Mond am nächsten.'
        ],
        tippsB: [
          'Lies Absatz 1.',
          'Verwechsle nicht die Dauer des Bremsens mit der Dauer der Funkstille.',
          'Das Triebwerk bremst etwa sechs Minuten lang.'
        ],
        erfolg: 'Das Triebwerk bremst sechs Minuten lang. Das Raumschiff kreist jetzt um den Mond!'
      },
      folge: {
        animation: 'funkschatten', titel: 'Wir kreisen um den Mond!',
        text: 'Hinter dem Mond ist es ganz still im Funkgerät. Nach einer Weile kommt das Raumschiff wieder hervor, und Selin funkt: „Wir hören euch wieder! Ihr kreist um den Mond. Gut gemacht!“',
        echt: 'Den Bremspunkt berechnet bei echten Flügen der Bordcomputer. Dass es hinter dem Mond keinen Funk gibt, stimmt aber wirklich.'
      },
      check: [
        { id: 'or1', stufe: 1, wo: ['A1'], q: 'Wie lange zündet das Triebwerk zum Bremsen?',
          options: [{ t: 'etwa sechs Minuten', ok: true }, { t: 'etwa 45 Minuten' }, { t: 'etwa drei Tage' }] },
        { id: 'or2', stufe: 1, wo: ['A4'], q: 'Wie lange dauert bei Apollo 8 die Funkstille bei jeder Runde?',
          options: [{ t: 'etwa sechs Minuten' }, { t: 'etwa 45 Minuten', ok: true }, { t: 'etwa eine Sekunde' }] },
        { id: 'or3', stufe: 2, wo: ['A3'], q: 'Warum gibt es hinter dem Mond keinen Funkkontakt?',
          options: [{ t: 'Die Funkgeräte werden dort ausgeschaltet.' }, { t: 'Hinter dem Mond ist es zu kalt für Funk.' }, { t: 'Funkwellen können nicht durch den Mond hindurch.', ok: true }] },
        { id: 'or4', stufe: 2, wo: ['A2', 'B3'], q: 'Warum ist Punkt 3 der richtige Bremspunkt?',
          options: [{ t: 'Er liegt hinter dem Mond, und dort ist das Schiff dem Mond am nächsten.', ok: true }, { t: 'Dort ist der Funk am besten.' }, { t: 'Dort ist die Erde am nächsten.' }] },
        { id: 'or5', stufe: 3, wo: ['A3'], q: 'Was bedeutet die Funkstille für die Crew?',
          options: [{ t: 'Sie kann in Ruhe schlafen.' }, { t: 'Sie muss das Bremsmanöver ohne Hilfe von der Erde schaffen.', ok: true }, { t: 'Sie muss sofort umkehren.' }] },
        { id: 'or6', stufe: 3, wo: ['B'], q: 'An welchen Punkten der Bahnskizze gibt es keinen Funk?',
          options: [{ t: 'an Punkt 1 und 2' }, { t: 'an allen Punkten' }, { t: 'an Punkt 3 und 4', ok: true }] }
      ]
    },

    /* ================================================================ */
    {
      id: 'mond', nr: 4, name: 'Mond', code: 'MOND', color: '#ffe08a',
      titel: 'Landung am Südpol',
      textsorte: 'Karte mit Planquadraten und Sachtext',
      leseanforderung: 'Drei Bedingungen verknüpfen (flach, oft in der Sonne, direkt neben einem Krater mit Eis) und das passende Planquadrat finden. Aus dem Text folgern, welche Landesysteme auf dem Mond nicht nötig sind.',
      lehrkraft: 'Mission im Cockpit: Landekarte aus dem Kartenfach nehmen und in den Datenbildschirm stecken. Lesen: Sachtext „Licht und Eis am Südpol“ und Karte mit 25 Planquadraten. Steuern: das einzige Planquadrat finden, das flach ist, oft in der Sonne liegt und direkt neben einem Krater mit Eis (C3), dann nur Bremstriebwerke und Landebeine einschalten.',
      minuten: 11,
      aussicht: 'suedpol',
      ankunft: {
        zeit: 'Vier Tage nach dem Start',
        zeilen: [
          ['sato', 'Hier spricht Dr. Mika Sato aus der Mondstation Lichtrand. Willkommen am Südpol! Bitte landet dort, wo unsere Station Strom und Wasser bekommt.'],
          ['leo', 'Dr. Sato wartet schon auf uns. Jetzt brauchen wir den besten Landeplatz.', 'jubeln']
        ]
      },
      szene: {
        intro: 'Das Raumschiff kreist über dem Südpol des Mondes. Dr. Sato wartet in der Station. Jetzt brauchst du die Landekarte.',
        goal: 'Der Bordcomputer zeigt die Landekarte und den Text über den Südpol. Lies genau!',
        items: { karte: { name: 'Landekarte', icon: 'karte' } },
        hotspots: [
          { id: 'fenster', name: 'Fenster', art: 'none', x: 6, y: 6, w: 56, h: 44,
            look: 'Unter dir liegt der Südpol des Mondes. Die Sonne steht ganz tief, und überall sind lange Schatten.',
            takeNo: 'Die Schatten kann man nicht einpacken. Die sind ja nicht mal richtig da.',
            talkNo: 'Du rufst: „Hallo, Südpol!“ Unten antwortet niemand. Aber Dr. Sato vielleicht, über Funk.' },
          { id: 'herbert', name: 'Pflanze Herbert', label: 'Herbert', art: 'plant', x: 67, y: 18, w: 15, h: 32,
            look: 'Herbert will die Landung sehen. Er hat sich ganz nach vorn gelehnt.',
            takeNo: 'Herbert bleibt am Fenster.',
            talkNo: 'Du flüsterst: „Gleich landen wir, Herbert.“ Er wackelt mit einem Blatt.' },
          { id: 'funk', name: 'Funkgerät', art: 'radio', x: 2, y: 58, w: 16, h: 38,
            look: 'Das Funkgerät. Dr. Sato ist ganz nah und gut zu hören.',
            takeNo: 'Das Funkgerät ist fest eingebaut.',
            talk: 'sato' },
          { id: 'kartenfach', name: 'Kartenfach', art: 'mapbox', x: 22, y: 60, w: 18, h: 36,
            look: 'Im Kartenfach steckt eine Landekarte mit vielen kleinen Feldern.',
            after: 'Ein leeres Kartenfach. Die Landekarte hast du schon.',
            take: { item: 'karte', text: 'Du nimmst die Landekarte aus dem Fach. Ab in den Rucksack!' },
            talkNo: 'Das Kartenfach raschelt. Mehr hat es nicht zu sagen.' },
          { id: 'schirm', name: 'Datenbildschirm', label: 'Daten', art: 'screen', x: 46, y: 58, w: 20, h: 36,
            look: 'Auf dem Bildschirm blinkt: Bitte Landekarte einlegen.',
            takeNo: 'Der Bildschirm ist fest eingebaut.',
            talkNo: 'Der Bildschirm blinkt nur: Bitte Landekarte einlegen.',
            use: { karte: { text: 'Du schiebst die Landekarte in den Leseschlitz. Der Bordcomputer zeigt die Landezone und den Text über den Südpol.', goal: true } },
            useNo: 'Der Bildschirm braucht eine Landekarte.' },
          { id: 'leo', name: 'LEO', art: 'leo', mood: 'jubeln', x: 84, y: 52, w: 15, h: 44,
            look: 'LEOs Antenne leuchtet doppelt so hell wie sonst. Er ist aufgeregt.',
            takeNo: 'LEO piept: „Ich bleibe lieber auf meinem Platz!“',
            talk: 'leo' }
        ],
        dialogs: {
          sato: { start: 'a', nodes: {
            a: { say: 'Hier Station Lichtrand, Dr. Sato. Ich höre euch gut!', choices: [
              { t: 'Wo sollen wir landen?', reply: 'Auf der Landekarte sind alle Planquadrate eingezeichnet. Lest vorher genau, was ein guter Landeplatz am Südpol braucht.' },
              { t: 'Was erforschst du hier?', reply: 'Mondgestein und Eis. Ich sammle Steine so wie andere Leute Briefmarken.' },
              { t: 'Bis gleich!', reply: 'Bis gleich! Ich hole euch mit dem Mondauto ab.', end: true }
            ] }
          } },
          leo: { start: 'a', nodes: {
            a: { say: 'Gleich landen wir am Südpol! Wo genau, steht bestimmt auf der Landekarte.', choices: [
              { t: 'Wo ist die Landekarte?', reply: 'Im Kartenfach. Und vergiss nicht, den Text dazu zu lesen.' },
              { t: 'Bist du aufgeregt?', reply: 'Meine Antenne leuchtet doppelt so hell. Das heißt: ja!' },
              { t: 'Bis gleich, LEO!', reply: 'Ich bin hier, wenn du mich brauchst.', end: true }
            ] }
          } }
        },
        hints: [
          'Frag Dr. Sato über Funk, wo ihr landen sollt.',
          'Die Landekarte liegt im Kartenfach. Tippe auf das Kartenfach und dann auf „Nehmen“.',
          'Tippe auf den Datenbildschirm und dann auf „Benutzen: Landekarte“.'
        ],
        solution: [{ h: 'kartenfach', a: 'take' }, { h: 'schirm', a: 'use', item: 'karte' }]
      },
      text: {
        titel: 'Licht und Eis am Südpol',
        absaetze: [
          ['Am Südpol des Mondes steht die Sonne immer sehr tief.', 'Berge und Kraterränder werfen deshalb lange Schatten.', 'Einige Erhebungen liegen aber fast immer in der Sonne.'],
          ['In manche tiefen Krater fällt dagegen nie Sonnenlicht.', 'Dort ist es eiskalt.', 'Forschende haben in solchen Kratern Hinweise auf Wassereis gefunden.'],
          ['Wasser ist für eine Mondstation sehr wertvoll.', 'Man kann es trinken und daraus Luft zum Atmen und Treibstoff herstellen.', 'Strom liefern Solarzellen, und die brauchen Sonnenlicht.'],
          ['Weil der Mond keine Luft hat, landet ein Raumschiff dort ohne Fallschirm und ohne Hitzeschild.', 'Es bremst nur mit seinen Triebwerken und setzt auf Landebeinen auf.', 'Ein guter Landeplatz ist flach, liegt oft in der Sonne und nicht weit von einem Krater mit Eis.']
        ],
        grafiken: [
          { art: 'raster', kurz: 'P', name: 'Landekarte', zeileWort: 'Planquadrat', titel: 'Landekarte mit Planquadraten (ausgedachte Landezone)',
            spalten: ['A', 'B', 'C', 'D', 'E'],
            reihen: [1, 2, 3, 4, 5],
            /* gelaende: flach, steil, steine oder krater (Krater mit Eis); licht: sonne (oft in der Sonne) oder schatten */
            felder: {
              A1: { gelaende: 'steil', licht: 'schatten' }, B1: { gelaende: 'flach', licht: 'schatten' }, C1: { gelaende: 'steine', licht: 'sonne' }, D1: { gelaende: 'flach', licht: 'sonne' }, E1: { gelaende: 'steil', licht: 'sonne' },
              A2: { gelaende: 'flach', licht: 'schatten' }, B2: { gelaende: 'flach', licht: 'sonne' }, C2: { gelaende: 'steil', licht: 'sonne' }, D2: { gelaende: 'steil', licht: 'schatten' }, E2: { gelaende: 'flach', licht: 'schatten' },
              A3: { gelaende: 'steine', licht: 'schatten' }, B3: { gelaende: 'steil', licht: 'sonne' }, C3: { gelaende: 'flach', licht: 'sonne' }, D3: { gelaende: 'krater', licht: 'schatten' }, E3: { gelaende: 'steine', licht: 'sonne' },
              A4: { gelaende: 'krater', licht: 'schatten' }, B4: { gelaende: 'flach', licht: 'schatten' }, C4: { gelaende: 'steine', licht: 'schatten' }, D4: { gelaende: 'flach', licht: 'schatten' }, E4: { gelaende: 'steil', licht: 'schatten' },
              A5: { gelaende: 'steil', licht: 'schatten' }, B5: { gelaende: 'flach', licht: 'schatten' }, C5: { gelaende: 'flach', licht: 'schatten' }, D5: { gelaende: 'steine', licht: 'sonne' }, E5: { gelaende: 'flach', licht: 'sonne' }
            } }
        ]
      },
      woerter: [
        { w: 'Südpol', erklaerung: 'Der südlichste Punkt eines Himmelskörpers, ganz unten auf dem Globus.' },
        { w: 'Erhebungen', erklaerung: 'Stellen, die höher liegen als ihre Umgebung, zum Beispiel Hügel.' },
        { w: 'Wassereis', erklaerung: 'Gefrorenes Wasser.' },
        { w: 'Solarzellen', erklaerung: 'Platten, die aus Sonnenlicht Strom machen.' },
        { w: 'Landebeinen', erklaerung: 'Ausklappbare Beine, auf denen ein Raumschiff beim Landen aufsetzt.' }
      ],
      werkzeuge: {
        ueberfliegen: 'Absatz 4 ist für die Landung am wichtigsten. Die Überschrift verrät dir: Es geht um Licht und Eis.',
        fragen: 'Frag dich: Welches Planquadrat ist flach, liegt oft in der Sonne und direkt neben einem Krater mit Eis?',
        klaeren: 'Was Solarzellen brauchen, steht im selben Satz. Unterstrichene Wörter kannst du antippen.',
        markieren: 'Merk dir drei Merkmale für den Landeplatz: flach, Sonne, neben dem Eis. Und merk dir, was man auf dem Mond nicht braucht.',
        zusammenfassen: 'Am Südpol gibt es Sonne auf den Höhen und Eis in dunklen Kratern. Man landet ohne Fallschirm auf einem flachen, sonnigen Platz nah am Eis.'
      },
      steuern: {
        art: 'mondlandung', titel: 'Landeanflug', kostenFeld: 'treibstoff', kostenSysteme: 'schild',
        auftragA: 'Tippe auf der Landekarte ein Planquadrat an und bestätige es als Landeplatz.',
        feld: 'C3',
        fehlerFeld: {
          krater: { wo: ['A2', 'A4'], text: '{feld} ist der Krater selbst. Dort ist es immer dunkel und eiskalt. Der Landeplatz soll nicht im Krater liegen, sondern nicht weit davon. Lies Absatz 4.' },
          uneben: { wo: ['A4'], text: '{feld} ist nicht flach. Lies Absatz 4: Wie muss ein guter Landeplatz sein?' },
          schatten: { wo: ['A3', 'A4'], text: '{feld} liegt meistens im Schatten. Lies Absatz 3: Was brauchen die Solarzellen?' },
          weit: { wo: ['A4'], text: '{feld} ist flach und liegt oft in der Sonne. Aber wie weit ist es bis zum Eis? Lies den letzten Satz von Absatz 4.' }
        },
        auftragB: 'Welche Landesysteme brauchst du auf dem Mond? Schalte nur diese ein. Dann tippe auf „Landung starten“.',
        systeme: [
          { id: 'hitzeschild', t: 'Hitzeschild' },
          { id: 'fallschirm', t: 'Fallschirm' },
          { id: 'triebwerke', t: 'Bremstriebwerke' },
          { id: 'landebeine', t: 'Landebeine' }
        ],
        richtigeSysteme: ['triebwerke', 'landebeine'],
        fehlerSysteme: { wo: ['A4'], text: 'Das passt noch nicht. Lies Absatz 4: Was braucht ein Raumschiff auf dem Mond nicht, und warum?' },
        tippsA: [
          'Lies Absatz 4: Wie ist ein guter Landeplatz?',
          'Such ein Planquadrat, das flach ist und oft in der Sonne liegt. Es muss direkt neben einem Krater mit Eis liegen.',
          'Nur C3 ist flach, liegt oft in der Sonne und direkt neben dem Eiskrater D3.'
        ],
        tippsB: [
          'Lies den ersten Satz von Absatz 4.',
          'Der Mond hat keine Luft. Hitzeschild und Fallschirm helfen dort nicht.',
          'Schalte nur die Bremstriebwerke und die Landebeine ein.'
        ],
        erfolg: 'Aufgesetzt! Das Raumschiff steht sicher am Südpol des Mondes.'
      },
      folge: {
        animation: 'mondlandung', titel: 'Gelandet!',
        text: 'Die Bremstriebwerke fauchen, feiner Mondstaub wirbelt auf. Dann stehen die Landebeine fest auf dem Boden. Knapp über dem Horizont schaut die Erde zu.',
        echt: 'Am Südpol des Mondes ist noch kein Mensch gelandet. Die NASA plant das mit ihrem Artemis-Programm. Echte Landungen steuert vor allem der Bordcomputer.'
      },
      check: [
        { id: 'mo1', stufe: 1, wo: ['A2'], q: 'Wo haben Forschende Hinweise auf Wassereis gefunden?',
          options: [{ t: 'in tiefen Kratern, in die nie Sonnenlicht fällt', ok: true }, { t: 'auf den höchsten Bergen' }, { t: 'auf Flächen, die immer in der Sonne liegen' }] },
        { id: 'mo2', stufe: 1, wo: ['A3'], q: 'Wofür kann eine Mondstation Wasser nutzen?',
          options: [{ t: 'nur zum Waschen' }, { t: 'zum Trinken und um Luft und Treibstoff herzustellen', ok: true }, { t: 'um die Solarzellen zu kühlen' }] },
        { id: 'mo3', stufe: 2, wo: ['A1'], q: 'Warum gibt es am Südpol so lange Schatten?',
          options: [{ t: 'Dort ist immer Nacht.' }, { t: 'Über dem Südpol hängen dicke Wolken.' }, { t: 'Die Sonne steht dort immer sehr tief.', ok: true }] },
        { id: 'mo4', stufe: 2, wo: ['A4'], q: 'Warum braucht ein Raumschiff auf dem Mond keinen Fallschirm?',
          options: [{ t: 'Der Mond hat keine Luft, in der ein Fallschirm bremsen könnte.', ok: true }, { t: 'Der Mond ist zu klein für einen Fallschirm.' }, { t: 'Der Boden ist zu weich.' }] },
        { id: 'mo5', stufe: 3, wo: ['A3', 'A4'], q: 'Warum soll der Landeplatz oft in der Sonne liegen?',
          options: [{ t: 'Dort ist das meiste Eis.' }, { t: 'Die Solarzellen der Station brauchen Sonnenlicht für Strom.', ok: true }, { t: 'Dort ist es am kältesten.' }] },
        { id: 'mo6', stufe: 3, wo: ['A4', 'PB2'], q: 'B2 ist flach und liegt oft in der Sonne. Warum ist es trotzdem nicht der beste Landeplatz?',
          options: [{ t: 'Es liegt zu nah an der Erde.' }, { t: 'Dort ist es immer dunkel.' }, { t: 'Es liegt weit weg von einem Krater mit Eis.', ok: true }] }
      ]
    }
  ],

  finale: {
    titel: 'Willkommen auf dem Mond!',
    zeilen: [
      ['sato', 'Willkommen in der Mondstation Lichtrand! Perfekt gelandet, genau neben unserem Eiskrater.'],
      ['pling', 'Pling! Ich habe dir ein Faktenprüfer-Abzeichen gebastelt. Und diesmal habe ich alles vorher geprüft!'],
      ['leo', 'Wir haben es geschafft! Du hast einen Flugplan, einen Chat, eine Bahnskizze, eine Karte und vier Sachtexte gelesen. Und du hast Gerüchte von Fakten unterschieden.', 'jubeln'],
      ['leo', 'Jetzt bekommst du deine Urkunde!', 'jubeln']
    ]
  }
};
