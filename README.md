# P AKASH'S — Personal Portfolio

A dark, cinematic, interactive personal portfolio website for **P AKASH** — Software Developer, Python Developer, and Computer Science & Engineering student at Government Engineering College, Hassan (Visvesvaraya Technological University, expected graduation 2028).

## Overview

Built with a minimal dark editorial aesthetic (`#08090D` obsidian canvas, `#111318` secondary surfaces, `#F5F5F5` / `#A1A1AA` typography hierarchy, and electric blue / violet accents), smooth scrolling, and purposeful motion design.

### Key Sections

- **Hero** — Full-screen introduction with animated text reveal, availability badge, custom dark glass prism visual, parallax motion, magnetic CTAs, and resume download.
- **About** — *"Beyond the Code."* bio, professional interests, core engineering pillars, and verified statistics (`7.7 CGPA`, `2028 Expected Graduation`, `04 Featured Projects`, `Hackathon Experience`).
- **Technical Skills** — Filterable technology ecosystem across Programming (`Python`, `Java`, `C`), Backend (`Flask`, `FastAPI`, `Django`, `Node.js`, `Express.js`, `Socket.IO`), Frontend (`HTML`, `CSS`, `JavaScript`, `React`, `Bootstrap`), Databases (`MySQL`, `SQLite`, `MongoDB`), and Tools (`Git`, `GitHub`, `VS Code`, `Docker`).
- **Featured Projects** — Interactive showcase with bespoke UI mockups, expandable case-study modal, and dynamic GitHub repository matching:
  1. **Smart Attendance System** — `Python`, `OpenCV`, `YuNet`, `SFace`, `Flask`, `Tkinter`, `SQLite`
  2. **BharatVani** — Multilingual voice-first civic complaint management platform (`Kannada`, `Hindi`, `English`, `Tamil`, `Telugu`) built with `React`, `FastAPI`, `Python`, `Docker`
  3. **Campus Navigator** — Digital campus wayfinding and facility navigation solution
  4. **Personal Portfolio** — This interactive website (`React`, `Vite`, `Tailwind CSS`, `Framer Motion`, `GSAP`, `Lenis`)
- **Journey** — Scroll-driven vertical timeline clearly distinguishing completed milestones, ongoing work, and future goals.
- **GitHub Activity** — Live public profile and repository integration via the GitHub REST API (no access tokens exposed) with language distribution bar and graceful fallback linking to [`github.com/thenameisakashp`](https://github.com/thenameisakashp).
- **Education** — B.E. Computer Science and Engineering at Government Engineering College, Hassan (VTU, 2028, 7.7 CGPA).
- **Contact & Resume** — Validated message form with email handoff and copy-to-clipboard support, direct email (`myownworld1428@gmail.com`), LinkedIn, GitHub, and a client-side PDF resume generator (`P_AKASH_Resume.pdf`).

### Cinematic Interactions

- Smooth scrolling with **Lenis** synced to **GSAP ScrollTrigger**
- **Framer Motion** page transitions, masked text reveals, and layout animations
- Custom pointer follower (desktop fine pointers only)
- Magnetic buttons and glowing hairline card borders
- Interactive mouse-following radial glow and subtle particle canvas
- Scroll progress bar and active navigation indicator
- Full `prefers-reduced-motion` support

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Styling:** Tailwind CSS 3
- **Motion:** Framer Motion, GSAP, Lenis
- **Icons:** Lucide React, React Icons
- **Fonts:** Space Grotesk, Instrument Serif, Inter, JetBrains Mono

## Project Structure

```text
Akash's - portfolio/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   └── hero-core.jpg
    ├── components/
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   ├── Education.jsx
    │   ├── Footer.jsx
    │   ├── GitHubShowcase.jsx
    │   ├── Hero.jsx
    │   ├── Journey.jsx
    │   ├── Navbar.jsx
    │   ├── ProjectVisual.jsx
    │   ├── Projects.jsx
    │   ├── Skills.jsx
    │   └── ui/
    │       ├── AmbientBackground.jsx
    │       ├── CustomCursor.jsx
    │       ├── Loader.jsx
    │       ├── MagneticButton.jsx
    │       ├── RevealText.jsx
    │       └── ScrollProgress.jsx
    ├── data/
    │   └── portfolioData.js
    └── utils/
        └── downloadResume.js
```

## Getting Started

```powershell
cd "Akash's - portfolio"
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```powershell
npm run build
npm run preview
```
## Customization

- Update personal details, links, skills, projects, timeline entries, and education info in [`src/data/portfolioData.js`](src/data/portfolioData.js).
- Update the generated downloadable PDF resume layout and content in [`src/utils/downloadResume.js`](src/utils/downloadResume.js).
- Update page metadata, title, and Open Graph tags in [`index.html`](index.html).

## Contact

- **Email:** [myownworld1428@gmail.com](mailto:myownworld1428@gmail.com)
- **GitHub:** [github.com/thenameisakashp](https://github.com/thenameisakashp)
- **LinkedIn:** [linkedin.com/in/akash-p-9415b0343](https://www.linkedin.com/in/akash-p-9415b0343)

---

*Turning ideas into meaningful digital experiences.*
