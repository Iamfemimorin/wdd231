// Open external reference links in a new tab safely.
document.querySelectorAll('a[href^="https://"], a[href^="http://"]').forEach((link) => {
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
