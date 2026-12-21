# Azam Ansari - Cloudflare Pages Portfolio

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript. It has no build step or framework dependency.

## Before publishing

Update these items in `index.html`:

1. Verify the email, phone number and LinkedIn URL shown on the contact section before publishing.
2. Add your resume as `assets/resume.pdf` if you want a public resume download; review the PDF for personal information first.
3. Review all experience statements, certification validity dates and metrics for accuracy before making the site public.
4. Optionally add your GitHub profile link and public project repositories.

The portfolio deliberately uses generalized project descriptions. Do not add employer names, architecture diagrams, customer details, IP addresses, internal URLs or other confidential information without authorization.

## Run locally

Open `index.html` in a browser. No package installation is required.

For a local HTTP server, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Push to GitHub

Create a new public or private GitHub repository, for example `azam-ansari-portfolio`.

From this project directory:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/azam-ansari-portfolio.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

## Deploy with Cloudflare Pages

1. Sign in at https://dash.cloudflare.com/.
2. Open **Workers & Pages**.
3. Select **Create application** (or **Create**) and choose **Pages**.
4. Choose **Connect to Git** and authorize GitHub if prompted.
5. Select the `azam-ansari-portfolio` repository.
6. Set the production branch to `main`.
7. For a plain HTML site, choose **None** as the framework preset.
8. Leave the build command blank.
9. Set the build output directory to `/` (the repository root).
10. Save and deploy.

Cloudflare Pages will publish the site at a URL similar to:

`https://YOUR-PROJECT-NAME.pages.dev`

Every push to the production branch will trigger a new deployment. Pull requests can receive preview deployments.

## Verify the deployment

- Open the `pages.dev` URL in a private/incognito browser window.
- Check navigation, mobile layout, email link and LinkedIn link.
- Confirm HTTPS is active.
- Check that `https://YOUR-PROJECT-NAME.pages.dev/robots.txt` loads.
- Review the browser console for missing files or errors.

## Notes

- This is a static site. It does not need a server, database, environment variables or a build pipeline.
- Cloudflare Pages provides HTTPS for the `pages.dev` hostname.
- The portfolio does not collect or store visitor data.
- If you later buy a custom domain, you can attach it from the Pages project **Custom domains** settings. This project currently targets the free `pages.dev` hostname.
