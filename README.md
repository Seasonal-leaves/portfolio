# Rituparno Sen · Product Manager portfolio

**Live site: [rituparnosen.vercel.app](https://rituparnosen.vercel.app)**

I'm a product manager working on AI and platform products in B2B SaaS. At Muvi I own the iOS, Android and TV apps and the no-code builder customers use to design them. Before that I was a business analyst in payments and studied data science at IIT Madras. This repo holds the code for my portfolio site.

## Case studies

| Case study | Area |
|---|---|
| [AI theming for Muvi's mobile app builder](https://rituparnosen.vercel.app/work/ai-theming) | AI PM: Gemini theming, evals, fallback model |
| [Fewer support tickets for the Visual Designer](https://rituparnosen.vercel.app/work/visual-designer) | Platform: 30% fewer tickets, TV designer |
| [Shorts, an app for vertical micro-dramas](https://rituparnosen.vercel.app/work/shorts) | 0→1 launch and monetisation |
| [Rebuilding Muvi TV](https://rituparnosen.vercel.app/work/muvi-tv) | Marketplace revamp |
| [Checking what payment partners owed us](https://rituparnosen.vercel.app/work/payments-leakage) | Fintech: 20% of product revenue recovered |
| [A prototype for searching by mood](https://rituparnosen.vercel.app/work/ai-discovery) | AI prototype |

## Contact

- Email: [ritam_sen@ymail.com](mailto:ritam_sen@ymail.com)
- LinkedIn: [rituparno-sen-a95640287](https://www.linkedin.com/in/rituparno-sen-a95640287)
- Kaggle: [rituparnosen](https://www.kaggle.com/rituparnosen)
- CV: [PDF](https://rituparnosen.vercel.app/assets/Rituparno_Sen_CV.pdf)

---

## About this code

A plain static site: HTML, CSS and a few lines of JavaScript, with no framework and no build step. It's hosted on Vercel, and every push to `main` goes live within about a minute.

```
index.html          Home page (intro, headline numbers, case-study cards, about, contact)
work/*.html         One page per case study
styles.css          All styling; colours and fonts are at the top
site.js             Fade-in on scroll
assets/             CV PDF and case-study images
vercel.json         Clean URLs (/work/shorts instead of /work/shorts.html)
```

### Making changes

- **Small text fix:** open the file on GitHub, click the pencil icon, edit, then **Commit changes**.
- **New case study:** copy an existing page in `work/`, edit it, and add an entry for it under Projects in `index.html`.
- **Nav bar:** it's repeated on every page, so change it in `index.html` and in each file in `work/`.
- **Rolling back:** in Vercel, open Deployments, pick a working version, and choose **Promote to Production**.
