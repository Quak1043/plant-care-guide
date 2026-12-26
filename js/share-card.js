(() => {
  const SEG_COLORS = {
    base: '#5d4a3a',
    drain: '#dce7e2',
    bark: '#a66c3c',
    grit: '#7d8b90',
    compost: '#2d6a4f',
  };
  const SEG_TEXT = {
    base: '#ffffff',
    drain: '#143f31',
    bark: '#ffffff',
    grit: '#ffffff',
    compost: '#ffffff',
  };

  function wrapLines(ctx, text, maxWidth, maxLines = 4) {
    const str = String(text || '').trim();
    if (!str) return [];
    const hasSpaces = /\s/.test(str);
    const tokens = hasSpaces ? str.split(/\s+/) : Array.from(str);
    const joiner = hasSpaces ? ' ' : '';
    const lines = [];
    let current = '';

    for (const tok of tokens) {
      const candidate = current ? current + joiner + tok : tok;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = tok;
        if (lines.length >= maxLines - 1) break;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function download(spec) {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return false;

    const sans = 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    const serif = 'Georgia, "Noto Serif SC", "Songti SC", serif';

    // Warm parchment sheet background
    ctx.fillStyle = '#faf9f3';
    ctx.fillRect(0, 0, W, H);

    // Top botanical banner
    ctx.fillStyle = '#143f31';
    ctx.fillRect(0, 0, W, 330);

    // Subtle decorative sage accent strip
    ctx.fillStyle = '#ba7641';
    ctx.fillRect(0, 330, W, 10);

    // Eyebrow pill
    ctx.font = `600 26px ${sans}`;
    ctx.fillStyle = '#d6dfd3';
    ctx.fillText(String(spec.eyebrow || 'PLANT CARE GUIDE').toUpperCase(), 72, 92);

    // Main title
    ctx.font = `700 54px ${serif}`;
    ctx.fillStyle = '#ffffff';
    const titleLines = wrapLines(ctx, spec.title || '', W - 144, 2);
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, 72, 168 + idx * 66);
    });

    // Subtitle / badge
    if (spec.subtitle) {
      ctx.font = `500 28px ${sans}`;
      ctx.fillStyle = '#dff2e6';
      const subY = 168 + titleLines.length * 66 + 10;
      const subLines = wrapLines(ctx, spec.subtitle, W - 144, 2);
      subLines.forEach((line, idx) => ctx.fillText(line, 72, subY + idx * 36));
    }

    let y = 390;

    // Optional stacked proportion bar (e.g. potting mix recipe)
    if (Array.isArray(spec.segments) && spec.segments.length) {
      const barX = 72;
      const barW = W - 144;
      const barH = 56;
      const total = spec.segments.reduce((s, x) => s + (Number(x.pct) || 0), 0) || 100;
      let curX = barX;
      ctx.save();
      roundRect(ctx, barX, y, barW, barH, 16);
      ctx.clip();
      for (const seg of spec.segments) {
        const segW = (barW * (Number(seg.pct) || 0)) / total;
        ctx.fillStyle = SEG_COLORS[seg.color] || '#2d6a4f';
        ctx.fillRect(curX, y, Math.ceil(segW) + 1, barH);
        if (segW >= 68) {
          ctx.fillStyle = SEG_TEXT[seg.color] || '#ffffff';
          ctx.font = `700 24px ${sans}`;
          ctx.textAlign = 'center';
          ctx.fillText(`${seg.pct}%`, curX + segW / 2, y + 36);
          ctx.textAlign = 'left';
        }
        curX += segW;
      }
      ctx.restore();
      y += barH + 34;
    }

    // Main content cards
    const items = (spec.items || []).slice(0, 4);
    const cardGap = 24;
    const footerTop = H - 150;
    const availH = Math.max(360, footerTop - y - 24);
    const cardH = Math.min(220, Math.floor((availH - cardGap * Math.max(0, items.length - 1)) / Math.max(1, items.length)));

    items.forEach((item) => {
      roundRect(ctx, 72, y, W - 144, cardH, 24);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#d6dfd3';
      ctx.stroke();

      let innerY = y + 48;
      if (item.tag) {
        ctx.font = `700 22px ${sans}`;
        ctx.fillStyle = '#165238';
        ctx.fillText(String(item.tag), 104, innerY);
        innerY += 42;
      }

      ctx.font = `700 34px ${serif}`;
      ctx.fillStyle = '#143f31';
      const headLines = wrapLines(ctx, item.label || '', W - 208, 1);
      headLines.forEach((l) => {
        ctx.fillText(l, 104, innerY);
        innerY += 40;
      });

      if (item.detail) {
        ctx.font = `400 26px ${sans}`;
        ctx.fillStyle = '#50685c';
        const dLines = wrapLines(ctx, item.detail, W - 208, cardH >= 190 ? 3 : 2);
        dLines.forEach((l) => {
          ctx.fillText(l, 104, innerY);
          innerY += 34;
        });
      }

      y += cardH + cardGap;
    });

    // Footer branding strip
    ctx.fillStyle = '#edf1e4';
    ctx.fillRect(0, H - 134, W, 134);
    ctx.fillStyle = '#d6dfd3';
    ctx.fillRect(0, H - 134, W, 2);

    ctx.font = `700 30px ${serif}`;
    ctx.fillStyle = '#143f31';
    ctx.fillText('plant-care-guide.xyz', 72, H - 74);

    ctx.font = `400 23px ${sans}`;
    ctx.fillStyle = '#50685c';
    ctx.fillText(String(spec.footerNote || 'Free trilingual houseplant tools · Zero ads on EN & IT'), 72, H - 36);

    const dataUrl = canvas.toDataURL('image/png');
    if (typeof window !== 'undefined') window.lastShareCardDataUrl = dataUrl;
    try {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = spec.filename || 'plant-care-card.png';
      a.click();
    } catch {
      // ignore non-browser fallback
    }
    return true;
  }

  if (typeof window !== 'undefined') {
    window.plantShareCard = { download };
  }
})();
