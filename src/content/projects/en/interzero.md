---
lang: "en"
slug: "interzero"
kind: "case"
order: 4
title: "Data analysis at Interzero"
seoTitle: "Data analysis at Interzero: Metrics and volume forecasting · Silas Pignotti"
description: "For Interzero I developed the calculation logic for metrics and a volume forecast that now runs in the web application of its plastics sorting business."
role: "Working student in data analysis"
period: "since May 2025"
status: "ongoing"
year: 2026
links: []
keyFigures: []
figures: []
---

## Task

Interzero wanted to show metrics and a forecast of incoming volumes in the web application of its plastics sorting business. The requirements came from management, the backend developers were to implement them, and in between there were no clear rules for how to calculate.

## Approach

I clarified with both sides what should apply, which data is available for it and how the calculation handles special cases. I documented the rules and implemented them as a reference in Python and SQL. For the volume forecast I tested several approaches on past data against a simple baseline forecast.

## Result

The developers took the logic over into the web application. I compared the calculation in production with my reference until both returned the same values.
