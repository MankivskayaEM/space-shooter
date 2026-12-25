/** Turns key presses into named game actions. */
export class KeyboardController {
  #actionByCode = new Map();
  #handlers;
  #repeatable = new Set();
  #onKeyDown = (event) => {
    const action = this.#actionByCode.get(event.code);
    if (!action) return;

    event.preventDefault(); // stop arrows/Space from scrolling the page
    if (event.repeat && !this.#repeatable.has(action)) return; // holding a key must not repeat it
    this.#handlers[action]?.();
  };

  constructor(bindings, handlers, { repeatable = [] } = {}) {
    this.#handlers = handlers;
    this.#repeatable = new Set(repeatable);
    for (const [action, codes] of Object.entries(bindings)) {
      codes.forEach((code) => this.#actionByCode.set(code, action));
    }
  }

  attach(target = document) {
    target.addEventListener('keydown', this.#onKeyDown);
  }

  detach(target = document) {
    target.removeEventListener('keydown', this.#onKeyDown);
  }
}
