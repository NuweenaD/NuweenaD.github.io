// Hero motion graphic: a hijabi girl, a little lost, climbs winding stairs past
// confusing signposts while chasing a light. Pure SVG + SMIL, loops forever.
(() => {
  const box = document.getElementById('heroScene'); if (!box) return;
  const A = '#F4B36A', L = '#8DA9AD', T = '#DCEAE5', S = '#162329';
  const W = [[60, 470], [300, 425], [110, 345], [360, 268], [160, 185], [330, 110]];
  let steps = '', path = `M${W[0][0]},${W[0][1]}`;
  for (let i = 0; i < W.length - 1; i++) {
    const [x0, y0] = W[i], [x1, y1] = W[i + 1], n = 7;
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n;
      steps += `<rect x="${x - 18}" y="${y}" width="36" height="7" rx="2" fill="${S}" stroke="${L}66"/><line x1="${x - 18}" y1="${y + 7}" x2="${x - 14}" y2="${y + 14}" stroke="${L}33"/>`;
    }
    path += ` L${x1},${y1}`;
  }
  const sign = (x, y, boards, d) => `<g transform="translate(${x},${y})"><g><animateTransform attributeName="transform" type="rotate" values="${-d} 0 0;${d} 0 0;${-d} 0 0" dur="${3 + d}s" repeatCount="indefinite"/>
    <line x1="0" y1="0" x2="0" y2="-62" stroke="${L}" stroke-width="2"/>
    ${boards.map(([t, dir, yy], i) => `<g transform="translate(0,${-58 + i * 16})"><path d="${dir > 0 ? 'M0,-6 H34 L42,0 L34,6 H0 Z' : 'M0,-6 H-34 L-42,0 L-34,6 H0 Z'}" fill="${i === 1 ? A + '33' : S}" stroke="${i === 1 ? A : L}"/>
      <text x="${dir * 19}" y="3" fill="${T}" font-family="JetBrains Mono,monospace" font-size="7" text-anchor="middle">${t}</text></g>`).join('')}</g></g>`;
  const girl = `<g id="girl"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur=".5s" repeatCount="indefinite"/>
    <g transform="scale(1.9)">
      <rect x="-5" y="-4" width="3" height="4" rx="1" fill="${T}"><animate attributeName="height" values="4;2;4" dur=".5s" repeatCount="indefinite"/></rect>
      <rect x="2" y="-4" width="3" height="4" rx="1" fill="${T}"><animate attributeName="height" values="2;4;2" dur=".5s" repeatCount="indefinite"/></rect>
      <path d="M-10,-3 L-6,-26 Q0,-30 6,-26 L10,-3 Z" fill="#3D616D" stroke="${T}55"/>
      <path d="M-8.5,-24 Q-10,-41 0,-43 Q10,-41 8.5,-24 Q0,-19 -8.5,-24 Z" fill="${T}"/>
      <ellipse cx="0" cy="-32.5" rx="3.6" ry="4.4" fill="#E2B99C"/>
    </g></g></g>`;
  box.innerHTML = `<svg viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animation: a girl climbing winding stairs, following a light">
  <defs><radialGradient id="lg"><stop offset="0" stop-color="${A}" stop-opacity=".9"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient>
  <filter id="bl"><feGaussianBlur stdDeviation="3"/></filter></defs>
  ${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 500 + 10}" cy="${(i * 53) % 480 + 10}" r="${i % 3 ? 1 : 1.6}" fill="${T}"><animate attributeName="opacity" values=".1;.8;.1" dur="${3 + (i % 5)}s" begin="${i * .3}s" repeatCount="indefinite"/></circle>`).join('')}
  <path d="${path}" fill="none" stroke="${A}" stroke-width="1" stroke-dasharray="2 8" opacity=".5"/>
  ${steps}
  ${sign(285, 418, [['??', -1], ['this way', 1], ['↺', -1]], 3)}
  ${sign(118, 338, [['→←', 1], ['maybe', -1], ['∞', 1]], 4)}
  ${sign(352, 261, [['no', -1], ['up', 1]], 2.5)}
  ${sign(168, 178, [['lost?', 1], ['keep going', 1]], 3.5)}
  <g><circle r="34" fill="url(#lg)"><animate attributeName="r" values="28;40;28" dur="2.4s" repeatCount="indefinite"/></circle>
    <circle r="7" fill="${A}" filter="url(#bl)"/><circle r="5" fill="#FFE2B8"/>
    <animateMotion dur="16s" repeatCount="indefinite" path="${path} L330,70" keyPoints="0.12;1;1" keyTimes="0;.72;1" calcMode="linear"/></g>
  <g>${girl}<animateMotion dur="16s" repeatCount="indefinite" path="${path}" keyPoints="0;1;1" keyTimes="0;.86;1" calcMode="linear"/>
    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.04;.95;1" dur="16s" repeatCount="indefinite"/></g>
  <text x="96" y="440" fill="${A}" font-family="JetBrains Mono,monospace" font-size="18">?<animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.05;.14;1" dur="16s" repeatCount="indefinite"/></text>
  <circle cx="330" cy="70" r="10" fill="${A}" opacity="0"><animate attributeName="r" values="10;10;90;10" keyTimes="0;.86;.95;1" dur="16s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0;0;.35;0" keyTimes="0;.86;.92;1" dur="16s" repeatCount="indefinite"/></circle>
  </svg>`;
})();
