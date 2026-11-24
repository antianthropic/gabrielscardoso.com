---
# Template — copy it, rename it (e.g. `evm-indexer.md`) and fill it in.
# Files starting with `_` are never indexed, so this file never reaches the site.
# Create the matching file in `content/pt/lab/` using the SAME filename:
# the filename becomes the URL, so `evm-indexer.md` is served at
# `/lab/evm-indexer` and `/pt/lab/evm-indexer`.
#
# The lab is for experiments, prototypes and unfinished ideas: things that do not
# need to be products. The "Lab" link appears in the navigation as soon as the
# first entry exists.

# Experiment name.
title: Minimal Ethereum indexer

# One or two sentences: the question the experiment tries to answer.
description: Indexing contract events and processing on-chain logs without a managed provider.

# Always quote dates. Format: "YYYY-MM-DD". Listings are sorted by this field, newest first.
date: '2026-12-01'

# One of: exploring | prototype | shelved
status: exploring

# Optional — technologies involved.
stack:
  - Go
  - Ethereum

# Optional — where the code lives.
repository: https://github.com/your-username/evm-indexer
---

Everything below the front matter is the lab note, written in Markdown.

## The question

What you wanted to understand, and why.

## What I tried

The approach, the dead ends included.

## What I learnt

Findings, open questions and what you would try next.
