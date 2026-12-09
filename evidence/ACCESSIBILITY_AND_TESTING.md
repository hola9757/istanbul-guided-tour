# Accessibility and testing evidence

Audited on 7 December 2026 with Lighthouse 12.8.2 in headless Chromium 158.0.8127.107, using Lighthouse's default mobile emulation. Reports were generated locally against an HTTP server. The local addresses in the reports are testing addresses, not public deployment addresses.

## Before evidence

The starting point was the HTML and CSS in the ZIP uploaded by the project owner. Its stylesheet link used lowercase `css`, but its actual folder was uppercase `CSS`. The link was corrected to `CSS/style.css` in the temporary baseline copy so Lighthouse could assess the supplied visual styling on Linux. No other baseline content or styling was changed.

The baseline accessibility score was 95. The colour-contrast audit identified white navigation text and footer text on `#2c93ad`, with a ratio of 3.56:1 against the 4.5:1 requirement for normal-sized text.

- `Problem1.png` shows the original navigation contrast failure in the Lighthouse report.
- `Problem2.png` shows the original footer contrast failure in the same report.
- Full baseline HTML and JSON audit reports are in `reports/before-contrast.*`.

## Two improvements

1. Navigation contrast. Changed the header to deep ocean blue `#005a70` with white links and baby pink active/hover states using dark text. `Fix1.png` shows Lighthouse's passing contrast audit after the change.
2. Footer contrast. Changed the footer to the same deeper ocean blue and kept white text. `Fix2.png` shows the passing contrast audit for the final home page. The same automated rule evaluates both improvements, so both fixes refer to that shared passing result. They are two element-level contrast improvements, not two different audit rules.

The finished design also adds a skip link, unique page headings and descriptions, descriptive image alternative text, keyboard-visible focus, labelled inputs and error messages, responsive navigation, reduced-motion support, a modal with keyboard dismissal and focus restoration, and live feedback for saved places and search results.

A further issue found during development was corrected before delivery: save buttons now include the visible word Save/Saved in their accessible names. Decorative heart symbols are hidden from assistive technology.

## Final automated results

| Page | Lighthouse accessibility score |
| --- | --- |
| Home | 100 |
| Attractions | 100 |
| My Places | 100 |
| About Istanbul | 100 |
| Visitor Information | 100 |
| Contact | 100 |

The full HTML and JSON reports are in `reports/after-*`. `Lighthouse-summary.png` shows the final home-page summary. A score of 100 represents the automated checks in this run. It does not certify full accessibility compliance.

## Browser interaction checks

Automated browser interaction checks passed for:

- All six pages loading without JavaScript errors.
- All page, script, stylesheet and local image paths resolving with exact filename case.
- Six attraction cards and their images loading.
- Search by name and keyword, including `gulhane` matching Gülhane.
- Category filtering combined with search, empty results and resetting filters.
- Opening attraction details, Escape dismissal and trigger focus restoration.
- Saving two places, navigating to My Places, removing one, refreshing to confirm persistence and removing the last place to confirm the empty state.
- Live saved-place totals and Save/Saved button states.
- Visitor-information accordion expansion.
- Empty-form errors, invalid email feedback and valid-form confirmation.
- Mobile menu expansion.
- No horizontal overflow on all six pages at widths of 320, 390, 768, 1024 and 1440 CSS pixels.

Additional checks passed for corrupt stored data, unknown and duplicate saved IDs, blocked local storage, two-tab synchronisation, opening details through a home-page image link, and contact-page layout at 200% browser zoom.

## Review before submission

Run Lighthouse again on the deployed Render URL after your final edits and retain fresh evidence if the result changes. Use Tab and Shift+Tab to reach every control, open and close a dialog with the keyboard, test the menu at mobile width and inspect the contact errors. Check browser zoom at 200% and listen with VoiceOver on your Mac if available. Manual screen-reader testing has not been completed in this workspace.

The lecturer's requested recording must be made by the project owner. The README includes a timed outline for an approximately nine-minute code walkthrough and functionality demonstration.
