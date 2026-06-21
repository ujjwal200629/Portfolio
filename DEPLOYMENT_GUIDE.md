# Portfolio Deployment Guide

Follow this step-by-step guide to successfully deploy your portfolio to production using GitHub and Vercel.

## Step 1: Create GitHub Repository
1. Log in to your GitHub account.
2. Click the `+` icon in the top right corner and select **New repository**.
3. Name your repository: `portfolio` (Recommended).
4. Leave it Public or set it to Private based on your preference.
5. Do **NOT** initialize it with a README, .gitignore, or license (we already have those).
6. Click **Create repository**.

## Step 2: Initialize Git
Open your terminal in your project's root folder (`d:/PORTFOLIO`) and run the following commands:
```bash
git init
git add .
git commit -m "Initial portfolio deployment"
```

## Step 3: Push to GitHub
Link your local repository to the GitHub repository you just created:
```bash
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```
*(Replace `<your-github-repository-url>` with the URL provided by GitHub, e.g., `https://github.com/ujjwal200629/portfolio.git`)*

## Step 4: Deploy to Vercel
Vercel is perfectly optimized for React and Vite projects.
1. Navigate to [Vercel](https://vercel.com/) and Login using your GitHub account.
2. From the Vercel dashboard, click **Add New** -> **Project**.
3. Locate your newly pushed `portfolio` repository from the list and click **Import**.
4. Configure the Project:
   * **Framework Preset:** Vercel will automatically detect `Vite`.
   * **Environment Variables:** Expand the environment variables section and add the following:
     * **Name:** `VITE_WEB3FORMS_ACCESS_KEY`
     * **Value:** `eb8ce84f-42ac-4cc5-a2f2-c1dcddfdfc85`
5. Click **Deploy**.

## Step 5: Verify Deployment
Once Vercel finishes the build process, you will receive a public URL. Click it and verify the following checklist:
- [ ] Website loads correctly without console errors.
- [ ] HTTPS is automatically enabled.
- [ ] Navigation and smooth scrolling function seamlessly.
- [ ] The dark/light theme toggle works.
- [ ] The contact form accepts submissions and sends emails properly.
- [ ] The mobile and tablet responsive layouts look perfect.

---

## Post-Deployment Enhancements

Once your portfolio is live, consider these future enhancements to further elevate your professional presence:

1. **Custom Domain Connection:** Connect a professional custom domain (e.g., `ujjwaldwivedi.com`) via the Vercel dashboard settings.
2. **Analytics Integration:** Enable Vercel Analytics or integrate Google Analytics to track visitor demographics, performance metrics, and portfolio traffic.
3. **GitHub Activity Widgets:** Embed dynamic GitHub activity graphs in your "About" or "Projects" sections to showcase your continuous development streak.
4. **Blog/Case Study Section:** Expand your portfolio by adding a Markdown-powered blog (using MDX or a headless CMS) to document technical deep-dives and architectural case studies.
5. **Continuous Improvements:** Keep an eye on Lighthouse scores over time as you add more images and optimize them strictly using WebP or AVIF formats.
