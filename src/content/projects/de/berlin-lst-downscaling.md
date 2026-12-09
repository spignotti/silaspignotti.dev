---
lang: "de"
slug: "berlin-lst-downscaling"
kind: "case"
order: 2
title: "Masterarbeit · Berliner Hitze auf 10 m"
seoTitle: "Masterarbeit: Oberflächentemperatur in Berlin von 100 m auf 10 m · Silas Pignotti"
description: "In meiner Masterarbeit untersuche ich, welche Information über die Stadt ein Deep-Learning-Modell braucht, um die Oberflächentemperatur in Berlin von 100 m auf 10 m zu verfeinern."
role: "Geodaten aufbereiten, Modelle trainieren und auswerten"
period: "2026, Abgabe im Dezember 2026"
status: "ongoing"
year: 2026
links:
  - label: "Code auf GitHub"
    href: "https://github.com/spignotti/berlin-lst-10m"
keyFigures:
  - value: "100 m → 10 m"
    label: "Auflösung"
  - value: "2017 bis 2025"
    label: "Trainings- und Testjahre"
  - value: "27"
    label: "Modellläufe in der Ablation"
figures:
  - { n: 1, file: "berlin-lst-downscaling/data-flow", caption: "Von den Quelldaten über den Feature-Stack zur Temperatur auf 10 m.", section: "Der Ansatz" }
  - { n: 2, file: "berlin-lst-downscaling/ablation", caption: "Die neun Varianten der Ablation. Das Modell bleibt gleich, nur die Eingänge und in Stufe 5 das Trainingsziel wechseln.", section: "Die Prüfung" }
  - { n: 3, file: "berlin-lst-downscaling/season-map", caption: "Abweichung der Oberflächentemperatur vom Mittel je Überflug, Mai bis September 2025, auf 10 m. Vorläufig, Stand Masterarbeit (nicht begutachtet).", section: "Was entsteht" }
---

## Die Frage

Die Landsat-Satelliten messen die Temperatur der Erdoberfläche in einem Raster von rund 100 m. Für die Stadtplanung ist das zu grob, denn ob ein Ort im Sommer heiß wird, entscheidet sich zwischen Gebäuden, Bäumen und versiegelten Flächen. Diese Strukturen sind auf 10 m bekannt, die Temperatur ist es nicht.

Ich untersuche deshalb, welche Information über die Stadt ein Modell braucht, um die Messung zu verfeinern, und wie weit man den so erzeugten Karten trauen kann.

## Der Ansatz

Grundlage sind die thermalen Aufnahmen von Landsat 8 und 9 aus den Warmsaisons 2017 bis 2025. Dazu kommen Sentinel-2-Aufnahmen, Gebäude und Vegetationshöhen aus den Berliner Geodaten, die Versiegelung, der Schattenwurf zum Zeitpunkt jeder Aufnahme und das Wetter der Vortage, alles auf einem gemeinsamen 10-m-Gitter.

Weil es auf 10 m keine gemessene Temperatur gibt, an der ein Modell lernen könnte, lernt es eine Stufe gröber. Ein residuales U-Net bekommt die Landsat-Messung als 1-km-Mittel und sagt die Abweichung davon vorher. Im Training wird diese Vorhersage auf 100 m gemittelt und mit der echten Messung verglichen. In der Anwendung bleibt sie auf 10 m stehen.

## Die Prüfung

Um den Beitrag der einzelnen Daten zu messen, lasse ich bei gleicher Architektur gezielt Gruppen von Eingangsdaten weg und vergleiche das Ergebnis mit einem Random Forest und mit der unverfeinerten Messung. Trainiert wird mit den Jahren bis 2023, ausgewählt am Jahr 2024, und das Jahr 2025 habe ich genau einmal für den Test geöffnet.

Bei einer Aufteilung nach Jahren hat das Modell allerdings jeden Häuserblock schon gesehen. Deshalb kommen ein Spatial Holdout und eine räumliche Kreuzvalidierung dazu. Unterschiede zwischen den Modellen bewerte ich über mehrere Initialisierungen und einen gepaarten Bootstrap.

## Was entsteht

Aus dem Modell entstehen 10-m-Karten der Oberflächentemperatur für Berlin aus den Sommern 2025 und 2026, als erste Zeitreihe. Sie sollen der Planung zeigen, wo sich die Stadt aufheizt.

## Grenzen

Eine unabhängige Messung auf 10 m gibt es nicht. Die Karten stimmen auf 100 m mit Landsat überein und sind in ihren Mustern plausibel, validiert sind sie auf 10 m nicht. Ob sich damit die Wirkung einzelner Maßnahmen bewerten lässt, bleibt eine Frage für danach.

## Stand

Ich gebe die Arbeit Ende Dezember 2026 ab. Die Ergebnisse stehen hier, sobald sie begutachtet ist. Der Code ist schon öffentlich auf [GitHub](https://github.com/spignotti/berlin-lst-10m).
