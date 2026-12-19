// One unfinished row of a small Nonogram. Derive both sets of clues from the picture.
(() => {
  const preview = document.querySelector('.coffee');
  const grid = preview.querySelector('.coffee-grid');
  const status = preview.querySelector('[role="status"]');
  const prompt = status.textContent;
  const cup = [
    '001010000',
    '010100000',
    '001010000',
    '000000000',
    '111111110',
    '111111001',
    '111111110',
    '011110000',
    '000000000'
  ];
  const row = 7;
  const choices = [];

  function label(text, className) {
    const cell = document.createElement('span');
    cell.className = className;
    cell.textContent = text;
    cell.setAttribute('aria-hidden', 'true');
    grid.append(cell);
  }

  function clue(line) {
    return (line.match(/1+/g) || ['']).map(run => run.length).join(' ');
  }

  label('', 'corner');
  cup.forEach((_, x) => label(clue(cup.map(line => line[x]).join('')).replaceAll(' ', '\n'), 'column'));
  cup.forEach((line, y) => {
    label(clue(line), 'row');
    [...line].forEach((value, x) => {
      if (y !== row || x > 5 || x === 1) {
        label(value === '1' ? '' : '×', value === '1' ? 'ink' : 'mark');
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Column ' + (x + 1) + (value === '1' ? ', needs one more square' : ', already complete'));
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
        update();
      });
      choices.push({ button, filled: value === '1' });
      grid.append(button);
    });
  });

  function update() {
    const selected = choices.filter(choice => choice.button.getAttribute('aria-pressed') === 'true');
    const wrong = selected.some(choice => !choice.filled);
    const left = 3 - selected.length;
    grid.classList.toggle('solved', !wrong && left === 0);
    if (wrong) status.textContent = 'Tap the edge again to clear.';
    else if (left === 0) status.textContent = 'Cup complete. Coffee time.';
    else if (left === 3) status.textContent = prompt;
    else status.textContent = left === 1 ? 'One square left.' : 'Two squares left.';
  }

  preview.querySelector('.coffee-reset').addEventListener('click', () => {
    choices.forEach(({ button }) => button.setAttribute('aria-pressed', 'false'));
    update();
  });
  document.querySelector('.hero-proof').hidden = true;
  preview.hidden = false;
})();
