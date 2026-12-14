<div align="center">

<img src="app/icon.svg" alt="Meer Portfolio logo" width="96" />

# Meer Portfolio

A glassmorphism personal portfolio built with Next.js 14 and pure CSS. Frosted-glass sidebars for navigation and social links, and pages for skills, services and projects. It's a demo, so its content is made up.

[![Live Demo](https://img.shields.io/badge/Live_Demo-meer--glassy--portfolio.vercel.app-4D4DFF?style=for-the-badge&logo=vercel&logoColor=white)](https://meer-glassy-portfolio.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS-pure-1572B6?logo=css&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-4D4DFF)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home page" width="100%" />
</p>

| About | Skills and services |
| :---: | :---: |
| ![About page](docs/screenshots/about.png) | ![Skills and services page](docs/screenshots/skills.png) |
| **Projects** | **Contact** |
| ![Projects page](docs/screenshots/work.png) | ![Contact page](docs/screenshots/contact.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Making it your own](#making-it-your-own)
- [Deployment](#deployment)
- [Demo notice](#demo-notice)
- [Known limitations](#known-limitations)
- [License](#license)

## About

Meer Portfolio was built as a first personal portfolio website. It was later replaced by a newer design, so it lives on here as a showcase project. The site uses a dark, blurred photo background with translucent "glass" panels: a navigation sidebar on the left, the page content in the middle, and social links on the right.

## Features

| Page | What it shows |
| --- | --- |
| **Home** | Role badge, name and tagline · Download CV button · quick links to other pages · highlight stats · profile picture with a rotating accent line |
| **About** | Profile card with contact details · about text · experience and education timelines · years of experience calculated automatically from a start date |
| **Skills** | Six service cards · skills grouped into six categories with [Devicon](https://devicon.dev/) logos |
| **Work** | Project cards with screenshot, description, tech icons and a link |
| **Contact** | Form with validation that shows a demo message instead of sending anything |

### Highlights

- **Glassmorphism UI**: frosted panels made with `backdrop-filter`, translucent borders and a blurred background image.
- **Sidebar navigation** that highlights the current page.
- **Content kept in one file**: skills, services and projects are plain data in [`lib/data.ts`](lib/data.ts), so the pages update without touching markup.
- **Responsive layout** with breakpoints at 1024px, 768px and 480px.
- **Project notice**: an info button in the corner opens a popup explaining that this is a demo portfolio.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| UI | React 18, pure CSS (no UI library), [Font Awesome 6](https://fontawesome.com/), [Devicon](https://devicon.dev/) |
| Language | JavaScript pages, TypeScript for data |
| Hosting | [Vercel](https://vercel.com/) |

## Project structure

```text
app/
├── about/           # About page and styles
├── contact/         # Contact form (client component) and styles
├── skills/          # Services and skills page and styles
├── work/            # Projects page and styles
├── globals.css      # Theme variables, glass sidebars and home page styles
├── responsive.css   # Tablet and mobile breakpoints
├── icon.svg         # Browser tab icon (with favicon.ico and apple-icon.png)
├── layout.js        # Root layout: sidebars, icon fonts and metadata
└── page.js          # Home page
components/
├── Navbar.js        # Left sidebar navigation
├── Footer.js        # Right sidebar social links
└── ProjectNotice/   # Info button and demo notice popup
lib/
└── data.ts          # Skills, services and projects content
public/              # Profile picture, background image, CV and project images
docs/screenshots/    # Images used in this README
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [pnpm](https://pnpm.io/) (npm or yarn also work)

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/Meer-Portfolio.git
cd Meer-Portfolio
pnpm install
```

### 2. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |

## Making it your own

| To change | Edit |
| --- | --- |
| Name, tagline and highlight stats | [`app/page.js`](app/page.js) |
| Profile details, about text, experience and education | [`app/about/page.js`](app/about/page.js) |
| Skills, services and projects | [`lib/data.ts`](lib/data.ts) |
| Social links | [`components/Footer.js`](components/Footer.js) |
| Colours and font | CSS variables at the top of [`app/globals.css`](app/globals.css) |
| Profile picture, background and CV | `public/pic.png`, `public/bg.jpg` and the PDF in `public/` |
| Tab title and description | `metadata` in [`app/layout.js`](app/layout.js) |

## Deployment

The live version runs on Vercel:

1. Import the repository into [Vercel](https://vercel.com/new).
2. Deploy. No environment variables are needed.

## Demo notice

This is a demonstration project, not the author's official portfolio. The projects, experience and personal details on the site are placeholder content for presentation. The official portfolio is at [muddasar-ali.vercel.app](https://muddasar-ali.vercel.app/).

## Known limitations

- The social links in the right sidebar point to `#` placeholders.
- The contact form doesn't send messages. Connect `handleSubmit` in [`app/contact/page.js`](app/contact/page.js) to your own endpoint to use it.
- Images use plain `<img>` tags rather than `next/image`.

## License

The source code is released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

The profile photo (`public/pic.png`), the CV (`public/Muddasar Ali Ghafoor.pdf`) and the background photo (`public/bg.jpg`) are **not** covered by the license and may not be reused without permission.

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://meer-glassy-portfolio.vercel.app/)

</div>
