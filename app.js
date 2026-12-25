// The diagram follows PARKING_LAYOUT in the Python app. Blocks show example usage.
const plan = [
  null,
  [40, 30, "SUV"],
  [40, 30, "SUV"],
  [40, 32, "motorcycle"],
  [32, 0, ""],
];
const diagram = document.querySelector("#diagram");
function level(i) {
  const [cars, others] = plan[i];
  const y = 16 + (4 - i) * 64;
  const top = i === 4;
  const edge = top ? "#103499" : "#244bb9";
  const slab = top ? "#2456df" : "#deeaff";
  const line = top ? "#bcd3ff" : "#7098e7";
  let marks = "";
  // Two banks of spaces per section and a central aisle.
  const rows = others
    ? [cars / 2, cars / 2, others / 2, others / 2]
    : [cars / 2, cars / 2];
  rows.forEach((n, r) => {
    const width = 196 / n,
      h = top ? 48 : 25,
      dy = top ? [13, 99][r] : [9, 49, 86, 126][r];
    for (let c = 0; c < n; c++) {
      const dx = 12 + c * width;
      marks += `<path class="bay" d="M${dx} ${dy}h${width}v${h}h-${width}z" fill="none" stroke="${line}" stroke-width=".85"/>`;
      const seed = (c * 17 + r * 13 + i * 5) % 23;
      if (seed < 9) {
        const color =
          seed === 2
            ? "#ff9e4c"
            : top
              ? "#fbfdff"
              : seed < 4
                ? "#214dc7"
                : "#80a7fb";
        marks += `<rect x="${dx + 1.45}" y="${dy + 3.5}" width="${width - 2.9}" height="${h - 7}" rx="1.8" fill="${color}"/>`;
      }
    }
  });
  const aisle = top ? [80] : [41, 119];
  for (const a of aisle)
    marks += `<path d="M15 ${a}h182" stroke="${line}" stroke-width="1.5" stroke-dasharray="8 5"/><path d="M197 ${a - 5}l10 5-10 5Z" fill="${line}"/>`;
  if (top)
    marks += `<rect x="82" y="66" width="56" height="28" fill="${slab}"/><text x="110" y="88" text-anchor="middle" font-weight="bold" font-size="22" fill="white" font-family="monospace">P4</text>`;
  return `<g class="deck" data-level="${i}" style="--shift:${112 - y}px"><g transform="translate(214 ${y})">
    <path d="M-160 64 60 152v11l-220-88z" fill="${top ? "#153da5" : "#a9c6fb"}" stroke="${edge}"/>
    <path d="M60 152 220 88v11L60 163Z" fill="${top ? "#0e3088" : "#7da4ec"}" stroke="${edge}"/>
    <g transform="matrix(1 .4 -1 .4 0 0)"><rect width="220" height="160" stroke="${edge}" fill="${slab}" stroke-width="1.65"/>${marks}</g>
    <g stroke="#44619d" fill="none"><path d="M220 93h23"/><circle cx="220" cy="93" r="2" fill="#44619d"/></g><text x="249" y="97" fill="#304d8a" font-size="13" font-family="monospace">F${i}</text>
  </g></g>`;
}
diagram.innerHTML =
  `<path d="M54 80V280M434 104V309M214 16V218M274 168V377" stroke-dasharray="4 4" stroke="#6687c7" fill="none"/><path fill="#cfdef7" d="m214 230 220 88-160 64-220-88Z"/>` +
  [1, 2, 3, 4].map(level).join("");
const choices = document.querySelectorAll(".floors button");
const total = document.querySelector("#total");
choices.forEach((button, index) =>
  button.addEventListener("click", () => {
    choices.forEach((b) =>
      b.setAttribute("aria-pressed", String(b === button)),
    );
    diagram.querySelectorAll(".deck").forEach((group) => {
      const selected = Number(group.dataset.level) === index;
      group.classList.toggle("dim", index !== 0 && !selected);
      group.classList.toggle("active", selected);
    });
    if (!index) {
      total.textContent = "244 spaces";
      return;
    }
    const [cars, other, type] = plan[index];
    total.innerHTML = `${cars + other} spaces<span>${cars} cars${other ? ` / ${other} ${type}s` : " only"}</span>`;
  }),
);
function openLinkedProject() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.tagName === "DETAILS") target.open = true;
}
window.addEventListener("hashchange", openLinkedProject);
openLinkedProject();
document
  .querySelector(".fighead a")
  .addEventListener(
    "click",
    () => (document.querySelector("#parking").open = true),
  );
const copy = document.querySelector("#copy");
copy.addEventListener("click", async () => {
  const addr = document.querySelector(".email");
  try {
    await navigator.clipboard.writeText(addr.textContent);
    copy.textContent = "Copied!";
  } catch {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.selectAllChildren(addr);
    copy.textContent = "Email selected";
  }
  setTimeout(() => (copy.textContent = "Copy email"), 2400);
});
