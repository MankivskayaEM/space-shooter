import { Ship } from './Ship.js';

export class AlienShip extends Ship {
  descend() {
    this.moveBy(0, 1);
  }
}
