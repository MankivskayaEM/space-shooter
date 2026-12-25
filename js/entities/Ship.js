import { CELL_SIZE, GRID } from '../config.js';
import { OutOfBoundsError } from '../errors.js';

/**
 * Base ship: size, color, coordinates (in cells),
 * movement and destruction.
 */
export class Ship {
  #destroyed = false;

  constructor({ col, row, color, size = CELL_SIZE }) {
    Ship.assertInside(col, row);
    this.col = col;
    this.row = row;
    this.color = color;
    this.size = size;
  }

  static isInside(col, row) {
    return col >= 0 && col < GRID.cols && row >= 0 && row < GRID.rows;
  }

  static assertInside(col, row) {
    if (!Ship.isInside(col, row)) {
      throw new OutOfBoundsError(`Position (${col}, ${row}) is outside the playfield`);
    }
  }

  get isDestroyed() {
    return this.#destroyed;
  }

  /** Pixel coordinates of the top-left corner. */
  get x() {
    return this.col * this.size;
  }

  get y() {
    return this.row * this.size;
  }

  moveTo(col, row) {
    Ship.assertInside(col, row);
    this.col = col;
    this.row = row;
  }

  moveBy(deltaCol, deltaRow) {
    this.moveTo(this.col + deltaCol, this.row + deltaRow);
  }

  destroy() {
    this.#destroyed = true;
  }
}
