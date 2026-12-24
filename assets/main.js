/* Project filters, copy email, contact form. */
{
  const buttons = document.querySelectorAll('.filters button');
  for (const b of buttons) {
    b.addEventListener('click', () => {
      const f = b.dataset.f;
      for (const x of buttons) x.setAttribute('aria-pressed', String(x === b));
      for (const p of document.querySelectorAll('.proj')) p.hidden = f !== 'all' && p.dataset.cat !== f;
    });
  }

  const copy = document.getElementById('copy');
  if (copy) {
    copy.addEventListener('click', async () => {
      const email = document.getElementById('email').textContent.trim();
      try { await navigator.clipboard.writeText(email); copy.textContent = 'Copied ✓'; }
      catch (e) { copy.textContent = 'Select & copy'; }
      setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
    });
  }

  const form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (n) => form.elements.namedItem(n).value.trim();
      const name = val('name'), from = val('from'), msg = val('msg');
      const to = document.getElementById('email').textContent.trim();
      const body = `${msg}\n\n${name}\n${from}`;
      const link = `mailto:${to}?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent(body)}`;
      document.getElementById('formnote').textContent =
        `If your email app didn't open, send your message to ${to}.`;
      window.location.href = link;
    });
  }
}
