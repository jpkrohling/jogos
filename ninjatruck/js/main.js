import { Game } from './game.js';

const canvas = document.getElementById('game');
const game = new Game(canvas);
game.start();

const fullscreenButton = document.getElementById('fullscreen');
if (document.fullscreenEnabled) {
  function updateFullscreen() {
    const active = document.fullscreenElement;
    fullscreenButton.title = active ? 'Sair da tela cheia' : 'Tela cheia';
    fullscreenButton.setAttribute('aria-label', fullscreenButton.title);
    fullscreenButton.querySelector('path').setAttribute('d', active
      ? 'M4 9H9V4 M20 9H15V4 M9 20V15H4 M15 20V15H20'
      : 'M9 4H4V9 M15 4H20V9 M4 15V20H9 M20 15V20H15');
  }
  fullscreenButton.hidden = false;
  updateFullscreen();
  document.addEventListener('fullscreenchange', updateFullscreen);
  fullscreenButton.onclick = async () => {
    fullscreenButton.blur();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn(error);
    }
  };
}
