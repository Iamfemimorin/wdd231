const output = document.querySelector("#submitted-data");
const params = new URLSearchParams(window.location.search);
const fields = [
  ["Name", "name"],
  ["Email address", "email"],
  ["Topic", "topic"],
  ["Message", "message"]
];
const entries = fields.map(([label, key]) => ({ label, value: params.get(key)?.trim() || "Not provided" }));
output.replaceChildren(...entries.flatMap(({ label, value }) => {
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = label;
  description.textContent = value;
  return [term, description];
}));
document.querySelectorAll("[data-year]").forEach((element) => element.textContent = new Date().getFullYear());
