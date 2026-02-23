# PRODDEC — Frontend Design

A clean, editorial frontend for **PRODDEC** (Product Design & Development Centre, CEC), built with **Vanilla HTML, CSS, and JavaScript** — inspired by the refined, minimal aesthetic of tobikodata.com.

![Status](https://img.shields.io/badge/Status-Complete-brightgreen) ![HTML](https://img.shields.io/badge/HTML5-orange) ![CSS](https://img.shields.io/badge/CSS3-blue) ![JS](https://img.shields.io/badge/Vanilla_JS-yellow)

---

## ✅ Requirements Met

| Requirement | Status |
|---|---|
| Forum page with posts/threads | ✅ Fully implemented |
| Responsive design | ✅ Mobile, tablet, desktop |
| Navbar | ✅ Fixed + mobile hamburger |
| Interactive elements (search, filters) | ✅ Live search, pill filters, sort |
| Clean, functional UI | ✅ Editorial dark theme |

---

## 🎨 Design

**Inspired by tobikodata.com** — pill-shaped category tags, generous whitespace, clean typography with outline display text, minimal borders, and a refined dark editorial aesthetic. The signature element is the interactive pill-tag row in the hero section.

- **Colors**: Near-black `#0c0c0c` background with warm white text and `#ff5c1a` orange accent
- **Typography**: `Geist` (display/body) + `Geist Mono` (labels/code)
- **Animations**: Staggered pill entrance, counter animation on stats, scroll-triggered fade-ups

---

## 📁 Files

```
.
├── index.html    # Semantic HTML structure
├── style.css     # All styling (CSS variables, animations, responsive)
├── main.js       # Interactivity (search, filters, counter, scroll spy)
└── README.md
```

---

## ⚡ Interactive Features

| Feature | Implementation |
|---|---|
| **Thread search** | `oninput` filters by title + excerpt content |
| **Category filter pills** | `data-filter` attributes toggle thread visibility |
| **Sort pills** | Toggle active state (extensible for backend) |
| **Member search** | Filters member cards by name |
| **⌘K shortcut** | Focuses the search input |
| **Escape key** | Clears search and restores threads |
| **Counter animation** | Stats count up with easeOut curve on scroll |
| **Mobile hamburger** | Click-outside-to-close, body scroll lock |
| **Scroll spy** | Active nav link updates as sections enter viewport |
| **Fade-up animations** | `IntersectionObserver` triggers staggered reveal |

---

## 🚀 Run Locally

```bash
git clone https://github.com/AbhijithJ1/demo_proddec_site.git
cd demo_proddec_site
open index.html  # or: npx serve .
```

No build step. No dependencies. Just open in a browser.

---

## 🌐 Live Demo (GitHub Pages)

You can deploy this site using GitHub Pages:

1. Go to your repository settings on GitHub.
2. Find the "Pages" section.
3. Set the source branch to `main` and the folder to `/root` (or `/docs` if you move files).
4. Save and visit the provided URL (e.g., `https://abhijithj1.github.io/demo_proddec_site/`).

---
---

## 🔗 Backend Integration Points

- `GET /api/threads?category=&sort=&search=`
- `POST /api/threads`
- `POST /api/events/:id/register`
- `GET /api/members?search=`
- `/api/auth/login` + `/api/auth/register`

---

*Submitted for PRODDEC ExeCom Selection — R&D Software Lead*  
*College of Engineering Chengannur*
