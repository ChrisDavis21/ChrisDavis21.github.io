// Turns the list of pieces on a collection page into a tappable photo.
// Each <li data-x data-y> holds the piece's position as a percentage of the photo.
(() => {
  const viewer = document.querySelector('.viewer');
  const items = [...document.querySelectorAll('.pieces li')];
  if (!viewer || !items.length) return;
  document.documentElement.classList.add('js');

  const stage = viewer.querySelector('.stage');
  const plane = viewer.querySelector('.plane');
  const said = viewer.querySelector('.said');
  const count = viewer.querySelector('.count');
  const small = matchMedia('(max-width:900px)');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let now = 0;

  // On a phone the photo stays large and you drag it; on a desktop it fits.
  const size = () => {
    plane.style.width = small.matches ? plane.dataset.phone + 'px' : '100%';
    plane.style.maxWidth = small.matches ? 'none' : plane.dataset.max + 'px';
  };

  const pins = items.map((li, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pin';
    b.style.left = li.dataset.x + '%';
    b.style.top = li.dataset.y + '%';
    b.setAttribute('aria-label', li.querySelector('h3').textContent);
    b.onclick = () => pick(i);
    plane.append(b);
    return b;
  });

  function pick(i, jump) {
    now = (i + items.length) % items.length;
    pins.forEach((p, k) => p.setAttribute('aria-pressed', k === now));
    said.replaceChildren();
    const h = document.createElement('h2');
    h.textContent = items[now].querySelector('h3').textContent;
    said.append(h, ...[...items[now].querySelectorAll('p')].map(p => p.cloneNode(true)));
    count.textContent = `${now + 1} of ${items.length}`;
    stage.scrollTo({
      left: pins[now].offsetLeft + 22 - stage.clientWidth / 2,
      top: pins[now].offsetTop + 22 - stage.clientHeight / 2,
      behavior: jump || still.matches ? 'auto' : 'smooth'
    });
  }

  viewer.querySelector('.prev').onclick = () => pick(now - 1);
  viewer.querySelector('.next').onclick = () => pick(now + 1);

  // Names in the list below also open the piece in the photo.
  items.forEach((li, i) => {
    const h = li.querySelector('h3'), b = document.createElement('button');
    b.type = 'button';
    b.textContent = h.textContent;
    b.onclick = () => { viewer.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); pick(i); };
    h.replaceChildren(b);
  });

  size();
  small.addEventListener('change', () => { size(); pick(now, true); });
  pick(0, true);
})();
