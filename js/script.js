// Attraction content shared across the six pages.
const places = [
  {
    id: "hagia-sophia",
    name: "Hagia Sophia",
    category: "Landmark",
    area: "Sultanahmet",
    alt: "Hagia Sophia and its minarets beneath a blue sky",
    description:
      "A monumental dome, centuries of history and one of Istanbul’s defining landmarks.",
    detail:
      "Look for the monumental dome and the layers of Byzantine and Ottoman architectural detail. Hagia Sophia is an active mosque as well as a major heritage destination.",
    tip: "Check the current visitor entrance, ticket arrangements and access rules before travelling. Dress respectfully and follow signs for visitors.",
    source: "https://goturkiye.com/istanbul/hagia-sophia",
  },
  {
    id: "blue-mosque",
    name: "Blue Mosque",
    category: "Culture",
    area: "Sultanahmet",
    alt: "The domes and minarets of the Blue Mosque in Istanbul",
    description:
      "Discover the sweeping domes and celebrated blue tilework of Sultan Ahmed Mosque.",
    detail:
      "Known as the Blue Mosque, Sultan Ahmed Mosque is distinguished by six minarets and its İznik tile decoration. Its courtyard and interior make it a memorable introduction to Ottoman architecture.",
    tip: "This is a working mosque. Plan around worship, wear appropriate clothing and follow instructions about footwear and photography.",
    source: "https://goturkiye.com/istanbul/blue-mosque",
  },
  {
    id: "topkapi-palace",
    name: "Topkapı Palace",
    category: "Museum",
    area: "Sultanahmet",
    alt: "Visitors at the historic entrance to Topkapı Palace",
    description:
      "Explore the courtyards, collections and architecture of the former Ottoman palace.",
    detail:
      "Topkapı Palace served as a residence and seat of power for Ottoman sultans. Today its museum collections and sequence of courtyards offer a glimpse into imperial life.",
    tip: "Allow time for the grounds and collections. Check official tickets, opening days and which sections are included before your visit.",
    source: "https://goturkiye.com/istanbul/topkapi-palace",
  },
  {
    id: "grand-bazaar",
    name: "Grand Bazaar",
    category: "Shopping",
    area: "Beyazıt",
    alt: "Shoppers beneath the decorated arches of Istanbul’s Grand Bazaar",
    description:
      "Wander covered lanes filled with ceramics, textiles, lamps and everyday market life.",
    detail:
      "The Grand Bazaar is a historic covered market with a maze of lanes and a long trading tradition. Browse ceramics, textiles and other crafts while taking in its vaulted architecture.",
    tip: "Keep a note of your entrance, take your time comparing shops and agree a price before purchasing. Check opening arrangements for your planned day.",
    source: "https://goturkiye.com/istanbul/grand-bazaar",
  },
  {
    id: "gulhane-park",
    name: "Gülhane Park",
    category: "Park",
    area: "Sultanahmet",
    alt: "A sunny tree-lined walking path through Gülhane Park",
    description:
      "Slow down among shaded paths and gardens beside the historic palace grounds.",
    detail:
      "Once part of the outer gardens of Topkapı Palace, Gülhane is now a public park. Its paths and seasonal planting offer a green pause between the sights of the old city.",
    tip: "Combine a walk with nearby Sultanahmet sights. Comfortable shoes are useful for exploring the park and surrounding streets.",
    source: "https://goturkiye.com/istanbul/gulhane-park",
  },
  {
    id: "galata-tower",
    name: "Galata Tower",
    category: "Landmark",
    area: "Galata",
    alt: "Galata Tower rising above Istanbul’s surrounding buildings",
    description:
      "Discover a landmark tower and the lively streets around the Galata neighbourhood.",
    detail:
      "Galata Tower is a prominent feature of the skyline and is known for its panoramic outlook. The surrounding neighbourhood is also a good place to explore on foot.",
    tip: "Check current admission and accessibility information before booking. Streets around the tower are sloping and can be busy.",
    source: "https://goturkiye.com/istanbul/galata-tower",
  },
];

// A Set keeps each saved attraction unique. Storage is shared by the six pages.
const storageKey = "istanbul-guided-tour-favourites";
const knownIds = new Set(places.map((place) => place.id));
let storageAvailable = true;
let savedIds = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(stored)) {
    savedIds = new Set(stored.filter((id) => knownIds.has(id)));
  }
} catch (error) {
  storageAvailable = false;
}
const status = document.querySelector("#site-status");
function announce(message) {
  status.textContent = message;
}
function persistSavedPlaces() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...savedIds]));
  } catch (error) {
    storageAvailable = false;
    announce(
      "Your list works on this page, but browser storage is unavailable.",
    );
  }
}
function updateSavedControls() {
  document.querySelectorAll(".saved-count").forEach((counter) => {
    counter.textContent = savedIds.size;
  });
  document.querySelectorAll("[data-save]").forEach((button) => {
    const place = places.find((item) => item.id === button.dataset.save);
    const saved = savedIds.has(place.id);
    button.setAttribute("aria-pressed", String(saved));
    button.setAttribute(
      "aria-label",
      saved
        ? `Saved ${place.name}. Remove from favourites`
        : `Save ${place.name} to favourites`,
    );
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = saved ? " ♥" : " ♡";
    button.replaceChildren(
      document.createTextNode(saved ? "Saved" : "Save"),
      icon,
    );
  });
  const notice = document.querySelector("#storage-notice");
  if (notice) {
    notice.hidden = storageAvailable;
    notice.textContent =
      "Browser storage is unavailable. Your changes can only be kept while this page remains open.";
  }
}
function renderFavourites() {
  const list = document.querySelector("#favourites-list");
  if (!list) return;
  list.replaceChildren();
  document.querySelector("#favourites-total").textContent = savedIds.size;
  document.querySelector("#favourites-empty").hidden = savedIds.size > 0;
  const template = document.querySelector("#saved-place-template");
  places
    .filter((place) => savedIds.has(place.id))
    .forEach((place) => {
      const fragment = template.content.cloneNode(true);
      const image = fragment.querySelector("img");
      image.src = `media/images/${place.id}.jpg`;
      image.alt = place.alt;
      fragment.querySelector(".card-meta").textContent =
        `${place.category} · ${place.area}`;
      fragment.querySelector("h3").textContent = place.name;
      fragment.querySelector(".saved-description").textContent =
        place.description;
      fragment.querySelector("[data-details]").dataset.details = place.id;
      const remove = fragment.querySelector("[data-remove]");
      remove.dataset.remove = place.id;
      remove.setAttribute("aria-label", `Remove ${place.name} from favourites`);
      list.append(fragment);
    });
}
// Filter existing HTML cards through DOM properties. Search and category combine.
const searchInput = document.querySelector("#attraction-search");
const categorySelect = document.querySelector("#category-filter");
function normalise(text) {
  return text
    .toLocaleLowerCase("en")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}
function filterAttractions() {
  const query = normalise(searchInput.value.trim());
  const category = categorySelect.value;
  let count = 0;
  document.querySelectorAll("#attraction-list .place-card").forEach((card) => {
    const visible =
      normalise(card.dataset.search).includes(query) &&
      (category === "all" || category === card.dataset.category);
    card.hidden = !visible;
    if (visible) count += 1;
  });
  document.querySelector("#results-count").textContent =
    `${count} ${count === 1 ? "attraction" : "attractions"} to explore`;
  document.querySelector("#no-results").hidden = count !== 0;
}
if (searchInput) {
  searchInput.addEventListener("input", filterAttractions);
  categorySelect.addEventListener("change", filterAttractions);
  document.querySelector("#reset-filters").addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "all";
    filterAttractions();
    searchInput.focus();
  });
}
// Native dialog provides modal focus containment and Escape-key dismissal.
const dialog = document.querySelector("#place-dialog");
let detailTrigger = null;
function openDetails(id, trigger) {
  const place = places.find((item) => item.id === id);
  if (!place) return;
  detailTrigger = trigger;
  const image = document.querySelector("#dialog-image");
  image.src = `media/images/${place.id}.jpg`;
  image.alt = place.alt;
  document.querySelector("#dialog-meta").textContent =
    `${place.category} · ${place.area}`;
  document.querySelector("#dialog-title").textContent = place.name;
  document.querySelector("#dialog-description").textContent = place.detail;
  document.querySelector("#dialog-tip").textContent = place.tip;
  document.querySelector("#dialog-source").href = place.source;
  dialog.showModal();
  document.body.classList.add("dialog-open");
}
dialog
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (detailTrigger && detailTrigger.isConnected) detailTrigger.focus();
});
// Delegation handles buttons inserted later on the My Places page as well.
document.addEventListener("click", (event) => {
  const details = event.target.closest("[data-details]");
  if (details) openDetails(details.dataset.details, details);
  const save = event.target.closest("[data-save]");
  if (save) {
    const id = save.dataset.save;
    const place = places.find((item) => item.id === id);
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    persistSavedPlaces();
    updateSavedControls();
    announce(
      `${place.name} ${savedIds.has(id) ? "saved" : "removed"}. ${savedIds.size} saved places.`,
    );
  }
  const remove = event.target.closest("[data-remove]");
  if (remove) {
    const oldButtons = [...document.querySelectorAll("[data-remove]")];
    const oldIndex = oldButtons.indexOf(remove);
    const place = places.find((item) => item.id === remove.dataset.remove);
    savedIds.delete(place.id);
    persistSavedPlaces();
    updateSavedControls();
    renderFavourites();
    const remaining = [...document.querySelectorAll("[data-remove]")];
    const nextFocus =
      remaining[Math.min(oldIndex, remaining.length - 1)] ||
      document.querySelector("#favourites-empty a");
    nextFocus.focus();
    announce(`${place.name} removed. ${savedIds.size} saved places.`);
  }
});
window.addEventListener("storage", (event) => {
  if (event.key !== storageKey && event.key !== null) return;
  try {
    const stored = JSON.parse(event.newValue || "[]");
    savedIds = new Set(
      Array.isArray(stored) ? stored.filter((id) => knownIds.has(id)) : [],
    );
    updateSavedControls();
    renderFavourites();
  } catch (error) {
    announce("Your saved list could not be refreshed from another tab.");
  }
});
// The mobile menu stays visible without JavaScript. Enhancement starts here.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
const wideScreen = window.matchMedia("(min-width: 900px)");
function updateMenuLayout() {
  menuButton.hidden = wideScreen.matches;
  navigation.hidden = !wideScreen.matches;
  menuButton.setAttribute("aria-expanded", String(wideScreen.matches));
}
updateMenuLayout();
wideScreen.addEventListener("change", updateMenuLayout);
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  navigation.hidden = expanded;
});
navigation.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !wideScreen.matches) {
    navigation.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }
});
document.querySelectorAll(".accordion-toggle").forEach((button) => {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  button.setAttribute("aria-expanded", "false");
  button.querySelector("span").textContent = "+";
  panel.hidden = true;
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.querySelector("span").textContent = expanded ? "+" : "−";
    panel.hidden = expanded;
  });
});
// Validate in the browser. No network submission or collection of form data.
const form = document.querySelector("#contact-form");
if (form) {
  const fields = ["name", "email", "subject", "message"];
  const summary = document.querySelector("#form-errors");
  const success = document.querySelector("#form-success");
  function validateField(id) {
    const input = form.elements[id];
    const value = input.value.trim();
    if (!value) return `Enter your ${id}.`;
    if (id === "email" && input.validity.typeMismatch)
      return "Enter a valid email address, for example name@example.com.";
    if (id === "message" && value.length < 10)
      return "Write a message of at least 10 characters.";
    if (input.maxLength > 0 && value.length > input.maxLength)
      return `Keep your ${id} within ${input.maxLength} characters.`;
    return "";
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    summary.replaceChildren();
    success.hidden = true;
    const errors = [];
    fields.forEach((id) => {
      const message = validateField(id);
      const input = form.elements[id];
      input.setAttribute("aria-invalid", String(Boolean(message)));
      document.getElementById(`${id}-error`).textContent = message;
      if (message) errors.push({ id, message });
    });
    summary.hidden = errors.length === 0;
    if (errors.length) {
      const heading = document.createElement("p");
      heading.textContent = "Please check your enquiry.";
      const list = document.createElement("ul");
      errors.forEach((error) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${error.id}`;
        link.textContent = error.message;
        link.addEventListener("click", () => form.elements[error.id].focus());
        item.append(link);
        list.append(item);
      });
      summary.append(heading, list);
      summary.focus();
      return;
    }
    success.textContent =
      "Your enquiry passes the checks. This demonstration has not sent or stored your message.";
    success.hidden = false;
    success.focus();
  });
  form.addEventListener("input", () => {
    success.hidden = true;
  });
}
updateSavedControls();
renderFavourites();
if (searchInput) {
  const requestedPlace = new URLSearchParams(window.location.search).get(
    "place",
  );
  if (requestedPlace) {
    const trigger = document.querySelector(
      `[data-details="${CSS.escape(requestedPlace)}"]`,
    );
    if (trigger) openDetails(requestedPlace, trigger);
  }
}
