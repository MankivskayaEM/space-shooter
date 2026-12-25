import { SPEED_RANGE } from '../config.js';
import { requireElement } from '../utils/dom.js';

const pad = (value) => String(value).padStart(2, '0');

/** Side panel: score, speed, start form, status. */
export class Hud {
  #score = requireElement('#score');
  #speed = requireElement('#speed');
  #status = requireElement('#status');
  #form = requireElement('#start-form');
  #startButton = requireElement('#start-button');
  #select = requireElement('#speed-select');

  constructor() {
    this.#populateSpeedOptions();
    this.setSpeed(SPEED_RANGE.min);
  }

  /** Subscribes to start; the handler receives the selected speed. */
  onStart(handler) {
    this.#form.addEventListener('submit', (event) => {
      event.preventDefault();
      document.activeElement?.blur(); // so Space shoots instead of pressing the button
      handler(Number(this.#select.value));
    });
  }

  /** Switches the start button label between "Start" and "Restart". */
  setRestartMode(isRestart) {
    this.#startButton.textContent = isRestart ? 'Restart' : 'Start';
  }

  setScore(score) {
    this.#score.textContent = String(score);
  }

  setSpeed(speed) {
    this.#speed.textContent = pad(speed);
  }

  setStatus(message = '', tone = 'info') {
    this.#status.textContent = message;
    this.#status.dataset.tone = tone;
  }

  #populateSpeedOptions() {
    const options = [];
    for (let value = SPEED_RANGE.min; value <= SPEED_RANGE.max; value++) {
      options.push(new Option(pad(value), String(value)));
    }
    this.#select.replaceChildren(...options);
  }
}
