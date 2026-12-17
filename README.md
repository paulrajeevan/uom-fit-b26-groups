# UoM FIT Batch 26 — Microcontroller Project Group Finder (IS1901 / IN1901)

A **100% free**, mobile-first group & member matchmaking platform built on **Cloudflare Workers + Cloudflare D1 (SQLite)** for University of Moratuwa, Faculty of IT (Batch 26).

## Live URL
- Live URL: `https://fit26-groups.paulrajeevannimal.workers.dev`

## Official B26 Grouping Rules Enforced
- **5 members per group**
- **At least 3 distinct Sri Lankan districts** (`min_districts` configurable in Admin Panel)
- **Approved Role Combinations**:
  - **Combo A (3M:2F)**: 2 IT Boys, 1 IT Girl, 1 ITM Boy, 1 ITM Girl
  - **Combo B (2M:3F)**: 2 IT Boys, 2 IT Girls, 1 ITM Girl
  - **Combo C (3M:2F, No ITM Boy)**: 3 IT Boys, 1 IT Girl, 1 ITM Girl

## Key Features
- **Open Groups & Smart Match**: Students select their role & district to see compatible teams, missing slots, district restrictions, and 1-click WhatsApp DM links.
- **Solo Students Directory**: Filter by role, district, or **exclude districts** already covered by your group.
- **Smart Merge Finder**: Automatically detects pairs of incomplete open groups that combine into valid 5-member or 4-member teams.
- **Interactive 5-Slot Rule Checker & Builder**: Test any combination, copy a summary, or publish directly.
- **4-Digit Edit PINs**: Students and team leaders can edit, mark Full/Submitted, or remove their own listings anytime.
- **Student Batch Rep Panel**: Assign solo students to compatible groups, execute 1-click merges, verify listings, reset forgotten PINs, and export Groups/Students CSVs.
- **Super Admin Panel**: Create/disable/delete named Student Rep accounts, update official Google Form/Sheet links, change pinned announcement, deadline, minimum districts, toggle public posting, and inspect audit logs.

## Free Tier Cost & Limits
Runs on Cloudflare Workers Free + D1 Free:
- 100,000 Worker requests/day
- 5,000,000 D1 rows read/day & 100,000 D1 rows written/day
- \$0/month — no credit card charges.
