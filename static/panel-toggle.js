function setupPostPreviews() {
  const panels = document.querySelectorAll(".post_preview");

  function update(panel) {
    const isTall = panel.scrollHeight > 500;

    panel.classList.toggle("has-bottom-gradient", isTall);
    panel.parentElement
      .querySelector("[data-toggle-panel]")
      ?.classList.toggle("post_preview_button", isTall);
  }

  const observer = new ResizeObserver(entries => {
    entries.forEach(({ target }) => update(target));
  });

  panels.forEach(panel => {
    observer.observe(panel);
    update(panel);

    // Recheck when images inside the preview finish loading.
    panel.addEventListener("load", () => update(panel), true);
  });

  document.fonts?.ready.then(() => panels.forEach(update));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupPostPreviews);
} else {
  setupPostPreviews();
}


document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-toggle-panel]");
  if (!button) return;

  const panel = button.parentElement.querySelector(".post_preview");

  if (!panel) return;
  const expanding = panel.style.maxHeight !== "none";
  panel.style.maxHeight = expanding ? "none" : "500px";
  panel.style.maskImage = expanding ? "none" : "linear-gradient(180deg, #000 60%, transparent)";
  button.textContent = expanding ? "[-]" : "[+]";
});
