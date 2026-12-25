import {
  BEAM_DURATION_MS,
  MAX_SPEED,
  POINTS_PER_ALIEN,
  SPEED_RANGE,
  SPEED_UP_SCORE_STEP,
  TICK_TIME_CONSTANT_MS,
} from '../config.js';
import { AlienShip } from '../entities/AlienShip.js';
import { PlayerShip } from '../entities/PlayerShip.js';
import { createWave } from '../entities/createWave.js';
import { InvalidSpeedError, OutOfBoundsError } from '../errors.js';

/**
 * Game logic with no knowledge of the DOM. Notifies the outside world via events:
 * `update`, `scorechange`, `speedchange`, `gameover`.
 */
export class Game extends EventTarget {
  #player;
  #aliens = [];
  #beam = null;
  #score = 0;
  #baseSpeed = SPEED_RANGE.min;
  #running = false;
  #tickTimer = null;
  #beamTimer = null;

  constructor() {
    super();
    this.#reset();
  }

  get snapshot() {
    return { player: this.#player, aliens: this.#aliens, beam: this.#beam };
  }

  get score() {
    return this.#score;
  }

  /** Current speed: player-selected speed plus a bonus for earned points. */
  get speed() {
    const bonus = Math.floor(this.#score / SPEED_UP_SCORE_STEP);
    return Math.min(MAX_SPEED, this.#baseSpeed + bonus);
  }

  /** Discrete delay multiplier: higher speed means a smaller multiplier (1…MAX_SPEED). */
  get delayMultiplier() {
    return MAX_SPEED + 1 - this.speed;
  }

  /** Interval between alien steps = discrete value × time constant. */
  get tickInterval() {
    return this.delayMultiplier * TICK_TIME_CONSTANT_MS;
  }

  start(speed) {
    Game.#validateSpeed(speed);
    this.stop();
    this.#baseSpeed = speed;
    this.#reset();
    this.#running = true;

    this.#emit('scorechange', { score: this.#score });
    this.#emit('speedchange', { speed: this.speed });
    this.#emit('update');
    this.#scheduleTick();
  }

  stop() {
    this.#running = false;
    clearTimeout(this.#tickTimer);
    clearTimeout(this.#beamTimer);
  }

  moveLeft() {
    this.#movePlayer(() => this.#player.moveLeft());
  }

  moveRight() {
    this.#movePlayer(() => this.#player.moveRight());
  }

  shoot() {
    if (!this.#running) return;

    const target = this.#findTarget();
    this.#beam = { col: this.#player.col, fromRow: this.#player.row, toRow: target?.row ?? -1 };

    if (target) this.#destroyAlien(target);

    clearTimeout(this.#beamTimer);
    this.#beamTimer = setTimeout(() => {
      this.#beam = null;
      this.#emit('update');
    }, BEAM_DURATION_MS);

    this.#emit('update');
  }

  static #validateSpeed(speed) {
    const isValid = Number.isInteger(speed) && speed >= SPEED_RANGE.min && speed <= SPEED_RANGE.max;
    if (!isValid) {
      throw new InvalidSpeedError(
        `Speed must be an integer from ${SPEED_RANGE.min} to ${SPEED_RANGE.max}`,
      );
    }
  }

  #reset() {
    this.#score = 0;
    this.#beam = null;
    this.#player = new PlayerShip();
    this.#aliens = createWave();
  }

  #movePlayer(move) {
    if (!this.#running) return;
    try {
      move();
    } catch (error) {
      // Trying to leave the playfield is not a game error — just ignore it.
      if (!(error instanceof OutOfBoundsError)) throw error;
      return;
    }
    this.#emit('update');
  }

  /** The nearest living alien ship in the player's column. */
  #findTarget() {
    return this.#aliens
      .filter((alien) => alien.col === this.#player.col)
      .reduce((nearest, alien) => (!nearest || alien.row > nearest.row ? alien : nearest), null);
  }

  #destroyAlien(alien) {
    const previousSpeed = this.speed;

    alien.destroy();
    this.#aliens = this.#aliens.filter((item) => !item.isDestroyed);
    this.#score += POINTS_PER_ALIEN;
    this.#emit('scorechange', { score: this.#score });

    if (this.speed !== previousSpeed) this.#emit('speedchange', { speed: this.speed });
    if (this.#aliens.length === 0) this.#aliens = createWave();
  }

  #scheduleTick() {
    this.#tickTimer = setTimeout(() => this.#tick(), this.tickInterval);
  }

  #tick() {
    this.#aliens.forEach((alien) => alien.descend());

    const reachedPlayer = this.#aliens.some((alien) => alien.row >= this.#player.row);
    if (reachedPlayer) {
      this.#gameOver();
      return;
    }

    this.#emit('update');
    this.#scheduleTick();
  }

  #gameOver() {
    this.stop();
    this.#emit('update');
    this.#emit('gameover', { score: this.#score });
  }

  #emit(type, detail = {}) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }
}
