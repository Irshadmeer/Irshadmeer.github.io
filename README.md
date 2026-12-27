# Irshad A. Meer — Academic Website

Source for [irshadmeer.github.io](https://irshadmeer.github.io/), my personal academic website. It covers my research, publications, teaching, professional activities, and CV in applied AI for wireless networks.

The site is plain static HTML and CSS, published with GitHub Pages from the `main` branch.

## Structure

| File | Page |
|---|---|
| `index.html` | About: bio, news, research, selected results and projects |
| `publications.html` | Publications and theses |
| `teaching.html` | Teaching and thesis supervision |
| `activity.html` | Reviewing, tutorials and service |
| `software.html` | Skills and technical projects |
| `cv.html` | CV viewer for `assets/cv_irshad.pdf` |
| `404.html` | Page shown for missing URLs |
| `assets/css/style.css` | Shared stylesheet |
| `sitemap.xml`, `robots.txt` | Search-engine files |

## Run locally

The pages use root-relative paths (`/assets/...`), so serve the folder rather than opening the files directly:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Updating

* **News:** add a new `<li>` at the top of the News list in `index.html`.
* **Publications:** add entries to the matching section in `publications.html`.
* **CV:** replace `assets/cv_irshad.pdf`, keeping the file name.
* **New page:** add it to the menu on every page and to `sitemap.xml`.
