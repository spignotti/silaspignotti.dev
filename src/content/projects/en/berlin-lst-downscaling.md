---
lang: "en"
slug: "berlin-lst-downscaling"
kind: "case"
order: 2
title: "Master's thesis · Berlin heat at 10 m"
seoTitle: "Master's thesis: Berlin land surface temperature from 100 m to 10 m · Silas Pignotti"
description: "In my master's thesis I study which information about the city a deep learning model needs to refine land surface temperature in Berlin from 100 m to 10 m."
role: "Preparing geospatial data, training and evaluating models"
period: "2026, submission in December 2026"
status: "ongoing"
year: 2026
links:
  - label: "Code on GitHub"
    href: "https://github.com/spignotti/berlin-lst-10m"
keyFigures:
  - value: "100 m → 10 m"
    label: "Resolution"
  - value: "2017 to 2025"
    label: "Training and test years"
  - value: "27"
    label: "Model runs in the ablation"
figures:
  - { n: 1, file: "berlin-lst-downscaling/data-flow", caption: "From source data through the feature stack to temperature at 10 m.", section: "The approach" }
  - { n: 2, file: "berlin-lst-downscaling/ablation", caption: "The nine ablation variants. I keep the model fixed and vary only the inputs and, in stage 5, the training target.", section: "The evaluation" }
  - { n: 3, file: "berlin-lst-downscaling/season-map", caption: "Land surface temperature difference from the mean of each overpass, May to September 2025, at 10 m. Preliminary, master's thesis status (not yet reviewed).", section: "What comes out" }
---

## The question

The Landsat satellites measure the temperature of the land surface on a grid of about 100 m. For urban planning this is too coarse, because whether a place gets hot in summer is decided between buildings, trees and sealed surfaces. These structures are known at 10 m, the temperature is not.

I therefore study which information about the city a model needs to refine the measurement, and how far the resulting maps can be trusted.

## The approach

The basis is the thermal imagery of Landsat 8 and 9 from the warm seasons 2017 to 2025. Added to this are Sentinel-2 images, buildings and vegetation heights from Berlin's geodata, imperviousness, the shadows at the time of each overpass and the weather of the preceding days, all on a common 10 m grid.

Because there is no measured temperature at 10 m that a model could learn from, it learns one level coarser. A residual U-Net receives the Landsat measurement as a 1 km mean and predicts the deviation from it. In training, this prediction is averaged to 100 m and compared with the actual measurement. In application it stays at 10 m.

## The evaluation

To measure what each kind of data contributes, I leave out groups of inputs while keeping the architecture fixed, and compare the result with a random forest and with the unrefined measurement. The model is trained on the years up to 2023 and selected on 2024, and I opened the year 2025 exactly once for the test.

With a split by years, however, the model has already seen every city block. A spatial holdout and a spatial cross-validation are therefore added. I assess differences between models across several initialisations and with a paired bootstrap.

## What comes out

The model produces 10 m maps of land surface temperature for Berlin from the summers of 2025 and 2026, as a first time series. They are meant to show planners where the city heats up.

## Limits

There is no independent measurement at 10 m. The maps agree with Landsat at 100 m and their patterns are plausible, but they are not validated at 10 m. Whether they can be used to assess the effect of individual measures remains a question for later.

## Status

I will submit the thesis at the end of December 2026. The results will be published here once it has been assessed. The code is already public on [GitHub](https://github.com/spignotti/berlin-lst-10m).
