---
title: 'Fachanwendungen in Microsoft 365 Copilot einbinden: so geht es mit MCP'
description: CRM, Ticketsystem oder Zeiterfassung direkt im Copilot-Chat abfragen. Was ein Federated Connector ist, was du dafür brauchst und worauf du achten solltest.
pubDate: 2026-11-27T08:00:00+01:00
category: ki
tags: [Microsoft 365 Copilot, MCP, Connectors]
---

Copilot kennt deine E-Mails, Dokumente und Chats. Viele Fragen im Alltag drehen sich aber um Daten in einer Fachanwendung: Wie viele Stunden stehen auf dem Projekt? Welche Tickets sind beim Kunden offen? Was steht im CRM zu diesem Kontakt? Mit einem Federated Connector beantwortet Copilot auch diese Fragen, direkt im Chat.

## Was ist MCP?

Das Model Context Protocol (MCP) ist ein offener Standard, über den KI-Assistenten Werkzeuge in anderen Systemen nutzen können: suchen, Datensätze lesen, Daten ändern. Ein MCP-Server beschreibt diese Werkzeuge so, dass das Sprachmodell selbst entscheidet, wann es welches braucht. Immer mehr Hersteller liefern einen MCP-Server direkt mit.

## Zwei Arten von Copilot-Connectors

| | Synchronisierter Connector | Federated Connector |
| --- | --- | --- |
| Daten | werden in Microsoft Graph kopiert und indexiert | bleiben im Quellsystem |
| Abruf | über den Index | live zum Zeitpunkt der Frage, über MCP |
| Berechtigungen | über die Indexierung abgebildet | Identität und Rechte des Benutzers im Quellsystem |
| Geeignet für | Wissensablagen, Dokumente | Daten, die sich laufend ändern oder das System nicht verlassen sollen |

Für Zahlen, die sich ständig ändern, ist der Federated Connector die bessere Wahl. Jede Person sieht nur, was sie auch in der Fachanwendung selbst sehen darf. Werkzeuge, die Daten anlegen, ändern oder löschen, fragen laut Microsoft standardmässig vor jeder Ausführung nach. Benutzer können einzelne Werkzeuge danach für ein Gespräch oder dauerhaft freigeben.

Federated Connectors funktionieren in Copilot Chat, in Agenten, in Cowork, in Word, Excel, PowerPoint und Outlook sowie im Researcher-Agent. Im Researcher sind sie nur lesend nutzbar.

## Was du brauchst

- **Einen MCP-Server** mit öffentlich erreichbarer HTTPS-Adresse
- **Eine Admin-Rolle:** Globaler Administrator oder AI-Administrator im Microsoft 365 Admin Center
- **Eine Anmeldung:** Microsoft Entra SSO oder OAuth 2.0, registriert im Teams Developer Portal
- **Angaben zum Entwickler:** Name, Website, Datenschutz- und Nutzungsbedingungen

## Einrichtung in fünf Schritten

1. Im **Microsoft 365 Admin Center** zu *Copilot > Connectors* wechseln.
2. Im Tab **Gallery** unter *Created by your org* die Kachel **Create a new connector** wählen.
3. **Connect to MCP server** auswählen.
4. Anzeigename, Beschreibung und Basis-URL des MCP-Servers eintragen, dazu die Registrierungs-ID der Anmeldung.
5. Speichern und den Connector für die gewünschten Benutzer freigeben.

Die Benutzer verbinden die Quelle danach einmalig in Copilot Chat über *… > Einstellungen > Quellen* und melden sich mit ihrem eigenen Konto an.

## Worauf du achten solltest

**Die Beschreibung entscheidet.** Copilot wählt anhand der Beschreibung, wann ein Connector relevant ist. Microsoft empfiehlt, sie konkret zu formulieren: Welche Daten liegen dort, welche Fragen lassen sich damit beantworten? Eine vage Beschreibung führt dazu, dass Copilot die Quelle links liegen lässt.

**Klein anfangen.** Ein Test mit einem anderen KI-Assistenten, der MCP unterstützt, zeigt schnell, welche Daten zurückkommen und wie gut die Werkzeuge beschrieben sind. Erst dann lohnt sich der Schritt in Copilot.

**Die Anmeldung kann einen Vermittler brauchen.** Passt die Anmeldung des MCP-Servers nicht direkt zu dem, was Copilot erwartet, kann ein kleiner Token-Proxy dazwischen helfen, zum Beispiel als Azure Function. Dokumentiere ihn gut, denn er wird leicht vergessen.

**An die Firewall denken.** Schränkt der MCP-Server eingehende Verbindungen nach IP-Adresse ein, müssen die festen Ausgangsadressen von Microsoft 365 Copilot erlaubt werden. Microsoft veröffentlicht die Liste und kann sie mit sieben Tagen Vorlauf ändern. Das gehört ins Monitoring.

**Berechtigungen bleiben im Quellsystem.** Das ist der grösste Vorteil gegenüber einem Export in eine Tabelle: Niemand sieht über Copilot mehr als in der Anwendung selbst. Prüfe trotzdem, ob die Rollen dort sauber gepflegt sind.

## Fazit

Bringt eine Fachanwendung einen MCP-Server mit, ist der Weg in Microsoft 365 Copilot kurz. Der Aufwand liegt nicht in der Einrichtung, sondern in einer guten Beschreibung, einer sauberen Anmeldung und der Dokumentation.

Quellen (Microsoft Learn): [Federated connectors overview](https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview), [Set up custom federated connectors](https://learn.microsoft.com/microsoft-365/copilot/connectors/set-up-custom-federated-connectors), [Static IP addresses for MCP and federated connectors](https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-network-requirements).
