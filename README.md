# Modit Grover — Personal Portfolio

A responsive, dark-and-light theme portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React, and Lucide icons.

## What's included

- Responsive single-page portfolio with About, Experience, Projects, Skills, Research, Publications, Leadership, and Contact sections.
- Dark and light themes with a toggle in the top navigation. The selected theme is saved in browser local storage.
- Separate, statically generated case-study routes for each listed project and internship work.
- Resume PDF included at `public/resume.pdf`, linked through the Download CV buttons.
- SEO metadata, mobile navigation, reduced-motion support, and custom 404 page.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

From this folder:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run lint
npm run build
npm run start
```

## Personal details and content

Public contact information and social links are centralised in `src/data/site.ts` and currently match the supplied resume:

- Email: `moditgrover2003.ii@gmail.com`
- Phone: `+91 81685 78283`
- LinkedIn: `https://www.linkedin.com/in/modit-grover-237b09285`
- GitHub: `https://github.com/modit1802`

Experience, education, skills, projects, metrics, publications, and leadership details are maintained in `src/data/portfolio.ts`.

Before publishing, review the content and all public links. The resume file in `public/resume.pdf` is a copy of the supplied PDF; replace it when you update your resume.

## Project routes

- `/projects/network-test-automation`
- `/projects/measurepm-platform`
- `/projects/healthline-plus`
- `/projects/maaasign`
- `/projects/english-to-isl-gloss`
- `/projects/ai-image-forensics` (clearly labelled as an ongoing research interest)

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings (`npm run build`).
4. Deploy, then connect a custom domain if you have one.

## Accuracy and confidentiality notes

- Quantitative outcomes are based on the supplied resume.
- The AI image-forensics page is presented as an ongoing research interest, not a completed model or publication.
- No proprietary source code, internal network configurations, or confidential company screenshots are included.
- Add paper DOI/links or repository/demo URLs only after verifying the exact public destinations.
