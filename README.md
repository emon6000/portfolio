# Abdullah Al Mahmud Emon | Developer portfolio

A React and Vite portfolio featuring my web projects, competitive programming profiles, and research at Comilla University.

![Homepage with my introduction, portrait, and animated algorithm diagrams](docs/portfolio-preview.webp)

## Explore the portfolio

- **Projects** opens with the Interactive React Map. Browse the carousel or switch to the full list for implementation details, screenshots, repositories, and demos.
- **Problem Solving and Achievements** includes my Codeforces peak rank, TRACE conference presentation, and hackathon organizer certificate.
- **Archives** collects places I have visited and personal interests. The header links to my CV throughout the site.

## Run locally

Install dependencies and start the Vite development server from the repository root.

```sh
npm ci
npm run dev
```

Run the checks and preview the production build locally.

```sh
npm run lint
npm run build
npm run preview
```

## Update content

Edit project entries and competitive programming profiles in [portfolioData.js](src/models/portfolioData.js). Set each project's `githubUrl` and `liveUrl` to its repository and demo. Use `#` as a placeholder until a link is available.

The CV uses the PDF in [src/files](src/files). To point the header to a shared CV, set `VITE_CV_URL` before building. Certificate PDFs and their previews live in [src/achievements](src/achievements).
