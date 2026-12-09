---
lang: "en"
slug: "tourengenie"
kind: "case"
order: 1
title: "Tourengenie"
seoTitle: "Tourengenie: Monthly planning of maintenance routes for trade businesses · Silas Pignotti"
description: "A software for the monthly planning of maintenance routes, built for a Berlin trade business and operated by me ever since."
role: "Development and operations"
period: "since August 2026"
status: "live"
year: 2026
links:
  - label: "tourengenie.de"
    href: "https://tourengenie.de"
keyFigures:
  - value: "about 30 %"
    label: "fewer routes"
  - value: "about 50 %"
    label: "more maintenance jobs per route"
figures:
  - { n: 1, shot: "tourengenie/planning", alt: "Tourengenie planning view for December: on the left the month's tours by status, on the right tour 3 with six stops, driving and arrival times. Five stops are confirmed and locked, one is still open.", caption: "The planning view: tour 3 is being agreed with customers; five of six appointments are confirmed and fixed.", section: "The solution" }
  - { n: 2, shot: "tourengenie/reschedule", alt: "Dialog for moving an appointment at Hotel Seidel, currently Friday 4 December on tour 4. The recommendation is Thursday 3 December on the existing tour 5 with one minute of extra driving. The other days in the two weeks would each need a new tour with 66 to 76 minutes of extra driving.", caption: "Moving an appointment: Tourengenie suggests days and tours and shows the extra driving time for each option.", section: "The solution" }
---

## The problem

A friend of mine runs a small maintenance business in Berlin. His equipment is installed at customer sites, many of them restaurants, and has to be serviced at fixed intervals. Every month this turns into a plan: which units are due, which vehicle goes there, and when someone is actually on site at the customer. The office built this plan with paper notes and lists.

There is plenty of route planning software, and still the business used none. The large systems expect the business to adapt to their process. The smaller ones plan a day, but not a month in which every appointment still has to be agreed with the customer.

## The solution

Route planning itself is a solved problem, a vehicle routing problem with time windows and capacities. For that I use the open-source solver PyVRP. My work is in what was missing around it.

**The plan keeps up.** The dispatcher agrees the appointments by phone. If a date does not suit a customer, the software suggests the next best one during the call and then replans everything that is not yet confirmed. Confirmed appointments keep their day and their time window. This way the monthly plan stays current until the last call.

**The software adapts to the business.** Vehicles, equipment types, intervals, opening hours and the way appointments are agreed are set by the business itself. Before another business starts, I go through its process with them and build what is still missing.

## Result

The software is in daily use. According to the business, planning with it needs about 30 % fewer routes and fits about 50 % more maintenance jobs into each route.

## Operations and development

I build and run the application myself, on my own infrastructure. That includes everything a software in daily use needs: it is monitored, customer data is protected and backed up, and every new version is tested before it goes into operation.

## Status

I run the software and keep developing it. More at [tourengenie.de](https://tourengenie.de).
