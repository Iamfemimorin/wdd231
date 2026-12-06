
const menuButton = document.querySelector(".menu-button");
const primaryNav = document.querySelector("#primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const DATA_URL = "./data/threats.json";
const SAVED_KEY = "cybersafe-saved-threats";
const HABITS_KEY = "cybersafe-completed-habits";

function getSavedThreats() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
  } catch {
    return [];
  }
}

function setSavedThreats(ids) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

function threatCard(threat, featured = false) {
  const saved = getSavedThreats().includes(threat.id);
  return `
    <article class="${featured ? "featured-card" : "threat-card"}">
      <div class="card-top">
        <span class="threat-icon" aria-hidden="true">${threat.icon}</span>
        <span class="risk-pill ${threat.risk === "Medium" ? "medium" : ""}">${threat.risk} risk</span>
      </div>
      <h${featured ? "3" : "2"}>${threat.name}</h${featured ? "3" : "2"}>
      <p><strong>${threat.category}</strong></p>
      <p class="${featured ? "" : "card-summary"}">${threat.description}</p>
      <div class="card-actions">
        <button class="small-button" type="button" data-details="${threat.id}">View details</button>
        <button class="small-button save-button" type="button" data-save="${threat.id}" aria-pressed="${saved}">${saved ? "Saved ✓" : "Save topic"}</button>
      </div>
    </article>`;
}

async function loadThreatData() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`The topic data could not be loaded (HTTP ${response.status}).`);
    }
    const threats = await response.json();

    const featuredGrid = document.querySelector("#featured-threats");
    if (featuredGrid) {
      featuredGrid.innerHTML = threats.slice(0, 3).map((item) => threatCard(item, true)).join("");
      document.querySelector("#home-data-status").textContent = `Showing ${Math.min(3, threats.length)} featured topics from the CyberSafe topic library.`;
    }

    const threatGrid = document.querySelector("#threat-grid");
    if (threatGrid) {
      renderThreats(threats);
      const searchInput = document.querySelector("#threat-search");
      const riskFilter = document.querySelector("#risk-filter");
      const updateResults = () => renderThreats(threats, searchInput.value, riskFilter.value);
      searchInput.addEventListener("input", updateResults);
      riskFilter.addEventListener("change", updateResults);
      threatGrid.addEventListener("click", (event) => {
        const detailsButton = event.target.closest("[data-details]");
        const saveButton = event.target.closest("[data-save]");
        if (detailsButton) showThreatDetails(threats.find((item) => item.id === Number(detailsButton.dataset.details)));
        if (saveButton) toggleSaved(Number(saveButton.dataset.save), threats);
      });
      document.querySelector("#result-count").textContent = `${threats.length} topics available`;
    }

    if (featuredGrid) {
      featuredGrid.addEventListener("click", (event) => {
        const detailsButton = event.target.closest("[data-details]");
        const saveButton = event.target.closest("[data-save]");
        if (detailsButton) showThreatDetails(threats.find((item) => item.id === Number(detailsButton.dataset.details)));
        if (saveButton) toggleSaved(Number(saveButton.dataset.save), threats);
      });
    }
  } catch (error) {
    const message = "Cybersecurity topics are temporarily unavailable. Please refresh the page or try again later.";
    const grid = document.querySelector("#threat-grid, #featured-threats");
    if (grid) grid.innerHTML = `<p class="status-message">${message}</p>`;
    const status = document.querySelector("#threat-status, #home-data-status");
    if (status) status.textContent = error.message;
    console.error("CyberSafe data request failed:", error);
  }
}

function renderThreats(threats, query = "", risk = "all") {
  const grid = document.querySelector("#threat-grid");
  if (!grid) return;
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = threats.filter((item) => {
    const matchesSearch = [item.name, item.category, item.description, item.warningSigns, item.protection]
      .some((value) => value.toLowerCase().includes(normalizedQuery));
    const matchesRisk = risk === "all" || item.risk === risk;
    return matchesSearch && matchesRisk;
  });
  grid.innerHTML = filtered.length
    ? filtered.map((item) => threatCard(item)).join("")
    : "<p>No topics match your search. Try a different word or risk level.</p>";
  document.querySelector("#result-count").textContent = `${filtered.length} of ${threats.length} topics shown`;
}

function toggleSaved(id, threats) {
  const saved = getSavedThreats();
  const updated = saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id];
  setSavedThreats(updated);
  const threatGrid = document.querySelector("#threat-grid");
  if (threatGrid) renderThreats(threats, document.querySelector("#threat-search").value, document.querySelector("#risk-filter").value);
  const featuredGrid = document.querySelector("#featured-threats");
  if (featuredGrid) featuredGrid.innerHTML = threats.slice(0, 3).map((item) => threatCard(item, true)).join("");
}

function showThreatDetails(threat) {
  if (!threat) return;
  const dialog = document.querySelector("#threat-dialog");
  const content = document.querySelector("#dialog-content");
  if (!dialog || !content) return;
  content.innerHTML = `
    <div class="dialog-meta"><span class="threat-icon" aria-hidden="true">${threat.icon}</span><span class="risk-pill ${threat.risk === "Medium" ? "medium" : ""}">${threat.risk} risk</span></div>
    <h2 id="dialog-title">${threat.name}</h2>
    <p><strong>Category:</strong> ${threat.category}</p>
    <p>${threat.description}</p>
    <h3>Warning signs</h3><p>${threat.warningSigns}</p>
    <h3>How to protect yourself</h3><p>${threat.protection}</p>`;
  dialog.showModal();
}

const dialog = document.querySelector("#threat-dialog");
const closeDialog = document.querySelector(".dialog-close");
if (closeDialog && dialog) closeDialog.addEventListener("click", () => dialog.close());
if (dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function initializeHabits() {
  const habitInputs = document.querySelectorAll("[data-habit]");
  if (!habitInputs.length) return;
  let completed = [];
  try {
    completed = JSON.parse(localStorage.getItem(HABITS_KEY)) || [];
  } catch {
    completed = [];
  }
  const updateProgress = () => {
    const checked = [...habitInputs].filter((input) => input.checked).map((input) => input.dataset.habit);
    localStorage.setItem(HABITS_KEY, JSON.stringify(checked));
    document.querySelector("#habit-progress").textContent = `${checked.length} of ${habitInputs.length} habits completed`;
  };
  habitInputs.forEach((input) => {
    input.checked = completed.includes(input.dataset.habit);
    input.addEventListener("change", updateProgress);
  });
  updateProgress();
}

loadThreatData();
initializeHabits();
