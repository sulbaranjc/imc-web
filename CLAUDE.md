# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**imc-web** is a static HTML/CSS website (no build tools, no framework, no package manager).

## Project Structure

- `index.html` — Main entry point
- `css/styles.css` — Stylesheet
- `assets/` — Organized into `docs/`, `fonts/`, `icons/`, `media/`
- `images/` — Image files

## Development

No build step required. Serve files directly with any static server:

```bash
# Python
python3 -m http.server 8000

# Node.js (if npx available)
npx serve .
```

## Architecture

Plain vanilla HTML/CSS project with no JavaScript framework, no bundler, and no dependencies. All files are served as-is.
