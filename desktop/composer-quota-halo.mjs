// Serialized into the renderer by mount-sidebar; keep all helpers inside this function.
export function createComposerQuotaHalo() {
  const ns = 'http://www.w3.org/2000/svg';
  const entries = new Map();
  const normalize = value => String(value ?? '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  const colorFor = remaining => remaining >= 50 ? '#14b8a6' : remaining >= 20 ? '#f59e0b' : '#ef4444';
  function reading(limits, model, mode = 'auto', now = Date.now()) {
    const modelKey = normalize(model);
    const select = key => limits.filter(s => s && normalize(s.limitId || 'codex') === key)
      .sort((a,b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0))[0];
    // Model-specific buckets are used only on exact identifiers; never use another model's bucket.
    const sample = (modelKey && select(modelKey)) || select('codex');
    if (!sample) return null;
    const period = w => w.minutes === 300 ? 'five' : w.minutes === 10080 ? 'week' : null;
    const windows = [sample.primary, sample.secondary].filter(w => w
      && Number.isFinite(w.used) && w.used >= 0 && w.used <= 100 && period(w)
      && (!Number.isFinite(w.resetsAt) || w.resetsAt * 1000 > now))
      .filter(w => mode === 'auto' || period(w) === mode)
      .sort((a,b) => b.used - a.used);
    if (!windows.length) return null;
    const used = windows[0].used;
    const remaining = 100 - used;
    return { used, remaining, color: colorFor(remaining),
      expires: Math.min(...windows.map(w => Number.isFinite(w.resetsAt) ? w.resetsAt * 1000 : Infinity)) };
  }
  function outline(width, height, style, stroke = 2) {
    const pad = stroke / 2 + 0.25;
    const w = width - pad * 2, h = height - pad * 2;
    if (w <= 0 || h <= 0) return '';
    const component = (part, span) => Math.max(0, (parseFloat(part) || 0) * (part?.endsWith('%') ? span / 100 : 1) - pad);
    const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(corner => {
      const [x,y = x] = (style['border' + corner + 'Radius'] || '0').split(/\s+/);
      const rx = component(x, width), ry = component(y, height);
      return rx && ry ? [rx,ry] : [0,0];
    });
    const [[ax,ay],[bx,by],[cx,cy],[dx,dy]] = radii;
    const ratio = Math.min(1, w / (ax + bx), w / (cx + dx), h / (ay + dy), h / (by + cy));
    const [[a,b],[c,d],[e,f],[g,j]] = radii.map(pair => pair.map(v => v * ratio));
    const x = pad, y = pad, r = x + w, u = y + h;
    return 'M'+(x+a)+' '+y+' H'+(r-c)+' A'+c+' '+d+' 0 0 1 '+r+' '+(y+d)
      +' V'+(u-f)+' A'+e+' '+f+' 0 0 1 '+(r-e)+' '+u+' H'+(x+g)
      +' A'+g+' '+j+' 0 0 1 '+x+' '+(u-j)+' V'+(y+b)+' A'+a+' '+b+' 0 0 1 '+(x+a)+' '+y+' Z';
  }
  function modelFor(root) {
    const picker = root.querySelector('[data-composer-model-picker], [data-model-picker-trigger], button[data-model-id], button[data-model-slug]');
    return root.getAttribute('data-model-id') || root.getAttribute('data-model-slug')
      || picker?.getAttribute('data-model-id') || picker?.getAttribute('data-model-slug')
      || picker?.textContent?.trim() || null;
  }
  function remove(target) {
    const entry = entries.get(target);
    if (!entry) return;
    entry.observer?.disconnect();
    entry.svg.remove();
    target.removeAttribute('data-cpt-quota-position');
    entries.delete(target);
  }
  function mount(target) {
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('data-cpt-quota-halo', '');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:4;display:block';
    const [track,fill] = [0,1].map(() => {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('pathLength','100');
      p.setAttribute('fill','none');
      p.setAttribute('stroke-width','2');
      svg.append(p);
      return p;
    });
    track.setAttribute('stroke-opacity','.25');
    if (getComputedStyle(target).position === 'static' || target.hasAttribute('data-cpt-beam-position')) {
      target.setAttribute('data-cpt-quota-position','');
    }
    let width = 2;
    function size(nextWidth = width) {
      width = nextWidth;
      const d = outline(target.clientWidth, target.clientHeight, getComputedStyle(target), width);
      if (track.getAttribute('d') !== d) for (const p of [track,fill]) p.setAttribute('d',d);
    }
    target.append(svg);
    size();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => size()) : null;
    observer?.observe(target);
    return { svg,track,fill,observer,size };
  }
  let timer;
  function sync(frames, limits, mode, style = { width:2, glow:2, track:25 }, preview) {
    clearTimeout(timer);
    const now = Date.now();
    const wanted = new Map();
    let expires = Infinity;
    for (const [frame,root] of frames) {
      const value = reading(limits, modelFor(root), mode, now);
      if (!value) continue;
      wanted.set(frame,value);
      expires = Math.min(expires,value.expires);
    }
    if (preview) wanted.set(preview.target, { used: 100 - preview.remaining, remaining: preview.remaining,
      color: colorFor(preview.remaining) });
    for (const [target,entry] of entries) if (!wanted.has(target) || entry.svg.parentNode !== target) remove(target);
    for (const [target,value] of wanted) {
      const entry = entries.get(target) || mount(target);
      entries.set(target,entry);
      entry.size(style.width);
      const key = [value.used, style.width, style.glow, style.track].join('/');
      if (entry.key === key) continue;
      entry.key = key;
      const { track,fill,svg } = entry;
      svg.dataset.remaining = String(value.remaining);
      for (const p of [track,fill]) {
        p.setAttribute('stroke',value.color);
        p.setAttribute('stroke-width',String(style.width));
      }
      track.setAttribute('stroke-opacity',String(style.track / 100));
      fill.style.filter = style.glow ? 'drop-shadow(0 0 ' + style.glow + 'px ' + value.color + ')' : '';
      fill.setAttribute('visibility',value.remaining === 0 ? 'hidden' : 'visible');
      fill.setAttribute('stroke-dasharray',value.remaining + ' ' + value.used);
      fill.setAttribute('stroke-dashoffset',String(-value.used));
    }
    if (Number.isFinite(expires)) timer = setTimeout(() => sync(frames,limits,mode,style,preview), Math.min(2147483647,Math.max(1, expires - now + 1)));
  }
  return { sync, reading, outline, dispose() { clearTimeout(timer); for (const target of entries.keys()) remove(target); } };
}
