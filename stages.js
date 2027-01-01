const stages = [...document.querySelectorAll('.stage')];
const controls = document.querySelector('.controls');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const label = document.getElementById('page-label');
const dots = [...document.querySelectorAll('.dots i')];
const stageDurations = [0, 9000, 14000, 16000, 16000, 0];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let advanceTimer, transitionTimer;
function scheduleAdvance() {
  clearTimeout(advanceTimer);
  if (!document.hidden && current > 0 && current < stages.length - 1) {
    advanceTimer = setTimeout(() => show(current + 1), stageDurations[current] || 12000);
  }
}
function show(index) {
  const target = Math.max(0, Math.min(stages.length - 1, index));
  if (target === current) { scheduleAdvance(); return; }
  clearTimeout(advanceTimer);
  clearTimeout(transitionTimer);
  const previous = current;
  const direction = target > previous ? 'forward' : 'backward';
  stages.forEach((stage, i) => {
    stage.classList.remove('transition-enter-forward','transition-enter-backward','transition-exit-forward','transition-exit-backward');
    stage.hidden = i !== previous && i !== target;
    stage.classList.toggle('active', i === target);
    stage.inert = i !== target;
  });
  current = target;
  stages[previous].hidden = true;
  if (!reducedMotion.matches) {
    stages[target].classList.add(`transition-enter-${direction}`);
    transitionTimer = setTimeout(() => {
      stages[target].classList.remove(`transition-enter-${direction}`);
    }, 600);
  }
  controls.hidden = current === 0;
  prev.disabled = current === 1;
  next.hidden = current === stages.length - 1;
  label.textContent = `0${current} / 0${stages.length - 1}`;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === current - 1));
  const heading = stages[current].querySelector('h2');
  if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({preventScroll:true}); }
  else if (!current) document.querySelector('[data-next]').focus({preventScroll:true});
  window.scrollTo(0, 0);
  scheduleAdvance();
}
document.addEventListener('visibilitychange', scheduleAdvance);
let openingLetter = false;
const letterEffect = document.querySelector('.opening-effect');
document.querySelector('[data-next]').addEventListener('click', () => {
  if (openingLetter) return;
  if (reducedMotion.matches) { show(1); return; }
  openingLetter = true;
  letterEffect.classList.add('playing');
  setTimeout(() => { show(1); letterEffect.classList.remove('playing'); openingLetter = false; }, 1550);
});
prev.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
document.getElementById('restart').addEventListener('click', () => show(0));
const music = document.getElementById('music');
music.volume = 0.4;
let musicStarted = false;
document.querySelector('[data-next]').addEventListener('click', () => {
  if (!musicStarted) { musicStarted = true; music.play().catch(() => { musicStarted = false; }); }
});
const muteButton = document.getElementById('music-toggle');
muteButton.addEventListener('click', () => {
  music.muted = !music.muted;
  muteButton.setAttribute('aria-pressed', String(music.muted));
  muteButton.querySelector('span').textContent = music.muted ? 'UNMUTE MUSIC' : 'MUTE MUSIC';
});
