---
title: 'Fachanwendung in Microsoft 365 Copilot: MCP-Server als Connector'
description: Wie wir unser System für Zeiterfassung und Projekte direkt im Copilot-Chat verfügbar gemacht haben, was ein Federated Connector ist und was man dafür braucht.
pubDate: 2026-11-27T08:00:00+01:00
category: ki
tags: [Microsoft 365 Copilot, MCP, Connectors]
---

Viele Fragen im Arbeitsalltag drehen sich nicht um E-Mails oder Dokumente, sondern um Daten in einer Fachanwendung: Wie viele Stunden stehen auf dem Projekt? Wer hat diese Woche schon gebucht? Wie sieht das Budget aus? Bei uns stehen diese Daten in einem selbst gehosteten System für Zeiterfassung und Projekte. Dieses System bietet einen MCP-Server an, und den haben wir an Microsoft 365 Copilot angeschlossen.

## Was ist MCP?

Das Model Context Protocol (MCP) ist ein offener Standard, über den KI-Assistenten Werkzeuge in anderen Systemen aufrufen können: suchen, Datensätze lesen, Daten ändern. Ein MCP-Server beschreibt diese Werkzeuge so, dass das Sprachmodell selbst entscheidet, wann es welches braucht.

## Drei Etappen bis in jeden Chat

1. **Als Connector in Claude.** Der schnellste Test: MCP-Server-Adresse eintragen, anmelden, fragen. So liess sich rasch sehen, welche Daten zurückkommen.
2. **Als Agent in Copilot Studio.** Funktioniert, hat aber einen Nachteil: Wer die Daten will, muss bewusst den richtigen Agenten öffnen.
3. **Als Federated Connector in Microsoft 365 Copilot.** Seit diesem Schritt steht das System in jedem Copilot-Chat als Quelle zur Verfügung, ohne Umweg über einen Agenten.

## Was ein Federated Connector ist

Microsoft unterscheidet zwei Arten von Copilot-Connectors:

| | Synchronisierter Connector | Federated Connector |
| --- | --- | --- |
| Daten | werden in Microsoft Graph kopiert und indexiert | bleiben im Quellsystem |
| Abruf | über den Index | live zum Zeitpunkt der Frage, über MCP |
| Berechtigungen | über die Indexierung abgebildet | Identität und Rechte des Benutzers im Quellsystem |
| Geeignet für | Wissensablagen, Dokumente | Daten, die sich laufend ändern oder das System nicht verlassen sollen |

Für Zeiterfassung und Budgets ist der Federated Connector die richtige Wahl: Die Zahlen ändern sich ständig, und jede Person soll nur sehen, was sie auch in der Anwendung selbst sehen darf. Werkzeuge, die Daten anlegen, ändern oder löschen, muss der Benutzer laut Microsoft vor der Ausführung bestätigen.

Federated Connectors funktionieren in Copilot Chat, in Agenten, in Word, Excel, PowerPoint und Outlook sowie im Researcher-Agent. Im Researcher sind sie nur lesend nutzbar.

## Was man braucht

- **Einen MCP-Server** mit öffentlich erreichbarer HTTPS-Adresse
- **Eine Admin-Rolle:** Globaler Administrator oder AI-Administrator im Microsoft 365 Admin Center
- **Eine Anmeldung:** Microsoft Entra SSO oder OAuth 2.0, registriert im Teams Developer Portal
- **Angaben zum Entwickler:** Name, Website, Datenschutz- und Nutzungsbedingungen

## Die Einrichtung in Kürze

1. Im **Microsoft 365 Admin Center** zu *Copilot > Connectors* wechseln.
2. Im Tab **Gallery** unter *Created by your org* die Kachel **Create a new connector** wählen.
3. **Connect to MCP server** auswählen.
4. Anzeigename, Beschreibung und Basis-URL des MCP-Servers eintragen, dazu die Registrierungs-ID der Anmeldung.
5. Speichern und den Connector für die gewünschten Benutzer freigeben.

Benutzer verbinden die Quelle danach einmalig in Copilot Chat über *… > Einstellungen > Quellen* und melden sich mit ihrem eigenen Konto an.

## Was wir dabei gelernt haben

**Die Beschreibung ist kein Formularfeld wie jedes andere.** Copilot entscheidet anhand der Beschreibung, wann der Connector relevant ist. Microsoft empfiehlt ausdrücklich, sie konkret zu formulieren. Eine vage Beschreibung führt dazu, dass Copilot die Quelle nicht nutzt, obwohl sie passen würde.

**Die Anmeldung braucht manchmal einen Vermittler.** Bei uns sitzt eine kleine Azure Function als Token-Proxy zwischen Copilot und dem MCP-Server, die die Anmeldung zwischen beiden Seiten vermittelt. Das ist nicht kompliziert, will aber dokumentiert sein, denn wer die Funktion in zwei Jahren anfasst, sollte wissen, wofür sie da ist.

**An die Firewall denken.** Schränkt der MCP-Server eingehende Verbindungen nach IP-Adresse ein, müssen die festen Ausgangsadressen von Microsoft 365 Copilot erlaubt werden. Microsoft veröffentlicht die Liste und kann sie mit sieben Tagen Vorlauf ändern. Das gehört ins Monitoring, nicht in den Kalender von jemandem.

**Die Berechtigungen bleiben im Quellsystem.** Das ist der grösste Vorteil gegenüber einem Export in eine Tabelle: Niemand sieht über Copilot mehr als in der Anwendung selbst.

## Fazit

Wenn eine Fachanwendung einen MCP-Server mitbringt, ist der Weg in Microsoft 365 Copilot heute kurz. Der Aufwand liegt nicht in der Einrichtung, sondern in einer guten Beschreibung, einer sauberen Anmeldung und der Dokumentation.

Quellen: Microsoft Learn, [Federated connectors overview](https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview), [Set up custom federated connectors](https://learn.microsoft.com/microsoft-365/copilot/connectors/set-up-custom-federated-connectors) und [Static IP addresses for MCP and federated connectors](https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-network-requirements).
