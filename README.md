# Lesnar Tambun · AI Engineer & Data Analyst

[Portfolio](https://leesnar.github.io/personal-portfolio/) · [Network analytics](https://leesnar.github.io/personal-portfolio/projects/network-intrusion-risk-scoring/) · [Used-car depreciation](https://leesnar.github.io/personal-portfolio/projects/used-car-depreciation/) · [XAI](https://leesnar.github.io/personal-portfolio/projects/xai-validation-framework/) · [Beijing air quality](https://leesnar.github.io/personal-portfolio/projects/air-quality-analysis/)

A static, bilingual portfolio with eleven projects and four interactive studies. The GitHub Pages build preserves the existing project URLs and the two original case-study bookmarks.

## Development

Use Node.js 20 or later. Run `npm ci` and `npm run build`. Serve `dist/` from any static server. To simulate GitHub Pages, place the build under a directory named `personal-portfolio` in the server root. Run `npm test` to recheck an existing build.

- Edit the homepage in `site/index.html`, `site/main.js`, and `site/style.css`.
- Edit bilingual projects, experience and credentials in `site/projects.js`.
- Edit the study template and interactive charts in `site/study.html`, `site/study.js`, and `site/study.css`. The study narratives and figure captions are in `site/study-content.js`.
- Local illustrations, fonts and license files are in `site/assets/`. The eleven original dashboard and research figures are in `site/figures/`. The air-quality figures reflect the saved notebook analysis.
- The published CV is in `site/cv/`. Update the SHA-256 in `scripts/check-pages.mjs` when replacing the approved PDF.

## Deployment

The existing GitHub Pages workflow runs the build on pushes to `main`. Only `dist/` is deployed. The build generates static study entries, fallback text, share metadata and a sitemap. Do not edit generated pages directly.
