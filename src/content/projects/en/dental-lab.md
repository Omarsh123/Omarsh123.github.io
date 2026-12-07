---
title: Dental Lab Management
summary: Offline case tracking and accounting for dental labs, from the day a case arrives to the day it's paid.
group: dental
order: 2
kind: Windows desktop · Commercial product
role: Design, development, sales and support
status: On sale, with a 3-day free trial
price: "$150"
platform: Windows, fully offline
year: "2025"
stack: ["Electron", "React", "TypeScript", "Prisma", "SQLite", "Tailwind CSS", "Recharts", "ExcelJS"]
art: lab
cover: ../../../assets/projects/dental-lab.png
coverAlt: Dental Lab Management dashboard with doctor, patient and treatment totals, today's and this month's revenue, and daily and monthly revenue charts
gallery:
  - { src: ../../../assets/projects/dental-lab-patients.png, alt: "Dental Lab Management patient case list with doctor, received and sent dates, status, payment and total, plus filters", caption: "Every case, from received to delivered, with payment status." }
  - { src: ../../../assets/projects/dental-lab-balance.png, alt: "Dental Lab Management balance ledger with grand total, paid and outstanding cards and a table of treatment lines with teeth numbers", caption: "The balance: every treatment line, filterable by doctor, month or payment." }
  - { src: ../../../assets/projects/dental-lab-report.png, alt: "Dental Lab Management revenue by treatment report with quantity and revenue per treatment and print, PDF and Excel buttons", caption: "One of seven reports, ready to print or export to PDF and Excel." }
metrics:
  - { value: "$150", label: "one-time price" }
  - { value: "$0", label: "monthly fees" }
  - { value: "7", label: "built-in reports" }
todos:
  - "Demo website URL (demoUrl), if you make one"
  - "The problem section: how labs worked before"
  - "Real feedback from a lab (with permission)"
trialDays: 3
downloadUrl: "https://github.com/Omarsh123/Dental-Lab-Management/releases/download/demo-v1/DentalLabManagement-DEMO-3Days.exe"
---

## The problem

Most small dental labs keep their work in paper notebooks and Excel sheets: one place for the cases that came in, another for what each doctor has paid. Finding out whether a case is ready, or how much a doctor still owes, means flipping pages or scrolling through rows, and at the end of the month someone has to add it all up by hand. A missed line is a case delivered late or money never collected.

## What I built

Dental Lab Management is a Windows program that tracks a lab's work and money in one place, with no internet connection.

- **Cases from doctors.** Each patient case is linked to the referring doctor and moves through **Received, In Progress, Ready and Delivered**.
- **Treatments by tooth.** Treatment lines are priced from the lab's own catalogue, and teeth are picked on an **FDI dental chart**.
- **Paid and unpaid** at a glance, with a printable receipt for each case.
- **A balance ledger** that filters by doctor, patient, treatment, month or payment, and prints as a PDF.
- **Seven reports**, from revenue by doctor to pending cases, exported to PDF or Excel.
- **A dashboard** with today's numbers and daily and monthly revenue charts.
- **Backup, restore and export** of the database in one click, plus global search across doctors, patients and treatments.

The screenshots show a demo lab with made-up doctors and patients.

## Decisions that shaped it

**Offline, on one machine.** All data lives in a local SQLite file, so the lab keeps working without the internet and its records stay in the lab.

**Try first, then buy.** The demo edition runs for three days. After that a licence key tied to the lab's computer unlocks the full program.

## Outcome

Dental Lab Management is on sale, with a free three-day demo. <mark class="todo">PLACEHOLDER: any real feedback from a lab (with permission).</mark>
