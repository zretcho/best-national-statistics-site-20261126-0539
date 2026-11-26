// Hand-rolled SVG charts for NusaStat. No library: two small functions, bar and
// line, each returning an SVG string with axes, value labels and a title.
// All numbers come from data.js; this file only draws them.

export function fmt(n, decimals = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// Vertical bar chart. values: {year: number}. Negative values draw below the zero line.
export function barChart(values, opts = {}) {
  const years = Object.keys(values).map(Number).sort((a, b) => a - b);
  const nums = years.map((y) => values[y]);
  const W = 640, H = 300, padL = 52, padR = 12, padT = 26, padB = 34;
  const lo = Math.min(0, ...nums), hi = Math.max(0, ...nums);
  const span = hi - lo || 1;
  const yFor = (v) => padT + (hi - v) / span * (H - padT - padB);
  const slot = (W - padL - padR) / years.length;
  const bw = Math.min(56, slot * 0.58);
  const zeroY = yFor(0);
  let s = svgOpen(W, H, opts.label || 'Bar chart');
  s += `<line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="#94a3b8" stroke-width="1"/>`;
  // Gridlines at lo, mid and hi.
  [lo, (lo + hi) / 2, hi].forEach((g) => {
    const y = yFor(g);
    s += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="#64748b">${fmt(g, opts.decimals ?? 1)}</text>`;
  });
  years.forEach((year, i) => {
    const v = values[year];
    const x = padL + i * slot + (slot - bw) / 2;
    const y = yFor(Math.max(v, 0));
    const h = Math.abs(yFor(v) - zeroY);
    const color = v < 0 ? '#c2410c' : (opts.color || '#0e7c7b');
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${Math.max(h, 2).toFixed(1)}" rx="4" fill="${color}"/>`;
    // Positive values label above the bar; negative ones inside the bar just
    // below the zero line, so the label never collides with the year text.
    if (v < 0) {
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(zeroY + 16).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">${fmt(v, opts.decimals ?? 1)}</text>`;
    } else {
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="600" fill="#12355b">${fmt(v, opts.decimals ?? 1)}</text>`;
    }
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#64748b">${year}</text>`;
  });
  return s + '</svg>';
}

// Line chart with dots and value labels.
export function lineChart(values, opts = {}) {
  const years = Object.keys(values).map(Number).sort((a, b) => a - b);
  const nums = years.map((y) => values[y]);
  const W = 640, H = 300, padL = 56, padR = 18, padT = 28, padB = 34;
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const pad = (hi - lo) * 0.12 || 1;
  const loP = lo - pad, hiP = hi + pad;
  const xFor = (i) => padL + i * (W - padL - padR) / (years.length - 1);
  const yFor = (v) => padT + (hiP - v) / (hiP - loP) * (H - padT - padB);
  let s = svgOpen(W, H, opts.label || 'Line chart');
  [lo, (lo + hi) / 2, hi].forEach((g) => {
    const y = yFor(g);
    s += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="#64748b">${fmt(g, opts.decimals ?? 1)}</text>`;
  });
  const pts = years.map((year, i) => `${xFor(i).toFixed(1)},${yFor(values[year]).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${opts.color || '#12355b'}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  years.forEach((year, i) => {
    const v = values[year];
    s += `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(v).toFixed(1)}" r="5" fill="#ffffff" stroke="${opts.color || '#12355b'}" stroke-width="3"/>`;
    s += `<text x="${xFor(i).toFixed(1)}" y="${(yFor(v) - 12).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="600" fill="#12355b">${fmt(v, opts.decimals ?? 1)}</text>`;
    s += `<text x="${xFor(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#64748b">${year}</text>`;
  });
  return s + '</svg>';
}

// Horizontal bar chart for ranking (provinces). items: [{name, value}].
export function rankBars(items, opts = {}) {
  const W = 640, rowH = 44, padL = 132, padR = 64, padT = 8;
  const H = padT + items.length * rowH + 12;
  const max = Math.max(...items.map((d) => d.value));
  let s = svgOpen(W, H, opts.label || 'Ranking chart');
  items.forEach((d, i) => {
    const y = padT + i * rowH;
    const w = (d.value / max) * (W - padL - padR);
    s += `<text x="${padL - 10}" y="${y + 22}" text-anchor="end" font-size="13" fill="#12355b">${d.name}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${w.toFixed(1)}" height="22" rx="4" fill="${i === 0 ? '#e36414' : '#0e7c7b'}"/>`;
    s += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + 22}" font-size="13" font-weight="600" fill="#12355b">${fmt(d.value, opts.decimals ?? 1)}</text>`;
  });
  return s + '</svg>';
}
