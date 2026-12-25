import { KEY_BINDINGS, REPEATABLE_ACTIONS } from './config.js';
import { InvalidSpeedError } from './errors.js';
import { Game } from './game/Game.js';
import { KeyboardController } from './input/KeyboardController.js';
import { Hud } from './ui/Hud.js';
import { Renderer } from './ui/Renderer.js';
import { requireElement } from './utils/dom.js';

function bootstrap() {
  const hud = new Hud();
  const renderer = new Renderer(requireElement('#game-canvas'));
  const game = new Game();

  game.addEventListener('update', () => renderer.render(game.snapshot));
  game.addEventListener('scorechange', ({ detail }) => hud.setScore(detail.score));
  game.addEventListener('speedchange', ({ detail }) => hud.setSpeed(detail.speed));
  game.addEventListener('gameover', ({ detail }) => {
    hud.setStatus(`Game over. Score: ${detail.score}`, 'error');
  });

  hud.onStart((speed) => {
    try {
      game.start(speed);
      hud.setStatus('');
      hud.setRestartMode(true);
    } catch (error) {
      if (!(error instanceof InvalidSpeedError)) throw error;
      hud.setStatus(error.message, 'error');
    }
  });

  new KeyboardController(KEY_BINDINGS, {
    moveLeft: () => game.moveLeft(),
    moveRight: () => game.moveRight(),
    shoot: () => game.shoot(),
  }, { repeatable: REPEATABLE_ACTIONS }).attach();

  renderer.render(game.snapshot);
}

try {
  bootstrap();
} catch (error) {
  console.error(error);
  const notice = document.createElement('p');
  notice.className = 'fatal-error';
  notice.setAttribute('role', 'alert');
  notice.textContent = `Failed to start the game: ${error.message}`;
  document.body.prepend(notice);
}
