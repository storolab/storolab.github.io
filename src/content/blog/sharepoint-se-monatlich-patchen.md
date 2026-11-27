---
title: 'SharePoint Server Subscription Edition: monatlich patchen statt zweimal im Jahr'
description: Wie wir den Patch-Rhythmus einer SharePoint-Farm umgestellt haben, mit klaren Rollen, Smoke-Tests und einer zweiten Backup-Ebene.
pubDate: 2026-11-27T07:30:00+01:00
category: betrieb
tags: [SharePoint Server, Patching, Change Management, Backup]
---

Eine SharePoint-Farm, die wir betreiben, wurde früher zweimal im Jahr gepatcht. Heute ist es jeden Monat. Das klingt nach mehr Aufwand, und das ist es auch. Hier, warum es trotzdem richtig ist und wie wir den Ablauf organisiert haben.

## Warum monatlich

Mit der Subscription Edition hat Microsoft SharePoint Server auf ein laufendes Update-Modell umgestellt:

- **Jeden Monat erscheint ein Public Update (PU).** Es enthält Sicherheits- und Qualitätskorrekturen und ist kumulativ, das neueste PU enthält also alle vorherigen.
- **Jedes PU wird ein Jahr lang unterstützt.** Wer älter ist, muss bei einem Supportfall unter Umständen zuerst aktualisieren.
- **Neue Funktionen kommen zweimal im Jahr** als Feature Update, verpackt in einem der monatlichen PUs.
- **Seit März 2023 gibt es nur noch ein Paket pro Monat.** Die frühere Aufteilung in Core- und Sprachpaket-Update fällt weg.

Wer nur zweimal im Jahr patcht, ist formell meist noch im Support, lässt aber bekannte Sicherheitslücken monatelang offen. Bei einer Farm, die aus dem Internet erreichbar ist, ist das kein vertretbares Risiko.

## Drei Rollen, drei Personen

Wir haben den Ablauf bewusst auf drei Rollen verteilt:

| Rolle | Aufgabe |
| --- | --- |
| Change-Koordination | Change im CAB einbringen, Termin festlegen, Kunde informieren, Abschluss dokumentieren |
| Patching | Update auf allen Servern installieren und die Upgrade-Schritte ausführen |
| Smoke-Test | nach dem Patch prüfen, ob die wichtigsten Funktionen laufen |

Der Vorteil der Trennung: Wer selbst gepatcht hat, testet leicht unbewusst nur das, von dem er weiss, dass es funktioniert.

## Der Ablauf in sieben Schritten

So sieht ein Patch-Durchgang aus, wie wir ihn empfehlen:

1. **PU erscheint** am Patchday von Microsoft.
2. **Change im CAB** mit Zeitfenster, Rückfallplan und Ansprechpersonen.
3. **Backup prüfen**, nicht nur annehmen, dass es gelaufen ist.
4. **Update installieren** auf allen Servern der Farm.
5. **Upgrade-Schritte ausführen.** Microsoft weist ausdrücklich darauf hin: Erst danach ist das Patching abgeschlossen.
6. **Smoke-Test** durch die dritte Person.
7. **Change schliessen** und Patchstand dokumentieren.

## Was der Smoke-Test abdecken sollte

Die Liste darf kurz sein, muss aber jedes Mal vollständig durchlaufen werden:

- Anmeldung intern **und von extern**, mit allen eingesetzten Anmeldeverfahren
- Startseite und einige zentrale Websites öffnen
- Dokument hochladen, öffnen, bearbeiten
- Suche liefert aktuelle Ergebnisse
- Fachanwendungen, die auf SharePoint aufsetzen, reagieren

Gerade die externe Anmeldung gehört auf jede Liste. Sie hängt an Komponenten ausserhalb der Farm (Reverse Proxy, Zertifikate, Identitätsanbieter) und fällt bei einem internen Test nicht auf.

## Eine zweite Backup-Ebene

Neben der SharePoint-Sicherung sichern wir die Datenbanken zusätzlich über SQL-Wartungspläne: wöchentlich und monatlich, mit einer Aufbewahrung von zwölf Monaten. Das hilft in zwei Fällen: wenn nach einem Patch ein Rückfall nötig ist, und wenn jemand Monate später merkt, dass etwas fehlt.

## Transparenz für den Kunden

Jedes Quartal erhält der Kunde einen Betriebsbericht. Darin stehen die Changes aus dem CAB, der aktuelle Patchstand, die Ticket-Kennzahlen und eine kurze Zusammenfassung für das Management. So ist sichtbar, was im Hintergrund passiert, und warum.

## Was wir gelernt haben

Der monatliche Rhythmus bringt deutlich mehr Aufwand als zwei Termine pro Jahr. Wer den Betrieb als Dienstleistung erbringt, sollte den Patch-Rhythmus deshalb im Vertrag festhalten, inklusive Rollen, Testumfang und Berichtswesen. Sonst wird aus einer guten Praxis schleichend eine unbezahlte Zusatzleistung.

Quellen: Microsoft Learn, [Servicing-Richtlinie für SharePoint Server Subscription Edition](https://learn.microsoft.com/sharepoint/product-servicing-policy/updated-product-servicing-policy-for-sharepoint-server-se), [FAQ zur Servicing-Richtlinie](https://learn.microsoft.com/sharepoint/product-servicing-policy/faq/faq-subscription-edition) und [SharePoint updates](https://learn.microsoft.com/officeupdates/sharepoint-updates).
