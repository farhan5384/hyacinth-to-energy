# EcoChar: Water Hyacinth to Clean Energy

A web prototype for turning water hyacinth, an invasive aquatic plant, into hydrochar fuel through hydrothermal carbonization (HTC).

> **Second Prize**, 2nd ISETS-ESCAP & 3rd ISETS Global Competition of Youth Voice on Energy Transition (2025)\
> Project: *Hyacinth to Energy: Scalable HTC Biofuel for Clean Power & Ecosystem Revival*\
> Team **Veni Vidi Vici** · [Competition results](https://isets.org/youth-competition-2025/)

![Home](screenshots/home.jpg)

## Features

| Module | What it shows |
|---|---|
| Marketplace | Search hyacinth suppliers by region, add to a cart and choose a payment method |
| Transportation | Compare route distance, cost and carbon emissions |
| HTC analytics | Estimate hydrochar, liquid and gas yield from process conditions |
| Farmer portal | Register, log in and view collection and earnings |

| Marketplace | Cart |
|---|---|
| ![Marketplace](screenshots/marketplace.jpg) | ![Cart](screenshots/cart.jpg) |

| Route planning | HTC analytics |
|---|---|
| ![Transportation](screenshots/transportation.jpg) | ![Analytics](screenshots/analytics.jpg) |

![Farmer dashboard](screenshots/farmer-dashboard.jpg)

## Scope

This is a front-end prototype. Suppliers, routes and farmer accounts are demo data, nothing is saved after a page reload, and no payment is processed. Yield estimates come from simplified rule-based formulas and are not experimentally validated.

## Run locally

Requires Node.js 20.19 or later.

```bash
npm install
npm run dev   # open http://localhost:5173
```

Demo farmer login: `abdul@farmer.com` / `1234`

## Tech stack

React 19, Vite, React Router, CSS

## Roadmap

- Backend and database for suppliers, orders and accounts
- Yield model fitted to experimental HTC data
- Map-based routing

## Team Veni Vidi Vici

Mst Fahmida Sultana Naznin · Rafsan Jani Bin Islam · Farhan Sadik · Kazi Samia Fairuj Sejuti
