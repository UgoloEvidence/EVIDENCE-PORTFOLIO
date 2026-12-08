# Ugolo Evidence — Portfolio Website

A plain HTML, CSS and JavaScript portfolio. No build tools or dependencies are required.

## Files
- `index.html` — page structure
- `style.css` — responsive styling
- `script.js` — project cards, contact links and mobile navigation

## Before publishing
Open `script.js` and update:
1. `email` with your real email address.
2. `whatsappNumber` with your WhatsApp number in international format, without `+` or spaces.
3. Each project's `liveUrl` with its real deployed URL.
4. Each project's `codeUrl` with the exact GitHub repository URL.

Do not leave placeholder contact details on the public website. Only add project links that work and that you are comfortable sharing.

## Run locally
Open the folder in VS Code. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Publish to GitHub and Vercel
1. Create a new GitHub repository named `ugolo-portfolio`.
2. Put `index.html`, `style.css`, and `script.js` in the repository root.
3. Commit and push the files to the `main` branch.
4. Sign in to Vercel and choose **Add New → Project**.
5. Import `ugolo-portfolio` from GitHub.
6. For a plain HTML/CSS/JS project, choose **Other** if Vercel asks for a framework preset. Leave Build Command and Output Directory empty unless Vercel's current interface instructs otherwise.
7. Deploy. Vercel will provide a public `vercel.app` URL.
8. Test the site on your phone and click every contact and project link.

Afterwards, each push to the connected GitHub production branch can trigger a new deployment.
