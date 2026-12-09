import { read, save, download } from './device.js';
import { conflicts, calendar } from './task-logic.js?v=task2';
const buttons = [...document.querySelectorAll('[data-agenda]')],
  only = document.getElementById('my-agenda'),
  status = document.getElementById('agenda-status');
let saved = read('gather:agenda', []);
if (!Array.isArray(saved)) saved = [];
function events() {
  return buttons
    .filter((b) => saved.includes(b.dataset.agenda))
    .map((b) => ({
      id: b.dataset.agenda,
      title: b.dataset.title,
      start: b.dataset.start,
      end: b.dataset.end,
    }));
}
function update() {
  for (const b of buttons) {
    const chosen = saved.includes(b.dataset.agenda);
    b.setAttribute('aria-pressed', String(chosen));
    b.textContent = chosen ? 'Remove from my agenda' : 'Add to my agenda';
  }
  const chosen = events(),
    overlap = conflicts(chosen);
  status.textContent =
    chosen.length +
    ' saved' +
    (overlap ? ' · Time conflict: two selected sessions overlap' : '');
  status.classList.toggle('conflict', overlap);
  document.dispatchEvent(new Event('task:filter'));
}
for (const b of buttons)
  b.addEventListener('click', () => {
    const id = b.dataset.agenda;
    saved = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
    save('gather:agenda', saved);
    update();
  });
only.addEventListener('change', update);
document.getElementById('export-agenda').addEventListener('click', () => {
  const es = events();
  if (!es.length) {
    status.textContent = 'Select a session before exporting.';
    return;
  }
  download('gather-agenda.ics', calendar(es), 'text/calendar');
});
update();
