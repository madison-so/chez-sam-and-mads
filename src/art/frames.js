/* The hand-cut scalloped frame that holds the logo (door page + footer). */
export const OVAL_W = 1300;
export const OVAL_H = 1000;

export function ovalMarkup(seed = 5, W = OVAL_W, H = OVAL_H) {
  const cx = W / 2, cy = H / 2, rx = W * 0.43, ry = H * 0.42, n = 30;
  const J = i => ((Math.sin(i * 12.9898 + seed * 3.1) * 43758.5453 % 1) + 1) % 1 - 0.5;
  const per = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2), r0 = per / n * 0.6, f = v => v.toFixed(1);
  let sc = '';
  for (let i = 0; i < n; i++) {
    const a = (i + J(i) * 0.18) / n * Math.PI * 2, k = 1 + J(i + 5) * 0.025, r = r0 * (1 + J(i + 11) * 0.22);
    sc += `<circle cx="${f(cx + Math.cos(a) * rx * k)}" cy="${f(cy + Math.sin(a) * ry * k)}" r="${f(r)}"/>`;
  }
  return `<g filter="url(#handcut)"><g fill="#d8cbae">${sc}<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></g>
  <ellipse cx="${cx}" cy="${cy}" rx="${f(rx * 0.93)}" ry="${f(ry * 0.92)}" fill="#fbf7ee"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${f(rx * 0.955)}" ry="${f(ry * 0.945)}" fill="none" stroke="#fffdf8" stroke-width="7" stroke-linecap="round" stroke-dasharray="380 14 220 10 500 18"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${f(rx * 0.885)}" ry="${f(ry * 0.875)}" fill="none" stroke="#d3c19c" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="15 13"/></g>`;
}
