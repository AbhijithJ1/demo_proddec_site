# PRODDEC — Product Design & Development Centre

> Official community platform for the Electronics and Computer Science students of **College of Engineering Chengannur (CEC)**.  
> Established **1995** · 250+ Members · 15 Live Projects · 40+ Events

---

## Overview

PRODDEC (Product Design and Development Centre) is a common platform for Electronics and Computer Science students at CEC. Formed in 1995 with the vision of integrating technical ideas from both fields and developing products of an engineering outlook. This repository contains the frontend for the PRODDEC community web platform.

---

## Project Structure

```
proddec/
├── index.html      # Markup — all sections and page structure
├── style.css       # Styles — layout, animations, responsive design
├── main.js         # JavaScript — all interactivity and behaviour
└── README.md       # This file
```

---

## Getting Started

No build tools or dependencies required. Just open in a browser.

### Option 1 — Direct open
```bash
# Simply open index.html in any modern browser
open index.html
```

### Option 2 — Local dev server (recommended)
```bash
# Using Node.js
npx serve .

# Using Python
python -m http.server 8000
```

Then visit `http://localhost:8000` (or whichever port is shown).

---

## Features

| Feature | Description |
|---|---|
| **Hero Section** | Full-viewport landing with animated word swap (Design → Innovate → Engineer → Create) |
| **Marquee Strip** | Infinite scrolling ticker in PRODDEC orange |
| **Stats Counter** | Animated counters for years, members, projects, and events — triggered on scroll |
| **About Section** | Organisation history alongside the 6 Professional Ethics |
| **Forum** | Thread list with live search, category filter tabs, and upcoming events sidebar |
| **Events** | 4-up card grid with date, type, description and CTA |
| **Members** | Auto-fill grid with live name/department search |
| **Custom Cursor** | Dot + lagging ring cursor on desktop |
| **Scroll Reveal** | Staggered fade-up animations as sections enter the viewport |
| **Scroll Spy** | Active nav link updates as you scroll between sections |
| **Mobile Menu** | Full-screen hamburger menu with large navigation links |
| **Keyboard Shortcuts** | `⌘K` / `Ctrl+K` focuses forum search · `Escape` clears search and closes menu |
| **Smooth Scroll** | All anchor links scroll smoothly with navbar offset |

---

## Design

Inspired by the editorial brutalism of [super-idee.fr](https://www.super-idee.fr/).

### Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--black` | `#0a0a0a` | Background |
| `--white` | `#f5f3ef` | Primary text |
| `--orange` | `#ff4d00` | Accent, CTAs, highlights |
| `--orange2` | `#ff7533` | Hover states |
| `--muted` | `#6b6660` | Secondary text, labels |

### Typography

| Font | Source | Usage |
|---|---|---|
| **Bebas Neue** | Google Fonts | Display headings, hero, section titles |
| **Bricolage Grotesque** | Google Fonts | Body text, buttons, UI labels |
| **JetBrains Mono** | Google Fonts | Tags, metadata, code-like labels |

---

## Sections

| # | Section | ID |
|---|---|---|
| 1 | Hero | `#home` |
| 2 | Stats Bar | — |
| 3 | About & Ethics | `#about` |
| 4 | Community Forum | `#forum` |
| 5 | Upcoming Events | `#events` |
| 6 | Members | `#members` |
| 7 | Footer | — |

---

## About PRODDEC

**PRODDEC – Professional Ethics:**

1. Recognize and develop the technical talent available in the college to make students better engineers.
2. Encourage members to develop original ideas and provide guidance to transform them into real applications.
3. Provide all possible facilities for members to develop their skills and gain practical experience.
4. When encountering problems, look for root causes and eliminate them using practical thinking combined with a scientific approach.
5. Assist anyone who needs the organisation's or members' help in any technical or procedural matter.
6. Ensure the name of the organisation and college is always held in highest esteem through maximum diffusion of creative and practical ideas for the well-being of the outside world.

---

## Browser Support

Works in all modern browsers — Chrome, Firefox, Safari, Edge.  
Custom cursor is desktop-only and automatically disabled on touch devices (`≤640px`).

---

## Contact

- **Email:** proddec@cec.ac.in  
- **College:** College of Engineering Chengannur, Kerala  
- **Established:** 1995

---

*Made with ♥ by the Abhijith J*
