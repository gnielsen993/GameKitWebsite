// Three real FreeCell screens. Only the surrounding stage changes color.
(() => {
  const studio = document.querySelector('.studio');
  const options = [...studio.querySelectorAll('[data-theme]')];
  const gallery = studio.querySelector('.lookbook');
  const looks = gallery.querySelectorAll('[data-look]');
  const descriptions = ['Classic pairs green felt with cream.', 'Moody sets the cards on a dark table.', 'Sweet gives the table a pink finish.'];
  let selected = 0;

  function select(index) {
    selected = index;
    studio.dataset.palette = options[index].dataset.theme;
    studio.querySelector('.color-name').textContent = options[index].textContent;
    studio.querySelector('#theme-description').textContent = descriptions[index] + ' Try 35 themes in the app or make your own.';
    options.forEach((option, i) => {
      option.setAttribute('aria-pressed', String(i === index));
      looks[i].dataset.place = ['center', 'right', 'left'][(i - index + 3) % 3];
      looks[i].setAttribute('aria-label', (i === index ? 'Open full screenshot of ' : 'Preview ') + option.textContent);
    });
  }

  options.forEach((option, i) => {
    option.addEventListener('click', () => select(i));
    looks[i].addEventListener('click', event => {
      if (i === selected || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      select(i);
    });
  });
  let start;
  gallery.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  gallery.addEventListener('touchcancel', () => { start = null; });
  gallery.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = start.clientX - end.clientX;
    if (Math.abs(dx) > Math.max(48, Math.abs(start.clientY - end.clientY))) {
      select((selected + (dx > 0 ? 1 : 2)) % 3);
    }
    start = null;
  });
  studio.querySelector('.theme-options').hidden = false;
  select(0);
})();
