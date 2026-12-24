// Edit names and levels here
const PEOPLE = {
  nayan:   { name: '😶' },
  pradnya: { name: '😶‍🌫️' }
};
const screen = document.getElementById('screen');
// With sync on, you can tick only your own tasks
window.me = FIREBASE_CONFIG ? '' : undefined;

function home() {
  const now = new Date();
  const date = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const time = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
  const cards = Object.entries(PEOPLE).map(([id, p]) =>
    `<a class="card" href="#/${id}">${p.name}</a>`).join('');
  screen.innerHTML = `<div class="center"><h1>${date}</h1><p class="dim">${time}</p>
    <div class="people">${cards}</div></div>`;
}

const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Saved on this device; sync.js copies it to the cloud
function load(id, date) {
  try { return JSON.parse(localStorage.getItem(`${id}:${date}`)) || {}; } catch { return {}; }
}
function save(id, date, done) {
  try { localStorage.setItem(`${id}:${date}`, JSON.stringify(done)); } catch {}
  window.cloudSave?.(id, date, done);
}

function calendar(id, month) {
  const [y, m] = month.split('-').map(Number);
  const first = new Date(y, m - 1, 1);
  const days = new Date(y, m, 0).getDate();
  const link = d => `#/${id}/${ymd(d).slice(0, 7)}`;
  let cells = ['S', 'M', 'T', 'W', 'Th', 'F', 'Sa'].map(d => `<span class="dim">${d}</span>`).join('');
  cells += '<span></span>'.repeat(first.getDay());
  for (let d = 1; d <= days; d++) {
    const date = `${month}-${pad(d)}`;
    const done = load(id, date);
    const tasks = tasksFor(id, date);
    const cls = [date === ymd(new Date()) ? 'today' : '', tasks.length && tasks.every(t => done[t.name]) ? 'done' : ''].join(' ');
    cells += `<a class="day ${cls}" href="#/${id}/${date}">${d}</a>`;
  }
  screen.innerHTML = `<h2>${PEOPLE[id].name}</h2>
    <div class="month">
      <a href="${link(new Date(y, m - 2, 1))}">‹</a>
      <b>${first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b>
      <a href="${link(new Date(y, m, 1))}">›</a>
    </div>
    <div class="grid">${cells}</div>`;
}

function day(id, date) {
  const done = load(id, date);
  const title = new Date(date + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const item = ([text, url]) => SOLUTIONS[slugOf(url)]
    ? `<a class="link" href="#/${id}/p/${slugOf(url)}">${text} →</a>`
    : url
    ? `<a class="link" href="${url}" target="_blank" rel="noopener">${text} ↗</a>`
    : `<span class="link">${text}</span>`;
  const tasks = tasksFor(id, date);
  screen.innerHTML = `<h2>${title}</h2><p class="dim">${PEOPLE[id].name}</p>` + (tasks.map(t =>
    `<div class="box"><label class="task"><input type="checkbox" value="${t.name}" ${done[t.name] ? 'checked' : ''} ${window.me !== undefined && window.me !== id ? 'disabled' : ''}>
     <span>${t.name}</span><small class="dim">${t.hours} h</small></label>${t.items.map(item).join('')}</div>`).join('')
    || '<p class="dim">No plan for this day.</p>');
  screen.querySelectorAll('input').forEach(box => box.onchange = () => {
    done[box.value] = box.checked;
    save(id, date, done);
  });
}

const slugOf = url => url.split('/problems/')[1]?.replace('/', '');

function problem(slug) {
  const [time, code] = SOLUTIONS[slug];
  const name = slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  screen.innerHTML = `<h2>${name}</h2><p class="dim">Time: ${time}. Try it yourself first.</p>
    <a class="box open" href="https://leetcode.com/problems/${slug}/" target="_blank" rel="noopener">Open problem ↗</a>
    ${VIDEOS[slug] ? `<a class="box open" href="https://www.youtube.com/watch?v=${VIDEOS[slug]}" target="_blank" rel="noopener">Watch video ↗</a>` : ''}
    <details class="box"><summary>Python solution</summary><pre></pre></details>`;
  screen.querySelector('pre').textContent = code;
}

function route() {
  const [id, when, slug] = location.hash.slice(2).split('/');
  if (!PEOPLE[id]) return home();
  if (when === 'p' && SOLUTIONS[slug]) problem(slug);
  else if (when && when.length === 10) day(id, when);
  else calendar(id, when || ymd(new Date()).slice(0, 7));
}

window.addEventListener('hashchange', route);
setInterval(() => { if (!location.hash.slice(2)) home(); }, 30000);
route();
