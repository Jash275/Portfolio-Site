# Jash Jivani Portfolio

Portfolio of Jash Jivani, built with Next.js 16, React, TypeScript, and Tailwind CSS. The site is available at [jashjivani.dev](https://jashjivani.dev).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (or the port printed by Next.js). To lint and create a production build, run `npm run build`. Start a production build with `npm run start`. The site uses local content and requires no environment variables; `.env.example` is an empty configuration template.

## Project structure

- `app/`: Next.js routes, metadata, robots, and sitemap
- `components/layout/`: navbar, mobile menu, and footer
- `components/night/`: the building on the home page, the lift and inspector, the six games, the safe and the shift report
- `components/art/`: small components that place the drawings from `lib/art.ts`
- `components/projects/`: project cards, the charts made from each project's data, and the account grid of the IT audit
- `components/sections/`: education and work experience sections
- `components/shared/`: page heads, sections, code block, social links, and the 404 page
- `lib/`: the artwork as SVG strings, and the saved lights (`localStorage`, key `night-shift`)
- `data/`: typed education, experience, project, skill, and social content, the six rooms, and the numbers used in the account grid and charts
- `styles/`: global styles and the local code font
- `public/images/`, `public/icons/`, `public/resume/`: served images, icons, and the resume PDF

## Edit content

- Education: `data/education.ts`
- Work experience: `data/experience.ts`
- Projects and project detail copy: `data/projects.ts`
- Skills: `data/skills.ts`
- Social links: `data/social.ts`
- Home page introduction: `components/night/Shift.tsx`
- Room names and their results: `data/rooms.ts`
- Game titles, rules and result sentences: `components/night/games/jobs.ts`
- Colours: the variables at the top of `styles/globals.css`; each room has its own wall and floor colour in `lib/art.ts`
- Icons: `ICON` and `ICON_FULL` in `lib/art.ts` are the source of the files in `public/icons/`

Keep the root `LICENSE` and `THIRD_PARTY_ICONS.md` notices with distributions.
