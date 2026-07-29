// Simple hash router
const listeners = [];

export function onRoute(fn) { listeners.push(fn); }

export function parseHash() {
  const raw = window.location.hash.slice(1) || '/';
  const [path, search] = raw.split('?');
  const params = new URLSearchParams(search || '');
  return { path: path || '/', params };
}

export function navigate(hash) {
  window.location.hash = hash;
}

function fire() {
  const route = parseHash();
  listeners.forEach((fn) => fn(route));
}

window.addEventListener('hashchange', fire);
window.addEventListener('load', fire);
