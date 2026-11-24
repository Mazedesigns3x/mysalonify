// A private reference preview must not submit the demo's forms.
addEventListener('submit', (event) => {
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);

// Watch the current page and the shared preview stylesheet without downloading them.
if (['localhost', '127.0.0.1'].includes(location.hostname)) {
  let revision;
  let timer;
  addEventListener('pagehide', () => clearTimeout(timer));

  async function checkRevision() {
    try {
      const response = await fetch(location.pathname, { method: 'HEAD', cache: 'no-store' });
      const current = response.ok && response.headers.get('X-Preview-Revision');
      if (current && revision && current !== revision) {
        location.reload();
        return;
      }
      if (current) revision = current;
    } catch {
      // The private server may be restarting; try again shortly.
    }
    timer = setTimeout(checkRevision, 2000);
  }

  checkRevision();
}
