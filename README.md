# Ondigi Denis Aming’a — portfolio

Responsive portfolio built with Next.js and exported as a static site for GitHub Pages. It includes a profile portrait, seven illustrated project cards, technical notes, a theme toggle, a downloadable CV and a contact form that opens a prefilled email draft.

## Publish on GitHub Pages

1. Push this project to a GitHub repository on the `main` branch.
2. For the clean URL `https://ondigidenis.github.io/`, name the repository `ondigidenis.github.io`. A repository with another name will publish at `https://ondigidenis.github.io/REPOSITORY-NAME/`.
3. In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
4. Each push to `main` runs the included workflow and publishes the exported site. The workflow sets the correct path for either Pages URL pattern.

## Run or build locally

1. Install Node.js 20.9 or newer.
2. Run `npm ci`.
3. Run `npm run dev` and open `http://localhost:3000` for local development.
4. Run `npm run build` to create the static site in `out/`.

The downloadable CV is `public/cv-updated.pdf`. Your supplied profile links and contact details are included.

## GitHub Pages limitations

GitHub Pages serves static files. The contact form opens an email draft on the visitor's device; it does not send or store messages by itself. The `/admin` page explains that content changes need a code edit and redeploy. Static Pages cannot provide a secure admin login or server-side content storage. For a browser-based dashboard, connect a hosted CMS or use a server-backed host with authentication and a database.

The portfolio uses only the supplied career history, completed training and credentials. Referee details are not published.
