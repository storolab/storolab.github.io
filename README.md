# Storo Lab

Persönliche Website & Blog zu Microsoft 365, KI und IT-Betrieb – schlichtes Design im Stil von apple.com, gebaut mit [Astro](https://astro.build) und TypeScript, gehostet auf GitHub Pages.

**Live:** https://storolab.github.io

## Neuen Beitrag veröffentlichen

**Variante A – direkt auf GitHub (ohne lokale Installation)**

1. Im Repo zu `src/content/blog/` navigieren → **Add file → Create new file**
2. Dateiname z. B. `mein-beitrag.md` (wird zur URL `/blog/mein-beitrag/`)
3. Inhalt mit diesem Kopf beginnen:

   ```markdown
   ---
   title: Mein Beitrag
   description: Worum es geht, in einem Satz.
   pubDate: 2026-12-01
   category: m365        # m365 | ki | betrieb | notizen
   tags: [Beispiel]
   draft: false          # true = noch nicht veröffentlichen
   ---

   Hier steht der Text in Markdown.
   ```

4. **Commit changes** → nach ca. 1 Minute ist der Beitrag online (Fortschritt unter *Actions*).

**Variante B – lokal**

```bash
npm install
npm run new -- "Mein Beitrag" --category m365   # legt Datei als Entwurf an
npm run dev                                      # Vorschau auf http://localhost:4321
git add . && git commit -m "Neuer Beitrag" && git push
```

Bilder: Ordner pro Beitrag anlegen (`src/content/blog/mein-beitrag/index.md` + `bild.png`) und mit `![Alt-Text](./bild.png)` einbinden. Für ein Titelbild im Frontmatter `cover: ./bild.png` und `coverAlt: …` setzen.

## Anpassen

Fast alles steht in **`src/config.ts`**:

| Was | Wo |
| --- | --- |
| Titel, Untertitel, Autorname | `SITE` |
| Kategorien (Name, Farbe, Beschreibung) | `CATEGORIES` |
| Menü | `NAV` |
| Kontaktformular-Key | `CONTACT` |
| Impressum / Datenschutz-Angaben | `LEGAL` |
| Optionale Statistik (aktiviert Consent-Banner) | `ANALYTICS` |

Design-Tokens (Farben, Schriften, Abstände) stehen in `src/styles/global.css`.

## Kontaktformular aktivieren

Das Formular nutzt [Web3Forms](https://web3forms.com) (gratis bis 250 Nachrichten/Monat):

1. Auf web3forms.com die E-Mail-Adresse eingeben, an die Nachrichten gehen sollen → Access Key kommt per Mail.
2. In GitHub: **Settings → Secrets and variables → Actions → Variables → New repository variable**
   Name `PUBLIC_WEB3FORMS_KEY`, Wert = Access Key.
3. Unter **Actions → Deploy to GitHub Pages → Run workflow** neu bauen.

## Features

- Startseite im Apple-Stil: klare Aussage, «Das erwartet dich» mit Themen-Kacheln, neueste Beiträge, «Wer hier schreibt»
- Über-mich-Seite mit Werdegang, Ausbildung und Schwerpunkten (`src/pages/ueber.astro`)
- Dunkles Design (Schwarz wie Apples Pro-Seiten) als Standard, hell umschaltbar, ohne Aufblitzen beim Laden
- Suche (⌘K / Ctrl+K / `/`) mit Volltextindex via Pagefind
- Kategorien, Tags, Pagination, Entwürfe, Lesezeit, Inhaltsverzeichnis, Lesefortschritt
- Code-Blöcke mit Sprachangabe, Kopieren-Button und Syntax-Highlighting für beide Designs
- RSS-Feed, Sitemap, robots.txt, Open-Graph-Bilder, Web-Manifest
- Kein Tracking, keine Cookies, Schriften self-hosted → kein Cookie-Banner nötig
- Consent-Banner wird automatisch aktiv, sobald Analytics konfiguriert ist
- View Transitions zwischen Seiten, `prefers-reduced-motion` wird respektiert
- Schrift: Systemschrift (auf Apple-Geräten SF Pro), sonst Inter (self-hosted). SF Pro selbst darf laut Apple-Lizenz nicht eingebunden werden.

## Befehle

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Lokaler Dev-Server |
| `npm run build` | Produktions-Build inkl. Suchindex nach `dist/` |
| `npm run preview` | Build lokal ansehen |
| `npm run check` | TypeScript-/Astro-Prüfung |
| `npm run new -- "Titel" --category m365` | Neuen Beitrag als Entwurf anlegen |

## Deployment

Jeder Push auf `main` startet `.github/workflows/deploy.yml`, baut die Seite und veröffentlicht sie auf GitHub Pages.
