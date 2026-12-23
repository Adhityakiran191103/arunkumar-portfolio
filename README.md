# Arunkumar Thatchinamoorthy — Portfolio

A responsive, premium dark-theme personal portfolio built with HTML, CSS and vanilla JavaScript. It is ready to deploy on Vercel as a static site.

## Run locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy to Vercel

1. Create a GitHub repository, for example `arunkumar-portfolio`.
2. Upload the **contents** of this folder to the repository (keep `index.html` at the repository root).
3. Sign in at https://vercel.com/ and choose **Add New → Project**.
4. Import the GitHub repository.
5. For Framework Preset, choose **Other**. Leave Build Command and Output Directory empty; no build step is required for this static site.
6. Click **Deploy**. Vercel will provide a free `*.vercel.app` address.
7. Future pushes to the connected GitHub branch trigger a new deployment.

## Before publishing

- Confirm that the CV, email, phone number, location, dates and LinkedIn URL are correct and that you want them public.
- The CV, two Excel workbooks, EA final report (DOCX) and Udemy Financial Analyst Course certificate (PDF) are included as downloadable files. Remove them from `assets/` or `projects/` and remove their download links in `index.html` if you do not want the source files publicly downloadable.
- Confirm that all project metrics and model assumptions are suitable for public display. Upway metrics are labelled as projections; CO2 savings are estimates based on the workbook's stated assumptions.
- The Udemy course is listed as shown in the CV; add a certificate link only if you have one.
- Add GitHub and Power BI links if available. They were not provided in the supplied materials.

## Included structure

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
├── assets/
│   ├── profile.webp
│   └── Arunkumar_Thatchinamoorthy_CV.pdf
├── certificates/
│   └── Financial_Analyst_Course_Certificate.pdf
├── reports/
│   └── EA_Final_Financial_Analysis_Report.docx
└── projects/
    ├── EA_Financial_Statement_Analysis.xlsx
    └── Upway_3_Year_Financial_Model.xlsx
```
