# Victor Muchina — portfolio site

A static one-page site for Victor Muchina's independent work: AI automation and agents, ESP32/IoT firmware, and PCB/CAD hardware.

No build step, no dependencies, no CDNs, no trackers, no cookies. Plain HTML, CSS and a small amount of JavaScript. Fonts are system fonts and all visuals are CSS or inline SVG.

**Status: not deployed.** No hosting account, domain or GitHub Pages site has been created.

## Files

| File | Purpose |
|---|---|
| `index.html` | All page content and the inline SVG printer illustration |
| `style.css` | Design system, layout and responsive rules |
| `script.js` | Mobile menu, header state, copy-email button |
| `favicon.svg` | Small "VM" mark |
| `README.md` | This file |

The matching plain-text bio and offer sheet is at `../assets/portfolio/portfolio-one-pager.md`.

## Preview locally

From this directory:

```bash
cd /home/vic/.research/income-ops/site
python3 -m http.server 8000
```

Then open <http://localhost:8000/> in a browser. Stop the server with `Ctrl+C`.

No installation, build command or environment variables are needed. The site also opens directly from `index.html`, but a local server is closer to how it will behave when hosted.

## Before publishing

- Read through `index.html` once and confirm every claim is still accurate.
- Check that the contact links work: email, WhatsApp, phone and LinkedIn.
- The email subject must stay `[Income Ops] Project inquiry`. It is URL-encoded in the `mailto:` links.
- The relative `favicon.svg` path works on GitHub Pages project sites and Netlify as-is.

## Deploy to GitHub Pages

Only the contents of this `site/` directory should be published. **Do not publish the parent `income-ops` directory** — it contains private profile, strategy, ledger and account files.

1. Create a new repository (for example `portfolio`) and copy the files from `site/` into its root:
   `index.html`, `style.css`, `script.js`, `favicon.svg`.
2. Commit and push to the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After the first build, the site is at `https://<your-github-username>.github.io/<repository-name>/`.

If the repository is named `<your-github-username>.github.io`, the site is served at `https://<your-github-username>.github.io/` instead. A custom domain can be added later under the same Pages settings.

## Deploy to Netlify

### Option A — drag and drop (fastest)

1. Go to Netlify and open the deploy/drop area.
2. Drag the `site/` folder onto it.
3. Netlify serves the folder as-is; no build command is required.

### Option B — connect a Git repository

1. Put the contents of `site/` at the root of a new repository (same files as above).
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. Set:
   - **Build command:** leave empty
   - **Publish directory:** `.` (repository root)
4. Deploy. No environment variables or functions are used.

A custom domain and HTTPS can be configured in Netlify's domain settings.

## Editing guide

- **Offers and prices:** the three cards in the `#pricing` section of `index.html`, plus the `#offer-ai`, `#offer-esp32` and `#offer-cad` anchors linked from the service cards.
- **Contact details:** the contact section and every `mailto:` link. Keep the subject `[Income Ops] Project inquiry`.
- **Colors and fonts:** the custom properties at the top of `style.css` (`:root`).
- **Printer illustration:** the inline `<svg class="printer">` in `index.html`. The print-head motion is `.print-head` in `style.css` and is disabled for visitors who prefer reduced motion.
- **One-pager:** keep `../assets/portfolio/portfolio-one-pager.md` in sync with the site's offer names, prices and bio.

## Content guardrails used for this version

- Only verified facts from Victor's profile were used: education, the 7-month technical-support role, the final-year printer project, and the listed personal projects.
- No public-repository counts, grade counts, publications, GPU/CUDA or data-centre experience, client names, testimonials, logos, or invented metrics.
- The original repositories are private, so the site does not link to individual repositories. It links only to LinkedIn, email, WhatsApp/phone and the internal page anchors.
- The projects are labelled as personal engineering projects, not client work.
- AI-assisted work is not described as hand-coded. The "How I work" section says AI coding tools are used and that shipped work is verified by running it.
- The three starter prices ($150, $120, $100) are explicitly described as starting points in USD, with final scope and price confirmed in writing.

## Accessibility and performance notes

- Semantic landmarks, one `h1`, a skip link, visible `:focus-visible` styles, and a keyboard-operable mobile menu (Escape closes it).
- Text and background pairs were chosen for at least 4.5:1 contrast for body text.
- `prefers-reduced-motion` disables the printer animation, smooth scrolling and hover lifts.
- The page has no external requests; total payload is the HTML, CSS, JS and favicon.
- JavaScript is progressive enhancement: content and links remain usable with JavaScript disabled.
