# Poonguzhali M: Portfolio

React + Vite portfolio (black & purple, dark/light theme).

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit content
All text, projects, skills, links and gallery entries live in `src/data.js`.

## Add your files
- Profile photo: `public/images/profile.png`
- Resume: `public/resume.pdf` (the Download Resume button activates automatically)
- Gallery: put images in `public/images/` and list them in `gallery` in `src/data.js`
- Project buttons: add `github` / `demo` URLs to a project and the buttons appear
- Contact form: paste a Formspree endpoint into `formEndpoint` in `src/data.js`. Until then the form opens your email app and does not claim success.

## Put it on GitHub and get a public link
1. Create an empty repo on GitHub (for example `portfolio`, or `poonguzhalim.github.io` for a link without a folder name).
2. In this folder run:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/poonguzhalim/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Source: **GitHub Actions**. The included workflow builds and deploys on every push.
4. Your site opens in Chrome at `https://poonguzhalim.github.io/<repo-name>/` (or `https://poonguzhalim.github.io/` for the special repo).

Anyone can clone it with `git clone https://github.com/poonguzhalim/<repo-name>.git`.
