# karnishtapadar.github.io

Academic website of Dr. Karnish Tapadar, Assistant Professor, Computer Science and Engineering, Shiv Nadar University (IoE). GitHub Pages serves it from the `main` branch. It is plain HTML and CSS, with no build step and no frameworks.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | Home: profile, news, openings for students, research interests, education, experience, awards, services |
| `publications.html` | Journal and conference papers |
| `projects.html` | Sponsored projects, collaborations, doctoral and master's theses |
| `courses.html` | Teaching, current and previous |
| `students.html` | Ph.D. and B.Tech students |
| `contact.html` | Office addresses and the message form (Formspree) |
| `includes/header.html`, `includes/footer.html` | Header, menu and footer used by every page |
| `assets/css/styles.css` | All styling. Colours and fonts are variables at the top of the file |
| `assets/js/site.js` | Inserts the shared header and footer, highlights the current page in the menu, sets the footer year |

## Preview on your computer

Each page loads the shared header and footer with `fetch()`, which browsers block for files opened straight from disk (`file://`). To see the full page before publishing, serve the folder over HTTP, for example with the VS Code **Live Server** extension, or by running `python -m http.server` in this folder and opening http://localhost:8000.

## Common edits

- **News:** in `index.html`, copy the first `<li>` of `<ol class="news__list">` and change the date and text, keeping `datetime` in `YYYY-MM` form. Move older items into the comment below the list.
- **Publication:** in `publications.html`, copy a `<li class="pub">` block. The labels J1, C1, … are numbered automatically, in list order. Papers that are accepted but not yet published carry the green *Accepted* badge instead of a PDF button.
- **Student:** in `students.html`, copy a table row (`<tr>`). Keep the `data-label` attributes: on phones, each value is shown under its label.
- **Menu link:** edit `includes/header.html`. Every page picks up the change.
- **Styles or script:** after editing `assets/css/styles.css` or `assets/js/site.js`, raise the version in the `<head>` of all six pages (`?v=2` becomes `?v=3`, and so on). Otherwise browsers may keep using their saved copy of the old file for a while, and the pages look broken.
