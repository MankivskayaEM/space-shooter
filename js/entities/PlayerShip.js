import { GRID, PLAYER_COLOR } from '../config.js';
import { Ship } from './Ship.js';

export class PlayerShip extends Ship {
  constructor() {
    super({ col: Math.floor(GRID.cols / 2), row: GRID.rows - 1, color: PLAYER_COLOR });
  }

  moveLeft() {
    this.moveBy(-1, 0);
  }

  moveRight() {
    this.moveBy(1, 0);
  }
}
