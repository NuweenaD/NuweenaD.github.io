// Line-art illustrations for the project cards (no real screenshots).
const ART = (() => {
  const L = '#8DA9AD', T = '#DCEAE5', A = '#F4B36A', F = 'JetBrains Mono,monospace';
  const svg = b => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><defs><filter id="gl"><feGaussianBlur stdDeviation="6"/></filter></defs>${b}</svg>`;
  const txt = (x, y, s, c = T, size = 11, anchor = 'start') => `<text x="${x}" y="${y}" fill="${c}" font-family="${F}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const plate = (cx, cy, w, h, t, c, f = '#0b1114') =>
    `<path d="M${cx - w},${cy} L${cx},${cy - h} L${cx + w},${cy} L${cx},${cy + h} Z" fill="${f}" stroke="${c}" stroke-width="1"/>` +
    `<path d="M${cx - w},${cy} V${cy + t} L${cx},${cy + h + t} L${cx + w},${cy + t} V${cy} M${cx},${cy + h} V${cy + h + t}" fill="none" stroke="${c}" stroke-width="1" opacity=".7"/>`;

  return {
    'market-intel': () => {
      const names = ['Tomaz', 'First Shot', 'Playa Subang', 'Base', 'PSC', 'Pickle Park', 'Circadian', 'Playa Hextar', 'Playa KL'];
      let b = `<line x1="92" y1="10" x2="92" y2="44" stroke="${T}"/><path d="M92,10 L120,18 L92,26 Z" fill="${A}"/>` + plate(92, 48, 50, 11, 4, L);
      names.forEach((n, i) => {
        const cx = 110 + i * 18, cy = 74 + i * 24, on = n === 'PSC', c = on ? A : L;
        b += plate(cx, cy, 50, 11, 4, on ? T : L + '99', on ? '#1a1712' : '#0b1114');
        b += txt(cx - 74, cy + 4, String(i + 1).padStart(2, '0'), on ? A : L + 'aa', 9);
        b += `<line x1="${cx + 28}" y1="${cy}" x2="${cx + 70}" y2="${cy}" stroke="${c}" opacity=".7"/>` + txt(cx + 76, cy + 4, n, on ? A : T, on ? 12 : 10);
        if (on) b += `<circle cx="${cx}" cy="${cy - 9}" r="11" fill="${A}" filter="url(#gl)" opacity=".8"/><circle cx="${cx}" cy="${cy - 9}" r="8" fill="${A}"/>`;
      });
      return svg(b);
    },
    'padel-intel': () => {
      const v = [['POP Padel', 130, 150], ['Joy Div.', 110, 130], ['Circadian', 90, 120], ['Padelground', 160, 160], ['ASCARO', 120, 140]];
      let b = txt(30, 30, 'PRICE / HOUR (RM)', L, 9) + `<rect x="250" y="20" width="10" height="10" rx="2" fill="${L}"/>` + txt(266, 29, 'weekday', T, 9) + `<rect x="318" y="20" width="10" height="10" rx="2" fill="${A}"/>` + txt(334, 29, 'weekend', T, 9);
      v.forEach(([n, wd, we], i) => {
        const y = 56 + i * 44;
        b += txt(30, y + 14, n, T, 10) + `<rect x="120" y="${y}" width="${wd * 1.5}" height="10" rx="5" fill="${L}88"/><rect x="120" y="${y + 13}" width="${we * 1.5}" height="10" rx="5" fill="${A}"/>`;
      });
      return svg(b);
    },
    'reclub-hosts': () => {
      const pts = [[200, 140, 1], [120, 90, 1], [290, 100, 1], [250, 210, 0], [140, 200, 0], [70, 150, 0], [330, 170, 0], [190, 60, 0], [100, 250, 0], [300, 250, 0], [350, 60, 0], [60, 60, 0], [240, 270, 0], [170, 255, 0]];
      const links = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 7], [1, 11], [2, 6], [2, 10], [2, 7], [3, 9], [3, 12], [4, 8], [4, 13], [5, 11], [6, 9], [3, 6], [4, 5]];
      let b = links.map(([a, c]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[c][0]}" y2="${pts[c][1]}" stroke="${L}" opacity=".45"/>`).join('');
      b += pts.map(([x, y, big], i) => big
        ? `<circle cx="${x}" cy="${y}" r="16" fill="${A}" filter="url(#gl)" opacity=".5"/><circle cx="${x}" cy="${y}" r="${i ? 9 : 12}" fill="${A}"/>`
        : `<circle cx="${x}" cy="${y}" r="5" fill="#0b1114" stroke="${T}"/>`).join('');
      return svg(b + txt(214, 136, 'top host', A, 10) + txt(20, 290, 'KL · SELANGOR', L, 9));
    },
    'bd-calendar': () => {
      const src = ['PlayByPoint', 'PSC Events', 'Mindbody', 'NOA Calendar', 'NOA Functions'];
      let b = '';
      src.forEach((s, i) => {
        const y = 40 + i * 50;
        b += `<rect x="14" y="${y - 14}" width="112" height="26" rx="13" fill="#0b1114" stroke="${L}"/>` + txt(70, y + 3, s, T, 9.5, 'middle');
        b += `<path d="M126,${y} C180,${y} 190,150 236,150" fill="none" stroke="${i === 2 ? A : L}" opacity="${i === 2 ? 1 : .5}"/>`;
      });
      b += `<rect x="236" y="70" width="150" height="160" rx="14" fill="#0b1114" stroke="${T}"/><line x1="236" y1="96" x2="386" y2="96" stroke="${L}"/>` + txt(250, 88, 'ONE CALENDAR', L, 9);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
        const on = [1, 7, 12, 18, 9].includes(r * 5 + c), amber = r * 5 + c === 12;
        b += `<rect x="${246 + c * 27}" y="${106 + r * 30}" width="21" height="22" rx="5" fill="${amber ? A : on ? L + '66' : 'none'}" stroke="${L}55"/>`;
      }
      return svg(b);
    },
    'attendance-bot': () => {
      let b = `<line x1="30" y1="230" x2="370" y2="230" stroke="${L}"/>` + txt(30, 250, 'NOW', L, 9) + txt(370, 250, '+72H', A, 9, 'end');
      b += `<line x1="30" y1="160" x2="370" y2="160" stroke="${A}" stroke-dasharray="4 5"/>` + txt(372, 156, 'min', A, 9, 'end');
      [70, 110, 40, 95, 60, 120, 35, 100].forEach((h, i) => {
        const low = 230 - h > 160; const x = 46 + i * 40;
        b += `<rect x="${x}" y="${230 - h}" width="22" height="${h}" rx="4" fill="${low ? A : L + '55'}" stroke="${low ? A : L}"/>`;
      });
      b += `<rect x="150" y="26" width="214" height="56" rx="16" fill="#0b1114" stroke="${T}"/><path d="M180,82 l-10,14 l22,-14" fill="#0b1114" stroke="${T}"/>`;
      b += `<circle cx="174" cy="54" r="10" fill="${A}"/>` + txt(194, 50, 'Ops digest', T, 11) + txt(194, 66, '3 below threshold', A, 10);
      return svg(b);
    },
    'noa-procurement': () => {
      let b = `<line x1="30" y1="250" x2="370" y2="250" stroke="${L}"/><line x1="30" y1="130" x2="370" y2="130" stroke="${T}" stroke-dasharray="4 5" opacity=".6"/>` + txt(370, 122, 'PAR STOCK', T, 9, 'end');
      b += `<path d="M30,90 H90 V140 H140 V110 H200 V190 H240 V100 H300 V150 H370" fill="none" stroke="${L}" stroke-width="2"/>`;
      b += `<circle cx="200" cy="190" r="14" fill="${A}" filter="url(#gl)" opacity=".6"/><circle cx="200" cy="190" r="7" fill="${A}"/>` + txt(214, 212, 'emergency form', A, 10);
      b += `<rect x="30" y="26" width="150" height="40" rx="10" fill="#0b1114" stroke="${L}"/>` + txt(44, 44, 'BIN CARD', L, 9) + txt(44, 58, 'balance 42 / par 60', T, 10);
      return svg(b);
    },
    'wfh-wiki': () => {
      let b = `<rect x="40" y="24" width="320" height="40" rx="20" fill="#0b1114" stroke="${T}"/><circle cx="64" cy="44" r="7" fill="none" stroke="${L}"/><line x1="69" y1="49" x2="74" y2="54" stroke="${L}"/>` + txt(84, 48, 'how do I close the register?', T, 11);
      [[70, 100, .5], [90, 112, .7], [110, 124, 1]].forEach(([x, y, o]) => {
        b += `<rect x="${x}" y="${y}" width="170" height="150" rx="10" fill="#0b1114" stroke="${L}" opacity="${o}"/>`;
      });
      for (let i = 0; i < 6; i++) b += `<rect x="126" y="${146 + i * 18}" width="${[120, 90, 130, 110, 80, 100][i]}" height="6" rx="3" fill="${i === 3 ? A : L + '66'}"/>`;
      b += `<path d="M290,200 C320,200 330,170 330,140" fill="none" stroke="${A}"/>` + txt(300, 132, 'source', A, 10) + txt(126, 140, 'SOP · Closing', L, 9);
      return svg(b);
    },
    'hr-onboarding': () => {
      let b = `<rect x="60" y="30" width="190" height="240" rx="16" fill="#0b1114" stroke="${T}"/>` + txt(80, 58, 'WELCOME FORM', L, 9);
      ['Name', 'IC number', 'Bank', 'Photo'].forEach((s, i) => {
        b += txt(80, 88 + i * 44, s, T, 10) + `<rect x="80" y="${94 + i * 44}" width="150" height="18" rx="6" fill="none" stroke="${L}88"/>`;
      });
      b += `<circle cx="310" cy="110" r="44" fill="none" stroke="${L}55" stroke-width="6"/><circle cx="310" cy="110" r="44" fill="none" stroke="${A}" stroke-width="6" stroke-dasharray="276" stroke-dashoffset="80" transform="rotate(-90 310 110)"/>` + txt(310, 116, '7d', A, 18, 'middle');
      b += `<rect x="290" y="200" width="40" height="32" rx="6" fill="${A}"/><path d="M298,200 v-10 a12,12 0 0 1 24,0 v10" fill="none" stroke="${A}" stroke-width="3"/>` + txt(310, 252, 'encrypted', L, 9, 'middle');
      return svg(b);
    },
    smartsched: () => {
      let b = `<rect x="130" y="16" width="140" height="268" rx="24" fill="#0b1114" stroke="${T}"/><rect x="180" y="26" width="40" height="6" rx="3" fill="${L}66"/>` + txt(148, 58, 'TODAY', L, 9);
      [['Assignment', A], ['Lab report', A], ['Quiz prep', L], ['Club meeting', L], ['Gym', L + '88']].forEach(([s, c], i) => {
        b += `<rect x="146" y="${70 + i * 40}" width="108" height="30" rx="8" fill="none" stroke="${L}66"/><circle cx="160" cy="${85 + i * 40}" r="5" fill="${c}"/>` + txt(172, 89 + i * 40, s, T, 10);
      });
      b += `<rect x="20" y="90" width="90" height="60" rx="10" fill="#0b1114" stroke="${L}"/>` + txt(32, 114, 'PDF → OCR', A, 10) + txt(32, 132, 'timetable', T, 9);
      b += `<path d="M110,120 H140" stroke="${A}"/>`;
      return svg(b);
    }
  };
})();
