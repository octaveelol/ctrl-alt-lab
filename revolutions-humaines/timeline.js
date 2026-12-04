const designs = [
  ['orbite', 'Orbite'],
  ['gazette', 'La Gazette'],
  ['pavillons', 'Les Pavillons'],
  ['aiguillage', 'Aiguillage']
];
const chapters = [...historical, ...imagined];
const timeline = document.querySelector('#timeline');
const rail = document.querySelector('#rail');
const variants = document.querySelector('#variants');
let mode = 'orbite';
let active = '2006';

const href = (design, stop) => '#' + design + '/' + stop;
const label = (chapter) => chapter.bridge ? 'Scénario imaginé' : 'Faits documentés';
const palette = (chapter) => `--accent:${chapter.color};--ink:${chapter.ink};--ground:${chapter.dark}`;

function nav() {
  variants.innerHTML = designs.map(([id,text]) => `<a data-design="${id}" href="${href(id, active)}">${text}</a>`).join('');
  rail.innerHTML = chapters.map(chapter => `<a data-stop="${chapter.year}" style="${palette(chapter)}" href="${href(mode, chapter.year)}" aria-label="${chapter.year} · ${chapter.title}"><i aria-hidden="true"></i><span>${chapter.year}</span></a>`).join('');
}

function setActive(stop) {
  active = stop;
  for (const link of rail.querySelectorAll('a')) {
    if (link.dataset.stop === stop) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  for (const link of variants.querySelectorAll('a')) {
    link.href = href(link.dataset.design, stop);
    if (link.dataset.design === mode) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

function article(chapter) {
  const statusClass = chapter.bridge ? ' imagined' : '';
  const loading = chapter.year === 2006 ? 'eager' : 'lazy';
  const extra = chapter.bridge ? `<p class="bridge"><strong>Le lien avec aujourd’hui</strong> ${chapter.bridge}</p>` : '';
  const sources = chapter.source.map(([title,url]) => `<a href="${url}">${title}</a>`).join('');
  const counterpart = chapter.year === 2026 ? 2034 : chapter.year === 2034 ? 2026 : null;
  return `<article id="stop-${chapter.year}" class="chapter${statusClass}" style="${palette(chapter)}" aria-labelledby="heading-${chapter.year}">
    <div class="chapter-inner">
      <div class="date"><span>${chapter.year}</span><a class="permalink" href="${href(mode, chapter.year)}" aria-label="Lien direct vers ${chapter.year}">#</a></div>
      <figure class="picture">
        <img src="assets/${chapter.photo}.webp" alt="${chapter.caption}" loading="${loading}" decoding="async">
        <figcaption>${chapter.caption}</figcaption>
      </figure>
      <div class="copy">
        <p class="meta">${label(chapter)} <span aria-hidden="true">/</span> ${chapter.theme}</p>
        <h2 tabindex="-1" id="heading-${chapter.year}">${chapter.title}</h2>
        ${chapter.span && chapter.span !== String(chapter.year) ? `<p class="span">Repères ${chapter.span}</p>` : ''}
        <p class="chapter-text">${chapter.text}</p>
        ${extra}
        <details class="sources"><summary>${chapter.bridge ? 'Référence' : chapter.source.length > 1 ? 'Sources' : 'Source'}</summary><div>${sources}</div></details>
        ${counterpart ? `<a class="connection" href="${href(mode, counterpart)}">Même ligne · ${counterpart}</a>` : ''}
      </div>
    </div>
  </article>`;
}

function render() {
  document.body.dataset.mode = mode;
  nav();
  document.querySelector('.brand').href = href(mode, '2006');
  document.querySelector('.skip').href = href(mode, '2006');
  document.querySelector('.credit-link').href = href(mode, 'credits');
  timeline.innerHTML = `
    <div class="edition">
      <span class="edition-range">2006 — 2046</span>
      <h1>${{orbite:'Révolutions humaines',gazette:'La Gazette de demain',pavillons:'Les Pavillons du futur',aiguillage:'Les lignes du temps'}[mode]}</h1>
      <span class="edition-note">Découvertes &amp; futurs possibles</span>
    </div>
    ${historical.map(article).join('')}
    <section class="portal" aria-labelledby="portal-title">
      <p class="meta">2030–2046 · Fiction</p>
      <h2 id="portal-title">Vous entrez dans<br>le musée du futur</h2>
      <p>Les images et les objets de cette partie accompagnent des scènes imaginées à partir de recherches et de technologies réelles.</p>
      <a href="${href(mode, '2030')}">Entrer en 2030</a>
    </section>
    ${imagined.map(article).join('')}
    <footer id="stop-credits" class="credits" aria-labelledby="credits-title">
      <h2 id="credits-title" tabindex="-1">Crédits des visuels</h2>
      <p>Les images ont été redimensionnées et converties en WebP. Le cadrage varie selon la maquette.</p>
      <ul>${credits.map(([title,author,licence,source,licenceUrl])=>`<li><a href="${source}">${title}</a> · ${author} · ${licenceUrl ? `<a href="${licenceUrl}">${licence}</a>` : licence}</li>`).join('')}
        <li>Burger en capsule et Vitrine des objets ordinaires · images de fiction générées pour cette maquette.</li>
      </ul>
      <a class="back" href="${href(mode, '2006')}">Revenir en 2006</a>
    </footer>`;
  setActive(active);
}

function route() {
  const [design, stop] = location.hash.slice(1).split('/');
  const recognized = designs.some(([id]) => id === design);
  const knownStop = chapters.some(chapter => String(chapter.year) === stop);
  return [recognized ? design : 'orbite', knownStop || stop === 'credits' ? stop : '2006'];
}

function showRoute(moveFocus) {
  const [nextMode, stop] = route();
  if (!timeline.hasChildNodes() || nextMode !== mode) {
    mode = nextMode;
    active = stop;
    render();
  }
  setActive(stop);
  const section = document.getElementById('stop-' + stop);
  if (stop === '2006') window.scrollTo(0,0);
  else section.scrollIntoView({block:'start'});
  if (moveFocus) section.querySelector('h2').focus({preventScroll:true});
}

function locateVisibleStop() {
  const line = window.innerHeight * .42;
  let visible = '2006';
  for (const section of timeline.querySelectorAll('[id^="stop-"]')) {
    if(section.getBoundingClientRect().top > line) break;
    visible = section.id.slice(5);
  }
  if (visible !== active) setActive(visible);
}

let scheduled = false;
addEventListener('scroll', () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { scheduled = false; locateVisibleStop(); });
}, {passive: true});

addEventListener('hashchange', () => showRoute(true));
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    showRoute(true);
  }
});
showRoute(false);
