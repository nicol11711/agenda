"use strict";

// Cada capítulo tiene su propio escenario, mensaje y recuerdo.
const scenes = [
  {
    label: "Una aventura para dos", title: "Un mundo", accent: "contigo",
    location: "Pradera del amanecer", image: "pradera.jpg", outfit: "viaje", gesture: "hello",
    message: "Nueve recuerdos y cuatro retos nos esperan. Al final, guardé algo para ti.", greeting: "¿Todo listo? Yo llevo el mapa."
  },
  {
    label: "Capítulo 01 · El encuentro", title: "Donde todo", accent: "floreció",
    location: "Valle de los cerezos", image: "jardin.png", outfit: "flores", gesture: "hands", memory: "El primer pétalo",
    message: "Me gusta pensar en las pequeñas casualidades que me llevaron hasta ti. Entre tantas personas, qué suerte haberte encontrado.", greeting: "Se te quedó un pétalo en el pelo. Te queda bien."
  },
  {
    label: "Capítulo 02 · El refugio", title: "Mi lugar", accent: "favorito",
    location: "Refugio del río", image: "refugio.png", outfit: "refugio", gesture: "hug", memory: "Una luz encendida",
    message: "Podemos pasar la tarde sin grandes planes. Con tu risa, una charla y un rato más a tu lado, ya tengo un día que quiero recordar.", greeting: "Dejé encendida la luz del porche. ¿Entramos?"
  },
  {
    label: "Capítulo 03 · La playa", title: "Aquí se para", accent: "el tiempo",
    location: "Playa de la marea rosa", image: "playa.jpg", outfit: "playa", gesture: "kiss", memory: "Una concha rosada",
    message: "El sol ya casi toca el agua. Quédate un ratito más conmigo. Quiero acordarme de cómo se ve el mundo desde aquí, a tu lado.",
    greeting: "Encontré dos conchas. ¿Cuál te gusta más?"
  },
  {
    label: "Capítulo 04 · El cine", title: "Se apagan", accent: "las luces",
    location: "Cine de las butacas rojas", image: "cine.jpg", outfit: "feria", gesture: "seat", memory: "Una entrada de cine",
    message: "Ya van a empezar los anuncios. Apoya la cabeza en mi hombro si quieres. Te guardé las palomitas dulces.",
    greeting: "Te guardé el asiento de al lado."
  },
  {
    game: "jump", location: "Muelle de las luciérnagas", image: "muelle.jpg", outfit: "luna"
  },
  {
    label: "Capítulo 05 · La feria", title: "Contigo", accent: "me atrevo",
    location: "Feria de medianoche", image: "feria.jpg", outfit: "feria", gesture: "highfive", memory: "Un boleto para dos",
    message: "Si la rueda se detiene allá arriba, prometo darte la mano. Aunque probablemente sea yo quien te pida que no me sueltes.",
    greeting: "¡La próxima vuelta la damos en primera fila!"
  },
  {
    game: "ice", location: "Heladería de medianoche", image: "heladeria.jpg", outfit: "feria"
  },
  {
    label: "Capítulo 06 · El museo", title: "Todo lo que", accent: "falta vivir",
    location: "Museo después de las seis", image: "museo.jpg", outfit: "feria", gesture: "point", memory: "Una postal del museo",
    message: "Me gusta escuchar lo que ves en un cuadro. A veces señalas algo que yo habría pasado por alto, y entonces el lugar cambia un poquito.",
    greeting: "Escoge un cuadro. Te invento la historia de quien vive ahí."
  },
  {
    label: "Capítulo 07 · El picnic", title: "Algo dulce", accent: "para dos",
    location: "Picnic junto al sauce", image: "picnic.jpg", outfit: "campo", gesture: "dance", memory: "Un mantel de cuadros",
    message: "Traje algo dulce para compartir. Si nos queda un último trozo, cortémoslo por la mitad y sigamos aquí un poco más.",
    greeting: "¡No olvides mirar debajo del mantel!"
  },
  {
    game: "memory", location: "Circo de las tres luces", image: "circo.jpg", outfit: "feria"
  },
  {
    label: "Capítulo 08 · La promesa", title: "Bajo la", accent: "misma luna",
    location: "Lago de la luna", image: "lago.png", outfit: "luna", gesture: "shoulder", memory: "Un pedacito de luna",
    message: "Si algún día el mapa se vuelve difícil de leer, me gustaría que hagamos una pausa, nos tomemos de la mano y encontremos el camino paso a paso.", greeting: "Ahí está la luna. La encontré antes que tú."
  },
  {
    label: "Capítulo 09 · El hilo rojo", title: "Hasta", accent: "encontrarte",
    location: "Orilla de los faroles", image: "estrellas.jpg", outfit: "carta", gesture: "forehead", memory: "Un hilo rojo",
    message: "Si pudiera recorrer el camino de nuevo, volvería a detenerme justo donde nos conocimos.",
    greeting: "Ven. Hay un farol encendido para los dos."
  },
  {
    game: "puzzle", location: "Un recuerdo en piezas", outfit: "luna"
  },
  {
    reward: "letter", title: "Una carta para ti", outfit: "carta"
  },
  {
    reward: "tickets", title: "Veinte planes para dos", outfit: "carta"
  },
  {
    reward: "thanks", title: "GRACIAS", image: "gracias-final.png", outfit: "carta"
  }
];

const find = (selector) => document.querySelector(selector);
const stage = find(".stage");
const backdrop = find(".background");
const landscapeContext = backdrop.getContext("2d");
const title = find("#scene-title");
const label = find("#scene-label");
const message = find("#scene-message");
const locationName = find("#location-name");
const back = find(".back");
const next = find(".next");
const nextLabel = find("#next-label");
const collect = find(".collect");
const collectLabel = find("#collect-label");
const progress = find("#progress");
const memoryScenes = scenes.filter((scene) => scene.memory);
const slotContainer = find(".slots");
const slots = memoryScenes.map(() => {
  const heart = document.createElement("span");
  heart.className = "pixel-heart";
  slotContainer.append(heart);
  return heart;
});

const companions = find(".companions");
const greet = find(".greet");
const dialogue = find(".dialogue");

// Reinicia la animación incluso cuando se repite la misma acción.
function animateCharacters(action) {
  delete companions.dataset.action;
  void companions.offsetWidth;
  companions.dataset.action = action;
}

greet.addEventListener("click", () => {
  dialogue.hidden = false;
  dialogue.textContent = scenes[chapter].greeting;
  animateCharacters("wave");
});
const memories = new Set();
const victories = new Set();
const challengeCount = scenes.filter((scene) => scene.game).length;
const story = find(".story");
const rewards = find(".reward");
const rewardTitle = find("#reward-title");
const gate = find("#reward-gate");
const gateStatus = find("#gate-status");
const review = find("#review");
const letterReward = find("#letter-reward");
const letter = find("#letter");
const shore = find(".shore-letter");
const tideBoard = find("#tide-board");
const tideInk = tideBoard.getContext("2d");
const tideStatus = find("#tide-status");
const shoreStart = find(".shore-start");
const shoreSkip = find(".shore-skip");
let tideFrame;
const tickets = find(".tickets");
const ticketEnvelope = find(".ticket-envelope");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticketsOpened = false;
let ticketTimer;
let sceneryFrame;
const thanks = find("#thank-you");
const confetti = find(".confetti");
const balloons = find(".balloons");
let chapter = 0;
let openedLetter = false;

const arcade = createArcade((game) => {
  victories.add(game);
  updateInventory();
});

const puzzle = createPuzzle(() => {
  victories.add("puzzle");
  updateInventory();
  next.disabled = puzzle.celebrating;
}, () => {
  if (scenes[chapter].game === "puzzle") next.disabled = false;
});

function firstMissing() {
  return scenes.findIndex((scene) => (scene.memory && !memories.has(scene))
    || (scene.game && !victories.has(scene.game)));
}

function updateInventory() {
  slots.forEach((slot, index) => slot.classList.toggle("earned", memories.has(memoryScenes[index])));
  const scene = scenes[chapter];
  collect.hidden = !scene.memory;
  collect.disabled = memories.has(scene);
  collectLabel.textContent = collect.disabled ? scene.memory + " ✓" : "Recoger recuerdo";
  progress.textContent = memories.size + " de " + memoryScenes.length + " recuerdos · "
    + victories.size + " de " + challengeCount + " retos";
}

function updateRewards(scene) {
  const blocked = firstMissing() !== -1;
  rewards.hidden = !scene.reward;
  gate.hidden = !scene.reward || !blocked;
  letterReward.hidden = scene.reward !== "letter" || blocked;
  const showTickets = scene.reward === "tickets" && !blocked;
  tickets.hidden = !showTickets || !ticketsOpened;
  ticketEnvelope.hidden = !showTickets || ticketsOpened;
  thanks.hidden = scene.reward !== "thanks" || blocked;
  next.disabled = (scene.game === "puzzle" && puzzle.celebrating)
    || Boolean(scene.reward && (blocked
    || (scene.reward === "letter" && !openedLetter)
    || (scene.reward === "tickets" && !ticketsOpened)));
  if (!scene.reward) return;
  rewardTitle.replaceChildren(pixelLine(blocked ? "Regalo cerrado" : scene.title));
  if (blocked) {
    const left = memoryScenes.length - memories.size;
    const challenges = challengeCount - victories.size;
    gateStatus.textContent = "Para abrir el regalo, reúne los nueve recuerdos y completa los cuatro retos. Te faltan "
      + left + (left === 1 ? " recuerdo y " : " recuerdos y ") + challenges + (challenges === 1 ? " reto." : " retos.");
  }
}

function showScene(index) {
  cancelAnimationFrame(tideFrame);
  cancelAnimationFrame(sceneryFrame);
  clearTimeout(ticketTimer);
  ticketEnvelope.disabled = false;
  ticketEnvelope.classList.remove("opening");
  chapter = index;
  const scene = scenes[chapter];
  const isStory = !scene.game && !scene.reward;
  const location = find(".location");
  location.hidden = !isStory;
  story.hidden = !isStory;
  companions.hidden = !isStory;
  const screenTitle = scene.game === "puzzle" ? "puzzle-title" : "arcade-title";
  stage.setAttribute("aria-labelledby", isStory ? "scene-title" : scene.game ? screenTitle : "reward-title");

  if (isStory) {
    const accent = document.createElement("em");
    title.replaceChildren(pixelLine(scene.title), document.createElement("br"), accent);
    accent.replaceChildren(pixelLine(scene.accent, "#ffb8d2"));
    label.lastChild.textContent = " " + scene.label;
    message.textContent = scene.message;
    locationName.textContent = scene.location;
    dialogue.hidden = true;
    companions.dataset.gesture = scene.gesture || "";
    animateCharacters("walk");
  }

  stage.style.setProperty("--landscape", scene.image ? 'url("./aventura-assets/' + scene.image + '")' : "none");
  stage.dataset.outfit = scene.outfit;
  stage.dataset.screen = scene.game ? "arcade" : scene.reward || (chapter === 0 ? "intro" : "chapter");
  drawLandscape(scene.reward === "thanks" ? undefined : scene.image);
  stage.classList.remove("arrive");
  void stage.offsetWidth;
  stage.classList.add("arrive");
  confetti.replaceChildren();
  balloons.replaceChildren();

  arcade.show(scene.game === "puzzle" ? undefined : scene.game, victories.has(scene.game));
  puzzle.show(scene.game === "puzzle");
  nextLabel.textContent = "Siguiente";
  if (chapter === 0) nextLabel.textContent = "Jugar";
  if (scene.reward === "letter") nextLabel.textContent = "Ver tickets";
  if (scene.reward === "tickets") nextLabel.textContent = "Despedida";
  if (scene.reward === "thanks") nextLabel.textContent = "Volver al inicio";

  updateInventory();
  updateRewards(scene);
  if (scene.reward === "letter" && !openedLetter && gate.hidden) resetShore();
  if (scene.reward === "tickets") {
    rewards.scrollTop = 0;
    (tickets.hidden && gate.hidden ? ticketEnvelope : rewards).focus({ preventScroll: true });
  }
  if (document.activeElement === back && chapter === 0) next.focus();
  if (document.activeElement === next && next.disabled && scene.reward) {
    (gate.hidden ? (scene.reward === "tickets" ? ticketEnvelope : shoreStart) : review).focus();
  }
  back.disabled = chapter === 0;
}

back.addEventListener("click", () => showScene(Math.max(0, chapter - 1)));
next.addEventListener("click", () => showScene((chapter + 1) % scenes.length));
collect.addEventListener("click", () => {
  memories.add(scenes[chapter]);
  updateInventory();
  next.focus();
});

review.addEventListener("click", () => {
  const missing = firstMissing();
  if (missing === -1) return;
  showScene(missing);
  const game = scenes[missing].game;
  if (game === "puzzle") puzzle.focus();
  else (game ? find("#arcade-start") : collect).focus();
});

ticketEnvelope.addEventListener("click", () => {
  const reveal = () => {
    ticketsOpened = true;
    ticketEnvelope.setAttribute("aria-expanded", "true");
    updateRewards(scenes[chapter]);
    tickets.focus({ preventScroll: true });
  };

  if (reducedMotion.matches) {
    reveal();
    return;
  }
  ticketEnvelope.disabled = true;
  ticketEnvelope.classList.add("opening");
  ticketTimer = setTimeout(reveal, 500);
});

function openLetter() {
  if (openedLetter || firstMissing() !== -1) return;
  openedLetter = true;
  cancelAnimationFrame(tideFrame);
  shore.hidden = true;
  letter.hidden = false;
  updateRewards(scenes[chapter]);
  letter.focus();
  for (let i = 0; i < 52; i += 1) {
    const piece = document.createElement("i");
    piece.style.setProperty("--x", (i * 37 % 101) + "%");
    piece.style.setProperty("--delay", (i % 12) * 0.055 + "s");
    piece.style.setProperty("--drift", (i % 2 ? 100 : -100) + "px");
    confetti.append(piece);
  }
  for (let index = 0; index < 11; index += 1) {
    const balloon = document.createElement("i");
    balloon.className = index % 2 ? "pixel-balloon heart-balloon" : "pixel-balloon";
    balloon.style.setProperty("--x", (8 + index * 19 % 85) + "%");
    balloon.style.setProperty("--drift", (index % 2 === 0 ? -36 : 48) + "px");
    balloon.style.setProperty("--delay", (index % 5) * 0.21 + "s");
    balloon.style.setProperty("--duration", (3.6 + index % 3 * .55) + "s");
    balloons.append(balloon);
  }
}

// Glifos originales de 5 × 7. El texto accesible conserva la ortografía.
const glyphs = {
  A: [14,17,17,31,17,17,17], B: [30,17,17,30,17,17,30],
  C: [15,16,16,16,16,16,15], D: [30,17,17,17,17,17,30],
  E: [31,16,16,30,16,16,31], F: [31,16,16,30,16,16,16],
  G: [15,16,16,19,17,17,15], H: [17,17,17,31,17,17,17],
  I: [31,4,4,4,4,4,31], J: [7,2,2,2,18,18,12],
  K: [17,18,20,24,20,18,17], L: [16,16,16,16,16,16,31],
  M: [17,27,21,21,17,17,17], N: [17,25,21,19,17,17,17],
  O: [14,17,17,17,17,17,14], P: [30,17,17,30,16,16,16],
  Q: [14,17,17,17,21,18,13], R: [30,17,17,30,20,18,17],
  S: [15,16,16,14,1,1,30], T: [31,4,4,4,4,4,4],
  U: [17,17,17,17,17,17,14], V: [17,17,17,17,17,10,4],
  W: [17,17,17,21,21,27,17], X: [17,17,10,4,10,17,17],
  Y: [17,17,10,4,4,4,4], Z: [31,1,2,4,8,16,31]
};

// La ola borra el mensaje de arena y acerca la botella antes de abrir la carta.
const sandMessage = "MI AMOR";
const heartOutline = [[160, 112], [144, 104], [128, 96], [114, 87], [105, 76], [105, 65],
  [112, 57], [123, 53], [139, 55], [151, 62], [160, 68], [169, 62], [181, 55],
  [197, 53], [208, 57], [215, 65], [215, 76], [206, 87], [192, 96], [176, 104], [160, 112]];
const clampUnit = (value) => Math.max(0, Math.min(1, value));

function tideRect(color, x, y, width, height) {
  tideInk.fillStyle = color;
  tideInk.fillRect(Math.round(x), Math.round(y), width, height);
}

function drawSandMessage(time) {
  const letters = Math.floor((time + 200) / 320);
  for (const [index, letter] of [...sandMessage].entries()) {
    if (index >= letters || !glyphs[letter]) continue;
    glyphs[letter].forEach((bits, row) => {
      for (let column = 0; column < 5; column += 1) {
        if (!(bits & (16 >> column))) continue;
        const x = 119 + index * 12 + column * 2;
        const y = 75 + row * 2;
        tideRect("#f5c688", x, y + 1, 2, 2);
        tideRect("#784e57", x, y, 2, 2);
      }
    });
  }
  const length = clampUnit((time - 2060) / 1300) * (heartOutline.length - 1);
  for (let index = 0; index < length; index += 1) {
    const [x, y] = heartOutline[index];
    const [nextX, nextY] = heartOutline[index + 1];
    const steps = Math.max(Math.abs(nextX - x), Math.abs(nextY - y));
    for (let step = 0; step < steps * Math.min(1, length - index); step += 1) {
      tideRect("#96615d", x + (nextX - x) * step / steps, y + (nextY - y) * step / steps, 2, 2);
    }
  }
}

function drawBottle(time) {
  const travel = clampUnit((time - 5270) / 2050);
  const x = 248 - 91 * travel;
  const y = 33 + 48 * travel + Math.sin(travel * 12) * 3;
  tideInk.save();
  tideInk.translate(Math.round(x), Math.round(y));
  tideInk.rotate((1 - travel) * -.48);
  tideRect("#405b68", -16, 11, 35, 3);
  tideRect("#376759", -17, -5, 29, 16);
  tideRect("#89c697", -15, -4, 24, 13);
  tideRect("#d0edb3", -13, -3, 20, 2);
  tideRect("#6caa8a", 12, -2, 8, 9);
  tideRect("#94594a", 19, -2, 5, 8);
  tideRect("#fff4ba", -11, 1, 16, 6);
  tideRect("#aa6366", -7, 3, 9, 1);
  tideInk.restore();
}

function drawTide(time) {
  if (!tideInk) return;
  const wash = time < 4290
    ? 0
    : Math.min(clampUnit((time - 4290) / 940), clampUnit((6300 - time) / 800));
  tideRect("#d5a57b", 0, 0, 320, 128);
  for (let index = 0; index < 152; index += 1) {
    const x = index * 71 % 320;
    const y = index * 29 % 127;
    tideRect(index % 2 ? "#c89370" : "#e2b98b", x, y, 1 + index % 3, 1);
  }
  if (time < 5380) drawSandMessage(time);

  for (let x = 0; x < 320; x += 4) {
    const edge = 42 + (x - 160) / 17 + Math.sin(x / 27 + time / 550) * 6 + 76 * wash;
    tideRect("#558e9e", x, 0, 4, edge);
    tideRect("#8ec1bd", x, edge - 6, 4, 8);
    tideRect("#fff0cd", x, edge + 1, 4, 2 + (x % 3));
  }
  for (let index = 0; index < 27; index += 1) {
    tideRect(index % 2 ? "#b3d2c5" : "#67a4af", (index * 31 + time * .014) % 320,
      4 + index * 11 % 24, 4 + index % 9, 1);
  }
  if (time >= 5270) drawBottle(time);
}

function resetShore() {
  shore.hidden = false;
  shoreStart.hidden = false;
  shoreSkip.hidden = true;
  tideStatus.textContent = "";
  drawTide(0);
}

shoreStart.addEventListener("click", () => {
  if (!tideInk || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    openLetter();
    return;
  }
  shoreStart.hidden = true;
  shoreSkip.hidden = false;
  shoreSkip.focus();
  tideStatus.textContent = "Alguien escribe «Mi amor» en la arena.";
  let started;
  let bottleAnnounced = false;

  function animate(time) {
    if (started === undefined) started = time;
    const elapsed = time - started;
    drawTide(elapsed);
    if (elapsed >= 6300 && !bottleAnnounced) {
      tideStatus.textContent = "La ola trae una botella con una carta.";
      bottleAnnounced = true;
    }
    if (elapsed < 8100) tideFrame = requestAnimationFrame(animate);
    else openLetter();
  }

  tideFrame = requestAnimationFrame(animate);
});
shoreSkip.addEventListener("click", openLetter);

function pixelLine(text, color = "#fff2e8") {
  const canvas = document.createElement("canvas");
  const letters = [...text.toUpperCase()];
  canvas.width = letters.length * 6 - 1;
  canvas.height = 9;
  canvas.className = "pixel-line";
  const context = canvas.getContext("2d");
  if (!context) return document.createTextNode(text);

  context.fillStyle = color;
  letters.forEach((letter, index) => {
    const base = letter.normalize("NFD")[0];
    const rows = glyphs[base];
    if (!rows) return;
    const left = index * 6;
    rows.forEach((bits, row) => {
      for (let column = 0; column < 5; column += 1) {
        if (bits & (16 >> column)) context.fillRect(left + column, row + 2, 1, 1);
      }
    });
    if (base !== letter) {
      context.fillRect(left + 2, 1, 1, 1);
      context.fillRect(left + 3, 0, 1, 1);
    }
  });
  canvas.setAttribute("aria-hidden", "true");
  const line = document.createElement("span");
  const readable = document.createElement("span");
  readable.className = "visually-hidden";
  readable.textContent = text;
  line.append(readable, canvas);
  return line;
}

// Se desplazan pequeñas zonas de la ilustración para conservar el fondo original.
function swayPatch(image, x, y, radiusX, radiusY, offsetX, offsetY) {
  const ink = landscapeContext;
  ink.save();
  ink.beginPath();
  ink.ellipse(x, y, radiusX, radiusY, 0, 0, 2 * Math.PI);
  ink.clip();
  const scaleX = image.naturalWidth / backdrop.width;
  const scaleY = image.naturalHeight / backdrop.height;
  const left = x - radiusX;
  const top = y - radiusY;
  const width = 2 * radiusX;
  const height = 2 * radiusY;
  ink.drawImage(image, (left - offsetX) * scaleX, (top - offsetY) * scaleY,
    width * scaleX, height * scaleY, left, top, width, height);
  ink.restore();
}

// Fotograma original proyectado dentro del marco en perspectiva de la sala.
function drawCinemaScreen() {
  const ink = landscapeContext;
  ink.save();
  ink.beginPath();
  ink.moveTo(312, 70);
  ink.lineTo(440, 64);
  ink.lineTo(442, 137);
  ink.lineTo(312, 137);
  ink.closePath();
  ink.clip();

  const bands = ["#392a59", "#5e3869", "#955075", "#cc796f", "#ffb47c"];
  bands.forEach((color, index) => {
    ink.fillStyle = color;
    ink.fillRect(311, 64 + index * 9, 132, 9);
  });
  ink.fillStyle = "#ffdfab";
  ink.fillRect(397, 79, 13, 11);
  ink.fillRect(399, 77, 9, 15);
  ink.fillStyle = "#524060";
  ink.fillRect(311, 109, 132, 30);
  for (let index = 0; index < 24; index += 1) {
    const x = 311 + index * 6;
    ink.fillStyle = index % 3 ? "#aa737e" : "#ffbc8f";
    ink.fillRect(x, 111 + index * 7 % 21, 4 + index % 3, 1);
  }

  ink.fillStyle = "#30263d";
  ink.beginPath();
  ink.moveTo(311, 116);
  ink.lineTo(330, 109);
  ink.lineTo(343, 110);
  ink.lineTo(367, 129);
  ink.lineTo(389, 138);
  ink.lineTo(311, 138);
  ink.fill();
  ink.fillStyle = "#ffe6bc";
  ink.fillRect(327, 86, 8, 22);
  ink.fillStyle = "#ac5555";
  ink.fillRect(327, 94, 8, 4);
  ink.fillRect(325, 84, 12, 3);
  ink.fillRect(328, 82, 6, 2);
  ink.fillStyle = "#fff1c0";
  ink.fillRect(329, 87, 4, 3);
  ink.fillStyle = "#261c35";
  ink.fillRect(346, 105, 4, 4);
  ink.fillRect(346, 109, 5, 9);
  ink.fillRect(352, 108, 4, 4);
  ink.fillRect(352, 112, 5, 9);
  ink.restore();
}

// Ondas y reflejos se desplazan dentro de la zona de agua, sin tocar la arena.
function animateBeach(image, time) {
  const ink = landscapeContext;
  ink.save();
  ink.beginPath();
  ink.moveTo(0, 147);
  ink.lineTo(238, 147);
  ink.lineTo(301, 163);
  ink.lineTo(359, 171);
  ink.lineTo(375, 176);
  ink.lineTo(302, 201);
  ink.lineTo(213, 235);
  ink.lineTo(114, 267);
  ink.lineTo(0, 270);
  ink.closePath();
  ink.clip();

  const scaleX = image.naturalWidth / backdrop.width;
  const scaleY = image.naturalHeight / backdrop.height;
  for (let row = 147; row < backdrop.height; row += 3) {
    const displacement = Math.round(Math.sin(row / 7 - time / 430) * (1 + (row - 147) / 32));
    ink.drawImage(image, 0, row * scaleY, 390 * scaleX, 3 * scaleY, displacement, row, 390, 3);
  }
  for (let index = 0; index < 28; index += 1) {
    const drift = (time / 45 + index * 11) % 70;
    const x = 44 + (index * 31) % 295 + drift;
    const y = 161 + (index * 17) % 94 + Math.sin(drift / 12) * 4;
    ink.fillStyle = x > 178 && x < 225 ? "#ffe7ad90" : "#ddf8dc78";
    ink.fillRect(Math.round(x), Math.round(y), 2 + index % 7, 1);
  }
  ink.restore();

  swayPatch(image, 316, 65, 36, 23, Math.sin(time / 490) * 3, Math.sin(time / 640) * 1.5);
  swayPatch(image, 348, 29, 32, 21, Math.sin(time / 570 + 2) * 3, Math.sin(time / 720) * 1.5);
  swayPatch(image, 270, 91, 17, 10, Math.sin(time / 600 + 1) * 2, 0);
}

function animateCherries(image, time) {
  swayPatch(image, 266, 59, 47, 28, Math.sin(time / 560) * 3, Math.sin(time / 720) * 1.7);
  swayPatch(image, 419, 31, 39, 25, Math.sin(time / 490 + 2) * 2.5, Math.sin(time / 640 + 1) * 1.6);
  swayPatch(image, 167, 81, 29, 25, Math.sin(time / 650 + 1) * 2.5, 0);
  swayPatch(image, 160, 179, 27, 17, Math.sin(time / 620) * 2, -Math.sin(time / 580));
}
// Líneas de agua que descienden dentro del contorno de cada caída.
function flowWaterfall(outline, time) {
  const ink = landscapeContext;
  const left = Math.min(...outline.map(([x]) => x));
  const top = Math.min(...outline.map(([, y]) => y));
  const right = Math.max(...outline.map(([x]) => x));
  const bottom = Math.max(...outline.map(([, y]) => y));
  ink.save();
  ink.beginPath();
  ink.moveTo(...outline[0]);
  for (const [x, y] of outline.slice(1)) ink.lineTo(x, y);
  ink.closePath();
  ink.clip();
  for (let index = 0; index < 32; index += 1) {
    const x = left + (index * 13) % (right - left);
    const y = top + (time / 27 + index * 19) % (bottom - top);
    ink.fillStyle = index % 3 === 0 ? "#ebddff9e" : "#bfb7ff63";
    ink.fillRect(x, Math.floor(y), 1 + index % 2, 3 + index % 7);
  }
  ink.restore();
}

function animateRefuge(image, time) {
  flowWaterfall([[288, 90], [315, 86], [312, 115], [304, 139], [287, 144]], time);
  swayPatch(image, 429, 29, 42, 24, Math.sin(time / 555) * 3, Math.sin(time / 710));
  swayPatch(image, 389, 43, 15, 12, Math.sin(time / 595 + 1) * 2, 0);

  const ink = landscapeContext;
  for (let index = 0; index < 36; index += 1) {
    const x = 150 + (index * 31) % 135 + Math.sin(time / 510 + index) * 6;
    const y = 157 + (index * 19) % 64;
    ink.fillStyle = x > 199 && x < 237 ? "#ffd4959e" : "#ca91e953";
    ink.fillRect(Math.round(x), y, 2 + index % 8, 1);
  }
}

function animatePicnic(image, time) {
  swayPatch(image, 355, 71, 33, 37, Math.sin(time / 540) * 3, 0);
  swayPatch(image, 406, 65, 22, 30, Math.sin(time / 640 + 1.4) * 2.5, 0);
  swayPatch(image, 442, 225, 22, 23, Math.sin(time / 420 + 1) * 2, 0);
  swayPatch(image, 393, 240, 18, 19, Math.sin(time / 490 + 2) * 2, 0);

  // El farol baja de intensidad, permanece oscuro un momento y vuelve a encenderse.
  const ink = landscapeContext;
  const phase = time % 3900;
  const light = Math.max(0, Math.min(1, (3000 - phase) / 360, phase / 360));
  ink.fillStyle = "rgba(49, 26, 47, " + (1 - light) * 0.91 + ")";
  ink.fillRect(459, 158, 13, 11);
  ink.fillStyle = "rgba(255, 196, 112, " + light * 0.16 + ")";
  ink.fillRect(456, 155, 18, 19);
}

function animateMoon(image, time) {
  swayPatch(image, 390, 23, 38, 20, Math.sin(time / 545) * 3, Math.sin(time / 650));
  swayPatch(image, 398, 50, 34, 15, Math.sin(time / 600 + 2) * 2.5, 0);
  swayPatch(image, 450, 101, 22, 15, Math.sin(time / 580 + 1) * 2, 0);
}
function animateScenery(image, file) {
  if (reducedMotion.matches || !["pradera.jpg", "feria.jpg", "playa.jpg", "jardin.png", "refugio.png", "picnic.jpg", "lago.png"].includes(file)) return;
  let previous = -Infinity;

  function draw(time) {
    if (reducedMotion.matches || scenes[chapter].image !== file) return;
    if (time - previous >= 65) {
      previous = time;
      const ink = landscapeContext;
      ink.drawImage(image, 0, 0, backdrop.width, backdrop.height);
      if (file === "playa.jpg") {
        animateBeach(image, time);
      } else if (file === "jardin.png") {
        animateCherries(image, time);
        flowWaterfall([[427, 90], [447, 76], [445, 113], [436, 145], [416, 156]], time);
        flowWaterfall([[397, 125], [411, 118], [410, 147], [400, 156]], time + 210);
      } else if (file === "refugio.png") {
        animateRefuge(image, time);
      } else if (file === "picnic.jpg") {
        animatePicnic(image, time);
      } else if (file === "lago.png") {
        animateMoon(image, time);
      } else if (file === "pradera.jpg") {
        swayPatch(image, 442, 173, 23, 25, Math.sin(time / 500) * 2, 0);
        swayPatch(image, 394, 211, 25, 24, Math.sin(time / 580 + 2) * 2, 0);
        swayPatch(image, 336, 226, 16, 16, Math.sin(time / 630 + 1) * 1.5, 0);
      } else {
        for (const [index, x] of [411, 440, 470].entries()) {
          swayPatch(image, x, 174, 14, 12, 0, Math.sin(time / 300 + index * 2) * 2.5);
        }
        for (let index = 0; index < 12; index += 1) {
          const angle = time / 2300 + index * Math.PI / 6;
          const x = 407 + 60 * Math.cos(angle) + 12 * Math.sin(angle);
          const y = 70 - 9 * Math.cos(angle) + 62 * Math.sin(angle);
          if (x > 408 && y > 111) continue;
          ink.fillStyle = "#ff8cbd88";
          ink.fillRect(Math.round(x) - 1, Math.round(y) - 1, 4, 4);
          ink.fillStyle = "#fff0bd";
          ink.fillRect(Math.round(x), Math.round(y), 2, 2);
        }
      }
    }
    sceneryFrame = requestAnimationFrame(draw);
  }

  sceneryFrame = requestAnimationFrame(draw);
}
// La imagen panorámica se renderiza en una cuadrícula de baja resolución.
const landscapes = new Map();
function drawLandscape(file) {
  if (!file) {
    backdrop.hidden = true;
    return;
  }
  if (!landscapes.has(file)) {
    const image = new Image();
    image.onload = () => {
      if (scenes[chapter].image === file) drawLandscape(file);
    };
    landscapes.set(file, image);
    image.src = "./aventura-assets/" + file;
  }
  const image = landscapes.get(file);
  if (!landscapeContext || !image.naturalWidth) {
    backdrop.hidden = true;
    return;
  }
  backdrop.width = 480;
  backdrop.height = Math.round(480 * image.naturalHeight / image.naturalWidth);
  landscapeContext.drawImage(image, 0, 0, backdrop.width, backdrop.height);
  if (file === "cine.jpg") drawCinemaScreen();
  backdrop.hidden = false;
  animateScenery(image, file);
}

// Retratos de 24 × 23 píxeles. El pelo y la cara se dibujan en capas.
function drawPortraits() {
  const palettes = [
    { outline: "#20192e", hair: "#393047", shine: "#675273", skin: "#da9874", light: "#ffc89c", shade: "#a96353", blush: "#df7a77" },
    { outline: "#352031", hair: "#693a3a", shine: "#a26049", skin: "#bf7b5e", light: "#f5b38b", shade: "#92534b", blush: "#d57574" }
  ];
  const hairstyles = [
    [["outline", 6, 1, 12, 2], ["outline", 3, 3, 19, 9], ["outline", 2, 5, 21, 4],
      ["hair", 5, 3, 15, 6], ["hair", 9, 0, 4, 3], ["hair", 3, 6, 5, 7],
      ["hair", 12, 7, 4, 4], ["hair", 18, 7, 4, 6], ["shine", 6, 4, 8, 1],
      ["shine", 5, 5, 5, 1], ["shine", 15, 5, 5, 1], ["shine", 18, 6, 3, 1]],
    [["outline", 6, 1, 13, 2], ["outline", 3, 3, 19, 8], ["outline", 2, 6, 21, 7],
      ["hair", 5, 3, 15, 6], ["hair", 4, 6, 6, 4], ["hair", 16, 6, 6, 5],
      ["hair", 3, 8, 4, 13], ["hair", 18, 9, 4, 13], ["shine", 6, 4, 11, 1],
      ["shine", 5, 5, 4, 1], ["shine", 4, 10, 1, 8], ["shine", 20, 10, 1, 9],
      ["#f8bb95", 5, 7, 2, 1], ["#ffe2a8", 4, 8, 3, 1], ["#ffe2a8", 20, 16, 1, 2]]
  ];
  document.querySelectorAll(".portrait").forEach((canvas, index) => {
    const context = canvas.getContext("2d");
    if (!context) return;
    const colors = palettes[index];
    const block = (color, x, y, width, height) => {
      context.fillStyle = colors[color] || color;
      context.fillRect(x, y, width, height);
    };

    if (index === 1) {
      block("outline", 1, 7, 22, 13);
      block("outline", 2, 18, 5, 5);
      block("outline", 18, 18, 5, 5);
    }
    block("outline", 4, 6, 17, 13);
    block("outline", 6, 17, 13, 5);
    block("shade", 5, 7, 15, 13);
    block("skin", 6, 8, 13, 11);
    block("light", 7, 9, 11, 7);
    block("skin", 4, 12, 2, 4);
    block("skin", 19, 12, 2, 4);
    block("shade", 9, 20, 7, 2);

    hairstyles[index].forEach((piece) => block(...piece));

    block("hair", 8, 11, 3, 1);
    block("hair", 15, 11, 3, 1);
    block("shade", 12, 15, 2, 1);
    block("blush", 7, 16, 3, 1);
    block("blush", 16, 16, 3, 1);
    block("#93485a", 10, 17, 5, 1);
    block("#a65b67", 11, 18, 3, 1);
    block("#ffe7c4", 11, 17, 2, 1);
  });
}
drawPortraits();
showScene(0);

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (arcade.keydown(event)) return;
  if (event.key === "ArrowLeft" && chapter > 0) {
    event.preventDefault();
    back.click();
  }
  if (event.key === "ArrowRight" && chapter < scenes.length - 1) {
    event.preventDefault();
    next.click();
  }
});

const petals = find(".petals");
for (let index = 0; index < 24; index += 1) {
  const petal = document.createElement("i");
  petal.className = "petal";
  petal.style.left = (index * 37 % 100) + "%";
  petal.style.animationDuration = (8 + index % 9) + "s";
  petal.style.animationDelay = (-index * 1.37) + "s";
  petals.append(petal);
}
