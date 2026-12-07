---
title: Cotton Heaven
summary: Point of sale and accounting for small clothing shops, sold to and used by real stores.
group: retail
order: 1
kind: Windows desktop · Commercial product
role: Design and development
status: Sold to retail shops
price: "$250"
platform: Windows
year: "2026"
stack: ["Python", "Flask", "SQLite", "SQLAlchemy", "ReportLab", "Waitress"]
art: retail
cover: ../../../assets/projects/cotton-heaven.png
coverAlt: Cotton Heaven dashboard with today's revenue, monthly revenue, profit, low-stock items, a seven-day revenue chart and recent sales
gallery:
  - { src: ../../../assets/projects/cotton-heaven-pos.png, alt: "Cotton Heaven new sale screen with three clothing items, line totals, a dollar and Lebanese pound payment field and a Complete Sale button", caption: "The counter: search by name or SKU, pay in dollars or pounds." }
  - { src: ../../../assets/projects/cotton-heaven-invoice.png, alt: "Cotton Heaven invoice with two items, subtotal, amount paid and balance due, plus print, PDF, payment and return actions", caption: "An invoice, with print, PDF, part payment and returns one click away." }
  - { src: ../../../assets/projects/cotton-heaven-products.png, alt: "Cotton Heaven product list with SKU, category, cost, price, stock and margin, low-stock rows highlighted", caption: "Stock with cost, price and margin; low-stock items stand out." }
metrics:
  - { value: "$250", label: "one-time price" }
  - { value: "$0", label: "monthly fees" }
  - { value: "2", label: "languages: English and Arabic" }
todos:
  - "A shop owner quote (with permission)"
trialDays: 3
downloadUrl: https://github.com/Omarsh123/Cotton-Heaven/releases/download/demo-v1/CottonHeaven_Demo_3Days.zip
---

## The problem

A small clothing shop runs on thin margins and a lot of small sales. When the till, the stock notebook and the accounts live in three different places, the owner can't easily answer the basic questions: what sold today, what's left on the shelf, and how much money should be in the drawer.

## What I built

Cotton Heaven is a Windows point-of-sale and accounting program made for small retail clothing shops. Sales and the accounts that follow from them live in one program.

- **A fast sale screen**: find an item by name, SKU or barcode, add it, take the payment.
- **Two currencies at the till**: enter the amount in dollars or Lebanese pounds, at the shop's own rate.
- **Invoices and receipts** to print or save as PDF, with part payments and a running balance per customer.
- **Returns** from customers and back to suppliers.
- **Stock and purchasing**: products with cost, price and margin, low-stock warnings, barcode labels, purchase orders and suppliers.
- **Daily closing** to check the drawer, and **reports** for profit and loss, top products and stock value.
- **English and Arabic** interface, users with their own logins, and automatic backups.

The screenshots show a demo shop with made-up products, customers and sales.

## Decisions that shaped it

**Works without the internet.** Everything runs on the shop's own computer, with its data in a local database. When the internet drops, the till keeps working, and nothing depends on a server somewhere else.

**Paid once, no subscription.** A small shop counts every monthly bill, so Cotton Heaven is sold for a one-time price of $250, with nothing to pay after that.

## Outcome

Cotton Heaven is a commercial product, sold to real shops. For the shops using it, the daily closing and the stock count now take minutes instead of hours. <mark class="todo">PLACEHOLDER: a quote from an owner (with permission).</mark>
