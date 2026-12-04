(function(){
/**
 * Sprite sheets: load a generated sheet, key out the solid #00FF00 background,
 * and cut it into an evenly spaced grid of cells. Every cell is trimmed to its
 * visible pixels and remembers where its feet are, so sprites from one sheet
 * stand on the same line when drawn with drawCell().
 */

/** Pixels this green are background. Spill on the edges is pulled toward grey. */
function keyGreen(data) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const top = Math.max(r, b);
    if (g > 140 && g - top > 70) {
      data[i + 3] = 0;
    } else if (g > top + 25) {
      // Green fringe left over from anti-aliasing at the edge of a sprite.
      data[i + 1] = top + 10;
    }
  }
}

/**
 * Some sheets come back with a non-green cell background (white, pale sage).
 * Flood-fill from the cell's edges, removing pixels close to the colours found
 * at the edge. Colours enclosed by the sprite's outline (a white pillow) are
 * never reached, so they survive. `tol` is the colour distance allowed.
 */
function floodKey(d, w, h, tol) {
  const seeds = [];
  const at = (x, y) => (y * w + x) * 4;
  // Edge colours, sampled a few pixels in to skip grid lines.
  // Walk in from each edge to the first opaque pixel (some sheets frame each
  // tile with a green gutter that is already keyed out).
  const lim = Math.floor(Math.min(w, h) / 4);
  for (let i = 1; i < 24; i++) {
    const t = i / 24;
    const X = Math.round(t * (w - 1)), Y = Math.round(t * (h - 1));
    for (const [x0, y0, dx, dy] of [[X, 0, 0, 1], [X, h - 1, 0, -1], [0, Y, 1, 0], [w - 1, Y, -1, 0]]) {
      for (let k = 3; k < lim; k++) {
        const p = at(x0 + dx * k, y0 + dy * k);
        if (d[p + 3] > 0) { const q = at(x0 + dx * (k + 3), y0 + dy * (k + 3)); seeds.push([d[q], d[q + 1], d[q + 2]]); break; }
      }
    }
  }
  if (!seeds.length) return;
  const near = (p) => {
    for (const s of seeds) {
      const dr = d[p] - s[0], dg = d[p + 1] - s[1], db = d[p + 2] - s[2];
      if (dr * dr + dg * dg + db * db < tol * tol) return true;
    }
    return false;
  };
  const seen = new Uint8Array(w * h);
  const stack = [];
  // Start a few pixels in as well: sheets often have a pale grid line at the
  // very edge of each cell that would otherwise wall the fill out.
  for (let k = 0; k <= 8; k += 2) {
    for (let x = 0; x < w; x++) { stack.push(x, k, -1, x, h - 1 - k, -1); }
    for (let y = 0; y < h; y++) { stack.push(k, y, -1, w - 1 - k, y, -1); }
  }
  while (stack.length) {
    const from = stack.pop(), y = stack.pop(), x = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = y * w + x;
    if (seen[i]) continue;
    const p = i * 4;
    if (d[p + 3] !== 0 && !near(p)) continue;
    seen[i] = 1;
    d[p + 3] = 0;
    stack.push(x + 1, y, p, x - 1, y, p, x, y + 1, p, x, y - 1, p);
  }
}

/**
 * Split [0, len) into n bands at the n-1 widest empty gaps of a projection
 * (count(i) = opaque pixels on line i). Falls back to even bands when the sheet
 * has too few gaps.
 */
function bands(count, len, n) {
  const even = Array.from({ length: n + 1 }, (_, i) => Math.round((i * len) / n));
  if (n === 1) return even;
  const gaps = [];
  let start = -1;
  for (let i = 0; i <= len; i++) {
    const empty = i < len && count(i) <= 1;
    if (empty && start < 0) start = i;
    if (!empty && start >= 0) {
      if (start > 0 && i < len) gaps.push({ mid: Math.round((start + i) / 2), size: i - start });
      start = -1;
    }
  }
  if (gaps.length < n - 1) return even;
  // Prefer wide gaps near where an even grid would cut.
  const picked = [];
  for (let k = 1; k < n; k++) {
    const target = (k * len) / n;
    let best = null, score = -Infinity;
    for (const g of gaps) {
      if (picked.includes(g)) continue;
      const s = g.size - Math.abs(g.mid - target) * 0.5;
      if (s > score) { score = s; best = g; }
    }
    picked.push(best);
  }
  const cuts = picked.map((g) => g.mid).sort((a, b) => a - b);
  return [0, ...cuts, len];
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`could not load ${src}`));
    img.src = src;
  });
}

/**
 * Load a sheet of `rows` x `cols` equal cells.
 * Returns { cells: [[cell]] } where cell = { canvas, w, h, ox, oy } and
 * (ox, oy) is the cell's bottom-centre "foot point" inside its canvas.
 */
async function loadSheet(src, rows, cols, { key = true, flood = 0, auto = false } = {}) {
  const img = await loadImage(src);
  const full = document.createElement("canvas");
  full.width = img.naturalWidth;
  full.height = img.naturalHeight;
  const ctx = full.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const all = ctx.getImageData(0, 0, full.width, full.height);
  if (key) keyGreen(all.data);
  ctx.putImageData(all, 0, 0);

  const cw = full.width / cols;
  const ch = full.height / rows;
  // Generated sheets are rarely on an exact grid: a figure can hang past its
  // row line. With `auto`, cut along the widest empty gaps instead.
  const alpha = all.data;
  const W = full.width, H = full.height;
  const even = (n, len) => Array.from({ length: n + 1 }, (_, i) => Math.round((i * len) / n));
  const xs = auto ? bands(n => { let k = 0; for (let y = 0; y < H; y += 2) if (alpha[(y * W + n) * 4 + 3] > 24) k++; return k; }, W, cols) : even(cols, W);
  const cells = [];
  const colYs = xs.slice(0, -1).map((x0, c) =>
    auto ? bands(n => { let k = 0; for (let x = x0; x < xs[c + 1]; x += 2) if (alpha[(n * W + x) * 4 + 3] > 24) k++; return k; }, H, rows) : even(rows, H));
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const x0 = xs[c], y0 = colYs[c][r];
      const w0 = xs[c + 1] - x0, h0 = colYs[c][r + 1] - y0;
      if (flood) {
        const img = ctx.getImageData(x0, y0, w0, h0);
        floodKey(img.data, w0, h0, flood);
        ctx.putImageData(img, x0, y0);
      }
      const px = ctx.getImageData(x0, y0, w0, h0).data;
      let minX = w0, minY = h0, maxX = -1, maxY = -1;
      for (let y = 0; y < h0; y++) {
        for (let x = 0; x < w0; x++) {
          if (px[(y * w0 + x) * 4 + 3] > 24) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < 0) { row.push(null); continue; }
      const w = maxX - minX + 1, h = maxY - minY + 1;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(full, x0 + minX, y0 + minY, w, h, 0, 0, w, h);
      row.push({ canvas, w, h, ox: w / 2, oy: h });
    }
    cells.push(row);
  }
  return { cells, cellW: cw, cellH: ch };
}

/**
 * Cut named regions (fractions of the image) instead of a grid, for sheets
 * whose items are not laid out evenly. Background is keyed the same way.
 */
async function loadRegions(src, rects, { flood = 0 } = {}) {
  const img = await loadImage(src);
  const out = [];
  for (const r of rects) {
    const x0 = Math.round(r.x * img.naturalWidth), y0 = Math.round(r.y * img.naturalHeight);
    const w = Math.round(r.w * img.naturalWidth), h = Math.round(r.h * img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.drawImage(img, x0, y0, w, h, 0, 0, w, h);
    const data = c.getImageData(0, 0, w, h);
    keyGreen(data.data);
    if (flood) floodKey(data.data, w, h, flood);
    c.putImageData(data, 0, 0);
    out.push({ canvas, w, h, ox: w / 2, oy: h });
  }
  return out;
}

/** Plain image, no keying (backgrounds). */


/**
 * Draw a cell with its foot point at (x, y), scaled so its height is `height`
 * screen pixels (or by `scale` if given). `flip` mirrors it horizontally.
 */
function drawCell(ctx, cell, x, y, { height, scale, flip = false, alpha = 1 } = {}) {
  if (!cell) return;
  const s = scale ?? (height ? height / cell.h : 1);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(Math.round(x), Math.round(y));
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(cell.canvas, -cell.ox * s, -cell.oy * s, cell.w * s, cell.h * s);
  ctx.restore();
}

/** Cover-fit an image into a w x h box; returns the drawn rect. */
function fitRect(imgW, imgH, w, h) {
  const s = Math.min(w / imgW, h / imgH);
  const dw = imgW * s, dh = imgH * s;
  return { x: (w - dw) / 2, y: (h - dh) / 2, w: dw, h: dh, s };
}

window.ISLE={loadSheet,loadImage,drawCell};
})();
