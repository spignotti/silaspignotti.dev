---
lang: "de"
slug: "tourengenie"
kind: "case"
order: 1
title: "Tourengenie"
seoTitle: "Tourengenie: Monatsplanung von Wartungstouren für Handwerksbetriebe · Silas Pignotti"
description: "Eine Software für die Monatsplanung von Wartungstouren, entwickelt für einen Berliner Handwerksbetrieb und seitdem von mir betrieben."
role: "Entwicklung und Betrieb"
period: "seit August 2026"
status: "live"
year: 2026
links:
  - label: "tourengenie.de"
    href: "https://tourengenie.de"
keyFigures:
  - value: "rund 30 %"
    label: "weniger Touren"
  - value: "rund 50 %"
    label: "mehr Wartungen je Tour"
figures:
  - { n: 1, shot: "tourengenie/planning", alt: "Planungsansicht von Tourengenie für Dezember: links die Touren des Monats nach Status, rechts Tour 3 mit sechs Stopps, Fahrzeiten und Ankunftszeiten. Fünf Stopps sind bestätigt und mit einem Schloss fixiert, einer ist noch offen.", caption: "Die Planungsansicht: Tour 3 ist in Abstimmung, fünf von sechs Terminen sind bestätigt und stehen fest.", section: "Die Lösung" }
  - { n: 2, shot: "tourengenie/reschedule", alt: "Dialog zum Verschieben eines Termins bei Hotel Seidel, bisher Freitag, 4. Dezember, Tour 4. Empfohlen ist Donnerstag, 3. Dezember, auf der bestehenden Tour 5 mit einer Minute mehr Fahrt. Die übrigen Tage der zwei Wochen bräuchten jeweils eine neue Tour mit 66 bis 76 Minuten mehr Fahrt.", caption: "Ein Termin wird verschoben: Tourengenie schlägt Tage und Touren vor und zeigt für jeden Vorschlag die zusätzliche Fahrzeit.", section: "Die Lösung" }
---

## Das Problem

Ein befreundeter Unternehmer führt in Berlin einen kleinen Wartungsbetrieb. Seine Anlagen stehen bei Kunden, viele davon in der Gastronomie, und müssen in festen Intervallen gewartet werden. Jeden Monat entsteht daraus ein Plan: welche Anlagen fällig sind, welches Fahrzeug sie anfährt und wann beim Kunden überhaupt jemand da ist. Das Büro hat diesen Plan mit Zetteln und Listen gebaut.

Software für Tourenplanung gibt es reichlich, und trotzdem nutzte der Betrieb keine. Die großen Systeme verlangen, dass sich der Betrieb ihrem Ablauf anpasst. Die kleineren planen einen Tag, aber keinen Monat, in dem jeder Termin erst noch mit dem Kunden abgestimmt wird.

## Die Lösung

Die Tourenplanung selbst ist ein gelöstes Problem, ein Vehicle Routing Problem mit Zeitfenstern und Kapazitäten. Dafür nutze ich den Open-Source-Solver PyVRP. Meine Arbeit steckt in dem, was drumherum gefehlt hat.

**Der Plan lebt mit.** Der Disponent stimmt die Termine am Telefon ab. Passt einem Kunden der Termin nicht, schlägt die Software noch im Gespräch den nächstbesten vor und plant danach alles neu, was noch nicht zugesagt ist. Zugesagte Termine behalten ihren Tag und ihr Zeitfenster. So bleibt der Monatsplan bis zum letzten Anruf aktuell.

**Die Software passt sich dem Betrieb an.** Fahrzeuge, Anlagentypen, Intervalle, Öffnungszeiten und die Art, wie Termine abgestimmt werden, legt der Betrieb selbst fest. Bevor ein weiterer Betrieb startet, gehe ich mit ihm seinen Ablauf durch und baue, was noch fehlt.

## Ergebnis

Die Software ist im täglichen Einsatz. Nach Angaben aus dem Betrieb braucht die Planung damit rund 30 % weniger Touren und schafft rund 50 % mehr Wartungen je Tour.

## Betrieb und Entwicklung

Ich entwickle und betreibe die Anwendung selbst, auf eigener Infrastruktur. Dazu gehört alles, was eine Software im täglichen Einsatz braucht: Sie wird überwacht, die Kundendaten sind geschützt und gesichert, und jede neue Version ist geprüft, bevor sie in den Betrieb geht.

## Stand

Ich betreibe die Software und entwickle sie laufend weiter. Mehr dazu auf [tourengenie.de](https://tourengenie.de).
