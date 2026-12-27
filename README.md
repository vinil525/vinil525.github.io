# Vinil Reddy Yeruva — Principal ServiceNow ITOM & CMDB Architect Portfolio

Live site target: **[https://vinil525.github.io](https://vinil525.github.io)**
ATS Resume page: **[https://vinil525.github.io/resume-ats.html](https://vinil525.github.io/resume-ats.html)**

A zero-dependency static HTML/CSS/JS enterprise architecture portfolio featuring interactive ServiceNow ITOM engineering workbenches, verified LinkedIn headshot, Schema.org JSON-LD metadata, and single-column ATS resume exports (HTML/PDF + Word `.docx`).

## Repository Contents

- `index.html` — Executive portfolio with Schema.org JSON-LD, LinkedIn headshot, 4-Layer Reference Architecture Explorer, 4 Live ITOM Engineering Workbenches, 6 Case Studies, 4 ADRs, Capability Matrix, Career Timeline, Credentials, ATS Quick-Scan, and `Ctrl+K` Quick Find search.
- `styles.css` — Responsive Dark Blueprint / Light Paper theme system and print styles.
- `script.js` — Interactive controller powering all 4 workbenches, inspector, modals, and command palette.
- `resume-ats.html` — Standalone single-column, parser-safe ATS resume with 1-click Print-to-PDF and `.docx` download.
- `assets/vinil-profile.png` — Locally hosted studio headshot (zero expiring CDN links).
- `assets/Vinil_Reddy_Yeruva_Principal_ServiceNow_ITOM_Architect_ATS_Resume.docx` — Single-column ATS Word resume ready for Workday, Greenhouse, Lever, iCIMS, and Taleo.

## Deploy Live to GitHub Pages (`https://vinil525.github.io`)

### Option 1: GitHub Web UI (Fastest — No Git CLI Required)
1. Sign in to GitHub as **`vinil525`**.
2. Create a new **Public** repository named exactly: **`vinil525.github.io`**.
3. Click **Add file → Upload files** and drag **`index.html`**, **`styles.css`**, **`script.js`**, **`resume-ats.html`**, **`README.md`**, and the **`assets`** folder into the repository root.
4. Click **Commit changes**.
5. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / folder **`/(root)`** → **Save**.
6. Wait 1–2 minutes and open **`https://vinil525.github.io`**.

### Option 2: Git CLI
```bash
git init
git add .
git commit -m "Launch Principal ServiceNow ITOM Architect portfolio with live builds and ATS resume"
git branch -M main
git remote add origin https://github.com/vinil525/vinil525.github.io.git
git push -u origin main
```
