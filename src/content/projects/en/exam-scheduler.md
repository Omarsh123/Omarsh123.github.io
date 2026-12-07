---
title: Exam Scheduler
summary: Builds a university exam timetable from Excel lists of courses, rooms and staff, then assigns the invigilators.
group: graduation
order: 1
kind: Web app · Official graduation project (SWE492)
role: "[PLACEHOLDER: role, e.g. team lead / full-stack developer]"
status: Graduation project, Near East University
platform: Web
year: "[PLACEHOLDER: year]"
stack: ["Node.js", "Express", "SQLite", "ExcelJS"]
art: scheduler
cover: ../../../assets/projects/exam-scheduler.png
coverAlt: Exam Scheduler timetable by date, each room listing its exams with course code, instructor, time and number of students
gallery:
  - { src: ../../../assets/projects/exam-scheduler-setup.png, alt: "Exam Scheduler setup screen for uploading rooms and staff spreadsheets and choosing the exam dates", caption: "Setup: upload rooms and staff from Excel, pick the exam dates." }
  - { src: ../../../assets/projects/exam-scheduler-report.png, alt: "Exam Scheduler result: a success message and a report of exams split across rooms", caption: "After a run: what was placed, and which exams were split across rooms." }
metrics:
  - { value: "[PLACEHOLDER]", label: "exams scheduled in testing", todo: true }
  - { value: "[PLACEHOLDER]", label: "hard-constraint violations", todo: true }
todos:
  - "Year and your role (solo or team?)"
  - "Real numbers from testing (courses, students, rooms, run time)"
---

## The problem

Every exam period, a university has to fit hundreds of exams into a couple of weeks. Each one needs a date, a time and rooms with enough seats, no lecturer can be in two exam halls at once, and every room needs invigilators, shared fairly among the staff. Done by hand in spreadsheets, this takes days, and mistakes only show up on the day of the exam.

## What I built

A web application: the exams office uploads its spreadsheets, picks the exam dates and gets a complete timetable, which it can still adjust by hand.

- **Excel in, Excel out.** Rooms (with capacity and faculty), staff (with their academic title) and the exam list (course code, number of students, instructor, faculty) are uploaded as Excel files. Column names are recognised in several forms, and a rooms file uploaded in the exams box is caught before anything runs.
- **Automatic timetable** over the chosen dates, five two-hour slots a day from 08:00 to 18:00, with Sundays left out.
- **Invigilators assigned automatically** to every room of every exam.
- **Edit by hand.** Any exam can be opened and its date, time, room, instructor or number of students changed.
- **Export to Excel** with **ExcelJS**: the timetable by room, the timetable by date and slot, a report of exams that could not be placed, and the run's settings.
- **Node.js and Express** back end; **SQLite** keeps the rooms, the staff and every invigilation duty, so the workload stays fair from one exam period to the next.

The screenshots use made-up rooms, staff and courses.

## Scheduling logic

The scheduler is a greedy algorithm: it places the **largest exams first**, while there is the most choice, and for each exam tries every open date and slot.

**Rules that are never broken:**

- **Seat spacing.** Every room is used at half its capacity (one seat full, one empty).
- **No lecturer clash.** An instructor never has two exams in the same slot.
- **Everyone seated together.** An exam goes into one slot with all its students; if no slot has room for all of them, it isn't split across times but listed in the "could not be placed" report.
- **One faculty's building.** An exam's rooms all belong to one faculty, its own faculty when that has enough free seats, otherwise the faculty with the most free seats.

**Preferences:**

- **Fewest rooms.** Large exams can be split over several rooms of the same faculty, largest rooms first, and the slot that needs the fewest rooms wins.
- **Spread out.** After each exam the starting date and slot move on, so exams spread across the whole period and all five slots of the day instead of piling up on the first morning.

**Invigilators:** one per room for up to 50 students, two for 51 to 100, three above 100. The staff with the fewest duties so far are chosen first, doctors and associate professors before professors, and a professor is given at most two duties. Nobody is put in two rooms at the same time, and if there aren't enough free staff for a slot, the result says so.

## Outcome

<mark class="todo">PLACEHOLDER: what the university or your supervisors said, how it compared with the manual process, and your grade if you want to share it.</mark>
