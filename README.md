# Dr. Sumit Hirve — Head of CSE Core | Personal Academic Website

A static, dependency-free website for **Dr. Sumit Hirve, Head of CSE Core and Associate Professor
of Computer Science, MIT ADT University, Pune**, built from his
[Google Scholar profile](https://scholar.google.com/citations?hl=en&user=EHRxUwcAAAAJ&view_op=list_works&sortby=pubdate)
(user `EHRxUwcAAAAJ`, synced Dec 2026).

## Run it locally

Just open `index.html` in a browser — no build step, no server needed.

To preview over HTTP (optional):

```powershell
# PowerShell, from this folder (if Python is installed)
python -m http.server 8000
# then open http://localhost:8000

# …or with Node.js (no Python needed)
node -e "require('http').createServer((q,s)=>require('fs').readFile(q.url==='/'?'index.html':q.url.slice(1),(e,d)=>{s.writeHead(e?404:200);s.end(d)})).listen(8000)"
```

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content |
| `css/styles.css` | All styling (responsive, print-friendly sections) |
| `js/publications-data.js` | Publication list — edit this to add/remove papers |
| `js/main.js` | Search/filter/sort, counters, mobile menu, contact form |

## Content sourced from Google Scholar

- **Metrics:** 298 citations (258 since 2021), h-index 9, i10-index 9, 66+ works listed.
- **Interests (as listed):** AI & ML, Computer Networks, Cloud Computing, Mobile Computing.
- **40 selected publications** (2013–2026) with venues and citation counts, filterable by theme
  (AI & ML, Deep Learning & Vision, Smart Agriculture, Healthcare AI, Cybersecurity,
  Blockchain & Cloud, Networks & Mobile, AR & Big Data). Each title links to a Scholar search.

## Customise (5-minute edits)

1. **Photo (already added)** — `images/dr-sumit-hirve.png` (circular crop) is shown large in the
   profile card and small in the footer via `<img class="profile-photo" src="images/dr-sumit-hirve.png" …>`.
   To swap it, overwrite that PNG file with a new square/circular image of the same name.
2. **Contact details (already added)** — email `sumit.hirve@gmail.com`, phone `+91 90110 44600`,
   LinkedIn `linkedin.com/in/sumithirve2026` and GitHub `github.com/sumit6585` appear in the
   profile card, About, Contact section and footer. The contact form is pre-addressed via
   `CONTACT_EMAIL` in `js/main.js`.
3. **Office** — replace “(Add office / room number here)” in the Contact section of `index.html`.
4. **CSE Core Leadership cards** — replace the placeholder initiatives/subjects in the
   “CSE Core — Head's Office” section with your current core subjects, labs and programmes.
5. **Publications** — add an object to `window.PUBLICATIONS` in `js/publications-data.js`
   (title, authors, venue, year, citations, theme). The search/filters update automatically.

## Deploy (free options)

- **GitHub Pages (repo: `sumit6585/official-website`):** push this folder keeping the
  `css/` and `js/` sub-folders intact → repo **Settings → Pages → Deploy from branch**
  (`main`, `/ (root)`) → live at <https://sumit6585.github.io/official-website/>.
  ⚠️ If you upload files flat into the repo root via the GitHub web UI instead, first change
  the three references in `index.html`: `css/styles.css` → `styles.css`,
  `js/publications-data.js` → `publications-data.js`, `js/main.js` → `main.js`.
- **Netlify / Vercel:** drag-and-drop this folder onto their dashboard; no build command needed.
- **MIT ADT server:** copy the folder contents to any static web root.

## Notes

- No external fonts, images or trackers — works offline and loads fast.
- Fully responsive; includes SEO meta tags and Schema.org `Person` structured data.
- Publication metrics will drift over time; re-sync figures from Scholar periodically
  (edit the stats in `index.html` and citation counts in `js/publications-data.js`).
