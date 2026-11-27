---
title: KI-Nutzung in den Griff bekommen
description: Copilot, ChatGPT und Claude laufen parallel, die Rechnungen kommen aus allen Richtungen. So siehst du, wer was nutzt und was es kostet, ohne Prompts mitzulesen.
pubDate: 2026-11-27T09:00:00+01:00
category: ki
tags: [Copilot, ChatGPT, Claude, Kosten, Datenschutz]
featured: true
---

In vielen Firmen laufen heute mehrere KI-Werkzeuge nebeneinander: Microsoft 365 Copilot für die Office-Welt, ChatGPT oder Claude für alles andere, dazu API-Zugriffe für eigene Automatisierungen. Spätestens nach ein paar Monaten kommen die gleichen Fragen:

- Wer nutzt welches Tool, und wie oft?
- Was kostet uns das insgesamt?
- Lohnen sich die Lizenzen, oder liegen sie brach?
- Können wir Kosten auf Projekte oder Kunden umlegen?

Dieser Beitrag zeigt, wie du diese Fragen beantwortest, ohne dafür die Inhalte der Mitarbeitenden mitzulesen.

## Zwei Wege: Proxy oder Admin-Auswertungen

| | Proxy / KI-Gateway | Auswertungen der Anbieter |
| --- | --- | --- |
| Funktionsweise | Alle Anfragen laufen über eine Zwischenstation | Daten aus den Admin-Konsolen der Anbieter |
| Sieht Inhalte | ja, jeden Prompt | nein, nur Nutzung und Kosten |
| Aufwand | Einführung, Betrieb, Ausfallrisiko | Export einmal im Monat |
| Budgets durchsetzen | möglich | nur nachträglich sichtbar |
| Vertrauen | heikel, wenn auch privat genutzt wird | unproblematisch |

Ein Proxy kann mehr, weil er alles sieht. Genau das ist aber das Problem. Viele Mitarbeitende nutzen ChatGPT oder Claude auch für private Fragen. Wer jeden Prompt durch eine Zwischenstation schickt, macht aus einer Kostenfrage eine Vertrauensfrage. Für die meisten Organisationen reichen die Auswertungen, die die Anbieter ohnehin mitliefern.

## Was die Anbieter mitliefern

**Microsoft 365 Copilot.** Im Microsoft 365 Admin Center findest du unter *Berichte > Nutzung > Microsoft Copilot* einen Nutzungsbericht mit aktiven Benutzern, Trends und den verwendeten Apps. Er lässt sich als CSV exportieren. Benutzernamen sind in den Nutzungsberichten standardmässig ausgeblendet.

**ChatGPT Enterprise und Edu.** In der Admin Console unter *Usage* gibt es Workspace Analytics. Unter *Usage > Overview* lässt sich mit *Export > Workspace reports* ein Bericht pro Benutzer herunterladen. Für die Auswertung gibt es eine eigene Rolle «Analytics Viewer», es braucht also keine vollen Admin-Rechte. Sind Gruppen per SCIM synchronisiert, lassen sich die Zahlen nach Abteilungen aufteilen.

**Claude.** Für API-Nutzung zeigt die Claude Console Seiten für *Usage* und *Cost*. Dieselben Daten gibt es über eine Usage-and-Cost-API, die einen Admin-API-Schlüssel braucht. Die Nutzung lässt sich nach API-Schlüssel und Workspace filtern. Für Claude Enterprise gibt es eine eigene Analytics-API.

## In fünf Schritten zum Monatsbericht

1. **Zuständigkeit klären.** Eine Person ist verantwortlich und hat die nötigen Leserechte, nicht mehr.
2. **Exporte festlegen.** Pro Tool genau ein Export, immer derselbe, immer zum gleichen Zeitpunkt.
3. **Einheitliches Raster.** Für jedes Tool dieselben drei Fragen: Wie viele aktive Nutzer? Wie haben sich Nutzung und Kosten entwickelt? Was fällt auf?
4. **Aufbereiten lassen.** Die CSV-Dateien kann ein KI-Assistent nach einer festen Vorlage auswerten. Eine Vergleichsseite plus eine Seite pro Tool reicht meistens. Eine feste Farbe pro Tool hilft, Berichte über Monate hinweg zu vergleichen.
5. **Verteilen.** Als Link oder PDF dort, wo die Entscheider ohnehin lesen, zum Beispiel in einem Teams-Kanal.

Eine Erinnerung zum Monatsanfang genügt. Der Aufwand liegt danach bei wenigen Minuten.

## Stolpersteine

**Die Zahlen sind nicht direkt vergleichbar.** Microsoft zählt Prompts und aktive Tage, OpenAI Nachrichten und Nutzer, Anthropic Tokens und Kosten. Ein Satz wie «Tool A ist günstiger als Tool B» ist deshalb mit Vorsicht zu geniessen. Vergleiche besser die Entwicklung pro Tool über die Zeit.

**Die Daten kommen verzögert.** Der Copilot-Bericht ist laut Microsoft typischerweise erst rund 48 Stunden nach einem Tag vollständig. Für einen Monatsbericht spielt das keine Rolle, für ein Live-Dashboard schon.

**Personenbezug.** Auswertungen pro Person sind möglich, aber nicht immer nötig. Lege vorher fest, wer was sehen darf, und informiere die Mitarbeitenden, was ausgewertet wird. Oft reicht die Sicht nach Team oder Abteilung.

**Weiterverrechnung.** Chat-Oberflächen wissen nicht, für welches Projekt jemand gearbeitet hat. Für API-Nutzung ist es einfacher: Mit einem eigenen API-Schlüssel oder Workspace pro Projekt lassen sich die Kosten sauber zuordnen.

## Fazit

Für «Wer nutzt was, und was kostet es?» braucht es keinen Proxy. Die Auswertungen der Anbieter reichen, wenn sie regelmässig und einheitlich aufbereitet werden. Ein Gateway lohnt sich erst, wenn du Budgets aktiv durchsetzen musst, und dann am besten nur für API-Zugriffe aus eigenen Anwendungen, nicht für die Chats der Mitarbeitenden.

Quellen: [Microsoft Copilot usage report](https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage) (Microsoft Learn), [Workspace analytics for ChatGPT Enterprise and Edu](https://help.openai.com/en/articles/10875114) (OpenAI), [Usage and Cost API](https://platform.claude.com/docs/en/manage-claude/usage-cost-api) (Anthropic).
