/* Illustration originale (aucune photo) : la skyline de l'île vue depuis la promenade de Tsim Sha Tsui, à l'heure bleue.
   Dessinée à la taille exacte de son conteneur, pour ne jamais être recadrée. */
(function(){
  function rng(seed){ let s = seed >>> 0; return function(){ s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const f1 = n => Math.round(n * 10) / 10;

  function skyline(opts){
    const o = Object.assign({w:390, h:520, seed:7, ferry:true, rail:true, id:'a', top:0.46, water:0.20}, opts || {});
    const W = Math.max(200, Math.round(o.w)), H = Math.max(160, Math.round(o.h)), r = rng(o.seed), id = o.id;
    const base = Math.round(H * (1 - o.water));
    const u = Math.max(0.55, (base - H * o.top) / 190);   // unité verticale : la plus haute tour culmine à H*top
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration : la skyline de l'île de Hong Kong vue depuis Tsim Sha Tsui, le soir">`;
    s += `<defs>
      <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062E25"/><stop offset=".6" stop-color="#0E5A47"/><stop offset="1" stop-color="#6FAF98"/></linearGradient>
      <linearGradient id="sea${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C4A3C"/><stop offset="1" stop-color="#05231C"/></linearGradient>
      <linearGradient id="glow${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7D9A0" stop-opacity="0"/><stop offset="1" stop-color="#F7D9A0" stop-opacity=".32"/></linearGradient>
    </defs>`;
    if (o.sky !== false) {
      s += `<rect width="${W}" height="${base}" fill="url(#sky${id})"/>`;
      s += `<rect y="${f1(base - 70 * u)}" width="${W}" height="${f1(70 * u)}" fill="url(#glow${id})"/>`;
      let stars = '';
      for (let i = 0; i < Math.round(W / 9); i++) { stars += `<circle cx="${f1(r() * W)}" cy="${f1(r() * base * 0.5)}" r="${f1(0.4 + r() * 0.7)}"/>`; }
      s += `<g fill="#DDEFE7" opacity=".55">${stars}</g>`;
      s += `<circle cx="${f1(W * 0.86)}" cy="${f1(H * 0.12)}" r="${f1(Math.min(W, H) * 0.028)}" fill="#F3EBD3" opacity=".92"/>`;
    }
    // collines (Victoria Peak)
    const hill = (amp, off, col) => {
      let d = `M0 ${f1(base - off * u)}`;
      const n = Math.max(4, Math.round(W / 90));
      for (let i = 1; i <= n; i++) {
        const x = W * i / n, cx = W * (i - 0.5) / n;
        const y = base - (off + amp * (0.45 + 0.55 * Math.sin(i * 1.7 + amp))) * u;
        d += ` Q ${f1(cx)} ${f1(y - amp * 0.35 * u)} ${f1(x)} ${f1(y)}`;
      }
      return `<path d="${d} L ${W} ${base} L 0 ${base} Z" fill="${col}"/>`;
    };
    s += hill(40, 92, '#0B4639');
    s += hill(16, 58, '#093C31');
    // immeubles ordinaires
    const bodies = [], lights = [];
    let x = -6 * u;
    while (x < W) { const bw = (10 + r() * 20) * u, bh = (30 + r() * 66) * u; bodies.push({x, y: base - bh, w: bw, h: bh}); x += bw + r() * 3 * u; }
    // tours emblématiques stylisées (positions relatives à la largeur)
    const T = [
      {f:.30, w:22, h:172, c:'step'}, {f:.47, w:24, h:150, c:'boc'}, {f:.73, w:20, h:132, c:'spire'},
      {f:.23, w:16, h:104}, {f:.39, w:18, h:118}, {f:.58, w:20, h:112}, {f:.645, w:14, h:98}, {f:.85, w:22, h:96}, {f:.10, w:18, h:84}, {f:.94, w:16, h:78}
    ];
    T.forEach(t => bodies.push({x: W * t.f, y: base - t.h * u, w: t.w * u, h: t.h * u, c: t.c}));
    let g = '';
    bodies.forEach(b => {
      if (b.c === 'boc') g += `<path d="M${f1(b.x)} ${base} V${f1(b.y + 22 * u)} L${f1(b.x + b.w / 2)} ${f1(b.y - 14 * u)} L${f1(b.x + b.w)} ${f1(b.y + 10 * u)} V${base} Z"/>`;
      else if (b.c === 'step') g += `<rect x="${f1(b.x)}" y="${f1(b.y)}" width="${f1(b.w)}" height="${f1(b.h)}"/><rect x="${f1(b.x + 3 * u)}" y="${f1(b.y - 10 * u)}" width="${f1(b.w - 6 * u)}" height="${f1(10 * u)}"/><rect x="${f1(b.x + 6 * u)}" y="${f1(b.y - 18 * u)}" width="${f1(b.w - 12 * u)}" height="${f1(8 * u)}"/>`;
      else if (b.c === 'spire') g += `<rect x="${f1(b.x)}" y="${f1(b.y)}" width="${f1(b.w)}" height="${f1(b.h)}"/><path d="M${f1(b.x)} ${f1(b.y)} L${f1(b.x + b.w / 2)} ${f1(b.y - 14 * u)} L${f1(b.x + b.w)} ${f1(b.y)} Z"/><rect x="${f1(b.x + b.w / 2 - 1)}" y="${f1(b.y - 34 * u)}" width="2" height="${f1(22 * u)}"/>`;
      else g += `<rect x="${f1(b.x)}" y="${f1(b.y)}" width="${f1(b.w)}" height="${f1(b.h)}"/>`;
      const cols = Math.max(1, Math.floor(b.w / (4.2 * u))), rows = Math.floor(b.h / (5.2 * u));
      for (let i = 0; i < cols; i++) for (let j = 1; j < rows; j++) {
        if (r() < 0.3) lights.push(`<rect x="${f1(b.x + 1.6 * u + i * 4.2 * u)}" y="${f1(b.y + j * 5.2 * u)}" width="${f1(1.9 * u)}" height="${f1(2.2 * u)}"/>`);
      }
    });
    s += `<g fill="#05221B">${g}</g><g fill="#F6E3A8" opacity=".85">${lights.join('')}</g>`;
    const bt = bodies.find(b => b.c === 'boc');
    s += `<path d="M${f1(bt.x)} ${f1(bt.y + 30 * u)} L${f1(bt.x + bt.w)} ${f1(bt.y + 64 * u)} M${f1(bt.x + bt.w)} ${f1(bt.y + 30 * u)} L${f1(bt.x)} ${f1(bt.y + 64 * u)} M${f1(bt.x)} ${f1(bt.y + 64 * u)} L${f1(bt.x + bt.w)} ${f1(bt.y + 98 * u)} M${f1(bt.x + bt.w)} ${f1(bt.y + 64 * u)} L${f1(bt.x)} ${f1(bt.y + 98 * u)}" stroke="#7FB8A4" stroke-width="${f1(0.8 * u)}" opacity=".55" fill="none"/>`;
    // eau et reflets
    s += `<rect y="${base}" width="${W}" height="${H - base}" fill="url(#sea${id})"/>`;
    let refl = '';
    for (let i = 0; i < Math.round(W / 6); i++) {
      const col = r() < 0.55 ? '#F6E3A8' : (r() < 0.6 ? '#9FD3C0' : '#F08A8A');
      refl += `<rect x="${f1(r() * W)}" y="${f1(base + 4 + r() * (H - base - 10))}" width="${f1((6 + r() * 26) * u)}" height="${f1(1 + r() * 1.2)}" fill="${col}" opacity="${(0.15 + r() * 0.45).toFixed(2)}"/>`;
    }
    s += refl + `<rect y="${base}" width="${W}" height="${f1(2 * u)}" fill="#0F5A49"/>`;
    if (o.ferry) {
      const fx = W * 0.6, fy = base + (H - base) * 0.42, k = u * 1.15;
      s += `<g transform="translate(${f1(fx)} ${f1(fy)}) scale(${f1(k * 100) / 100})">
        <path d="M-34 6 L34 6 L28 14 L-28 14 Z" fill="#1F7A5E"/><rect x="-30" y="-2" width="60" height="8" fill="#F4F7F5"/><rect x="-22" y="-9" width="44" height="7" fill="#F4F7F5"/>
        <g fill="#13201A">${[-26, -18, -10, -2, 6, 14, 22].map(v => `<rect x="${v}" y="0" width="4" height="3"/>`).join('')}</g>
        <rect x="-2" y="-15" width="4" height="6" fill="#D7262E"/><path d="M-40 15 Q 0 19 40 15" stroke="#9FD3C0" stroke-width="1" fill="none" opacity=".5"/></g>`;
    }
    if (o.rail) {
      const ry = H - 14 * u;
      let posts = ''; for (let px = 8 * u; px < W; px += 26 * u) posts += `<rect x="${f1(px)}" y="${f1(ry - 12 * u)}" width="${f1(2 * u)}" height="${f1(12 * u)}"/>`;
      s += `<rect y="${f1(ry)}" width="${W}" height="${f1(14 * u + 1)}" fill="#041B16"/><rect y="${f1(ry - 12 * u)}" width="${W}" height="${f1(2.2 * u)}" fill="#0A2F27"/><g fill="#0A2F27">${posts}</g>`;
    }
    return s + `</svg>`;
  }

  function mount(el, opts){
    if (!el) return;
    const draw = () => { const w = el.clientWidth, h = el.clientHeight; if (w && h && (w !== el._w || h !== el._h)) { el._w = w; el._h = h; el.innerHTML = skyline(Object.assign({w, h}, opts)); } };
    draw();
    if (!el._ro && 'ResizeObserver' in window) { let t; el._ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(draw, 120); }); el._ro.observe(el); }
  }
  window.HKArt = { skyline, mount };
})();
