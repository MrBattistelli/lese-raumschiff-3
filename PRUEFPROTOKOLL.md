# Prüfprotokoll (Teil 3)

## Zusammenfassung für Sie

**Was ist fertig?**
Das komplette Spiel „Das Lese-Raumschiff 3: Kurs auf den Mond“: Profilauswahl, Intro mit LEO, Flugroute „Erde, Mondkurs, Gerüchte, Funkschatten, Mond“, vier Etappen mit je sechs Teilen (Ankunft, Erkunden im Cockpit, Lesen im Logbuch, Steuern, Folgen, Kontroll-Check), Anzeigen für Schild und Treibstoff ohne Game Over, Wortspeicher, Lese-Werkzeugkasten, Vorlesefunktion nur mit Stimmen auf dem Gerät, Speichercode nach jeder Etappe, Finale in der Mondstation Lichtrand, Urkunde mit Druckansicht und der Bereich für Lehrkräfte (Code `LEHRER`). Neu gegenüber Teil 2: die Reporter-Drohne Pling, der Gerüchtefilter (stimmt laut Text, stimmt nicht, steht nicht im Text), der Flugplan als Zeittabelle, die Bahnskizze und die Landekarte mit Planquadraten. Dazu `README.md`, `FAKTEN.md`, `ENTSCHEIDUNGEN.md`, `PLAN.md` und dieses Protokoll.

**Welche Tests laufen?**
39 automatische Tests, jeweils in Chromium (Chrome, Edge, Android) und WebKit (die Technik von Safari auf iPhone und iPad), zusammen 78 Testläufe:

* 10 Datentests für `data.js`: 6 Fragen pro Etappe mit 2 pro Stufe, genau eine richtige Antwort, Fundstellen existieren, Zahlen in richtigen Antworten stehen an der Fundstelle, Sachtexte 100 bis 150 Wörter in 3 bis 4 Absätzen, jedes Wortspeicher-Wort steht so im Text, Szenen mit höchstens 3 nötigen Aktionen und ohne überlappende Ziele, Steuer-Aufgaben passen zu Text und Grafik (die Zündzeit steht in der Zeile „Kurs auf den Mond“, je zwei Nachrichten jeder Sorte, die „steht nicht im Text“-Nachrichten enthalten wirklich nichts aus dem Sachtext, genau ein Bremspunkt und genau ein Planquadrat erfüllen alle Bedingungen), keine Gedankenstriche, Speichercode-Schema für alle 96 Codes, und im Spiel erkennt der Lehrkräftebereich alle 96 Codes.
* 24 Spieltests, die wie ein Kind klicken: alle vier Etappen durchspielen und jeden Speichercode in einem frischen Browser einlösen, jede Steuer-Aufgabe zuerst falsch (Anzeige sinkt, LEO nennt die Fundstelle, das Logbuch markiert sie, die Anzeige bleibt bei 1 stehen), Gerüchtefilter mit Hinweis direkt an der falschen Nachricht, jeder Grund für einen falschen Landeplatz, falsche Landesysteme kosten Schild, Bremspunkt und Bremsdauer nacheinander, jeden Check absichtlich nicht bestehen (Hinweise, Markierungen, neue Fragen pro Stufe, nächste Etappe bleibt gesperrt), Wortspeicher, Werkzeugkasten, Vorlesen mit nachgebauter Stimme, zwei Missionen mit Rucksack und Gesprächen, Neuladen, zwei Profile, blockierter Speicher, falsche Codes und Codes aus Teil 1 und Teil 2, Lehrkräftebereich, reduzierte Bewegung. Außerdem prüfen die Tests, dass die Seite keine einzige Anfrage nach außen stellt.
* 5 Layouttests in den Größen 360, 375, 768, 1366 und 1920 Pixel Breite mit Screenshots: kein seitliches Scrollen, nichts ragt heraus, alle Bedienelemente mindestens 44 Pixel, Lesetext mindestens 17,5 Pixel.

Letzter Stand: siehe letzter Durchlauf unten.

**Was konnte nicht getestet werden?**

* Echte Geräte: iPad, iPhone, Android-Tablet, Schul-Laptop, Beamer. WebKit unter Windows kommt Safari sehr nahe, ist aber nicht identisch. Bitte einmal auf einem echten iPad und einem Handy ausprobieren, besonders die Landekarte in Etappe 4 auf dem Handy.
* Ältere iPads mit iOS unter 14.5: nicht getestet (wie in Teil 2).
* Die echte Sprachausgabe: In den Tests ist sie nachgebaut. Wie gut die Stimme auf einem iPad klingt, sollten Sie selbst anhören.
* Bedienung mit dem Finger: Die Tests klicken mit Touch-Unterstützung, echte Fingergesten nicht.
* Bildschirmleser (VoiceOver, TalkBack).
* Ausdruck auf Papier: geprüft ist nur die Druckansicht im Browser.
* GitHub Pages selbst, die Einbindung in itslearning und das automatische Löschen durch Safari nach einigen Tagen.

**Welche Fakten sollten Sie vor dem Einsatz prüfen?**
In `FAKTEN.md` stehen alle Zahlen mit Quellen. Alle Links wurden am 02.12.2026 aufgerufen und die zitierten Aussagen dort nachgelesen. Mit „bitte prüfen“ markiert sind:

* Die Zeiten im Flugplan: gerundete Zeiten von Apollo 11 (zum Beispiel Zündung 2:44:16 als 2:44, Bremsen 357,5 Sekunden als 6 Minuten).
* „Wiegt nur etwa ein Sechstel so viel“: genau genommen die Gewichtskraft, kindgerecht vereinfacht.
* „Die Fußspuren sind bis heute erhalten“: so die NASA-Kinderseite; an den Landestellen hat der Rückstart manches aufgewirbelt.
* „Dort kommt das Raumschiff dem Mond am nächsten“: für die Bahnskizze vereinfacht.
* „Am Südpol ist noch kein Mensch gelandet“: Stand Dezember 2026.

**Welche Dateien kommen auf GitHub?**
Nur `index.html` und `data.js` (im selben Ordner), am besten in ein neues Repository, zum Beispiel `lese-raumschiff-3`. `README.md` darf mit, muss aber nicht. Nicht hochladen: den Ordner `tests/` sowie `PLAN.md`, `PRUEFPROTOKOLL.md`, `ENTSCHEIDUNGEN.md` und `FAKTEN.md`.

**Gültige Speichercodes zum Ausprobieren**
(Startseite, „Ich habe einen Speichercode“, dann einen beliebigen Namen eingeben)

| Code | Stand |
|---|---|
| `KURS-656` | Etappe 1 geschafft, weiter mit den Gerüchten |
| `FAKT-7M2` | Etappen 1 und 2 geschafft, weiter mit dem Funkschatten |
| `ORBIT-E33` | Etappen 1 bis 3 geschafft, weiter mit der Landung |
| `MOND-4WE` | alles geschafft, Urkunde abholen |

Zum Testen der Fehlererkennung: `FAKT-7M3` (ein Zeichen falsch) oder `MOND-7M2` (Etappe ausgetauscht) werden freundlich abgelehnt, `fakt 7m2` wird angenommen. `VENUS-6EY` (Teil 1) und `SONNE-6EY` (Teil 2) erklärt LEO als Codes aus einem früheren Teil.

## Durchläufe

### Durchlauf 1 (Chromium, Datentests)

* **Ergebnis:** 10 bestanden, 0 Fehler. Damit war auch klar, dass das Spiel lädt und der Lehrkräftebereich alle 96 Codes erkennt.

### Durchlauf 2 (Chromium, Spieltests)

* **Ergebnis:** 20 bestanden, 4 fehlgeschlagen. Alle vier Fehler waren Zeitüberschreitungen: Die Tests blieben mitten im Spiel stehen, an jeweils anderen Stellen. Einzeln gestartet lief derselbe Test in 25 Sekunden durch. Ursache war der Testrechner: vier Test-Browser gleichzeitig neben einem offenen Chrome waren zu viel.
* **Änderung:** Die Tests laufen jetzt mit zwei Browsern gleichzeitig (einstellbar mit `WORKERS`).

### Durchlauf 3 (Chromium, Spiel- und Layouttests)

* **Ergebnis:** 29 bestanden, 0 Fehler (24 Spieltests, 5 Layouttests).
* **Screenshots angesehen** (alle Bildschirme in 1366 Pixeln, dazu Handy-Größen). Gefunden und geändert:
  1. Etappe 3 auf dem Handy: Die Tipp-Flächen der sechs Punkte lagen in der kleinen Bahnskizze so eng, dass sie sich überlappten (Punkt 3 verdeckte Punkt 4 halb). Die Punkte stehen jetzt als Zahlen in der Skizze, gewählt wird mit einer Knopfreihe darunter, und der gewählte Punkt leuchtet in der Skizze auf. Der Auftrag von LEO sagt das jetzt auch.
  2. Landekarte: Die Zeilen waren unterschiedlich hoch (Zeilen mit Sonnen-Symbol höher). Jetzt sind alle Zeilen gleich hoch. Die Eis-Krater hatten auf dem dunklen Steuerpult keinen sichtbaren Rand, jetzt schon. Die Legende ist etwas größer.
  3. Nach der Landung brannte die Triebwerksflamme im Endbild weiter. Jetzt geht sie beim Aufsetzen aus, auch bei „Bewegung reduzieren“.
  4. Sonst: Cockpit, Flugplan, Bordchat, Gerüchtefilter, Bahnskizze, Landekarte, Folgen-Szenen, Finale und Urkunde gut lesbar, nichts abgeschnitten, auch auf dem Handy.

### Durchlauf 4 (WebKit, komplette Testreihe)

* **Ergebnis:** 38 bestanden, 1 übersprungen (die Prüfung aller 96 Codes im Spiel läuft absichtlich nur in Chromium), 0 Fehler.

### Inhaltliche Endkontrolle

Alle Texte in `data.js` und `index.html` automatisch geprüft (1213 Texte: doppelte Leerzeichen, Leerzeichen vor Satzzeichen, fehlende Leerzeichen, doppelte Wörter, Gedankenstriche, gerade Anführungszeichen, Kommas vor „weil“, „dass“, „wenn“, „obwohl“, „sobald“, offene Anführungszeichen). Die Prüfung meldete nur Fehlalarme (CSS-Klassennamen und Textbausteine, die im Spiel mit dem Namen zusammengesetzt werden). Die Fakten wurden mit den Quellen abgeglichen; dabei wurden die Links zum Apollo-Flugtagebuch der NASA ersetzt (sie führen inzwischen nur noch auf eine Übersichtsseite), für die Rückseite des Mondes, die Fußspuren und das Licht am Südpol NASA-Quellen statt Zeitschriften eingetragen und eine Temperaturangabe an die Quelle angepasst (FAKTEN.md).

### Durchlauf 5 (Endkontrolle, Chromium und WebKit)

* **Ergebnis:** 77 bestanden, 1 übersprungen (die Prüfung aller 96 Codes im Spiel läuft absichtlich nur in Chromium), 0 Fehler. Chromium und WebKit, alle fünf Bildschirmgrößen, mit allen Änderungen aus Durchlauf 3. Die Prüfschleife endet damit nach 5 Durchläufen.