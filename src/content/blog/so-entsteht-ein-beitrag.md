---
title: 'Vom Markdown zur Live-Seite: der Workflow hinter diesem Blog'
description: Astro, TypeScript und GitHub Actions – wie aus einer Textdatei eine veröffentlichte Seite wird.
pubDate: 2026-11-25T17:00:00+01:00
category: projekte
tags: [Astro, GitHub, Website]
---

Diese Seite ist bewusst einfach gehalten: keine Datenbank, kein Server, keine laufenden Kosten. Hier der Ablauf vom Schreiben bis zur Veröffentlichung.

## Der Stack

- **[Astro](https://astro.build)** erzeugt aus Markdown statisches HTML. Pro Seite wird nur das JavaScript ausgeliefert, das wirklich nötig ist.
- **TypeScript** prüft unter anderem das Frontmatter jedes Beitrags. Fehlt ein Titel oder stimmt die Kategorie nicht, bricht der Build mit einer klaren Meldung ab.
- **Pagefind** baut nach dem Build einen Suchindex, der komplett im Browser läuft.
- **GitHub Pages** hostet das Ergebnis gratis.

## Der Ablauf

1. Neue Markdown-Datei unter `src/content/blog/` anlegen.
2. Frontmatter ausfüllen: Titel, Beschreibung, Datum, Kategorie, Tags.
3. Commit und Push auf `main`.
4. GitHub Actions baut die Seite und veröffentlicht sie – meist in unter einer Minute.

```yaml
---
title: Mein Beitrag
description: Worum es geht, in einem Satz.
pubDate: 2026-12-01
category: tech
tags: [Beispiel]
draft: true # erst veröffentlichen, wenn auf false
---
```

## Entwürfe

Mit `draft: true` bleibt ein Beitrag unsichtbar, bis er fertig ist. Lokal mit `npm run dev` ist er trotzdem sichtbar und mit «Entwurf» markiert.

## Was als Nächstes kommt

Das Fundament steht. Ideen für später: eigene Domain, Projektseiten mit Screenshots, eine Serie zu einem Thema.
