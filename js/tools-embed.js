(() => {
  const dataEl = document.getElementById('embed-widget-data');
  const select = document.getElementById('embed-tool');
  const codeEl = document.getElementById('embed-code');
  const preview = document.getElementById('embed-preview');
  const copyBtn = document.getElementById('embed-copy');
  const statusEl = document.getElementById('embed-status');
  if (!dataEl || !select || !codeEl || !preview) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const items = payload.items || [];
  const labels = payload.labels || {};
  if (!items.length) return;

  const byId = new Map(items.map((x) => [x.id, x]));

  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildSnippet(item) {
    const cta = labels.openCta || 'Open free tool';
    const note = labels.cardNote || 'Free · No login · Works offline';
    return `<div style="max-width:460px;padding:16px 18px;border:1px solid #d6dfd3;border-radius:14px;background:#faf9f3;color:#143f31;font-family:system-ui,-apple-system,sans-serif;line-height:1.5">
  <strong style="display:block;font-size:17px;margin-bottom:6px"><a href="${escHtml(item.url)}" style="color:#143f31;text-decoration:none" target="_blank" rel="noopener">${escHtml(item.title)}</a></strong>
  <p style="margin:0 0 10px;font-size:14px;color:#50685c">${escHtml(item.desc)}</p>
  <a href="${escHtml(item.url)}" style="display:inline-block;padding:6px 12px;border-radius:8px;background:#143f31;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">${escHtml(cta)} &rarr;</a>
  <small style="display:block;margin-top:8px;font-size:12px;color:#50685c">${escHtml(note)}</small>
</div>`;
  }

  function render() {
    const item = byId.get(select.value) || items[0];
    codeEl.value = buildSnippet(item);

    const card = document.createElement('div');
    card.className = 'embed-demo-card';

    const titleA = document.createElement('a');
    titleA.className = 'embed-demo-title';
    titleA.href = item.url;
    titleA.target = '_blank';
    titleA.rel = 'noopener';
    titleA.textContent = item.title;

    const descP = document.createElement('p');
    descP.className = 'embed-demo-desc';
    descP.textContent = item.desc;

    const ctaA = document.createElement('a');
    ctaA.className = 'diag-link';
    ctaA.href = item.url;
    ctaA.target = '_blank';
    ctaA.rel = 'noopener';
    ctaA.textContent = `${labels.openCta || 'Open free tool'} →`;

    const noteSmall = document.createElement('small');
    noteSmall.className = 'embed-demo-note';
    noteSmall.textContent = labels.cardNote || '';

    card.replaceChildren(titleA, descP, ctaA, noteSmall);
    preview.replaceChildren(card);
    if (statusEl) statusEl.textContent = '';
  }

  select.addEventListener('change', render);

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const txt = codeEl.value;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(txt);
          if (statusEl) statusEl.textContent = labels.copied || 'Copied';
          return;
        }
      } catch {
        // fallback
      }
      if (typeof codeEl.select === 'function') codeEl.select();
      if (statusEl) statusEl.textContent = labels.copied || 'Ready to copy';
    });
  }

  render();
})();
