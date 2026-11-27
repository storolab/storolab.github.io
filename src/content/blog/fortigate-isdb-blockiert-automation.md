---
title: 'Wenn die Automation keine Bilder laden kann: ISDB-Regeln auf der FortiGate'
description: Ein Social-Media-Workflow holte plötzlich keine Bilder mehr vom Webserver. Die Ursache war eine Firewall-Regel, die ganze Cloud-Netze blockiert.
pubDate: 2026-11-27T07:00:00+01:00
category: notizen
tags: [FortiGate, Firewall, Fehlersuche]
---

Ein kurzer Fall aus der Fehlersuche, weil er so typisch ist.

## Das Symptom

Ein automatisierter Social-Media-Workflow sollte Beiträge mit Bildern veröffentlichen. Die Bilder lagen auf einem Webserver hinter einer FortiGate. Der Workflow lief über bekannte Cloud-Dienste für Automatisierung und Social-Media-Planung. Das Ergebnis: Die Automation konnte die Bilder nicht abholen.

## Die Ursache

Beide Cloud-Dienste laufen auf Amazon Web Services. Auf der FortiGate gab es eine Regel, die eingehenden Verkehr aus bestimmten Internet-Services blockiert, darunter auch Adressbereiche von AWS. Solche Regeln haben meist einen nachvollziehbaren Grund, denn aus Cloud-Rechenzentren kommen viele automatisierte Scans. Sie treffen aber auch legitime Dienste, in diesem Fall die Anfragen der Automation.

## Was ist die ISDB?

Die Internet Service Database (ISDB) ist eine von Fortinet laufend gepflegte Liste öffentlicher IP-Adressen und Ports, gruppiert nach Dienst, etwa «Amazon AWS» oder «Microsoft Office». In Firewall-Regeln lassen sich diese Gruppen wie Adressobjekte verwenden. Das ist bequem, weil man keine IP-Listen selbst pflegen muss. Es ist aber auch grob: Eine Gruppe wie «AWS» umfasst Tausende von Kunden und Diensten.

## So findet man es

Auf der FortiGate lässt sich prüfen, zu welchem Internet-Service eine IP-Adresse gehört:

```bash
diagnose internet-service match root 203.0.113.10 255.255.255.255
```

In neueren FortiOS-Versionen gibt es dafür auch eine Suche in der Oberfläche unter *Policy & Objects > Internet Service Database*. Zusammen mit den Logs der Sperrregel zeigt das schnell, ob sie zuschlägt.

## Lösungswege

Welcher passt, hängt von der Umgebung ab:

- **Gezielte Ausnahme über der Sperrregel:** nur für den betroffenen Server, nur für Port 443, nur für den nötigen Pfad. Das Problem dabei: Viele SaaS-Dienste haben keine festen Absender-Adressen, die Ausnahme wird also schnell breiter als gewollt.
- **Bilder ausserhalb der geschützten Zone ausliefern**, zum Beispiel über einen Speicher oder ein CDN, das für öffentliche Inhalte gedacht ist.
- **Die Sperrregel schärfen:** statt ganzer Cloud-Anbieter die Einträge zu bösartigen Quellen aus der IP-Reputationsdatenbank verwenden.

## Was ich daraus mitnehme

Breite Sperren auf ganze Cloud-Anbieter sind heute schwierig, weil legitime Dienste genau dort laufen. Und jede solche Regel braucht einen Kommentar, warum es sie gibt. Wer sie in einem Jahr findet, muss entscheiden können, ob sie noch nötig ist.

Quelle: Fortinet Community, [IPs in multiple ISDB entries](https://community.fortinet.com/t5/FortiGate/Technical-Tip-IPs-in-multiple-ISDB-entries/ta-p/193407).
