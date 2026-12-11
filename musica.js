"use strict";

// La pista local conserva su posición al silenciarla o pausarla.
const gameMusic = document.querySelector("#game-music");
const musicButton = document.querySelector(".sound");
const musicLabel = document.querySelector("#sound-label");
const muteButton = document.querySelector(".mute");

// Al iniciar la música en otra pestaña del juego, la anterior se pausa.
const musicChannel = typeof BroadcastChannel === "function"
  ? new BroadcastChannel("un-mundo-contigo-musica")
  : null;

musicChannel?.addEventListener("message", (event) => {
  if (event.data === "playing") gameMusic.pause();
});
window.addEventListener("pagehide", () => gameMusic.pause());

function updateMusicLabel() {
  musicLabel.textContent = gameMusic.paused ? "Activar música" : "Pausar música";
}

function reportMusicError() {
  musicLabel.textContent = "Audio no disponible";
}

musicButton.addEventListener("click", async () => {
  if (!gameMusic.paused) {
    gameMusic.pause();
    return;
  }
  try {
    await gameMusic.play();
  } catch {
    reportMusicError();
  }
});

muteButton.addEventListener("click", () => {
  gameMusic.muted = !gameMusic.muted;
});

gameMusic.addEventListener("play", () => {
  updateMusicLabel();
  musicChannel?.postMessage("playing");
});
gameMusic.addEventListener("pause", updateMusicLabel);
gameMusic.addEventListener("error", reportMusicError);
gameMusic.addEventListener("volumechange", () => {
  muteButton.setAttribute("aria-pressed", String(gameMusic.muted));
});
