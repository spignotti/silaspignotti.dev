---
lang: "en"
slug: "urban-tree-transfer"
kind: "case"
order: 3
title: "Urban Tree Transfer"
seoTitle: "Urban Tree Transfer: Tree genus recognition with Sentinel-2 from Berlin to Leipzig · Silas Pignotti"
description: "A study of how well a model trained in Berlin recognises tree genera in Leipzig from Sentinel-2 data, and how much local data makes up the difference."
role: "Geospatial data preparation, model training and evaluation"
period: "2025 to March 2026"
status: "completed"
year: 2026
links:
  - label: "Code on GitHub"
    href: "https://github.com/spignotti/urban-tree-transfer"
  - label: "Report as PDF (English)"
    href: "/projects/urban-tree-transfer/report.pdf"
keyFigures:
  - value: "0.75"
    label: "Weighted F1 in Berlin"
  - value: "0.38"
    label: "Weighted F1 in Leipzig, zero-shot transfer"
  - value: "25 to 50%"
    label: "Share of local data at which transfer helps"
figures:
  - { n: 1, file: "urban-tree-transfer/spatial-blocks", caption: "With a random split, the test set includes trees near those used for training. Spatial blocks separate training and test data.", section: "The approach" }
  - { n: 2, file: "urban-tree-transfer/transfer", caption: "Weighted F1 for XGBoost in Leipzig by share of local training data, compared with training from scratch and the Berlin test result.", section: "The result" }
---

## The question

Many cities have no tree register, and mapping trees on the ground is expensive. Tree genera can also be recognised from satellite data, but a model loses quality as soon as it moves to another city. I wanted to know how large this loss is and how much local data it takes to make up for it. To find out, I trained a model in Berlin and tested it in Leipzig.

## The approach

The tree registers of both cities provide the genus as the target class, about 780,000 trees in 17 classes after quality filtering. The features come from Sentinel-2 monthly composites of one year. To match each tree with the right pixel, I correct its position to the crown using a canopy height model.

Neighbouring trees are similar, and a random split would test the model on the neighbours of its training trees. Training and test data are therefore separated into spatial blocks, in the cross-validation as well.

I compared random forest, XGBoost, a 1D CNN and TabNet: first in Berlin, then in zero-shot transfer to Leipzig, and finally with fine-tuning on 10 to 100% of the Leipzig data.

## The result

In Berlin, XGBoost reaches a weighted F1 of 0.75. Without local data, 0.38 of that remains in Leipzig. With a quarter of the Leipzig data the score rises to 0.57, with half to 0.66. With all the data, a model trained from scratch in Leipzig is on par. Transfer therefore pays off mainly at 25 to 50% of local data, which gives a city without a register an idea of how much mapping it needs.

Class balancing mattered more than the choice of model. It improves the result in Berlin by about 18 percentage points, but it also widens the transfer gap.

## Limits

The evaluation covers one year and two cities in the same climate, at genus level and with one pixel per tree. I take the genera from the registers as they are, so wrong entries can distort the measured gap.

## Status

The project was completed in March 2026. The method and all results are in the [report (PDF)](/projects/urban-tree-transfer/report.pdf), and the code is on [GitHub](https://github.com/spignotti/urban-tree-transfer).
