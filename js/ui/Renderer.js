import { BEAM_COLOR, CELL_SIZE, GRID, GRID_LINE_COLOR, SHIP_BORDER_PX } from '../config.js';
import { GameError } from '../errors.js';

/** Draws the game state on a canvas. Knows nothing about the rules. */
export class Renderer {
  #ctx;
  #width = GRID.cols * CELL_SIZE;
  #height = GRID.rows * CELL_SIZE;

  constructor(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new GameError('Canvas 2D is not supported by this browser');

    const ratio = window.devicePixelRatio || 1;
    canvas.width = this.#width * ratio;
    canvas.height = this.#height * ratio;
    canvas.style.width = `${this.#width}px`;
    canvas.style.height = `${this.#height}px`;
    ctx.scale(ratio, ratio);

    this.#ctx = ctx;
  }

  render({ player, aliens, beam }) {
    this.#ctx.clearRect(0, 0, this.#width, this.#height);
    this.#drawGrid();
    aliens.forEach((alien) => this.#drawShip(alien));
    if (beam) this.#drawBeam(beam);
    this.#drawShip(player);
  }

  #drawGrid() {
    const ctx = this.#ctx;
    ctx.strokeStyle = GRID_LINE_COLOR;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let col = 1; col < GRID.cols; col++) {
      ctx.moveTo(col * CELL_SIZE, 0);
      ctx.lineTo(col * CELL_SIZE, this.#height);
    }
    for (let row = 1; row < GRID.rows; row++) {
      ctx.moveTo(0, row * CELL_SIZE);
      ctx.lineTo(this.#width, row * CELL_SIZE);
    }
    ctx.stroke();
  }

  #drawShip(ship) {
    this.#ctx.fillStyle = ship.color;
    const inset = SHIP_BORDER_PX;
    this.#ctx.fillRect(ship.x + inset, ship.y + inset, ship.size - inset * 2, ship.size - inset * 2);
  }

  /** Beam from the top edge of the player ship to the target (or the edge of the field). */
  #drawBeam({ col, fromRow, toRow }) {
    const x = col * CELL_SIZE + CELL_SIZE / 2;
    const yStart = fromRow * CELL_SIZE;
    const yEnd = (toRow + 1) * CELL_SIZE;

    this.#ctx.strokeStyle = BEAM_COLOR;
    this.#ctx.lineWidth = 4;
    this.#ctx.lineCap = 'round';
    this.#ctx.beginPath();
    this.#ctx.moveTo(x, yStart);
    this.#ctx.lineTo(x, yEnd);
    this.#ctx.stroke();
  }
}
