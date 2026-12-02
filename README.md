# Das Lese-Raumschiff 3: Kurs auf den Mond

Ein Lernspiel im Browser für die 5. Klasse (Deutsch). Die Kinder sitzen wieder selbst am Steuer des Lese-Raumschiffs und fliegen mit dem Roboter LEO in vier Etappen von der Erde zur Mondstation Lichtrand am Südpol des Mondes. Diesmal fliegt die kleine Reporter-Drohne Pling mit. Pling schreibt gern Neuigkeiten, aber nicht alles davon stimmt. Die Lösung jeder Aufgabe steht in einem Text. Wer genau liest, steuert das Schiff sicher. Am Ende gibt es eine Urkunde als Mond-Pilotin oder Mond-Pilot.

Schwerpunkt ist das **sinnentnehmende Lesen von Sachtexten und diskontinuierlichen Texten**. Neu in Teil 3 ist das **Prüfen von Aussagen am Text**: Die Kinder entscheiden, ob eine Aussage laut Text stimmt, ob sie nicht stimmt oder ob sie gar nicht im Text steht.

| Etappe | Situation | Textsorte | Was die Kinder steuern | Dauer |
|---|---|---|---|---|
| 1 Mondkurs | Das Schiff kreist um die Erde, das Triebwerk muss zünden | Flugplan (Zeittabelle) und Sachtext | Zündzeit und Dauer aus der richtigen Zeile des Flugplans programmieren, die anderen Zeilen sind Ablenker | etwa 10 min |
| 2 Gerüchte | Pling schickt Neuigkeiten über den Mond | Chatverlauf und Sachtext | sechs Nachrichten einordnen: stimmt laut Text, stimmt nicht oder steht nicht im Text | etwa 11 min |
| 3 Funkschatten | Hinter dem Mond bricht der Funk ab | Bahnskizze (Schaubild mit Legende) und Sachtext | den Bremspunkt auf der Skizze wählen, dann die Bremsdauer (6 Minuten, nicht die 45 Minuten Funkstille) | etwa 10 min |
| 4 Mond | Landeanflug auf den Südpol | Karte mit Planquadraten und Sachtext | das einzige passende Planquadrat finden (flach, oft in der Sonne, direkt neben einem Krater mit Eis), dann nur die Landesysteme einschalten, die auf dem Mond nötig sind | etwa 11 min |

**Geschätzte Spieldauer:** etwa 45 Minuten (eine Schulstunde) für durchschnittliche Leserinnen und Leser, mit Intro und Urkunde. Schnelle Leserinnen und Leser brauchen etwa 35 Minuten, langsame etwa 50 Minuten. Wer nicht fertig wird, macht in der nächsten Stunde mit dem Speichercode weiter.

**Ablauf jeder Etappe:**

1. Ankunft: Selin von der Bodenstation, Pling, Dr. Sato von der Mondstation oder LEO melden die Lage.
2. Erkunden: Die Kinder tippen im Cockpit Dinge an, nehmen sie in den Rucksack und sprechen mit Figuren (höchstens zwei bis drei nötige Aktionen). So finden sie den Text.
3. Lesen: Sachtext auf hellem Papier mit nummerierten Absätzen, darunter die Grafik.
4. Steuern: Die richtige Einstellung ergibt sich nur aus dem Text.
5. Folgen: Falsche Entscheidungen kosten ein Feld Schild oder Treibstoff, die Anzeigen fallen aber nie unter 1. Es gibt kein Game Over. LEO nennt den Absatz, die Zeile oder das Planquadrat, wo die Lösung steht. Jede Etappe beginnt wieder mit vollen Anzeigen.
6. Kontroll-Check: 3 Fragen aus einem Pool von 6, je eine pro Anforderungsstufe (Informationen entnehmen, Zusammenhänge herstellen, Schlussfolgerung ziehen). Ab 2 richtigen Antworten ist die Etappe geschafft. Sonst markiert LEO die Fundstellen im Logbuch, und es gibt einen neuen Versuch mit anderen Fragen.
7. Speichercode.

**Hilfen für alle:** Tipp von LEO in drei immer deutlicheren Stufen, Logbuch jederzeit aufrufbar, Wortspeicher (schwierige Wörter antippen und erklärt bekommen), Lese-Werkzeugkasten mit den fünf Werkzeugen aus Teil 1 (freiwillig) und eine Vorlesefunktion, wenn das Gerät eine passende Stimme hat.

**Tipp für den Unterricht:** In Etappe 2 sind zwei Nachrichten von Pling wahr, stehen aber nicht im Sachtext (zum Beispiel, dass es auf dem Mond Berge gibt). Viele Kinder ordnen sie zuerst als „stimmt“ ein. Das ist ein guter Anlass für ein kurzes Gespräch: Was weiß ich selbst, und was steht wirklich im Text?

## Welche Dateien gehören auf GitHub?

**Hochladen (Pflicht):**

* `index.html`
* `data.js`

Beide Dateien müssen im selben Ordner liegen, sonst startet das Spiel nicht. Bitte nicht die `data.js` aus Teil 1 oder Teil 2 verwenden. Das Spiel erkennt eine Verwechslung und zeigt dann einen Hinweis.

**Darf mit hoch, muss aber nicht:** `README.md` (diese Anleitung).

**Nicht hochladen:**

* den Ordner `tests/` (automatische Tests, nur für die Entwicklung)
* `PLAN.md`, `PRUEFPROTOKOLL.md`, `ENTSCHEIDUNGEN.md`, `FAKTEN.md` (Arbeits- und Protokolldateien)

## Schritt für Schritt: Veröffentlichen mit GitHub Pages

1. **Anmelden:** Auf [github.com](https://github.com) mit dem Konto anmelden, in dem auch Teil 1 und Teil 2 liegen.
2. **Neues Repository anlegen:** Oben rechts auf **+** und dann auf **New repository** klicken.
   * Bei **Repository name** zum Beispiel `lese-raumschiff-3` eintragen. Der Name taucht später im Link auf.
   * **Public** auswählen. Mit einem kostenlosen Konto funktioniert GitHub Pages nur bei öffentlichen Repositorys. Im Spiel stehen keine persönlichen Daten.
   * Unten auf **Create repository** klicken.
3. **Dateien hochladen:** Auf den Link **uploading an existing file** klicken, `index.html` und `data.js` in das Feld ziehen und unten auf **Commit changes** klicken.
4. **GitHub Pages einschalten:** **Settings**, dann links **Pages**. Bei **Source** die Einstellung **Deploy from a branch** wählen, bei **Branch** `main` und `/ (root)`, dann **Save**.
5. **Warten:** Nach ein bis zwei Minuten die Seite neu laden. Oben steht dann „Your site is live at …“. Der Link sieht so aus: `https://IHR-BENUTZERNAME.github.io/lese-raumschiff-3/`
6. **Link prüfen:** Den Link öffnen, ein Testprofil anlegen und die erste Etappe anspielen, am besten auch auf einem Tablet oder Handy. Danach das Testprofil wieder löschen.

**Alle drei Teile auf demselben Gerät:** Die Spiele liegen unter derselben Adresse `IHR-BENUTZERNAME.github.io` und teilen sich deshalb den Speicher des Browsers. Jeder Teil speichert unter einem eigenen Namen. Die Profile der Spiele stören sich also nicht.

**Später etwas ändern:** Die geänderte Datei über **Add file** und **Upload files** noch einmal hochladen. Eine Datei mit gleichem Namen wird ersetzt. Nach ein bis zwei Minuten ist die neue Fassung online.

## Link in itslearning einbinden

1. Im itslearning-Kurs zu den **Ressourcen** (oder in den gewünschten Plan oder Ordner) gehen.
2. Über **Hinzufügen** (je nach Version auch **Element hinzufügen** oder **Neu**) einen **Link** beziehungsweise **Weblink** anlegen.
3. Den GitHub-Pages-Link einfügen und einen Titel vergeben, zum Beispiel „Das Lese-Raumschiff 3“.
4. Wenn es die Option gibt: **in neuem Fenster öffnen** auswählen.

Bitte das Spiel nicht als eingebetteten Rahmen (iframe) in eine itslearning-Seite einbauen. Viele Browser, vor allem Safari auf iPad und iPhone, erlauben eingebetteten Seiten kein dauerhaftes Speichern. Das Spiel funktioniert dann zwar, der Fortschritt hält aber nur über den Speichercode.

## QR-Code erstellen

* **Chrome oder Edge am Computer:** Die Spielseite öffnen, mit der rechten Maustaste auf eine freie Stelle klicken und **QR-Code für diese Seite erstellen** wählen (in Chrome auch über das Teilen-Symbol in der Adresszeile). Den QR-Code herunterladen.
* Den QR-Code ausdrucken, ins Arbeitsblatt kopieren oder am Beamer zeigen.

## So funktioniert der Speichercode (bitte lesen)

Das Spiel speichert den Fortschritt im Browser des Geräts. Das ist bequem, aber nicht sicher genug: Kinder wechseln Geräte, teilen sich Tablets, und Safari auf iPhone und iPad löscht gespeicherte Daten einer Webseite, wenn sie einige Tage nicht besucht wurde. Deshalb gibt es den **Speichercode**.

* Nach jeder geschafften Etappe zeigt LEO einen Code, zum Beispiel `FAKT-4K7`. Vorne steht die zuletzt geschaffte Etappe: `KURS` (Etappe 1), `FAKT` (Etappe 2), `ORBIT` (Etappe 3), `MOND` (alles geschafft).
* Die drei Zeichen hinten ändern sich mit jeder Etappe. So kann niemand aus `KURS-…` einfach `MOND-…` machen.
* **Die Kinder schreiben den Code ins Heft**, am besten immer an dieselbe Stelle und mit Datum. Auf der Flugroute zeigt **Mein Speichercode** ihn jederzeit noch einmal.
* **Weiterspielen auf einem anderen Gerät:** Auf der Startseite **Ich habe einen Speichercode** antippen, den Code eingeben und den Vornamen eintragen. Der Name steckt nicht im Code.
* Groß- oder Kleinschreibung, Leerzeichen und Bindestrich sind egal. Im Code kommen nie 0, O, 1, I oder L vor.
* Ein falsch abgeschriebenes Zeichen erkennt das Spiel und bittet freundlich darum, noch einmal ins Heft zu schauen. Gibt ein Kind einen Code aus Teil 1 oder Teil 2 ein (zum Beispiel `VENUS-6EY` oder `SONNE-6EY`), erklärt LEO, dass hier ein Code aus Teil 3 gebraucht wird.
* Grenzen: Ein Kind kann den Code eines anderen Kindes abschreiben. Ohne Server lässt sich das nicht verhindern.

**Mehrere Kinder an einem Gerät:** Jedes Kind legt auf der Startseite ein eigenes Profil an. Gibt es einen Namen schon, schlägt das Spiel vor, den ersten Buchstaben des Nachnamens anzuhängen (zum Beispiel „Mia K.“).

## Bereich für Lehrkräfte

Unten auf der Startseite steht der unauffällige Link **Für Lehrkräfte**. Der Code lautet **LEHRER**. Das ist nur ein Schutz gegen versehentliches Öffnen durch Kinder, kein echter Passwortschutz.

Dort finden Sie:

* eine kurze Erklärung des Spiels und die geschätzte Spieldauer,
* die **Übersicht der Etappen** mit Textsorte, Leseanforderung, Ablauf und Dauer,
* **Speichercode prüfen:** zeigt, ob ein Code gültig ist und welche Etappen geschafft sind,
* **Vorlesen ein- oder ausschalten** für dieses Gerät, mit dem Hinweis, ob das Gerät eine passende Stimme hat,
* **Alle Etappen freischalten** für ein Profil, zum Beispiel zum Vorführen am Beamer (zählt nicht als geschafft, lässt sich wieder aufheben),
* **Alle Profile auf diesem Gerät zurücksetzen**, zum Beispiel für geteilte Tablets am Schuljahresende.

## Vorlesefunktion

Neben jedem Absatz und jeder Grafik kann ein Lautsprecher-Knopf erscheinen. Das Spiel nutzt dafür die Sprachausgabe des Geräts, aber **nur Stimmen, die auf dem Gerät selbst laufen**. Manche Browser bieten zusätzlich Online-Stimmen an, die den Text an einen Server schicken (zum Beispiel „Google Deutsch“ in Chrome). Diese Stimmen werden nie verwendet. Gibt es auf einem Gerät keine passende deutsche Stimme, erscheint einfach kein Lautsprecher-Knopf. Auf iPads, Windows-Rechnern und den meisten Android-Geräten ist eine deutsche Stimme normalerweise vorhanden.

## Datenschutz

* Das Spiel schickt keine Daten weg. Es gibt keine Anmeldung, keine Cookies, kein Tracking und keine Werbung. Schriften und Grafiken werden nicht von fremden Servern geladen. Eine eingebaute Sicherheitsregel (Content-Security-Policy) verbietet der Seite technisch jede Verbindung nach außen.
* Profile mit Vornamen, Fortschritt und Wortspeicher liegen nur im Browser des jeweiligen Geräts.
* Bitte lassen Sie die Kinder nur ihren Vornamen eingeben.
* Hinweis zum Hosting: Wie jeder Webserver speichert auch GitHub (GitHub Inc., USA) beim Aufruf der Seite technisch bedingt Verbindungsdaten wie die IP-Adresse. Bitte klären Sie mit der oder dem Datenschutzbeauftragten Ihrer Schule, ob GitHub Pages genutzt werden darf. Da das Spiel nur aus zwei Dateien besteht, kann es auch auf jedem anderen Webspace liegen, zum Beispiel auf einem Schulserver.

## Inhalte anpassen

Alle Texte, Szenen, Steuer-Aufgaben und Fragen stehen in `data.js`. Sie können die Datei mit einem einfachen Texteditor öffnen. Oben in der Datei steht eine kurze Anleitung. Das Wichtigste:

* Bitte die Anführungszeichen, Kommas und Klammern stehen lassen.
* Absätze sind Listen von Sätzen.
* Bei jeder Check-Frage ist genau eine Antwort mit `ok: true` markiert. `stufe` ist die Anforderungsstufe (1, 2 oder 3), pro Stufe gibt es zwei Fragen.
* `wo` nennt die Fundstelle: `A3` heißt Absatz 3, `Z3` Zeile 3 des Flugplans, `N4` Nachricht 4 im Bordchat, `B3` Punkt 3 der Bahnskizze, `PC3` das Planquadrat C3 der Landekarte. Steht nur der Buchstabe da (zum Beispiel `B`), ist die ganze Grafik gemeint. LEO nennt diese Stellen als Hinweis und markiert sie im Logbuch.
* Wörter im Wortspeicher müssen genau so eingetragen werden, wie sie im Text stehen (zum Beispiel „Landebeinen“, nicht „Landebeine“).
* Wer die Nachrichten von Pling ändert, sollte die Lösung (`loesung`) und die Hinweise (`hinweise`) daneben mit anpassen. Die automatischen Tests prüfen, dass es je zwei Nachrichten jeder Sorte gibt.

Alle Zahlen und Fakten der Sachtexte stehen mit Quellen in `FAKTEN.md`.

## Automatische Tests (für Technikinteressierte)

Im Ordner `tests/` liegen Playwright-Tests, die das Spiel wie ein Kind durchspielen (Chromium und WebKit), dazu Datentests für `data.js` und Layouttests in fünf Bildschirmgrößen. Voraussetzung ist Node.js ab Version 18.

```powershell
cd tests
npm install
npx playwright install chromium webkit
npm test
```

Auf langsamen Rechnern laufen die Tests mit zwei Browsern gleichzeitig. Mit `$env:WORKERS = 1` vor `npm test` läuft immer nur einer.
