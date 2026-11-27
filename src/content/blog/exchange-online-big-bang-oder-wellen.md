---
title: 'Exchange Online: Big Bang oder Migration in Wellen?'
description: Die erste grosse Entscheidung bei jeder Migration von Exchange On-Premises. Was für welchen Weg spricht, was Wellen kosten und was vor dem ersten Umzug stehen muss.
pubDate: 2026-11-27T08:30:00+01:00
category: m365
tags: [Exchange Online, Migration, Hybrid]
---

Wer von Exchange On-Premises nach Exchange Online wechselt, steht früh vor der Frage: alle Postfächer an einem Wochenende umziehen oder in mehreren Wellen? Beide Wege funktionieren. Welcher besser passt, hängt weniger von der Technik ab als von der Organisation.

## Big Bang: ein Stichtag für alle

**Spricht dafür:**
- kurze Phase, in der On-Premises und Cloud parallel laufen
- Berechtigungen zwischen den beiden Welten spielen kaum eine Rolle
- eine Kommunikation, ein Schulungstermin, ein Stichtag

**Spricht dagegen:**
- **Ein Fehler wird zum Massenausfall.** Eine falsche Einstellung oder ein vergessener DNS-Eintrag trifft alle gleichzeitig.
- Der Support muss am ersten Tag alle Anfragen auf einmal auffangen.
- Was im Test nicht aufgefallen ist, fällt allen gleichzeitig auf.

Oft hört man auch das Argument «beim Big Bang gibt es keinen Weg zurück». Das stimmt so nicht: Postfächer lassen sich aus Exchange Online auch wieder zurückverschieben. Das eigentliche Risiko ist die Breite, nicht die fehlende Rückfahrt.

## Wellen: Schritt für Schritt

**Spricht dafür:**
- Ein Pilot mit IT und Key-Usern findet Fehler, bevor alle betroffen sind.
- Zwischen den Wellen lassen sich Probleme beheben.
- Kleiner Schadensradius, planbare Supportlast.

**Spricht dagegen:**
- längere Hybridphase mit mehr Aufwand im Betrieb
- Berechtigungen zwischen On-Premises und Cloud werden zum Thema

## Faustregel

| Situation | Eher |
| --- | --- |
| Kleine Organisation, wenige gemeinsame Postfächer | Big Bang |
| Viele Stellvertretungen und gemeinsame Postfächer | Wellen |
| Kritische Bereiche, die keinen Ausfall vertragen | Wellen |
| Knappe Supportkapazität | Wellen |
| Hybridumgebung besteht schon und ist stabil | Wellen |

## Wenn Wellen: die Berechtigungen im Griff behalten

Laut Microsoft gilt in einer Exchange-Hybridumgebung:

| Berechtigung | Zwischen On-Premises und Cloud |
| --- | --- |
| Vollzugriff (Full Access) | unterstützt, im Outlook-Desktop-Client |
| Senden im Auftrag von (Send on Behalf) | unterstützt, braucht Hybrid-Einstellungen in Entra Connect |
| Senden als (Send As) | zusätzliche Schritte nötig |
| Ordnerberechtigungen, Stellvertretungen | nicht voll unterstützt |

Daraus folgen zwei Regeln:

1. **Berechtigungen vorher bereinigen.** Nur explizit gesetzte Berechtigungen werden mitgenommen. Vererbte Berechtigungen und solche für Objekte, die in Exchange Online nicht mail-aktiviert sind, gehen verloren.
2. **Wer zusammenarbeitet, zieht zusammen um.** Microsoft empfiehlt, Postfächer mit Ordnerberechtigungen oder Stellvertretungen gemeinsam zu verschieben. Schneide die Wellen also nach Zusammenarbeit, nicht nach Alphabet: Chefin und Assistenz, ein Team und seine gemeinsamen Postfächer, Empfang und Raumpostfächer.

## Vor der ersten Welle prüfen

**VPN und Split Tunnel.** Läuft der gesamte Verkehr der Notebooks durch den Firmen-VPN, geht nach der Migration auch der Outlook-Verkehr diesen Umweg. Microsoft empfiehlt, die Endpunkte der Kategorie «Optimize» (darunter Exchange Online, SharePoint und Teams) am VPN vorbei direkt ins Internet zu leiten.

**Autodiscover.** Während der Koexistenz muss Outlook Postfächer finden, egal ob sie noch On-Premises oder schon in der Cloud liegen. Stimmen die Autodiscover-Einträge intern und extern nicht, merken das die Benutzer zuerst: Passwortabfragen oder fehlende gemeinsame Postfächer.

**Ein Testkatalog für Berechtigungen.** Typische Fälle:
- Benutzer in der Cloud öffnet ein gemeinsames Postfach, das noch On-Premises liegt, und umgekehrt
- Assistenz sendet im Auftrag einer Person, die schon migriert ist
- Stellvertretung bearbeitet einen Kalender über die Grenze hinweg
- Raum- und Ressourcenpostfächer lassen sich weiterhin buchen

Teste jeden Fall im Outlook-Desktop-Client und in Outlook im Web. Im Web werden Zugriffe über die Grenze hinweg laut Microsoft nur eingeschränkt unterstützt.

**Der Betrieb.** Wer nimmt nach der Welle die Anrufe entgegen? Wo steht die Liste der bekannten Einschränkungen? Wer informiert die Benutzer, und wann? Diese Fragen müssen vor der ersten Welle beantwortet sein, nicht erst vor der letzten.

## Checkliste

- [ ] Entscheid Big Bang oder Wellen begründet und festgehalten
- [ ] Berechtigungen bereinigt und explizit gesetzt
- [ ] Wellen nach Zusammenarbeit geschnitten
- [ ] Send-As-Berechtigungen für die Koexistenz eingerichtet
- [ ] Split Tunnel für die Endpunkte der Kategorie «Optimize» umgesetzt
- [ ] Autodiscover intern und extern geprüft
- [ ] Testkatalog im Desktop-Client und im Web durchgespielt
- [ ] Support, Kommunikation und Liste der bekannten Einschränkungen bereit
- [ ] Rückfallplan für die Pilotwelle beschrieben

Quellen (Microsoft Learn): [Exchange-Hybridbereitstellungen](https://learn.microsoft.com/exchange/exchange-hybrid), [Berechtigungen in Exchange-Hybridbereitstellungen](https://learn.microsoft.com/exchange/permissions), [VPN Split Tunneling für Microsoft 365](https://learn.microsoft.com/microsoft-365/enterprise/microsoft-365-vpn-split-tunnel).
