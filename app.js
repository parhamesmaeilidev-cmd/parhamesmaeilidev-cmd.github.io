const views = document.querySelectorAll('[data-view]');
const screenImage = document.querySelector('#screen');
views.forEach(btn => btn.onclick = () => {
 views.forEach(el => el.setAttribute('aria-pressed', el === btn));
 screenImage.src = `panel${btn.dataset.view}.png`;
 screenImage.alt = 'SalesPilot ' + btn.textContent;
});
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
    () => (document.querySelector("#salespilot").open = true),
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
