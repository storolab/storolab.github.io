---
title: 'Wenn die Firewall Cloud-Dienste blockiert: ISDB-Regeln auf der FortiGate'
description: Automatisierungen, Webhooks oder Monitoring aus der Cloud kommen plötzlich nicht mehr durch. Oft steckt eine Regel dahinter, die ganze Cloud-Anbieter sperrt.
pubDate: 2026-11-27T07:00:00+01:00
category: notizen
tags: [FortiGate, Firewall, Fehlersuche]
---

Ein Fehlerbild, das immer wieder vorkommt: Ein Cloud-Dienst soll auf einen eigenen Server zugreifen, zum Beispiel eine Automatisierung, die Bilder abholt, ein Webhook oder ein externes Monitoring. Im Browser funktioniert alles, nur der Dienst kommt nicht durch.

## Die häufige Ursache

Viele dieser Dienste laufen bei grossen Cloud-Anbietern wie Amazon Web Services oder Microsoft Azure. Auf der Firewall gibt es oft eine Regel, die eingehenden Verkehr aus solchen Netzen blockiert. Das hat einen nachvollziehbaren Grund, denn aus Cloud-Rechenzentren kommen viele automatisierte Scans. Die Regel trifft aber auch legitime Dienste.

## Was ist die ISDB?

Auf der FortiGate heisst das Werkzeug dafür Internet Service Database (ISDB). Fortinet pflegt dort laufend Listen öffentlicher IP-Adressen und Ports, gruppiert nach Dienst, etwa «Amazon AWS» oder «Microsoft Office». In Firewall-Regeln lassen sich diese Gruppen wie Adressobjekte verwenden.

Das ist bequem, weil niemand IP-Listen selbst pflegen muss. Es ist aber auch grob: Eine Gruppe wie «Amazon AWS» umfasst Tausende von Kunden und Diensten.

## So findest du es

Auf der FortiGate lässt sich prüfen, zu welchem Internet-Service eine IP-Adresse gehört:

```bash
diagnose internet-service match root 203.0.113.10 255.255.255.255
```

In neueren FortiOS-Versionen gibt es dafür auch eine Suche in der Oberfläche unter *Policy & Objects > Internet Service Database*. Zusammen mit den Logs der Sperrregel zeigt das schnell, ob sie zuschlägt.

## Lösungswege

- **Gezielte Ausnahme über der Sperrregel:** nur für den betroffenen Server, nur für den nötigen Port. Viele SaaS-Dienste haben allerdings keine festen Absender-Adressen, die Ausnahme wird also schnell breiter als gewollt.
- **Inhalte ausserhalb der geschützten Zone bereitstellen**, zum Beispiel öffentliche Bilder über einen Speicher oder ein CDN.
- **Die Sperrregel schärfen:** statt ganzer Cloud-Anbieter die Einträge zu bösartigen Quellen aus der IP-Reputationsdatenbank verwenden.

## Zum Mitnehmen

Breite Sperren auf ganze Cloud-Anbieter sind heute schwierig, weil legitime Dienste genau dort laufen. Und jede solche Regel braucht einen Kommentar, warum es sie gibt. Wer sie in einem Jahr findet, muss entscheiden können, ob sie noch nötig ist.

Quelle: Fortinet Community, [IPs in multiple ISDB entries](https://community.fortinet.com/t5/FortiGate/Technical-Tip-IPs-in-multiple-ISDB-entries/ta-p/193407).
