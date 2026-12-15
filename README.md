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

1. **Photo** — in `index.html`, replace the `.avatar` div in the profile card with:
   ```html
   <img class="profile-photo" src="images/dr-sumit-hirve.jpg" alt="Dr. Sumit Hirve">
   ```
   and drop the image into an `images/` folder next to `index.html`.
2. **Official email** — set `CONTACT_EMAIL` at the top of `js/main.js`
   (e.g. `sumit.hirve@mituniversity.edu.in`) so the contact form pre-addresses mail correctly,
   and replace the “Add your official email address here” text in the Contact section.
3. **Office** — replace “(Add office / room number here)” in the Contact section of `index.html`.
4. **CSE Core Leadership cards** — replace the placeholder initiatives/subjects in the
   “CSE Core — Head's Office” section with your current core subjects, labs and programmes.
5. **Publications** — add an object to `window.PUBLICATIONS` in `js/publications-data.js`
   (title, authors, venue, year, citations, theme). The search/filters update automatically.

## Deploy (free options)

- **GitHub Pages:** push this folder to a repo → Settings → Pages → deploy from `main` branch.
- **Netlify / Vercel:** drag-and-drop this folder onto their dashboard; no build command needed.
- **MIT ADT server:** copy the folder contents to any static web root.

## Notes

- No external fonts, images or trackers — works offline and loads fast.
- Fully responsive; includes SEO meta tags and Schema.org `Person` structured data.
- Publication metrics will drift over time; re-sync figures from Scholar periodically
  (edit the stats in `index.html` and citation counts in `js/publications-data.js`).
