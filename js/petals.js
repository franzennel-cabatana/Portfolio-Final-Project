// Independent fall and flutter cycles keep the petals from moving in lockstep.
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const layer = document.createElement("div");
  layer.className = "petals";
  layer.setAttribute("aria-hidden", "true");

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "petal-toggle";
  toggle.innerHTML = `
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path class="pause" d="M6 5h4v14H6zM14 5h4v14h-4z"/>
      <path class="play" d="M7 4v16l13-8z"/>
    </svg>`;
  document.body.append(layer, toggle);

  // Leave more space around the portrait and the text on the left.
  const lanes = [3, 55, 94, 16, 73, 41, 87, 6, 64, 80, 98, 50, 23, 32, 60, 11, 68, 90];
  for (const [index, position] of lanes.entries()) {
    const petal = document.createElement("i");
    const duration = 14 + Math.random() * 11;
    const phase = (index * 0.618 + 0.25) % 1;
    petal.style.left = position + "%";
    petal.style.width = 12 + Math.random() * 14 + "px";
    petal.style.animationDuration = duration + "s";
    petal.style.animationDelay = -duration * phase + "s";
    petal.style.setProperty("--flutter", 4 + Math.random() * 5 + "s");
    petal.style.setProperty("--offset", -Math.random() * 9 + "s");
    layer.append(petal);
  }

  let paused = false;
  try {
    paused = localStorage.getItem("petals-paused") === "true";
  } catch { /* Storage may be disabled. */ }

  function update() {
    layer.hidden = toggle.hidden = reduced.matches;
    layer.classList.toggle("paused", paused);
    const label = paused ? "Resume falling petals" : "Pause falling petals";
    toggle.title = label;
    toggle.setAttribute("aria-label", label);
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    update();
    try {
      localStorage.setItem("petals-paused", String(paused));
    } catch { /* The control still works for this visit. */ }
  });
  reduced.addEventListener("change", update);
  update();
})();
