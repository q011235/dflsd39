# SD39 DFL Website (Prototype)

A redesigned prototype site for MN DFL Senate District 39, built as static HTML/CSS/JS —
no build step, no framework, works directly on GitHub Pages.

## Structure
- `index.html` — Home
- `about.html` — Mission, district info, leadership
- `events.html` — Upcoming & recurring events
- `get-involved.html` — Membership sign-up + volunteer opportunities
- `donate.html` — Donation tiers (prototype checkout UI — wire to ActBlue)
- `news.html` — News/action alerts + email signup
- `contact.html` — Contact form + direct contact info
- `css/style.css` — Design system (colors, type, components)
- `js/main.js` — Nav toggle, scroll reveal, form prototype behavior

## Placeholder content to replace before going live
- Officer names, bios, and photos (about.html)
- Full list of cities/neighborhoods in the district (about.html)
- Real event dates/locations (events.html, index.html)
- Real news posts (news.html)
- Mailing address, PO box (contact.html, donate.html)
- ActBlue embed/link (donate.html — the donate button is a non-functional prototype)
- Contact form + membership form + newsletter signup all currently just show a
  success message client-side. Wire to a real form backend (e.g. Formspree,
  Netlify Forms, or a custom endpoint) before launch.

## Local preview
Just open `index.html` in a browser, or run a local server:
```
python3 -m http.server 8000
```
then visit http://localhost:8000

## Deploying to GitHub Pages
See DEPLOY.md for step-by-step instructions.
