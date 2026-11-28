# TANAM — VS Code & Cloudflare Starter (V2 — Editorial)

Leichtgewichtiges, statisches Website-Projekt für **tanam.ch** — HTML, CSS und
JavaScript, ohne Framework. V2 ist die dunkle, editoriale Design-Richtung
(DM Sans / DM Mono / Playfair Display, grosse Typografie, roter Akzent) mit den
echten TANAM-Inhalten statt Platzhaltertexten. Gedacht zum direkten Bearbeiten
in VS Code, mit Veröffentlichung über GitHub + Cloudflare Pages.

Live: **https://tanam-website.pages.dev** (eigene Domain `tanam.ch` noch nicht
verbunden, siehe Abschnitt 4).

## Projektstruktur

```
tanam-website/
├── index.html                              Homepage (Hero, Intro, Projekte, Manifest)
├── about.html                               Über uns (Cindy Mühlethaler, dann Shathusan Thurairajah)
├── contact.html                             Kontakt
├── projects/
│   ├── 7x7/index.html                      Projektseite «7×7: Der Kleiderkofferraum»
│   └── ah-das-macht-doch-nichts/index.html Projektseite «Ah, das macht doch nichts?»
├── assets/
│   ├── css/main.css                        Zentrales Designsystem (V2)
│   ├── js/main.js                          Navigation / Menü / Interaktionen
│   └── images/
│       ├── hero.jpg                        Hero-Bildausschnitt (Konzeptbild, s.u.)
│       ├── 7x7.jpg                         Konzeptbild für 7×7
│       ├── conversation.jpg                Konzeptbild für «Ah, das macht doch nichts?»
│       └── art-direction-reference.png     Generierte Bildwelt-Referenz (nicht live verlinkt)
└── README.md                                Diese Anleitung
```

Vorteil dieser Struktur: Ändert sich die visuelle Identität, muss nicht die
ganze Website neu gebaut werden — das Designsystem liegt zentral in
`assets/css/main.css`.

## 1. Lokal entwickeln

1. Repo in VS Code öffnen.
2. Die VS-Code-Erweiterung **Live Server** installieren.
3. Rechtsklick auf `index.html` → **Open with Live Server**. Änderungen
   erscheinen direkt im Browser.

Keine Build-Schritte, kein `npm install` nötig — reines HTML/CSS/JS.

## 2. Mit GitHub synchronisieren

```bash
git add .
git commit -m "Beschreibung der Änderung"
git push
```

Jeder Push auf `main` löst automatisch ein neues Cloudflare-Pages-Deployment
aus (siehe unten).

## 3. Cloudflare Pages

Bereits eingerichtet: Projekt `tanam-website`, per Git-Integration mit
`shathu19/tanam-website` verbunden.

| Einstellung             | Wert             |
| ------------------------ | ---------------- |
| Framework preset          | None             |
| Production branch         | `main`           |
| Build command             | `exit 0`         |
| Build output directory    | `/`              |

## 4. Was noch offen ist

- **Eigene Domain `tanam.ch`**: registriert bei Wix, noch nicht mit Cloudflare
  Pages verbunden. Domain muss zuerst bei Wix verlängert werden (Ablauf
  03.12.2026), dann entweder per DNS-Eintrag bei Wix auf
  `tanam-website.pages.dev` zeigen, oder zu Cloudflare Registrar transferieren.
- **TANAM-Signet**: Ein erstes eigenes Signet ist jetzt als Inline-SVG im
  Header/Footer aller Seiten (Kreis mit rotem Halbkreis, Klasse `.signet`) —
  bewusst einfach/geometrisch, als Platzhalter bis ein richtiges Markenzeichen
  gestaltet ist.
- **Bildwelt**: `hero.jpg`, `7x7.jpg` und `conversation.jpg` sind Ausschnitte
  aus einem KI-generierten Konzeptbild (`art-direction-reference.png`), nicht
  die finale, eigenständige Fotografie. Vor Veröffentlichung durch echte
  Aufnahmen ersetzen (für «Ah, das macht doch nichts?» z. B. durch Nicco
  Liethas Arbeiten). Gründerporträts auf der About-Seite sind weiterhin
  Monogramm-Platzhalter (`C/M`, `S/T`).
- **Kontaktformular**: Das Formular auf `contact.html` ist nur Markup —
  statisches Hosting verarbeitet keine Formular-Submits selbst. Optionen:
  - **Cloudflare Pages Functions** (serverless, bleibt komplett bei
    Cloudflare),
  - ein Formular-Dienst wie **Formspree** oder **Web3Forms** (`action`-URL im
    `<form>` einsetzen),
  - oder vorerst ein einfacher `mailto:`-Link statt Formular.
- **Kontaktadresse**: Noch zu bestätigen und auf der Kontaktseite zu ergänzen.
- **Impressum / Datenschutzerklärung**: Ein Stub ist jetzt unter
  `impressum.html` vorhanden (von allen Footern verlinkt), aber mit
  Platzhaltern für Adresse/Sitz des Vereins — vor Veröffentlichung mit den
  echten Angaben füllen.
- **Google Fonts**: Werden aktuell per CDN geladen (`@import` in
  `main.css`). Für eine vollständig unabhängige Einrichtung lizenzierte
  Schriftdateien selbst hosten.

## 5. Weiterarbeiten

Konkrete Anpassungen lassen sich Datei für Datei beschreiben, z. B.:

- „Überarbeite die Homepage, aber verändere die Navigation nicht."
- „Entwickle eine eigene visuelle Identität für 7×7."
- „Mach die About-Seite mit Cindy und Shathusan hochwertiger."
- „Optimiere die mobile Version."

Kein React, kein Next.js, keine zusätzlichen Build-Tools — jede Anpassung
bleibt eine direkte Änderung an HTML/CSS/JS-Dateien.
