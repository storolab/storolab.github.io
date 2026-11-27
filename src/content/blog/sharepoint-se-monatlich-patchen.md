---
title: 'SharePoint Server Subscription Edition: monatlich patchen, aber richtig'
description: Warum zweimal im Jahr nicht mehr reicht und wie ein monatlicher Patch-Rhythmus mit klaren Rollen, kurzen Tests und einer zweiten Backup-Ebene funktioniert.
pubDate: 2026-11-27T07:30:00+01:00
category: betrieb
tags: [SharePoint Server, Patching, Change Management, Backup]
---

Viele SharePoint-Farmen werden noch nach altem Muster gepatcht: ein- oder zweimal im Jahr, in einem grossen Wartungsfenster. Mit der Subscription Edition passt das nicht mehr. Hier, warum, und wie ein monatlicher Rhythmus ohne grossen Mehraufwand gelingt.

## Warum monatlich

Microsoft hat SharePoint Server mit der Subscription Edition auf ein laufendes Update-Modell umgestellt:

- **Jeden Monat erscheint ein Public Update (PU).** Es enthält Sicherheits- und Qualitätskorrekturen und ist kumulativ: Das neueste PU enthält alle vorherigen.
- **Jedes PU wird ein Jahr lang unterstützt.** Wer älter ist, muss bei einem Supportfall unter Umständen zuerst aktualisieren.
- **Neue Funktionen kommen zweimal im Jahr** als Feature Update, verpackt in einem der monatlichen PUs.
- **Seit März 2023 gibt es nur noch ein Paket pro Monat.** Die frühere Aufteilung in Core- und Sprachpaket-Update fällt weg.

Wer nur zweimal im Jahr patcht, ist formell meist noch im Support, lässt aber bekannte Sicherheitslücken monatelang offen. Bei einer Farm, die aus dem Internet erreichbar ist, ist das kein vertretbares Risiko.

## Drei Rollen

| Rolle | Aufgabe |
| --- | --- |
| Change-Koordination | Change einbringen, Termin festlegen, Betroffene informieren, Abschluss dokumentieren |
| Patching | Update auf allen Servern installieren und die Upgrade-Schritte ausführen |
| Smoke-Test | nach dem Patch prüfen, ob die wichtigsten Funktionen laufen |

Idealerweise sind das drei verschiedene Personen. Wer selbst gepatcht hat, testet leicht unbewusst nur das, von dem er weiss, dass es funktioniert.

## Der Ablauf in sieben Schritten

1. **PU erscheint** am Patchday von Microsoft.
2. **Change einbringen** mit Zeitfenster, Rückfallplan und Ansprechpersonen.
3. **Backup prüfen**, nicht nur annehmen, dass es gelaufen ist.
4. **Update installieren** auf allen Servern der Farm.
5. **Upgrade-Schritte ausführen.** Microsoft weist ausdrücklich darauf hin: Erst danach ist das Patching abgeschlossen.
6. **Smoke-Test** durch eine zweite Person.
7. **Change schliessen** und Patchstand dokumentieren.

## Was der Smoke-Test abdecken sollte

Die Liste darf kurz sein, muss aber jedes Mal vollständig durchlaufen werden:

- Anmeldung intern **und von extern**, mit allen eingesetzten Anmeldeverfahren
- Startseite und einige zentrale Websites öffnen
- Dokument hochladen, öffnen, bearbeiten
- Suche liefert aktuelle Ergebnisse
- Anwendungen, die auf SharePoint aufsetzen, reagieren

Die externe Anmeldung gehört auf jede Liste. Sie hängt an Komponenten ausserhalb der Farm, etwa Reverse Proxy, Zertifikaten oder Identitätsanbieter, und fällt bei einem internen Test nicht auf.

## Eine zweite Backup-Ebene

Neben der SharePoint-eigenen Sicherung lohnt sich eine zusätzliche Sicherung der Datenbanken, zum Beispiel über SQL-Wartungspläne mit wöchentlichen und monatlichen Ständen und längerer Aufbewahrung. Das hilft in zwei Fällen: wenn nach einem Patch ein Rückfall nötig ist, und wenn jemand Monate später merkt, dass etwas fehlt.

## Transparenz schaffen

Ein kurzer Bericht pro Quartal macht sichtbar, was im Hintergrund passiert: durchgeführte Changes, aktueller Patchstand, Anzahl Störungen und eine Zusammenfassung für das Management. Das schafft Vertrauen und liefert die Grundlage, wenn es um Budget für den Betrieb geht.

## Den Aufwand einplanen

Ein monatlicher Rhythmus bedeutet deutlich mehr Termine als zwei grosse Wartungsfenster pro Jahr. Ob interne IT oder Dienstleister: Halte den Rhythmus, die Rollen, den Testumfang und das Berichtswesen schriftlich fest. Sonst wird aus einer guten Praxis schleichend eine Zusatzaufgabe, die niemand eingeplant hat.

Quellen (Microsoft Learn): [Servicing-Richtlinie für SharePoint Server Subscription Edition](https://learn.microsoft.com/sharepoint/product-servicing-policy/updated-product-servicing-policy-for-sharepoint-server-se), [FAQ zur Servicing-Richtlinie](https://learn.microsoft.com/sharepoint/product-servicing-policy/faq/faq-subscription-edition), [SharePoint updates](https://learn.microsoft.com/officeupdates/sharepoint-updates).
