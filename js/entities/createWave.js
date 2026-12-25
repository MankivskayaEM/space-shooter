import { GRID, ROW_COLOR_PAIRS, WAVE_LAYOUT } from '../config.js';
import { AlienShip } from './AlienShip.js';

/** Generates a new alien wave as a centered "pyramid". */
export function createWave() {
  return WAVE_LAYOUT.flatMap((count, row) => {
    const offset = (GRID.cols - count) / 2;
    const palette = ROW_COLOR_PAIRS[row % ROW_COLOR_PAIRS.length];

    return Array.from({ length: count }, (_, index) => {
      const col = offset + index;
      return new AlienShip({ col, row, color: palette[col % palette.length] });
    });
  });
}
