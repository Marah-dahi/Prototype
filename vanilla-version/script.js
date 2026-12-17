// script.js – the page content is written in the HTML files.
// This file adds behaviour only: the pop-up card, the filter buttons (films.html) and missing images.
// Extra film details for the pop-up come from data/filmmaker-data.js. If that file is missing,
// the pop-up still opens using the text already on the card.
const films = typeof filmmakerData !== "undefined" ? filmmakerData.films : [];
const $ = (id) => document.getElementById(id);
const cards = [...document.querySelectorAll(".film")];

// ---------- Home page: show 3 random films each time the page loads ----------
const randomGrid = $("grid");
if (randomGrid && randomGrid.dataset.random) {
  const howMany = Number(randomGrid.dataset.random);
  const mixed = [...cards];
  for (let i = mixed.length - 1; i > 0; i--) {           // Fisher-Yates shuffle
    const j = Math.floor(Math.random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  mixed.forEach((card, i) => {
    card.hidden = i >= howMany;                          // only the first 3 stay visible
    randomGrid.append(card);                             // re-order the cards in the page
  });
}

let shown = cards.filter((card) => !card.hidden);   // cards currently visible
let current = 0;                                    // card open in the pop-up

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ---------- Missing images: remove the broken image so the coloured placeholder shows ----------
function handleImage(img) {
  const remove = () => {
    const parent = img.parentElement;
    img.remove();
    if (parent && parent.id === "portrait") parent.append("Portrait to be added");
  };
  if (img.complete && img.naturalWidth === 0) remove();   // already failed
  else img.addEventListener("error", remove);             // may fail later
}
document.querySelectorAll("img").forEach(handleImage);

// ---------- Filter buttons (films.html): press one to filter, press it again to clear ----------
const filterButtons = [...document.querySelectorAll(".filter")];
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const turnOff = button.getAttribute("aria-pressed") === "true";
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
    if (!turnOff) button.setAttribute("aria-pressed", "true");
    cards.forEach((card) => { card.hidden = !turnOff && card.dataset.form !== button.dataset.view; });
    shown = cards.filter((card) => !card.hidden);
    $("count").textContent = "Showing " + shown.length + " of " + cards.length + " films";
  });
});

// ---------- Pop-up card ----------
function openFilm(index) {
  current = (index + shown.length) % shown.length;          // wraps around at both ends
  const card = shown[current];
  const film = films.find((f) => f.id === card.dataset.id);
  if (film) {
    const mins = film.runtimeSeconds ? Math.round(film.runtimeSeconds / 60) + " min" : "Runtime not listed";
    $("dialog-title").textContent = film.title;
    $("dialog-meta").textContent = film.year + " · " + film.form + " · " + mins;
    $("dialog-synopsis").textContent = film.synopsis;
    $("dialog-themes").replaceChildren(...film.themes.map((t) => el("span", "chip", t)));
    $("dialog-awards").textContent = film.honours.length ? film.honours.join(" · ") : "None listed";
  } else {   // fallback: use what is written on the card
    $("dialog-title").textContent = card.querySelector("h3").textContent;
    $("dialog-meta").textContent = card.querySelector(".film__meta").textContent + " · " + card.dataset.form;
    $("dialog-synopsis").textContent = card.querySelector(".film__text").textContent;
    $("dialog-themes").replaceChildren();
    $("dialog-awards").textContent = "Details unavailable";
  }
  const poster = card.querySelector(".poster").cloneNode(true);
  poster.querySelectorAll("img").forEach(handleImage);
  $("dialog-poster").replaceChildren(poster);
  if (!$("dialog").open) $("dialog").showModal();
}
cards.forEach((card) => card.addEventListener("click", () => openFilm(shown.indexOf(card))));
$("prev").addEventListener("click", () => openFilm(current - 1));
$("next").addEventListener("click", () => openFilm(current + 1));
$("close").addEventListener("click", () => $("dialog").close());
$("dialog").addEventListener("click", (e) => { if (e.target === $("dialog")) $("dialog").close(); });
