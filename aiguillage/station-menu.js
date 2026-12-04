const menu = document.querySelector('.station-menu');
const header = menu.closest('.top');
const stations = [...menu.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  chapter: document.getElementById(link.hash.slice(1))
}));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let activeLink;
let frame = 0;

function centerStation(link, behavior) {
  const menuBounds = menu.getBoundingClientRect();
  const linkBounds = link.getBoundingClientRect();
  const offset = linkBounds.left - menuBounds.left + (linkBounds.width - menu.clientWidth) / 2;
  menu.scrollTo({ left: menu.scrollLeft + offset, behavior });
}

function syncStation() {
  frame = 0;
  const headerBottom = header.getBoundingClientRect().bottom;
  const readingLine = headerBottom + (window.innerHeight - headerBottom) * 0.18;
  let visible = stations[0];
  for (const station of stations) {
    if (station.chapter.getBoundingClientRect().top > readingLine) break;
    visible = station;
  }

  if (visible.link === activeLink) return;
  const behavior = activeLink && !reducedMotion.matches ? 'smooth' : 'auto';
  activeLink?.removeAttribute('aria-current');
  activeLink = visible.link;
  activeLink.setAttribute('aria-current', 'location');
  centerStation(activeLink, behavior);
}

function scheduleSync() {
  if (!frame) frame = requestAnimationFrame(syncStation);
}

menu.addEventListener('wheel', (event) => {
  const { deltaX, deltaY, deltaMode } = event;
  if (!event.cancelable || event.ctrlKey || event.shiftKey || Math.abs(deltaY) <= Math.abs(deltaX)) return;

  const start = menu.scrollLeft;
  const end = menu.scrollWidth - menu.clientWidth;
  if (end <= 0 || (deltaY < 0 && start <= 0) || (deltaY > 0 && start >= end - 1)) return;

  const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
    : deltaMode === WheelEvent.DOM_DELTA_PAGE ? menu.clientWidth : 1;
  event.preventDefault();
  menu.scrollTo({ left: start + deltaY * unit, behavior: 'instant' });
}, { passive: false });

window.addEventListener('scroll', scheduleSync, { passive: true });
window.addEventListener('hashchange', scheduleSync);
window.addEventListener('pageshow', scheduleSync);
window.addEventListener('resize', () => {
  if (activeLink) centerStation(activeLink, 'auto');
  scheduleSync();
});
scheduleSync();
