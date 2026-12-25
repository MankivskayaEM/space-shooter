/** All of the game's "magic" values live in one place. */

/** Size of one cell (square) in pixels. */
export const CELL_SIZE = 40;

/** Playfield size in cells: width × height. */
export const GRID = Object.freeze({ cols: 8, rows: 11 });

/** Points awarded for each destroyed alien ship. */
export const POINTS_PER_ALIEN = 100;

/** Every N points the aliens' speed increases by 1. */
export const SPEED_UP_SCORE_STEP = 10000;

/** Discrete speed levels selectable in the form. */
export const SPEED_RANGE = Object.freeze({ min: 1, max: 10 });

/** Upper speed limit, including the automatic score-based increase. */
export const MAX_SPEED = 20;

/**
 * Time constant (tuned experimentally).
 * Step interval = discrete delay multiplier × TICK_TIME_CONSTANT_MS,
 * where multiplier = MAX_SPEED + 1 − speed (higher speed means a smaller multiplier).
 * Example: speed 1 → 20 × 150 = 3000 ms, speed 20 → 1 × 150 = 150 ms.
 */
export const TICK_TIME_CONSTANT_MS = 150;

export const BEAM_DURATION_MS = 120;

/** Number of ships in each row of a wave. */
export const WAVE_LAYOUT = Object.freeze([8, 8, 6, 4, 2]);

/** Color pairs alternating across rows and columns (as in the mockup). */
export const ROW_COLOR_PAIRS = Object.freeze([
  ['#00e5ff', '#2979ff'],
  ['#00ffc8', '#8fa4ff'],
]);

/** Transparent border around each ship, in pixels (the background shows through). */
export const SHIP_BORDER_PX = 2;

export const PLAYER_COLOR = '#b266ff';
export const BEAM_COLOR = '#ff4d4d';
export const GRID_LINE_COLOR = 'rgba(255, 255, 255, 0.06)';

/** Actions that may auto-repeat while a key is held (shooting must not: one press = one shot). */
export const REPEATABLE_ACTIONS = Object.freeze(['moveLeft', 'moveRight']);

/** Maps actions to `KeyboardEvent.code` values. */
export const KEY_BINDINGS = Object.freeze({
  moveLeft: ['ArrowLeft', 'KeyA'],
  moveRight: ['ArrowRight', 'KeyD'],
  shoot: ['Space'],
});
