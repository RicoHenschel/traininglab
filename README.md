# Training Lab 0.1
Kostenlose persönliche PWA, ohne externe Bibliotheken oder Backend. HTML/CSS/JavaScript statt React, damit kein Build notwendig ist. IndexedDB speichert Daten lokal. Keine Beispieldaten.

## Lokal testen
Im Ordner `python -m http.server 8000` starten und http://localhost:8000 öffnen.

## iPhone
Alle App-Dateien (index.html, app.js, manifest.json, sw.js, icon.png, icon512.png) in ein GitHub-Repository hochladen. Unter Settings → Pages → Deploy from a branch den Hauptbranch und Root wählen. Die von GitHub angezeigte HTTPS-Adresse in Safari öffnen, Teilen → Zum Home-Bildschirm. Kostenloses GitHub Pages Hosting setzt normalerweise ein öffentliches Repository voraus; keine Trainingsdaten ins Repository hochladen. Die Trainingsdaten bleiben im jeweiligen Browser. Regelmäßig JSON-Backups erstellen. Offline nach erfolgreichem erstmaligem Laden und Service-Worker-Installation.

## Grenzen
Keine Synchronisation, KI, HealthKit, WOD-Timer oder Trainingsplanung in 0.1. Noch keine Prüfung auf einem echten iPhone. Unfertige Einheiten sind nur im Arbeitsspeicher. Gewicht bei Kurzhanteln als Gesamtgewicht eingeben, wenn das Volumen beide Hanteln berücksichtigen soll.
