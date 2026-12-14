(() => {
  const ds = [...document.querySelectorAll("nav details.grp")];
  ds.forEach((d) => d.addEventListener("toggle", () => { if (d.open) ds.forEach((o) => o !== d && (o.open = false)); }));
  document.addEventListener("click", (e) => { if (!e.target.closest("nav details.grp")) ds.forEach((d) => (d.open = false)); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") ds.forEach((d) => (d.open = false)); });
})();
(() => {
  const reveal = (hash) => {
    let el = null;
    try { el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch (e) {}
    if (!el) return;
    let shut = false;
    for (let d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) { if (!d.open) { d.open = true; shut = true; } }
    if (shut) el.scrollIntoView();
  };
  addEventListener("hashchange", () => reveal(location.hash));
  addEventListener("DOMContentLoaded", () => reveal(location.hash));
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a) reveal(a.getAttribute("href")); });
})();
