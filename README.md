# Istanbul Guided Tour

A six-page responsive city guide built with HTML, original CSS and plain JavaScript DOM manipulation. The design uses deep ocean blue and baby pink. All images are local files. There are no runtime frameworks, external libraries, APIs or backend services.
## Project links

- Live website: https://istanbul-guided-tour.onrender.com/
- GitHub repository: https://github.com/hola9757/istanbul-guided-tour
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

## Development decisions and challenges

I chose Istanbul as the focus of the guide and developed the design
around deep ocean blue and baby pink.

During development, I encountered image-path problems and browser
preview issues. Checking folder locations and filenames helped me
understand how relative paths work.

Testing included searching attractions, combining category filters,
saving and removing favourites, and checking contact-form feedback.
I also improved the navigation and footer text contrast.

A future improvement would be more testing with screen readers
and feedback from people using the website for the first time.

## Images and content

The banner uses a crop of the supplied photograph by Ahmed Aldaie. Its original Unsplash page was located and visually matched to the supplied image: https://unsplash.com/photos/a-view-of-a-city-at-night-with-a-bridge-in-the-background-4oP9Pdcw9_Q. It is available under the Unsplash licence, and the source and licence links are included on `about.html`.

The six added attraction photographs are from Pexels. Their source-page links, which identify their photographers, appear under Photo credits & sources on `about.html`. They are used under https://www.pexels.com/license/. Original high-resolution files were resized and compressed for web delivery.

Attraction summaries were written for this guide using the Go Türkiye pages linked from each attraction detail. Visitor information avoids fixed prices and schedules so visitors can check current venue arrangements. Information sources were consulted on 7 December 2026.

## Limitations

- The contact form validates entries but does not send messages.
- Favourites are stored in the visitor’s browser and do not sync
  between devices.
- Visitor information links to official sources for current details.
- Lighthouse results cover automated checks. Further manual
  accessibility testing would be useful.

  ## Testing

I Checked the following 
| Search | Searching Galata displays the matching attraction |
| Filters | Search and category work together |
| Favourites | Places can be saved, removed and retained after refresh |
| Contact | Invalid entries show errors; valid entries show confirmation |
| Responsive layout | Content adjusts to mobile and desktop widths |

## Upload to GitHub
 https://github.com/hola9757/istanbul-guided-tour

## Deploy on Render

Render documentation: https://render.com/docs/static-sites 
6. Open the resulting HTTPS address. Test all six pages, images, favourites, search, details and the form again.

If you upload this whole folder as a subfolder inside the repository, set Root Directory to that subfolder and keep Publish Directory as `.`. No SPA rewrite is needed because the navigation links point to actual HTML pages.


## Presentation plan (target 9 minutes)
speaking notes , video presentation and powerpoint slides. 
. Prepare saved places and browser windows before recording. Check audio and the final duration before submission.
