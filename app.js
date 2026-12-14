"use strict";

const heightSelect = document.querySelector("#height");
const taskSelect = document.querySelector("#task");
const plotSelect = document.querySelector("#plot");
const video = document.querySelector("#video");
const status = document.querySelector("#status");
const error = document.querySelector("#error");
const videoError = document.querySelector("#video-error");
const plots = document.querySelector("#plots");
const plotNames = {
  kinematics: "Joint angles & velocities",
  kinetics: "Ground-reaction forces",
  muscle_activity: "Muscle activity",
};

let catalog;
let currentRun;

function render() {
  const run = catalog.find(
    (entry) =>
      entry.height === Number(heightSelect.value) &&
      entry.task === taskSelect.value,
  );
  if (!run) {
    throw new Error("This model and task combination is unavailable.");
  }

  const taskName = taskSelect.selectedOptions[0].textContent;
  const title = `${run.height} cm / ${taskName}`;
  if (run.id !== currentRun) {
    videoError.hidden = true;
    video.src = run.video;
    video.load();
    currentRun = run.id;
  }
  document.querySelector("#run-title").textContent = title;
  document.querySelector("#run-details").textContent =
    `${run.mass} kg model / D02 reference / Seed 0`;
  video.setAttribute("aria-label", `${title}: saved policy rollout`);

  const selectedPlots =
    plotSelect.value === "all" ? Object.keys(plotNames) : [plotSelect.value];
  plots.replaceChildren();
  for (const key of selectedPlots) {
    const figure = document.createElement("figure");
    const caption = document.createElement("figcaption");
    caption.textContent = plotNames[key];
    const link = document.createElement("a");
    link.href = run.plots[key];
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `Open ${plotNames[key]} plot in a new tab`);
    const image = document.createElement("img");
    image.alt = `${title}: ${plotNames[key]}, measured versus synthetic`;
    image.src = run.plots[key];
    const imageError = document.createElement("p");
    imageError.className = "error";
    imageError.setAttribute("role", "alert");
    imageError.hidden = true;
    image.addEventListener("error", () => {
      imageError.textContent = `Unable to load ${plotNames[key]}. Try reloading the page.`;
      imageError.hidden = false;
    });
    link.append(image);
    figure.append(caption, link, imageError);
    plots.append(figure);
  }
  status.textContent = `Showing ${title.toLowerCase()} / ${plotSelect.selectedOptions[0].textContent}.`;
  error.hidden = true;
  document.querySelector("#results").hidden = false;
}

function showError(cause) {
  console.error("Demo failed:", cause);
  error.textContent = `Unable to load the demo: ${cause.message}`;
  error.hidden = false;
  status.textContent = "Demo unavailable.";
  document.querySelector("#results").hidden = true;
}

video.addEventListener("error", () => {
  videoError.textContent =
    "Unable to play this video. Check your connection and browser MP4 support, then reload.";
  videoError.hidden = false;
});

for (const select of [heightSelect, taskSelect, plotSelect]) {
  select.addEventListener("change", () => {
    try {
      render();
    } catch (cause) {
      showError(cause);
    }
  });
}
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
});

async function initialize() {
  try {
    const response = await fetch("media/catalog.json");
    if (!response.ok) {
      throw new Error(`Media catalog returned HTTP ${response.status}. Run the demo exporter before serving this folder.`);
    }
    catalog = await response.json();
    render();
    for (const select of [heightSelect, taskSelect, plotSelect]) {
      select.disabled = false;
    }
  } catch (cause) {
    showError(cause);
  }
}

initialize();
