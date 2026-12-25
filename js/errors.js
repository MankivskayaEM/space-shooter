/** Base class for game errors apart from system errors. */
export class GameError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = new.target.name;
  }
}

export class InvalidSpeedError extends GameError {}
export class OutOfBoundsError extends GameError {}
export class DomElementNotFoundError extends GameError {}
