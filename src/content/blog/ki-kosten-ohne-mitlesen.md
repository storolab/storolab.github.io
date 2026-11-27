---
title: KI-Nutzung und Kosten im Griff, ohne Prompts mitzulesen
description: Wer nutzt welches KI-Tool, und was kostet es? Wir beantworten das mit den Exporten der Anbieter statt mit einem Proxy, der jeden Prompt sieht.
pubDate: 2026-11-27T08:30:00+01:00
category: ki
tags: [Copilot, Claude, ChatGPT, Kosten, Datenschutz]
---

Bei uns laufen mehrere KI-Werkzeuge parallel: Claude, ChatGPT und Microsoft 365 Copilot, dazu API-Zugriffe für eigene Automatisierungen. Spätestens wenn jeden Monat mehrere Rechnungen mit unterschiedlichen Abrechnungsmodellen eintreffen, kommen in der Geschäftsleitung zwei Fragen:

1. Wer nutzt was, und wie viel?
2. Können wir einen Teil davon an Kunden weiterverrechnen?

## Die naheliegende Lösung: ein Proxy

Es gibt Produkte, die sich zwischen Mitarbeitende und KI-Dienste schalten. Jede Anfrage läuft über eine Zwischenstation, die zählt, zuordnet und Budgets durchsetzt. Technisch funktioniert das gut.

Der Haken: Die Zwischenstation sieht jeden Prompt. Damit wird aus einer Kostenfrage eine Vertrauensfrage. Bei uns kommt dazu, dass wir bewusst keine TLS-Inspection einsetzen. Nutzen Mitarbeitende Claude oder ChatGPT auch privat, wollen wir das aus Datenschutzgründen nicht mitlesen. Ein Proxy für die Chat-Nutzung der Mitarbeitenden passt deshalb nicht zu uns.

## Unser Weg: die Exporte der Anbieter

Alle grossen Anbieter liefern in ihren Admin-Konsolen Nutzungs- und Kostendaten, ohne Inhalte:

- **Anthropic (Claude):** Kosten- und Nutzungsauswertung in der Console
- **OpenAI (ChatGPT):** Analytics des Workspace
- **Microsoft 365 Copilot:** im Microsoft 365 Admin Center unter *Berichte > Nutzung > Microsoft Copilot*, mit Export als CSV

Aus diesen Exporten bauen wir jeden Monat einen Bericht:

- **eine Vergleichsseite** mit allen Tools nebeneinander
- **eine Detailseite pro Tool**, damit jedes Werkzeug für sich lesbar bleibt
- **eine feste Farbe pro Tool**, damit man es über Monate hinweg sofort wiedererkennt

Der Bericht geht als Link und als PDF in einen Teams-Kanal. Eine geplante Erinnerung meldet sich am Monatsanfang, die Exporte werden heruntergeladen, und die Aufbereitung übernimmt ein KI-Assistent nach einer festen Vorlage.

## Was der Bericht zeigt und was nicht

Er zeigt, welche Tools wie stark genutzt werden und wie sich die Kosten entwickeln. Er zeigt **nicht**, wofür jemand ein Tool benutzt hat. Das ist Absicht.

Zwei Dinge sollte man wissen, bevor man Zahlen vergleicht:

- **Die Metriken sind nicht gleich.** Der eine Anbieter rechnet in Tokens, der andere in Credits, Microsoft zählt Prompts und aktive Tage. Ein direkter Vergleich «Tool A ist günstiger als Tool B» ist deshalb mit Vorsicht zu geniessen.
- **Die Daten kommen verzögert.** Der Copilot-Nutzungsbericht ist laut Microsoft typischerweise erst rund 48 Stunden nach einem Tag vollständig. Für einen Monatsbericht spielt das keine Rolle, für ein Live-Dashboard schon.

Ein angenehmes Detail auf Microsoft-Seite: Benutzernamen sind in den Nutzungsberichten standardmässig ausgeblendet. Wer personenbezogene Auswertungen braucht, muss das bewusst einschalten, und sollte das vorher intern geregelt haben.

## Was noch offen ist

Die zweite Frage, die Weiterverrechnung an Kunden, ist bei uns noch nicht gelöst. Die Exporte sagen, *wer* wie viel genutzt hat, aber nicht, *für wen*. Dafür bräuchte es eine Zuordnung zu Kundenprojekten, und die gibt keine Chat-Oberfläche von sich aus her.

Für API-Zugriffe aus eigenen Anwendungen sieht das anders aus: Dort kann ein Gateway mit eigenen Schlüsseln pro Projekt sinnvoll sein, weil es um Maschinen geht und nicht um das Mitlesen von Menschen.

## Fazit

Für die Frage «wer nutzt was, und was kostet es» braucht es keinen Proxy. Die Admin-Exporte reichen, wenn man sie regelmässig und einheitlich aufbereitet. Wer mehr will, sollte zuerst klären, ob der Nutzen den Vertrauensverlust aufwiegt.

Quelle: Microsoft Learn, [Microsoft Copilot usage report](https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage).
