import { discoverItems } from "../data/discover.mjs";

const menuButton = document.querySelector("#menu-button");
const primaryNav = document.querySelector("#primary-nav");
const discoverGrid = document.querySelector("#discover-grid");
const visitMessage = document.querySelector("#visit-message");

function setupNavigation() {
  if (!menuButton || !primaryNav) return;

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute(
      "aria-label",
      expanded ? "Open navigation menu" : "Close navigation menu"
    );
    primaryNav.classList.toggle("open", !expanded);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 700) {
      primaryNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "discover-card";

  const title = document.createElement("h2");
  title.textContent = item.name;

  const figure = document.createElement("figure");
  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt;
  image.width = 300;
  image.height = 200;
  image.loading = "lazy";
  image.decoding = "async";
  figure.appendChild(image);

  const address = document.createElement("address");
  address.textContent = item.address;

  const description = document.createElement("p");
  description.textContent = item.description;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Learn More";
  button.addEventListener("click", () => {
    window.open(item.learnMore, "_blank", "noopener,noreferrer");
  });

  card.append(title, figure, address, description, button);
  return card;
}

function renderCards() {
  discoverGrid.replaceChildren(...discoverItems.map(createCard));
}

function setVisitMessage() {
  const storageKey = "abuja-chamber-last-visit";
  const now = Date.now();
  const previousVisit = Number(localStorage.getItem(storageKey));

  if (!previousVisit) {
    visitMessage.textContent =
      "Welcome! Let us know if you have any questions.";
  } else {
    const millisecondsPerDay = 24 * 60 * 60 * 1000;
    const elapsed = now - previousVisit;

    if (elapsed < millisecondsPerDay) {
      visitMessage.textContent = "Back so soon! Awesome!";
    } else {
      const days = Math.floor(elapsed / millisecondsPerDay);
      const unit = days === 1 ? "day" : "days";
      visitMessage.textContent = `You last visited ${days} ${unit} ago.`;
    }
  }

  localStorage.setItem(storageKey, String(now));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;

setupNavigation();
setVisitMessage();
renderCards();
