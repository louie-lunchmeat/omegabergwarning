(() => {
  const items = [...document.querySelectorAll("#recs .rec")];
  const chips = [...document.querySelectorAll(".chip")];
  const prod = document.getElementById("prod"), who = document.getElementById("who"), q = document.getElementById("q"), shown = document.getElementById("shown");
  let type = "", grp = "";
  const apply = () => {
    const s = q.value.trim().toLowerCase();
    let n = 0;
    for (const li of items) {
      const ok = (!grp || li.dataset.group === grp) && (!type || (type === "__key" ? li.dataset.key : li.dataset.type === type)) &&
        (!prod.value || li.dataset.prod === prod.value) &&
        (!who.value || li.dataset.who === who.value) &&
        (!s || li.textContent.toLowerCase().includes(s));
      li.hidden = !ok; if (ok) n++;
    }
    shown.textContent = `Showing ${n} of ${items.length}`;
  };
  document.querySelectorAll(".bluf [data-group]").forEach((t) => t.addEventListener("click", () => {
    chips.forEach((x) => x.classList.toggle("on", x.dataset.type === "")); type = ""; who.value = ""; grp = t.dataset.group; apply();
    document.getElementById("recs").scrollIntoView({ behavior: "smooth" });
  }));
  chips.forEach((c) => c.addEventListener("click", () => { grp = ""; }));
  document.querySelectorAll(".stat[data-type], .stat[data-who]").forEach((t) => t.addEventListener("click", () => {
    chips.forEach((x) => x.classList.toggle("on", x.dataset.type === (t.dataset.type || "")));
    grp = ""; type = t.dataset.type || ""; who.value = t.dataset.who || ""; apply();
    document.getElementById("recs").scrollIntoView({ behavior: "smooth" });
  }));
  chips.forEach((c) => c.addEventListener("click", () => { chips.forEach((x) => x.classList.remove("on")); c.classList.add("on"); type = c.dataset.type; apply(); }));
  [prod, who].forEach((e) => e.addEventListener("change", apply));
  q.addEventListener("input", apply);
  const qs = new URLSearchParams(location.search);
  if (qs.get("type")) { type = qs.get("type"); chips.forEach((x) => x.classList.toggle("on", x.dataset.type === type)); }
  if (qs.get("group")) grp = qs.get("group");
  if (qs.get("who")) who.value = qs.get("who");
  apply();
})();
