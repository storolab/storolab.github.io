---
title: 'Exchange Online: Warum wir in Wellen migrieren statt mit einem Big Bang'
description: Bei einer Migration von Exchange On-Premises nach Exchange Online haben wir beide Wege verglichen. Was für Wellen spricht, was sie kosten und was vor der ersten Welle stehen muss.
pubDate: 2026-11-27T09:00:00+01:00
category: m365
tags: [Exchange Online, Migration, Hybrid]
featured: true
---

In einem laufenden Projekt ziehen wir eine grössere Exchange-On-Premises-Umgebung nach Exchange Online um. Früh kam die Frage: alles an einem Wochenende oder in mehreren Wellen? Unsere Empfehlung ist klar: in Wellen. Hier die Gründe, die Kosten dieser Entscheidung und die Punkte, die wir vor dem ersten Umzug geklärt haben.

## Der Big Bang wirkt einfacher, bis etwas schiefgeht

Ein einziger Stichtag hat echte Vorteile. Die Koexistenz von On-Premises und Cloud ist kurz, Berechtigungen über beide Welten hinweg spielen kaum eine Rolle, und am Montag sind alle am gleichen Ort.

Das Argument, das oft dagegen gebracht wird, lautet «es gibt keinen Weg zurück». Das stimmt technisch nicht: Postfächer lassen sich aus Exchange Online auch wieder zurückverschieben. Das eigentliche Risiko ist ein anderes: **Ein Fehler wird zum Massenausfall.** Eine falsche Einstellung, ein vergessener DNS-Eintrag oder eine nicht getestete Berechtigung trifft beim Big Bang alle Benutzer gleichzeitig, und das Supportteam steht am Montagmorgen vor einer Welle, die es nicht abarbeiten kann.

## Was für Wellen spricht

- **Ein Pilot zuerst.** Die erste Welle besteht aus Leuten, die Fehler melden statt fluchen: IT, Key-User, ein paar freiwillige Teams.
- **Lernen zwischen den Wellen.** Was im Pilot auffällt, wird behoben, bevor die nächste Gruppe umzieht.
- **Kleiner Schadensradius.** Geht etwas schief, betrifft es einen Teil der Organisation, nicht alle.
- **Planbare Supportlast.** Die Anzahl Anrufe nach einer Welle lässt sich abschätzen und personell abdecken.

## Was Wellen kosten: die Koexistenz

Der Preis für die Wellen ist eine längere Hybridphase. Und dort steckt der Teufel in den Berechtigungen. Laut Microsoft gilt in einer Exchange-Hybridumgebung:

| Berechtigung | Zwischen On-Premises und Cloud |
| --- | --- |
| Vollzugriff (Full Access) | unterstützt, im Outlook-Desktop-Client |
| Senden im Auftrag von (Send on Behalf) | unterstützt, braucht Hybrid-Einstellungen in Entra Connect |
| Senden als (Send As) | zusätzliche Schritte nötig |
| Ordnerberechtigungen, Stellvertretungen | nicht voll unterstützt |

Zwei Punkte daraus haben unsere Planung stark geprägt:

1. **Nur explizit gesetzte Berechtigungen werden mitgenommen.** Vererbte Berechtigungen und Berechtigungen für Objekte, die in Exchange Online nicht mail-aktiviert sind, gehen beim Umzug verloren. Wer das vorher nicht bereinigt, sucht es nachher im Ticket.
2. **Wer zusammenarbeitet, zieht zusammen um.** Microsoft empfiehlt, Postfächer mit Ordnerberechtigungen oder Stellvertretungen gemeinsam zu verschieben. Die Wellen schneiden wir deshalb nach Zusammenarbeit, nicht nach Alphabet: Chefin und Assistenz, ein Team und seine gemeinsamen Postfächer, Empfang und Raumpostfächer.

## Was uns vor der ersten Welle aufgefallen ist

In der Vorabanalyse sind zwei Themen hängen geblieben, die in fast jeder Umgebung lauern:

**VPN und Split Tunnel.** Läuft der gesamte Verkehr der Notebooks durch den Firmen-VPN, geht nach der Migration auch der ganze Outlook-Verkehr diesen Umweg. Microsoft empfiehlt, die Endpunkte der Kategorie «Optimize» (darunter Exchange Online, SharePoint und Teams) am VPN vorbei direkt ins Internet zu leiten. Das gehört vor die erste Welle, nicht in die Fehlersuche danach.

**Autodiscover.** Während der Koexistenz muss Outlook Postfächer finden, egal ob sie noch On-Premises oder schon in der Cloud liegen. Für verschobene Postfächer läuft das über die Umleitung auf die Zieladresse. Stimmen die Autodiscover-Einträge intern und extern nicht, merken das die Benutzer zuerst: Outlook fragt nach Passwörtern oder findet freigegebene Postfächer nicht mehr.

## Testen, bevor die Benutzer testen

Für die Berechtigungen haben wir einen eigenen Testkatalog mit über zwanzig Fällen aufgesetzt, der vor der ersten Welle durchgespielt wird. Typische Fälle, die in einen solchen Katalog gehören:

- Benutzer in der Cloud öffnet ein gemeinsames Postfach, das noch On-Premises liegt (und umgekehrt)
- Assistenz sendet im Auftrag einer Person, die schon migriert ist
- Stellvertretung sieht und bearbeitet einen Kalender über die Grenze hinweg
- Raum- und Ressourcenpostfächer lassen sich weiterhin buchen

Wichtig: jeden Fall im Outlook-Desktop-Client **und** in Outlook im Web prüfen. Laut Microsoft werden berechtigungsübergreifende Zugriffe im Web nur eingeschränkt unterstützt. Was dort nicht geht, gehört auf die Liste der bekannten Einschränkungen, bevor die Benutzer es selbst herausfinden.

## Der Betrieb muss vor der ersten Welle stehen

Der Punkt, der in Migrationsprojekten am häufigsten zu spät kommt, ist nicht technisch. Wer nimmt am Morgen nach der Welle die Anrufe entgegen? Welche bekannten Einschränkungen gibt es, und wo stehen sie? Wer informiert die Benutzer, und wann?

Unsere Haltung: Betriebs- und Adoptionsprozesse müssen bis zur ersten Welle stehen, nicht erst bis zur letzten. Fehlen dafür beim Kunden intern die Leute, muss das im Projekt geplant werden, sonst wird jede Welle zum Feuerwehreinsatz.

## Checkliste vor der ersten Welle

- [ ] Berechtigungen bereinigt und explizit gesetzt
- [ ] Wellen nach Zusammenarbeit geschnitten (Stellvertretungen, gemeinsame Postfächer)
- [ ] Send-As-Berechtigungen für die Koexistenz eingerichtet
- [ ] Split Tunnel für die Microsoft-365-Endpunkte der Kategorie «Optimize» umgesetzt
- [ ] Autodiscover intern und extern geprüft
- [ ] Testkatalog für Berechtigungen durchgespielt
- [ ] Support, Kommunikation und Liste der bekannten Einschränkungen bereit
- [ ] Rückfallplan für die Pilotwelle beschrieben

Quellen: Microsoft Learn, [Exchange-Hybridbereitstellungen](https://learn.microsoft.com/exchange/exchange-hybrid), [Berechtigungen in Exchange-Hybridbereitstellungen](https://learn.microsoft.com/exchange/permissions) und [VPN Split Tunneling für Microsoft 365](https://learn.microsoft.com/microsoft-365/enterprise/microsoft-365-vpn-split-tunnel).
