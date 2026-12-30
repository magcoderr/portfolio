# Mangesh Yadav — Portfolio

A dependency-free static portfolio (HTML, CSS and vanilla JS) in a white, purple and black theme.

## What's inside

- An intro loader (once per visit), Lenis smooth scrolling, a custom cursor and magnetic buttons (mouse only)
- Instrument Serif italic accents, masked section-title reveals and a live Mumbai clock
- A large wordmark footer
- A floating pill menu with a light/dark theme toggle
- A 3D flip card that travels from the hero into the About section as you scroll
- Recruiter-first content: resume download in the hero, quick facts, 3 impact numbers
- Experience, project cards, skills, education and certifications, each kept short
- **An interactive terminal** (`guest@mangesh:~$`), with tab completion, ↑/↓ history and a boot animation.
  Press <kbd>`</kbd> anywhere on the page to jump to it.
  Commands: `help`, `whoami`, `experience`, `projects`, `skills`, `education`, `contact`, `resume`,
  `neofetch`, `open <section>`, `hire`, `ls`, `cat <file>`, `theme`, `history`, `echo`, `date`, `clear`,
  plus a few hidden ones (try `sudo hire mangesh`).
- A contact strip with a copy-email button, phone, LinkedIn, GitHub and resume

## Files

| Path | What it is |
|---|---|
| `index.html` | The page |
| `css/style.css` | Base styles; theme colours are the variables at the top |
| `css/premium.css` | Loader, cursor, footer and other premium polish |
| `css/layout.css` | Alignment and responsive breakpoints |
| `css/sections.css` | Hero CTAs, quick facts, project cards, contact strip |
| `js/config.js` | **Your links: LinkedIn, GitHub, email, phone, optional photo** |
| `js/main.js` | Page interactions: menu, flip card, reveals, projects |
| `js/terminal.js` | The terminal and its commands |
| `resume.pdf` | Your resume, used by the Resume buttons and the `resume` command |

## Before you publish

1. Open `js/config.js` and replace the placeholder `linkedin` and `github` URLs.
2. Optional: add a portrait at `assets/mangesh.jpg` and set `photo: 'assets/mangesh.jpg'` in `js/config.js`.
   It replaces the "MY" monogram on the flip card.

## Run locally

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy

It's a static folder, so any static host works:

- **Vercel / Netlify:** import the folder or repo. No build command, output directory is the root.
- **GitHub Pages:** push to a repo, then Settings → Pages → deploy from the `main` branch, root folder.
