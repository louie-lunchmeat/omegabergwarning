(() => {
const f = document.getElementById("rf"), msg = document.getElementById("msg"), shots = document.getElementById("shots");
const sync = () => f.querySelector(".betonly").style.display = f.topic.selectedIndex === 0 ? "" : "none";
f.topic.addEventListener("change", sync); sync();
const text = () => {
  const d = new FormData(f), g = (k) => (d.get(k) || "").toString().trim() || "-";
  const lines = [
    "Topic: " + g("topic"), "When: " + g("when"), "Amount: " + g("amount"), "Paid with: " + g("method"),
  ];
  if (f.topic.selectedIndex === 0) lines.push("Games (league, teams, time, bet, odds, bookmaker, result): " + g("games"));
  lines.push("", "What happened:", g("story"), "", "Use on the site: " + g("use"),
    "OK to pass on anonymously to a regulator or integrity body: " + (d.get("share") ? "yes" : "no"));
  return lines.join("\n");
};
// Same limits as the server, checked first so nothing large is uploaded for nothing.
const MB = 1024 * 1024;
f.addEventListener("submit", (e) => {
  const fs = [...shots.files], total = fs.reduce((n, x) => n + x.size, 0);
  const bad = fs.length > 6 ? "Up to 6 screenshots." : fs.some((x) => x.size > 8 * MB) ? "Each screenshot must be under 8 MB."
    : total > 15 * MB ? "Screenshots must be under 15 MB together." : "";
  if (bad) { e.preventDefault(); msg.textContent = bad; return; }
  msg.textContent = "Sending…";
});
document.getElementById("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(text()); msg.textContent = "Copied."; }
  catch { msg.textContent = "Couldn't copy. Select the text in the boxes and copy it by hand."; }
});
})();
