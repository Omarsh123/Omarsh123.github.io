---
title: Smile Time
summary: Offline clinic management for small private dental practices. One payment, no internet, no monthly fees.
group: dental
order: 1
kind: Windows desktop · Commercial product
role: Design, development, sales and support
status: On sale, sold directly to clinics
platform: Windows, fully offline
price: $200 one-time
year: "2025"
stack: ["Python", "Flask", "SQLite"]
art: clinic
cover: ../../../assets/projects/smile-time-patient.png
coverAlt: Smile Time patient profile with treatment history, prices, payment status and upcoming appointments
gallery:
  - { src: ../../../assets/projects/smile-time.png, alt: "Smile Time dashboard with patient, revenue and expense totals, a WhatsApp reminder prompt and a revenue versus expenses chart", caption: "Dashboard: the day's numbers and who still needs a reminder." }
  - { src: ../../../assets/projects/smile-time-calendar.png, alt: "Smile Time weekly appointment calendar with bookings for several doctors", caption: "Week view of the appointment calendar, filterable by doctor." }
  - { src: ../../../assets/projects/smile-time-chart.png, alt: "Smile Time treatment form with priced treatment buttons and a tooth chart where a filling, a crown and an implant are marked on different teeth in different colours", caption: "Charting a visit: pick a treatment, click the teeth, and the price adds up." }
  - { src: ../../../assets/projects/smile-time-invoice.png, alt: "Smile Time invoice for an implant showing the amount paid, the balance due and a partial payment badge", caption: "An invoice with a part payment and the balance still due." }
  - { src: ../../../assets/projects/smile-time-balances.png, alt: "Smile Time treatments and payments list with paid, partial and unpaid rows and an outstanding balance total", caption: "Who owes what: every treatment with its balance, and the clinic's outstanding total." }
metrics:
  - { value: "$200", label: "one-time price" }
  - { value: "$0", label: "monthly fees" }
  - { value: "1–5", label: "dentists per clinic" }
todos:
  - "A client quote (only with their permission)"
trialDays: 3
downloadUrl: "https://github.com/Omarsh123/Smile-Time/releases/download/demo-v1/SmileTime_Demo_Setup.exe"
---

## The problem

A small private clinic with one to five dentists usually runs on a mix of paper files, a phone calendar and a WhatsApp chat. The software that exists is often built for big clinics, charged monthly, and dependent on an internet connection that can't always be trusted.

What a small clinic needs is simpler: its patients, its prices and its money in one place, on the computer it already has, paid for once.

## What I built

Smile Time is a Windows program that covers a clinic's whole day and runs without the internet.

- **Patient files** with medical notes, and the patient's **X-rays and photos stored locally** alongside them.
- A **tooth chart** for recording treatments, priced from the clinic's **own price list**.
- **Part payments and printable invoices**, because many patients pay in instalments.
- A **"who owes me"** view: every open balance in one list, so nothing is forgotten.
- A **weekly appointment calendar with one column per doctor**.
- **One-click WhatsApp reminders** for upcoming appointments.
- **Google Calendar on the doctors' phones** (optional): appointments booked on the laptop show up on the phone, and appointments booked or moved on the phone come back to the laptop.
- **Automatic backup to Google Drive** while the program runs and every time it closes, plus **one-button backup to USB** and **automatic daily copies**, so a broken laptop doesn't mean lost records.


## Decisions that shaped it

**Offline first.** Everything is stored on the clinic's own machine. It opens instantly, works during outages and keeps patient data in the clinic.

**Priced like a tool, not a subscription.** $200 once, with a 3-day free trial. For a one- or two-chair practice, a monthly fee is often the reason not to use software at all.

**Built around the front desk.** The screens follow the order of a real visit: find the patient, and from their file book the next appointment, add the treatment or a treatment plan, and take a payment, all without leaving the page.

## Outcome

Smile Time is a commercial product, sold directly to clinics. <mark class="todo">PLACEHOLDER: one sentence from a dentist (with permission)</mark>
