const clock = (tz) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const seoul = clock('Asia/Seoul'),
  get = (id) => document.getElementById(id);
const screens = { home: 'Music', jazz: 'Jazz', classic: 'Classic' };
const entrance = get('entrance'),
  studio = get('studio'),
  guide = get('guide'),
  nav = document.querySelector('.rooms');
const rooms = new Map();
let current = 'home',
  owner = null;
function claim(kind) {
  for (const room of rooms.values()) if (room.kind !== kind) room.leave();
  owner = kind;
}
function updateTitle() {
  const playing = rooms.get(owner)?.live;
  document.title =
    (playing ? '● ' + playing + ' · ' : '') +
    (current === 'home' ? 'Music Atlas · ILLVII' : screens[current] + ' Atlas · Music Atlas');
}
function place(initial = false) {
  const tag = location.hash.slice(1).toLowerCase();
  const next = tag === 'jazz' || tag === 'classic' ? tag : 'home';
  if (!initial && next === current) return;
  if (guide.open) guide.close();
  const from = current;
  rooms.get(from)?.beforeHide();
  current = next;
  const home = next === 'home';
  if (!home) claim(next);
  document.body.dataset.page = next;
  get('word').textContent = screens[next];
  entrance.hidden = !home;
  studio.hidden = home;
  nav.hidden = home;
  document.querySelector('.shortcuts').hidden = home;
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(
    document.body,
  ).backgroundColor;
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === '#' + next) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (!home) {
    const room = rooms.get(next);
    studio.replaceChildren(room.root);
    room.open();
  } else studio.replaceChildren();
  updateTitle();
  if (!initial) {
    const focus = home
      ? document.querySelector('#' + from + '-card .album-link')
      : nav.querySelector('[aria-current]');
    focus?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
function updateClock() {
  get('seoul').textContent = seoul.format(new Date());
}
function maintain() {
  updateClock();
  for (const room of rooms.values()) room.maintenance();
}
function tickAll() {
  for (const room of rooms.values()) room.tick();
}
get('about').onclick = () => guide.showModal();
get('close').onclick = () => guide.close();
document.addEventListener('keydown', (e) => {
  if (guide.open || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,select,textarea')) return;
  rooms.get(current)?.shortcuts(e);
});
window.addEventListener('hashchange', () => place());
window.addEventListener('pagehide', () => {
  for (const room of rooms.values()) room.leave();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    tickAll();
    maintain();
  }
});
paintIcons(document);
for (const kind of ['jazz', 'classic']) rooms.set(kind, createRoom(kind));
updateClock();
place(true);
setInterval(tickAll, 1000);
setInterval(maintain, 15000);
