# Istanbul Guided Tour

A six-page responsive city guide built with HTML, original CSS and plain JavaScript DOM manipulation. The design uses deep ocean blue and baby pink. All images are local files. There are no runtime frameworks, external libraries, APIs or backend services.

## Open the project

1. Extract the ZIP. Open the `istanbul-guided-tour` folder in VS Code.
2. Open `index.html` in Chrome to view the site. For consistent favourites storage across all pages, use VS Code Live Server if installed, or run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000`.
3. Keep all folders together. All six HTML files belong at the project root.

Local file URLs can handle browser storage differently. Use one local-server address or the deployed HTTPS site when demonstrating favourites across pages. If storage is blocked, a message explains the limitation.

## Files

- `index.html` - home, banner and three featured attractions.
- `attractions.html` - six cards, keyword search and category filter.
- `favourites.html` - saved places, removal and live total.
- `about.html` - city introduction, photo credits and source links.
- `visitor-info.html` - practical guidance and expandable information.
- `contact.html` - enquiry form and client-side validation.
- `css/style.css` - shared, mobile-first theme, layouts and focus styles.
- `js/script.js` - attraction data and DOM event handlers.
- `media/images/` - resized, compressed JPEG photographs.
- `evidence/` - accessibility evidence and testing notes.

The brief uses conflicting folder names. This project follows the explicit Section 5 structure (`css/style.css`, `js/script.js`, `media`) and adds Section 8's `evidence` folder. Images are grouped inside `media/images`.

## Features to demonstrate

- Search by attraction name, category, area or description. Search ignores accents, so `gulhane` finds Gülhane Park.
- Combine a keyword and category. No-result feedback and Reset filters are included.
- Add/remove favourites. A Set prevents duplicates, localStorage persists valid attraction IDs and the total updates. Changes in other tabs are reflected through the storage event.
- Open View details. The native dialog contains extra visitor information and a source link. Close or Escape dismisses it and restores focus to its trigger.
- On mobile, open Menu. Navigation remains available if JavaScript is disabled.
- Expand visitor information. Buttons update `aria-expanded` and the panel's `hidden` property.
- Submit an empty enquiry, an invalid email and a valid enquiry. Field errors are associated with inputs and an error summary receives focus. The successful state says validation passed. This front-end demonstration sends and stores no messages.

## Accessibility and SEO

Semantic header, navigation, main and footer elements; a skip link; one visible h1 per page; descriptive alternative text; labelled form fields; keyboard focus styles; reduced-motion support; dialog keyboard handling; live result/status messages; unique titles and descriptions.

Use Chrome Lighthouse to review accessibility. Automated results need manual keyboard, zoom and screen-reader review as well. Testing records and the evidence workflow are inside `evidence`.

## Images and content

The banner uses a crop of the supplied photograph by Ahmed Aldaie. Its original Unsplash page was located and visually matched to the supplied image: https://unsplash.com/photos/a-view-of-a-city-at-night-with-a-bridge-in-the-background-4oP9Pdcw9_Q. It is available under the Unsplash licence, and the source and licence links are included on `about.html`.

The six added attraction photographs are from Pexels. Their source-page links, which identify their photographers, appear under Photo credits & sources on `about.html`. They are used under https://www.pexels.com/license/. Original high-resolution files were resized and compressed for web delivery.

Attraction summaries were written for this guide using the Go Türkiye pages linked from each attraction detail. Visitor information avoids fixed prices and schedules so visitors can check current venue arrangements. Information sources were consulted on 7 December 2026.

## Upload to GitHub

1. Use the GitHub classroom/repository destination provided by GBS Computing - Jun 25 Students.
2. Upload the CONTENTS of this folder so `index.html` is visible at the repository root, alongside `css`, `js`, `media` and `evidence`.
3. Commit the files. Check that all images were included and that the repository is accessible to the lecturer.
4. Follow the institution's rules for acknowledging assistance and third-party assets. Review the code and rehearse explaining each feature yourself.

## Deploy on Render

Render documentation: https://render.com/docs/static-sites

1. In Render, choose New > Static Site and connect the correct GitHub repository.
2. Select the branch containing these files.
3. Leave Root Directory empty when `index.html` is at the repository root.
4. Use Build Command `echo "Static HTML site ready"` and Publish Directory `.`.
5. Deploy Static Site. The project is served as ordinary HTML, CSS, JavaScript and local images.
6. Open the resulting HTTPS address. Test all six pages, images, favourites, search, details and the form again.

If you upload this whole folder as a subfolder inside the repository, set Root Directory to that subfolder and keep Publish Directory as `.`. No SPA rewrite is needed because the navigation links point to actual HTML pages.

Deployment requires your GitHub and Render account access. This ZIP does not contain a deployed URL. Add the final Render URL and repository URL here after deployment.

## Presentation plan (target 9 minutes)

- 0:00-0:45 - Introduce Istanbul, the intended tourist audience and ocean blue/baby pink identity.
- 0:45-1:35 - Show the home page, photographic banner, featured attractions and navigation.
- 1:35-2:45 - Demonstrate six cards, search, category filtering, combined filtering, no results and reset.
- 2:45-3:45 - Open details, close with Escape, save two attractions, show the live count, refresh My Places, then remove one.
- 3:45-4:30 - Show About Istanbul, image credits and expandable visitor information.
- 4:30-5:30 - Submit an empty contact form, fix an invalid email, then show the valid enquiry state and explain front-end-only processing.
- 5:30-6:20 - Resize the browser to mobile and tablet. Demonstrate Menu and keyboard focus.
- 6:20-7:10 - In VS Code, show the six HTML files, semantic elements, shared stylesheet, media queries and image folder.
- 7:10-8:15 - Explain script.js. Show event listeners, filtering with `hidden`, Set/localStorage, DOM creation for saved cards and form validation.
- 8:15-9:00 - Show Lighthouse evidence, explain two changes, then show your repository and final Render address.

Record both code and functionality in the same 8-10 minute video. Prepare saved places and browser windows before recording. Check audio and the final duration before submission.
