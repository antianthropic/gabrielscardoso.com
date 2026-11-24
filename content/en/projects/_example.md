---
# Template — copy it, rename it (e.g. `my-project.md`) and fill it in.
# Files starting with `_` are never indexed, so this file never reaches the site.
# Create the matching file in `content/pt/projects/` using the SAME filename:
# the filename becomes the URL, so `my-project.md` is served at
# `/projects/my-project` and `/pt/projects/my-project`.

# Card and page heading.
title: Example Project

# Company, client or "Personal project".
association: Personal project

# One or two sentences: what the system is and why it mattered. Shown on the
# home page, the work page and as the lead of the case study.
summary: Event indexer that turns on-chain logs into a queryable PostgreSQL model.

# Optional — what you did, e.g. "Blockchain engineer" or "Tech lead".
role: Backend engineer

# Optional — technologies actually used, most important first.
stack:
  - Go
  - PostgreSQL

# Optional — live demo or repository. Delete if there is nothing to link to.
link: https://github.com/your-username/example-project

# Optional — put the file in `public/images/projects/` and reference it from the root.
# Delete this line to render the card without a cover image.
image: /images/projects/example-project.webp

# Always quote dates. Format: "YYYY-MM".
startDate: '2025-01'

# Delete this line entirely while the project is active — it gets an "Active" badge.
endDate: '2025-08'

# Set to true to list this project under "Selected work". Keep it to about five.
featured: true

# Optional — position among featured projects; lower comes first.
order: 1
---

Everything below the front matter is the case study, written in Markdown. Each `##` heading
becomes an entry in the table of contents. Respect NDAs: describe the shape of the system and
your decisions, never proprietary details, client data or internal names.

## Overview

The product, who it served and what it had to achieve.

## The challenge

The engineering problem: scale, consistency, latency, compliance, legacy — whatever made it hard.

## My contribution

Exactly what you designed, built or led. Use "I", not "we".

## Architecture

A simplified view of the system. Put a diagram in `public/images/projects/` and embed it:

![Simplified architecture](/images/projects/example-project-architecture.svg)

## Engineering decisions

The choices that mattered and the trade-offs you accepted.

- What you chose, and what you gave up for it
- Constraints you designed around
- What you would revisit with hindsight

## Results

Verifiable outcomes. Numbers land harder than adjectives: latency, cost, adoption,
throughput, error rates, time to deploy.
