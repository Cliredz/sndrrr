const playButton = document.querySelector(".play-button");

function startMoonGarden() {
  document.body.classList.add("is-playing");
  playButton.disabled = true;

  window.setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 2100);
}

playButton.addEventListener("click", startMoonGarden);
