# TANAM — VS Code & Cloudflare Starter

Leichtgewichtiges, statisches Website-Projekt für **tanam.ch** — HTML, CSS und
JavaScript, ohne Framework. Gedacht zum direkten Bearbeiten in VS Code, mit
Veröffentlichung über GitHub + Cloudflare Pages.

## Projektstruktur

```
tanam-starter/
├── index.html                              Homepage
├── projects/
│   ├── index.html                          Projects-Übersicht
│   ├── 7x7/index.html                      Projektseite «7×7: Der Kleiderkofferraum»
│   └── ah-das-macht-doch-nichts/index.html Projektseite «Ah, das macht doch nichts?»
├── about/index.html                        Über uns (Cindy, dann Shathusan)
├── contact/index.html                      Kontakt
├── assets/
│   ├── css/main.css                        Zentrales Designsystem
│   ├── js/main.js                          Navigation / Interaktionen
│   └── images/                             Bilder (Porträts, Projektfotos)
└── README.md                                Diese Anleitung
```

Vorteil dieser Struktur: Ändert sich die visuelle Identität, muss nicht die
ganze Website neu gebaut werden — das Designsystem liegt zentral in
`assets/css/main.css`.

## 1. Lokal entwickeln

1. ZIP entpacken und den Ordner `tanam-starter` in VS Code öffnen.
2. Die VS-Code-Erweiterung **Live Server** installieren.
3. Rechtsklick auf `index.html` → **Open with Live Server**. Änderungen
   erscheinen direkt im Browser.

Keine Build-Schritte, kein `npm install` nötig — reines HTML/CSS/JS.

## 2. Mit GitHub synchronisieren

```bash
cd tanam-starter
git init
git add .
git commit -m "Initial commit: TANAM starter"
git branch -M main
git remote add origin <URL-deines-Repos>
git push -u origin main
```

Jede wichtige Änderung committen und pushen — GitHub wird der gemeinsame
Versionsverlauf.

## 3. Mit Cloudflare Pages veröffentlichen

**Wichtig:** Cloudflare von Anfang an über die **Git-Integration** verbinden,
nicht über Direct Upload — ein Direct-Upload-Projekt lässt sich später nicht
einfach in ein Git-integriertes Projekt umwandeln.

In Cloudflare Pages → **Create a project** → **Connect to Git** → Repository
auswählen, dann folgende Einstellungen:

| Einstellung             | Wert             |
| ------------------------ | ---------------- |
| Framework preset          | None             |
| Production branch         | `main`           |
| Build command             | `exit 0`         |
| Build output directory    | `.`              |

Nach dem ersten Deploy erkennt Cloudflare jeden weiteren Push auf `main`
automatisch und deployt neu. Pull Requests / andere Branches erzeugen
automatisch Preview-Deployments, mit denen sich Änderungen testen lassen,
ohne die öffentliche Website zu verändern.

Eigene Domain (`tanam.ch`) danach unter **Custom domains** im
Cloudflare-Pages-Projekt hinterlegen.

## 4. Was noch offen ist

- **TANAM-Signet / Logo**: Aktuell nur Text-Wortmarke in der Navigation
  (`TAN AM .CH`). Ein richtiges Signet kann in `assets/images/` abgelegt und
  in der Navigation (`index.html` bzw. `assets/css/main.css`, Klasse
  `.nav__brand`) eingebunden werden.
- **Porträtbilder**: Platzhalter-Kreise auf der About-Seite (`.person__photo`)
  — echte Fotos von Cindy und Shathusan noch einzusetzen.
- **Projektbilder**: Noch keine echte Fotografie aus den Projekten
  eingebunden (z.B. Bilder von Nicco Lietha für «Ah, das macht doch nichts?»).
- **Kontaktformular**: Das Formular auf der Kontaktseite (`contact/index.html`)
  ist nur Markup — statisches Hosting verarbeitet keine Formular-Submits.
  Optionen:
  - **Cloudflare Pages Functions** (serverless, bleibt komplett bei
    Cloudflare),
  - ein Formular-Dienst wie **Formspree** oder **Web3Forms** (`action`-URL im
    `<form>` einsetzen),
  - oder vorerst ein einfacher `mailto:`-Link statt Formular.
- **Kontaktadresse**: Noch zu bestätigen und auf der Kontaktseite zu ergänzen.
- **Impressum / Datenschutzerklärung**: Vor Veröffentlichung noch zu ergänzen
  (je nach Nutzung für kommerzielle vs. nicht-kommerzielle Projekte unter
  TANAM.CH relevant).

## 5. Weiterarbeiten

Konkrete Anpassungen lassen sich Datei für Datei beschreiben, z.B.:

- „Überarbeite die Homepage, aber verändere die Navigation nicht.“
- „Entwickle eine eigene visuelle Identität für 7×7.“
- „Mach die About-Seite mit Cindy und Shathusan hochwertiger.“
- „Optimiere die mobile Version.“

Kein React, kein Next.js, keine zusätzlichen Build-Tools — jede Anpassung
bleibt eine direkte Änderung an HTML/CSS/JS-Dateien.
