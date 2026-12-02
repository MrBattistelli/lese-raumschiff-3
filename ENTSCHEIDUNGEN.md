# Entscheidungen, die ich ohne Rückfrage getroffen habe (Teil 3)

Jede Entscheidung mit kurzer Begründung. Alles lässt sich später ändern. Stand: nach Umsetzung und Tests (02.12.2026). Was hier nicht steht, gilt wie in Teil 2 (siehe dort ENTSCHEIDUNGEN.md).

## Inhalt

1. **Reise von der Erde zum Mond, nicht zurück.** Sie hatten zuerst „zurück zur Erde mit Zwischenstopp auf dem Mond“ geschrieben und dann präzisiert: „die Reise von der Erde zum Mond“. Ich plane nach der zweiten Nachricht.
2. **Neuer Leseschwerpunkt „Aussagen am Text prüfen“** (stimmt, stimmt nicht, steht nicht im Text). Das baut auf Teil 2 auf (Informationen entnehmen und anwenden) und ist die nächste Stufe: Die Kinder lernen, dass eine wahre Aussage trotzdem nicht im Text stehen kann. Diese Aufgabenform kommt in Lesetests häufig vor.
3. **Die zwei „steht nicht im Text“-Nachrichten von Pling sind wahr** (Alter des Mondes, Berge auf dem Mond). So verbreitet das Spiel keine falschen Fakten, und der Unterschied zwischen „falsch“ und „nicht im Text“ wird deutlich.
4. **Der Flugplan übernimmt die echten Zeiten von Apollo 11, gerundet** (Zündung Mondkurs 2:44, Bremsen 75:50, Landung 102:45). Die Geschichte ist ausgedacht, die Zahlen bleiben trotzdem echt und prüfbar.
5. **Die Mondstation Lichtrand und die Landekarte sind ausgedacht.** Echte Ortsnamen am Südpol (zum Beispiel der Krater Shackleton) lasse ich weg, damit keine falsche Erdkunde entsteht.
6. **Artemis II wird nicht im Sachtext erwähnt,** nur der Kasten „Echt oder Spiel?“ nach der Landung nennt das Artemis-Programm ohne Jahreszahl. Termine von Raumfahrtmissionen ändern sich oft, die Texte sollen lange stimmen.
7. **Tempus wie in Teil 1 und 2:** Präsens, für Ereignisse der Vergangenheit das historische Präsens („So lange braucht im Juli 1969 auch Apollo 11.“).

## Spiel

8. **Ablauf, Anzeigen, Check und Hilfen wie Teil 2.** Die Kinder kennen die Bedienung schon und können sich ganz aufs Lesen konzentrieren.
9. **Pling als neue Figur:** Eine Drohne, die vorschnell Neuigkeiten verbreitet, macht das Prüfen von Aussagen zu einer Geschichte. Pling ist freundlich und lernt am Ende dazu („Und diesmal habe ich alles vorher geprüft!“).
10. **Ähnliche Zahlen als Ablenker** (6 Minuten Bremsen, 45 Minuten Funkstille, 3 Sekunden Kurskorrektur). Genaues Lesen soll sich lohnen, Raten nicht.
11. **Planquadrate statt freier Karte:** Das Raster mit Buchstaben und Zahlen ist eine neue, im Alltag wichtige Lesetechnik (Stadtplan, Atlas) und lässt sich auf dem Tablet gut antippen.
12. **Etappe 4 verknüpft Teil 2 und Teil 3:** Auf dem Mars brauchte man Hitzeschild und Fallschirm, auf dem Mond nicht. Das steht in Absatz 4 und muss beim Einschalten der Landesysteme angewendet werden.

## Technik

13. **Eigener Ordner und eigenes Repository `lese-raumschiff-3`**, Speicherschlüssel `leseRaumschiff3.v1`, Daten in `window.MOND_DATA`. Alle drei Teile laufen so nebeneinander unter `mrbattistelli.github.io`, ohne sich zu stören.
14. **Speichercodes `KURS`, `FAKT`, `ORBIT`, `MOND`.** Sie unterscheiden sich von Teil 1 und 2. Gibt ein Kind einen Code aus einem anderen Teil ein, erklärt LEO das freundlich.
15. **Neue Akzentfarbe Mondsilber und Hellblau** statt Mars-Orange, damit man sofort sieht, welcher Teil läuft.

## Bei der Umsetzung entschieden

16. **Der Gerüchtefilter prüft alle sechs Nachrichten auf einmal.** Erst wenn jede Nachricht eingeordnet ist, lässt sich der Filter starten. Danach steht direkt bei jeder Nachricht, ob sie richtig eingeordnet ist, und bei falschen der Hinweis auf den passenden Absatz. Ein Fehlversuch kostet ein Feld Treibstoff, egal wie viele Nachrichten falsch sind. So lohnt sich Raten nicht, aber ein einzelner Fehler wird auch nicht hart bestraft.
17. **Zwei Schritte in Etappe 3 und 4.** Erst der Ort (Bremspunkt, Planquadrat), dann die Einstellung (Bremsdauer, Landesysteme). Jeder Schritt hat eigene Tipps von LEO, und ein richtiger erster Schritt bleibt gespeichert, wenn der zweite noch nicht klappt.
18. **Falsche Landesysteme kosten Schild statt Treibstoff.** Ein Fallschirm, der auf dem Mond nichts bremst, ist eine andere Gefahr als ein falscher Landeplatz. So sehen die Kinder beide Anzeigen in Bewegung.
19. **Jedes falsche Planquadrat bekommt die passende Erklärung:** Krater, nicht flach, meist im Schatten oder zu weit vom Eis. Das Spiel erkennt den Grund aus der Karte, die Lehrkraft muss in `data.js` nur vier Texte pflegen.
20. **Bremspunkt über eine Knopfreihe unter der Bahnskizze.** Auf dem Handy lagen die Tipp-Flächen direkt in der kleinen Skizze zu eng beieinander und haben sich überlappt. Jetzt stehen die Punkte als Zahlen in der Skizze, gewählt wird mit großen Knöpfen darunter, und der gewählte Punkt leuchtet in der Skizze auf.
21. **Nach der Landung ist die Triebwerksflamme aus.** Das Endbild (auch bei „Bewegung reduzieren“) zeigt das Raumschiff ruhig auf seinen Landebeinen.
22. **Codes aus Teil 1 und Teil 2 werden erkannt,** auch klein geschrieben (zum Beispiel `mars-4k7`). LEO sagt dann, dass der Code aus einem früheren Teil stammt, und nennt die vier Anfänge aus Teil 3.
23. **Tests mit zwei Browsern gleichzeitig statt vier.** Auf dem Testrechner liefen vier parallele Browser neben einem offenen Chrome zu langsam und brachen ab. Einzeln liefen dieselben Tests sofort durch. Die Zahl lässt sich mit `WORKERS` ändern.