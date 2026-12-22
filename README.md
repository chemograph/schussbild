# Schussbild

Web-App fürs Handy: QR-Code vom Standbildschirm scannen und das Schussbild maßstabsgetreu auf der Luftgewehr- oder Luftpistolen-Scheibe anzeigen, mit Ringen, Zehnteln, Innenzehnern, Teiler und Serien.

**Adresse:** https://chemograph.github.io/schussbild/

## App aufs Handy holen

Die App wird nicht über einen App-Store installiert, sondern direkt aus dem Browser (sogenannte „Progressive Web App“). Sie bekommt dann ein eigenes Icon, startet im Vollbild und funktioniert auch ohne Internet.

**Android (Chrome, Samsung Internet, Edge)**
1. Adresse oben in Chrome öffnen.
2. Menü (drei Punkte oben rechts) → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
3. Bestätigen. Das Icon „Schussbild“ liegt jetzt auf dem Startbildschirm.

**iPhone / iPad (ab iOS 16.4)**
1. Adresse in **Safari** öffnen.
2. Teilen-Symbol (Quadrat mit Pfeil) → „Zum Home-Bildschirm“.
3. „Hinzufügen“ tippen.

**Computer (Windows, macOS, Linux)**
In Chrome oder Edge die Adresse öffnen und auf das Installieren-Symbol rechts in der Adresszeile klicken. Firefox kann die Seite normal anzeigen, aber nicht als App installieren.

Beim ersten Scannen fragt das Handy, ob die App die Kamera benutzen darf: mit „Zulassen“ bestätigen.

## Updates

Neue Versionen kommen automatisch. Falls eine Änderung nicht erscheint: App einmal ganz schließen und neu öffnen.

## Daten

Alles läuft im Handy. Fotos und Ergebnisse werden nicht hochgeladen. Jeder Scan wird unter „Meine Ergebnisse“ dauerhaft auf dem Handy gespeichert (IndexedDB) und kann dort wieder geöffnet oder gelöscht werden. Achtung: Wer die App deinstalliert oder die Browserdaten löscht, löscht auch die gespeicherten Ergebnisse. Deshalb gibt es „Sicherung speichern“ (Datei teilen, z. B. nach Google Drive, oder in Downloads ablegen) und „Sicherung laden“, das die Ergebnisse aus so einer Datei wiederherstellt, auch auf einem neuen Handy. Daten können auch per Link übergeben werden: `https://chemograph.github.io/schussbild/#<H>…</H><Sh>…</Sh>` (URL-kodiert).

## Kalender

Der Bereich „Kalender“ (`#kalender`) zeigt die Termine aus den öffentlichen Google-Kalendern des Vereins. Ein GitHub-Workflow (`.github/workflows/termine.yml`) holt sie stündlich und legt sie als `termine.json` im Zweig `termine` ab, von dort lädt sie die App. Geändert werden Termine nur in Google Kalender. „[HEIM]“ oder „[AUSWÄRTS]“ im Titel entscheidet, ob das Haus belegt ist, „entfällt“ im Titel gibt es wieder frei.

## Übergabe an Shotmetrix

Bei jedem Ergebnis erzeugt „An Shotmetrix übergeben“ einen Shotmetrix-QR-Code (offizielles Format, [Shotmetrix-QRCode](https://github.com/shotmetrix/Shotmetrix-QRCode), Apache 2.0, siehe `LICENSE-shotmetrix-qrcode.txt`). Die Daten werden im Handy für Shotmetrix verschlüsselt, ohne eigenen Server. Den Code kann man direkt öffnen oder als Bild speichern; jeder Code lässt sich einmal einlösen. Shotmetrix prüft, ob Wert und Trefferlage zusammenpassen. Diese App erzeugt QR-Codes im Shotmetrix-Format, sie ist kein Produkt von Shotmetrix.
