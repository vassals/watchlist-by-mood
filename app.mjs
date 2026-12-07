import { picks, filterPicks, randomPick } from './app-data.mjs';

const $ = id => document.getElementById(id);
const storageKey = 'watchlist-by-mood-v1';
let saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(stored)) saved = new Set(stored);
} catch { /* The picker also works without storage. */ }

const matches = () => filterPicks(picks, $('mood').value, $('format').value)
  .filter(([, , , , path]) => !$('saved').checked || saved.has(path));

function render() {
  const items = matches();
  $('count').textContent = items.length ? `${items.length} ${items.length === 1 ? 'pick' : 'picks'}` : 'No matches. Try another filter.';
  $('pick').disabled = items.length === 0;
  $('titles').replaceChildren(...items.map(([name, kind, mood, reason, path]) => {
    const card = $('card').content.cloneNode(true);
    const link = card.querySelector('a');
    const button = card.querySelector('button');
    link.href = new URL(path, 'https://addictin.online/');
    link.textContent = name;
    card.querySelector('.tag').textContent = `${kind} · ${mood}`;
    card.querySelector('.why').textContent = reason;
    button.dataset.path = path;
    button.setAttribute('aria-label', `Save ${name}`);
    button.setAttribute('aria-pressed', saved.has(path));
    button.textContent = saved.has(path) ? 'Saved' : 'Save';
    return card;
  }));
}

for (const id of ['mood', 'format', 'saved']) {
  $(id).addEventListener('change', () => { $('chosen').replaceChildren(); render(); });
}
$('titles').addEventListener('click', event => {
  const path = event.target.closest('button[data-path]')?.dataset.path;
  if (!path) return;
  if (saved.has(path)) saved.delete(path); else saved.add(path);
  try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch { /* Keep the in-memory shortlist. */ }
  $('chosen').replaceChildren();
  render();
  const replacement = [...$('titles').querySelectorAll('button')].find(button => button.dataset.path === path);
  (replacement || $('saved')).focus();
});
$('pick').addEventListener('click', () => {
  const previous = $('chosen').querySelector('a')?.pathname;
  const items = matches();
  const choice = randomPick(items.length > 1 ? items.filter(item => item[4] !== previous) : items);
  if (!choice) return;
  const link = document.createElement('a');
  link.href = new URL(choice[4], 'https://addictin.online/');
  link.textContent = choice[0];
  $('chosen').replaceChildren('Tonight’s pick: ', link);
});
render();
