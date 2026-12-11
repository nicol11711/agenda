"use strict";

// Dos retos comparten el tablero y conservan sus victorias durante la visita.
function createArcade(onWin) {
  const panel = document.querySelector(".arcade");
  const board = panel.querySelector("#board");
  const ink = board.getContext("2d");
  const heading = panel.querySelector("#arcade-title");
  const instructions = panel.querySelector("#arcade-instructions");
  const status = panel.querySelector("#arcade-status");
  const start = panel.querySelector("#arcade-start");
  const moves = [...panel.querySelectorAll("[data-move]")];
  const gaps = [[152, 183], [278, 313], [410, 449], [559, 595], [694, 737], [838, 879], [986, 1031]];
  const runnerSpeed = 90;
  const finishDistance = 1120;
  const scoops = [3, 1, 0, 4, 2, 3, 0, 2, 4, 1];
  const lights = ["#ffd484", "#9edfff", "#ff90ba"];
  const pattern = [1, 3, 2, 1, 2];
  const flavors = ["#ff99bf", "#ffdb8c", "#b2edca"];
  const rules = {
    jump: ["Saltos de luciérnaga", "Corres hacia la meta. Cruza siete huecos. Acércate al borde y salta con ↑, Espacio o el botón Saltar."],
    ice: ["Helados para dos", "Atrapa cinco bolas de helado. Muévete con ← y → o usa los botones."],
    memory: ["Luces del circo", "Mira o lee la secuencia y repítela con 1, 2 y 3. Completa tres rondas."]
  };

  let game;
  let running = false;
  let frame = 0;
  let lastTime;
  let state;

  function paint(color, x, y, width, height) {
    ink.fillStyle = color;
    ink.fillRect(Math.round(x), Math.round(y), width, height);
  }

  function drawRunner(x, y) {
    const step = running && state.height === 0 ? Math.floor(state.distance / 6) % 2 : 0;
    paint("#22192f", x + 2, y, 12, 8);
    paint("#74455d", x + 2, y + 2, 13, 3);
    paint("#e2a477", x + 4, y + 5, 11, 6);
    paint("#302034", x + 12, y + 6, 2, 2);
    paint("#a85e9e", x + 3, y + 11, 11, 6);
    paint("#ffb7c8", x, y + 12, 6, 2);
    paint("#302034", x + 3 - step * 2, y + 17, 4, 3);
    paint("#302034", x + 9 + step * 2, y + 17, 4, 3);
  }

  function drawJump() {
    paint("#302354", 0, 0, 320, 128);
    for (let i = 0; i < 18; i += 1) {
      const x = (i * 41 - Math.floor(state.distance / 5) % 320 + 320) % 320;
      paint(i % 3 === 0 ? "#ffd388" : "#9e7ac6", x, 13 + i * 19 % 65, 2, 2);
    }
    paint("#20183a", 0, 104, 320, 24);
    for (let x = 0; x < 320; x += 2) {
      const world = state.distance + x - 52;
      if (gaps.some(([left, right]) => world >= left && world < right)) continue;
      paint("#b58193", x, 103, 2, 4);
      paint(Math.floor(world / 11) % 2 ? "#554063" : "#664b72", x, 107, 2, 21);
    }
    const finish = 52 + finishDistance - state.distance;
    paint("#fce2ad", finish, 66, 2, 37);
    paint("#f186aa", finish + 2, 66, 17, 10);
    drawRunner(46, 83 - state.height);
    paint("#221833", 8, 8, 62, 5);
    paint("#ffabc7", 9, 9, Math.min(60, Math.floor(state.distance / finishDistance * 60)), 3);
  }

  function drawIce() {
    paint("#32254f", 0, 0, 320, 128);
    const xOf = (lane) => 48 + lane * 56;
    for (let i = 0; i < 5; i += 1) {
      paint(i % 2 ? "#513a67" : "#45305c", xOf(i) - 27, 14, 54, 102);
      paint(i === state.lane ? "#ffd18c" : "#8f6b9d", xOf(i) - 9, 107, 18, 2);
    }
    const x = xOf(scoops[state.drop % scoops.length]);
    const y = 17 + state.elapsed * 55;
    paint(flavors[state.drop % flavors.length], x - 7, y, 14, 9);
    paint(flavors[state.drop % flavors.length], x - 5, y - 3, 10, 3);
    paint("#fff6de", x - 4, y, 4, 2);
    const player = xOf(state.lane);
    paint("#e6a56b", player - 8, 97, 16, 6);
    paint("#c57a5c", player - 5, 103, 10, 4);
    paint("#c57a5c", player - 2, 107, 4, 5);
    for (let i = 0; i < 5; i += 1) {
      paint(i < state.caught ? "#ff9fc5" : "#705581", 12 + i * 10, 5, 7, 5);
    }
  }

  function drawMemory() {
    paint("#2d2049", 0, 0, 320, 128);
    const symbols = [
      ["00100", "11111", "01110", "11011"],
      ["0110", "1100", "1100", "1110", "0111"],
      ["11011", "11111", "01110", "00100"]
    ];
    for (let i = 0; i < 3; i += 1) {
      const x = 43 + i * 88;
      const active = state.lit === i + 1;
      paint(active ? lights[i] : "#694c80", x, 30, 58, 58);
      paint(active ? "#352245" : "#49355e", x + 3, 33, 52, 52);
      symbols[i].forEach((row, y) => [...row].forEach((mark, column) => {
        if (mark === "1") paint(lights[i], x + 16 + column * 5, 46 + y * 5, 5, 5);
      }));
    }
  }

  function draw() {
    if (!ink || !game) return;
    if (game === "jump") drawJump();
    else if (game === "ice") drawIce();
    else drawMemory();
  }

  function stop() {
    cancelAnimationFrame(frame);
    running = false;
  }

  function finish(won) {
    stop();
    draw();
    moves.forEach((button) => { button.disabled = true; });
    start.hidden = false;
    start.textContent = won ? "Volver a jugar" : "Reintentar";
    status.textContent = won ? "¡Reto superado! Ya puedes seguir." : game === "memory"
      ? "La secuencia cambió. Prueba otra vez desde la primera ronda."
      : "Caíste en un hueco. Puedes volver a intentarlo.";
    start.focus();
    if (won) onWin(game);
  }

  function updateJump(seconds) {
    state.distance += seconds * runnerSpeed;
    if (state.height > 0 || state.velocity > 0) {
      state.height = Math.max(0, state.height + state.velocity * seconds);
      state.velocity -= 375 * seconds;
    }
    if (state.height === 0 && gaps.some(([left, right]) => state.distance >= left && state.distance < right)) {
      finish(false);
    } else if (state.distance >= finishDistance) {
      finish(true);
    }
  }

  function updateIce(seconds) {
    state.elapsed += seconds;
    if (state.elapsed < 1.4) return;
    if (state.lane === scoops[state.drop % scoops.length]) {
      state.caught += 1;
      status.textContent = state.caught + " de 5 bolas atrapadas.";
    } else {
      status.textContent = "Esa se escapó. Llevas " + state.caught + " de 5.";
    }
    state.elapsed = 0;
    state.drop += 1;
    if (state.caught === 5) finish(true);
  }

  function resetRound() {
    state.elapsed = 0;
    state.entered = 0;
    state.preview = true;
    state.beat = -1;
    state.lit = 0;
    status.textContent = "Ronda " + (state.round - 2) + " de 3. Observa.";
  }

  function updateMemory(seconds) {
    if (!state.preview) return;
    state.elapsed += seconds;
    const beat = Math.floor(state.elapsed / 0.8);
    if (beat > state.round) {
      state.preview = false;
      state.lit = 0;
      status.textContent = "Tu turno. Repite las " + state.round + " luces.";
      return;
    }
    if (beat > 0 && state.beat !== beat) {
      state.beat = beat;
      status.textContent = "Luz " + beat + ": " + pattern[beat - 1] + ".";
    }
    state.lit = beat === 0 || state.elapsed % 0.8 >= 0.58 ? 0 : pattern[beat - 1];
  }

  function tick(time) {
    const seconds = lastTime === undefined ? 0 : Math.min(0.033, (time - lastTime) / 1000);
    lastTime = time;
    if (game === "jump") updateJump(seconds);
    else if (game === "ice") updateIce(seconds);
    else updateMemory(seconds);
    draw();
    if (running) frame = requestAnimationFrame(tick);
  }

  function resetState() {
    state = { distance: 0, height: 0, velocity: 0, lane: 2, drop: 0, caught: 0, elapsed: 0, round: 3, entered: 0, preview: true, lit: 0 };
    lastTime = undefined;
  }

  function act(action) {
    if (!running) return;
    if (game === "memory" && !state.preview && ["1", "2", "3"].includes(action)) {
      if (Number(action) !== pattern[state.entered]) {
        finish(false);
        return;
      }
      state.entered += 1;
      state.lit = Number(action);
      status.textContent = "Ronda " + (state.round - 2) + " · " + state.entered + " de " + state.round + " luces.";
      if (state.entered === state.round) {
        if (state.round === pattern.length) finish(true);
        else {
          state.round += 1;
          resetRound();
        }
      }
    }
    if (game === "jump" && action === "jump" && state.height === 0 && state.velocity <= 0) {
      state.velocity = 162;
    }
    if (game === "ice" && (action === "left" || action === "right")) {
      state.lane = Math.max(0, Math.min(4, state.lane + (action === "left" ? -1 : 1)));
      draw();
    }
  }

  start.addEventListener("click", () => {
    resetState();
    running = true;
    start.hidden = true;
    if (game === "memory") resetRound();
    else status.textContent = game === "jump" ? "¡En marcha!" : "0 de 5 bolas atrapadas.";
    moves.forEach((button) => { button.disabled = false; });
    moves.find((button) => !button.hidden).focus();
    frame = requestAnimationFrame(tick);
  });
  moves.forEach((button) => button.addEventListener("click", () => act(button.dataset.move)));

  return {
    show(type, won) {
      stop();
      game = type;
      panel.hidden = !game;
      if (!game) return;
      resetState();
      [heading.textContent, instructions.textContent] = rules[game];
      status.textContent = won ? "Reto superado." : "Pulsa Empezar reto para jugar.";
      start.hidden = false;
      start.textContent = won ? "Volver a jugar" : "Empezar reto";
      moves.forEach((button) => {
        const available = { jump: ["jump"], ice: ["left", "right"], memory: ["1", "2", "3"] };
        button.hidden = !available[game].includes(button.dataset.move);
        button.disabled = true;
      });
      draw();
    },
    keydown(event) {
      if (!running) return false;
      const actions = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "jump", " ": "jump" };
      const action = game === "memory" && /^[1-3]$/.test(event.key) ? event.key : actions[event.key];
      if (!action || (event.key === " " && game !== "jump")) return false;
      event.preventDefault();
      act(action);
      return true;
    }
  };
}
