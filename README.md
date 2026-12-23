# Generation Wealth — Free Website

A responsive, installable web app (PWA) built with plain HTML, CSS and JavaScript. No paid framework, app-store account or backend is required to run the starter.

## Run locally
- Open `index.html` in a browser for a quick preview.
- For service-worker/offline testing, serve the folder over localhost:
  - Install Node.js, then run `npx serve .` in this folder, or use VS Code Live Server.
  - Open the localhost URL shown in the terminal.

## Publish for free
A simple option is GitHub Pages:
1. Create a free GitHub account and a new public repository named `generation-wealth`.
2. Upload the contents of this folder (not the ZIP itself) to the repository root.
3. In repository Settings → Pages, choose deploy from the `main` branch and `/ (root)`.
4. GitHub Pages will provide a public website URL after deployment.

Other static hosting providers may also offer free tiers. Check their current limits and terms before launch. A custom domain is optional and usually costs money.

## Features in this starter
- Responsive home page and navigation
- Five financial-literacy lessons with quizzes
- Progress saved in the visitor's browser using localStorage
- Pretend-money monthly budget simulator
- Monthly budget calculator
- Compound growth calculator
- Installable PWA manifest and basic offline caching

## Important limitations before public launch
- No user accounts or cloud sync. Progress stays in the current browser on the current device.
- The stock market area is a clearly marked coming-soon placeholder; there is no live market data or brokerage connection.
- No payments, ads or premium subscription are implemented.
- Review all financial education content for accuracy and jurisdiction before publishing.
- Add privacy and terms pages, accessibility checks, security review and age-appropriate privacy protections before collecting any personal information. Avoid collecting sensitive data from minors.
- Educational content is general information, not individualized financial, tax, legal or investment advice.
