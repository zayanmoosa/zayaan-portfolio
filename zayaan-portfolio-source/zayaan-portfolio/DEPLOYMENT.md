# Deploying the portfolio: GitHub + Vercel

Time needed: about 20 minutes the first time.

## 0. What you need

- **Node.js 22 LTS** (or any version from 20.19 up): download it from nodejs.org.
  Check it with `node -v`.
- **Git**: download it from git-scm.com. Check it with `git --version`.
- A **GitHub** account (github.com) and a **Vercel** account (vercel.com). Sign up to
  Vercel with "Continue with GitHub" so the two accounts are linked.

## 1. Test the site on your computer

1. Unzip `zayaan-portfolio-source.zip`. You get a folder named `zayaan-portfolio`.
2. Open a terminal in that folder (in VS Code: *Terminal → New Terminal*).
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:5173 and click through the site. Press `Ctrl + C` to stop.
5. Optional: check the production build exactly as Vercel will build it.

   ```bash
   npm run build
   npm run preview      # opens on http://localhost:4173
   ```

## 2. Put the project on GitHub

### 2a. Create an empty repository

1. On github.com, click **+** (top right) → **New repository**.
2. Repository name: `zayaan-portfolio`.
3. Choose **Public** or **Private**. Vercel works with both.
4. Leave **Add a README**, **.gitignore** and **license** unticked. The project already
   has these files.
5. Click **Create repository**. Keep the page open; it shows your repository URL.

### 2b. Push the code (terminal)

In the `zayaan-portfolio` folder, run these one at a time. Replace `YOUR-USERNAME`
with your GitHub username:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/zayaan-portfolio.git
git push -u origin main
```

- If Git asks who you are, run these and then repeat the commit:
  `git config --global user.name "Zayaan Moosa"` and
  `git config --global user.email "zayaanmoosakt@gmail.com"`.
- If the push asks for a password, GitHub does not accept your account password
  here. Sign in through the browser window it opens, or create a token at
  *GitHub → Settings → Developer settings → Personal access tokens* and paste
  that token as the password.
- The `.gitignore` file keeps `node_modules` and `dist` out of GitHub. That is
  correct, because Vercel rebuilds them.

**No terminal?** On the new repository page, click **uploading an existing file**.
Drag in everything inside `zayaan-portfolio` **except** the `node_modules` and
`dist` folders, then click **Commit changes**.

## 3. Deploy with Vercel

1. Go to vercel.com and log in with GitHub.
2. Click **Add New… → Project**.
3. Find `zayaan-portfolio` in the list and click **Import**.
   If it is not listed, click **Adjust GitHub App Permissions** and give Vercel
   access to the repository.
4. Check the settings. Vercel detects Vite, and `vercel.json` sets the same values:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Environment variables: **none needed**
5. Click **Deploy**. After about a minute you get a live address such as
   `https://zayaan-portfolio.vercel.app`.

## 4. Check the live site

Open the live address on your computer **and** your phone, then check that:

- [ ] Every menu item jumps to its section, including in the phone menu.
- [ ] **Download CV** saves `Zayaan_Moosa_KT_CV.pdf` and the file opens.
- [ ] The portrait appears in the hero section.
- [ ] **Let's connect** and the email row open your mail app, addressed to
      zayaanmoosakt@gmail.com.
- [ ] The LinkedIn row opens your own LinkedIn profile.
- [ ] The phone row offers to call +91 97464 07100 on a phone.

## 5. Updating the site later

1. Edit the content in `src/data/cv.js`. To update the CV, replace
   `public/Zayaan_Moosa_KT_CV.pdf` with a new PDF of the same name.
2. Run:

   ```bash
   git add .
   git commit -m "Update CV details"
   git push
   ```

3. Vercel rebuilds and publishes the change by itself within about a minute.

## 6. Optional extras

- **Custom domain:** in your Vercel project, go to *Settings → Domains*, add a domain
  you own, and follow the DNS steps it shows.
- **Link preview image:** once you know your final address, add these two lines
  inside `<head>` in `index.html`. Use your real address, then push:

  ```html
  <link rel="canonical" href="https://YOUR-ADDRESS/" />
  <meta property="og:image" content="https://YOUR-ADDRESS/images/zayaan-portrait.png" />
  ```
