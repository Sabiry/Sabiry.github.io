# Dawood Sabiry · Data Analyst portfolio

Live at **https://sabiry.github.io** once published (see below).

## What's inside

```
index.html                 home page: 3D hero, projects, experience, skills, about, contact
projects/*.html            one case study page per project
assets/site.css            shared styles (light and dark mode follow the visitor's device)
assets/hero3d.js           the rotating 3D data sphere and the panel hover tilt
assets/main.js             project filters, copy-email button, contact form
assets/img/                LuxLens charts from the live store
assets/preview.png         image shown when the link is shared on LinkedIn or WhatsApp
cv/Dawood_Sabiry_CV.pdf    the CV the "Download CV" buttons open
```

## Put it online with GitHub Pages (free)

1. Put all these files in a folder named exactly **`Sabiry.github.io`**, with `index.html` directly inside it.
2. In GitHub Desktop: **File → Add local repository → Choose…** that folder, then **create a repository → Create repository**.
3. Click **Publish repository**, **untick "Keep this code private"**, and publish.
4. On github.com, open the repository, go to **Settings → Pages**, and check that the source is **Deploy from a branch**, branch **main**, folder **/ (root)**. Click **Save** if you changed anything.
5. Wait 1–2 minutes and open **https://sabiry.github.io**.

## Updating it

- Change a file, then in GitHub Desktop write a short summary, click **Commit to main**, then **Push origin**. The site updates in a minute or two.
- **Add your photo:** save it as `assets/photo.jpg`, then in `index.html` replace
  `<div class="avatar" aria-hidden="true">DS</div>` with
  `<div class="avatar"><img src="assets/photo.jpg" alt="Dawood Sabiry"></div>`.
- **New CV:** replace `cv/Dawood_Sabiry_CV.pdf`, keeping the same file name.
- **Project links:** the "Code on GitHub" buttons point to `github.com/Sabiry/luxlens`, `olist-retention-analysis`,
  `credit-risk-analysis` and `product-analytics-ab-test`. If you named a repository differently, change its link in
  `index.html` and in its page under `projects/`.
- **Visitor stats (optional):** paste your Google Analytics 4 snippet where `index.html` says
  `Google Analytics (optional)`.
