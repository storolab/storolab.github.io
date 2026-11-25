---
title: 'Markdown-Spielwiese: so sehen Beiträge aus'
description: Ein Beispielbeitrag mit allen Formatierungen – Überschriften, Listen, Code, Tabellen und Zitate.
pubDate: 2026-11-25T18:00:00+01:00
category: tech
tags: [Markdown, Website]
---

Dieser Beitrag ist eine Vorlage. Er zeigt, wie die verschiedenen Markdown-Elemente auf der Seite aussehen, und dient als Spickzettel beim Schreiben.

## Text und Hervorhebungen

Normaler Fliesstext mit **fett**, _kursiv_, ~~durchgestrichen~~ und `inline code`. Links sehen [so aus](https://astro.build) und Tastenkürzel so: <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>P</kbd>.

## Listen

Ungeordnet:

- Erster Punkt
- Zweiter Punkt mit etwas mehr Text, damit man sieht, wie Umbrüche aussehen
  - Verschachtelt geht auch

Geordnet:

1. Repository klonen
2. Beitrag schreiben
3. Pushen – fertig

## Code

Code-Blöcke bekommen automatisch Syntax-Highlighting, ein Terminal-Fenster und einen Kopieren-Button.

```ts
interface Post {
  title: string;
  category: 'tech' | 'projekte' | 'notizen';
  draft?: boolean;
}

export function isPublished(post: Post): boolean {
  return !post.draft;
}
```

```bash
npm run new -- "Mein neuer Beitrag" --category tech
git add . && git commit -m "Neuer Beitrag" && git push
```

### Unterüberschrift

Unterüberschriften erscheinen eingerückt im Inhaltsverzeichnis rechts.

## Tabellen

| Element    | Syntax         | Ergebnis      |
| ---------- | -------------- | ------------- |
| Fett       | `**Text**`     | **Text**      |
| Kursiv     | `_Text_`       | _Text_        |
| Code       | `` `Text` ``   | `Text`        |

## Zitate

> Ein Zitat oder ein Hinweis hebt sich farbig vom Text ab. Gut für Tipps und Warnungen.

## Ausklappbares

<details>
<summary>Klick mich</summary>

Versteckter Inhalt, praktisch für lange Logs oder Lösungen.

</details>

---

Bilder legst du neben den Beitrag (z. B. `src/content/blog/mein-beitrag/bild.png`) und bindest sie mit `![Beschreibung](./bild.png)` ein. Astro optimiert sie automatisch.
