"use strict";

// Intercambiar dos piezas permite resolver cualquier mezcla del tablero.
function createPuzzle(onWin, onCelebrationEnd) {
  const panel = document.querySelector(".puzzle");
  const board = panel.querySelector(".puzzle-board");
  const preview = panel.querySelector(".puzzle-preview");
  const hint = panel.querySelector(".puzzle-hint");
  const reset = panel.querySelector(".puzzle-reset");
  const finale = panel.querySelector(".puzzle-finale");
  const fireflies = panel.querySelector(".puzzle-fireflies");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let celebrating = false;
  const status = panel.querySelector("#puzzle-status");
  const columns = 3;
  const order = Array.from({ length: columns ** 2 }, (_, index) => index);
  const tiles = [];
  let pieces;
  let selected = null;
  let solved = false;

  function render() {
    tiles.forEach((tile, index) => {
      const piece = pieces[index];
      const x = (piece % columns) * 50;
      const y = Math.floor(piece / columns) * 50;
      tile.style.backgroundPosition = x + "% " + y + "%";
      tile.setAttribute("aria-label", "Posición " + (index + 1) + ", pieza " + (piece + 1));
      tile.setAttribute("aria-pressed", String(selected === index));
      tile.disabled = solved;
    });
    board.hidden = solved;
    finale.hidden = !solved;
    hint.hidden = solved;
  }

  function shuffle() {
    pieces = [...order];
    for (let index = pieces.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [pieces[index], pieces[other]] = [pieces[other], pieces[index]];
    }
    if (pieces.every((piece, index) => piece === index)) {
      [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
    }
    selected = null;
    solved = false;
    status.textContent = "Elige una pieza y luego otra.";
    render();
  }

  function select(index) {
    if (solved) return;
    if (selected === index) {
      selected = null;
      status.textContent = "Selección cancelada.";
    } else if (selected === null) {
      selected = index;
      status.textContent = "Pieza seleccionada. Elige con cuál intercambiarla.";
    } else {
      [pieces[selected], pieces[index]] = [pieces[index], pieces[selected]];
      selected = null;
      const correct = pieces.filter((piece, slot) => piece === slot).length;
      solved = correct === pieces.length;
      status.textContent = solved ? "¡Imagen completa!" : correct + " de " + pieces.length + " piezas en su lugar.";
    }
    render();
    if (solved) {
      celebrate();
    }
  }

  function celebrate() {
    preview.hidden = true;
    hint.setAttribute("aria-expanded", "false");
    hint.textContent = "Ver imagen";
    fireflies.replaceChildren();
    celebrating = !reducedMotion.matches;
    reset.disabled = celebrating;
    onWin();
    status.focus({ preventScroll: true });

    if (!celebrating) return;
    for (let index = 0; index < 16; index += 1) {
      const light = document.createElement("i");
      light.style.setProperty("--x", (7 + index * 29 % 86) + "%");
      light.style.setProperty("--y", (33 + index * 19 % 58) + "%");
      light.style.setProperty("--delay", (index % 7) * .15 + "s");
      fireflies.append(light);
    }
    setTimeout(() => {
      celebrating = false;
      reset.disabled = false;
      status.textContent = "¡Imagen completa! Ya puedes seguir.";
      onCelebrationEnd();
    }, 3200);
  }

  for (const index of order) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "puzzle-piece";
    tile.addEventListener("click", () => select(index));
    tile.addEventListener("keydown", (event) => {
      const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
      const move = moves[event.key];
      if (!move) return;
      event.preventDefault();
      const destination = index + move;
      const wraps = Math.abs(move) === 1
        && Math.floor(destination / columns) !== Math.floor(index / columns);
      if (!wraps) tiles[destination]?.focus({ preventScroll: true });
    });
    tiles.push(tile);
    board.append(tile);
  }

  hint.addEventListener("click", () => {
    preview.hidden = !preview.hidden;
    hint.setAttribute("aria-expanded", String(!preview.hidden));
    hint.textContent = preview.hidden ? "Ver imagen" : "Ocultar imagen";
  });

  reset.addEventListener("click", () => {
    shuffle();
    tiles[0].focus({ preventScroll: true });
  });

  return {
    show(active) {
      panel.hidden = !active;
      if (active && !pieces) shuffle();
    },
    get celebrating() { return celebrating; },
    focus() {
      (solved ? status : tiles[0]).focus({ preventScroll: true });
    }
  };
}
