// The first horizontal clue on the Math Crossword screen below.
(() => {
  const sample = document.querySelector('.sample');
  const equation = sample.querySelector('.equation');
  const numbers = sample.querySelectorAll('.numbers button');
  function answer(value) {
    const correct = value === '6';
    equation.querySelector('span').textContent = value || '?';
    document.querySelector('.missing').textContent = value || '?';
    equation.setAttribute('aria-label', 'Seven plus ' + (value || 'what') + ' equals thirteen?');
    sample.querySelector('[role="status"]').textContent = !value ? 'Fill the blank.' :
      correct ? 'Correct. 7 + 6 = 13.' : 'That makes ' + (7 + Number(value)) + '. Try again.';
    numbers.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === value)));
    sample.classList.toggle('correct', correct);
  }
  numbers.forEach(button => button.addEventListener('click', () => answer(button.textContent)));
  sample.querySelector('.feedback button').addEventListener('click', () => answer(''));
  answer('');
  sample.hidden = false;
})();

// Use the same screens in the static articles and the pinned tour.
(() => {
  const tour = document.querySelector('#games');
  const chapters = [...tour.querySelectorAll('.chapter')];
  const dock = tour.querySelector('.chapters');
  const controls = dock.querySelectorAll('button');
  const shots = tour.querySelectorAll('.chapter-shot');
  const wide = matchMedia('(min-width: 801px) and (min-height: 650px)');
  let current = -1;

  function select(index) {
    if (current === index) return;
    current = index;
    chapters.forEach((chapter, i) => {
      chapter.classList.toggle('current', index === i);
      controls[i].setAttribute('aria-pressed', String(index === i));
      shots[i].hidden = index !== i;
    });
  }
  function follow() {
    if (!wide.matches) return;
    const distances = chapters.map(chapter => {
      const box = chapter.getBoundingClientRect();
      return Math.abs(box.top + box.height / 2 - innerHeight / 2);
    });
    select(distances.indexOf(Math.min(...distances)));
  }
  controls.forEach((control, i) => {
    dock.append(shots[i]);
    control.addEventListener('click', () => {
      select(i);
      if (wide.matches) chapters[i].scrollIntoView({ block: 'center' });
    });
  });
  dock.hidden = false;
  tour.classList.add('interactive');
  select(0);
  follow();
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow);
})();
