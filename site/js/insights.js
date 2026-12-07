/* Resource Center: section tabs (All, Cost Control Corner, Articles, Blog...).
   Tabs are built from the sections on the page and only appear once there
   are two or more sections. */
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.querySelector('.ins-filters');
  // hidden sections (no content yet) get no tab
  const sections = Array.from(document.querySelectorAll('.ins-hub .ins-section:not([hidden])'));
  const featuredWrap = document.querySelector('.ins-featured-wrap');
  const featured = featuredWrap && featuredWrap.querySelector('.ins-card');
  if (!bar || sections.length < 2) return;

  const make = (label, value) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ins-chip'; b.textContent = label;
    b.dataset.value = value; b.setAttribute('aria-pressed', value === '' ? 'true' : 'false');
    bar.appendChild(b);
  };
  make('All', '');
  sections.forEach(s => make(s.dataset.section, s.dataset.section));
  bar.hidden = false;

  bar.addEventListener('click', e => {
    const chip = e.target.closest('.ins-chip');
    if (!chip) return;
    bar.querySelectorAll('.ins-chip').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    const v = chip.dataset.value;
    sections.forEach(s => { s.hidden = !!v && s.dataset.section !== v; });
    if (featuredWrap) featuredWrap.hidden = !!v && (!featured || featured.dataset.section !== v);
  });
});
