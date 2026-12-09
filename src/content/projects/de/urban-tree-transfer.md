---
lang: "de"
slug: "urban-tree-transfer"
kind: "case"
order: 3
title: "Urban Tree Transfer"
seoTitle: "Urban Tree Transfer: Baumgattungen aus Sentinel-2 von Berlin nach Leipzig · Silas Pignotti"
description: "Eine Studie dazu, wie gut ein in Berlin trainiertes Modell Baumgattungen aus Sentinel-2-Daten in Leipzig erkennt und wie viele lokale Daten den Unterschied ausgleichen."
role: "Aufbereitung der Geodaten, Modelltraining und Auswertung"
period: "2025 bis März 2026"
status: "completed"
year: 2026
links:
  - label: "Code auf GitHub"
    href: "https://github.com/spignotti/urban-tree-transfer"
  - label: "Bericht als PDF (Englisch)"
    href: "/projects/urban-tree-transfer/report.pdf"
keyFigures:
  - value: "0,75"
    label: "Gewichteter F1 in Berlin"
  - value: "0,38"
    label: "Gewichteter F1 in Leipzig, Zero-Shot"
  - value: "25 bis 50 %"
    label: "lokale Daten, bei denen sich der Transfer lohnt"
figures:
  - { n: 1, file: "urban-tree-transfer/spatial-blocks", caption: "Bei einer zufälligen Aufteilung prüft das Modell an Nachbarn seiner Trainingsbäume. Räumliche Blöcke trennen Training und Test.", section: "Der Ansatz" }
  - { n: 2, file: "urban-tree-transfer/transfer", caption: "Gewichteter F1 von XGBoost in Leipzig nach Anteil lokaler Trainingsdaten, im Vergleich zum Training von Grund auf und zum Berliner Test.", section: "Das Ergebnis" }
---

## Die Frage

Viele Städte haben kein Baumkataster, und Bäume vor Ort zu kartieren ist teuer. Baumgattungen lassen sich auch aus Satellitendaten erkennen, nur verliert ein Modell an Güte, sobald es die Stadt wechselt. Ich wollte wissen, wie groß dieser Verlust ist und wie viele lokale Daten man braucht, um ihn auszugleichen. Dafür habe ich ein Modell in Berlin trainiert und in Leipzig geprüft.

## Der Ansatz

Die Baumkataster beider Städte liefern die Gattung als Zielklasse, nach den Qualitätsfiltern rund 780.000 Bäume in 17 Klassen. Die Merkmale stammen aus Sentinel-2-Monatskompositen eines Jahres. Damit jeder Baum zum richtigen Pixel gehört, korrigiere ich seine Position mit einem Kronenhöhenmodell auf die Krone.

Benachbarte Bäume ähneln sich, und eine zufällige Aufteilung würde das Modell an den Nachbarn seiner Trainingsbäume prüfen. Training und Test sind deshalb in räumliche Blöcke getrennt, auch in der Kreuzvalidierung.

Verglichen habe ich Random Forest, XGBoost, ein 1D-CNN und TabNet: zuerst in Berlin, dann im Zero-Shot-Transfer nach Leipzig und schließlich mit Feintuning auf 10 bis 100 % der Leipziger Daten.

## Das Ergebnis

In Berlin erreicht XGBoost einen gewichteten F1 von 0,75. Ohne lokale Daten bleibt davon in Leipzig 0,38. Mit einem Viertel der Leipziger Daten steigt der Wert auf 0,57, mit der Hälfte auf 0,66. Liegen alle Daten vor, ist ein von Grund auf in Leipzig trainiertes Modell gleichauf. Der Transfer lohnt sich also vor allem bei 25 bis 50 % lokaler Daten, und das gibt einer Stadt ohne Kataster einen Anhaltspunkt, wie viel Kartierung sie braucht.

Mehr als die Wahl des Modells bewirkte das Ausbalancieren der Klassen. Es verbessert das Ergebnis in Berlin um rund 18 Prozentpunkte, vergrößert aber zugleich die Lücke beim Transfer.

## Grenzen

Die Auswertung umfasst ein Jahr und zwei Städte im selben Klima, auf Gattungsebene und mit einem Pixel je Baum. Die Gattungen übernehme ich ungeprüft aus den Katastern, fehlerhafte Einträge können die gemessene Lücke also verzerren.

## Stand

Das Projekt ist seit März 2026 abgeschlossen. Methodik und alle Ergebnisse stehen im [Bericht (PDF, Englisch)](/projects/urban-tree-transfer/report.pdf), der Code liegt auf [GitHub](https://github.com/spignotti/urban-tree-transfer).
