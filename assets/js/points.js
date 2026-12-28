// Point cloud on the home page: scattered points settle into a drawing of each research topic.
{
  const COUNT = 1700;      // number of points
  const MOVE = 1500;       // ms a change of figure takes
  const HOLD = 2600;       // ms each figure stays during the first tour

  // Each figure is drawn in a 200 x 200 box. line: [path, width]; fill: soft shading.
  const FIGURES = {
    ear: {
      line: [
        ['M80 176C62 176 60 158 61 140C56 126 46 110 46 82C46 44 72 20 104 20C138 20 160 46 157 82C155 108 139 118 130 135C121 154 106 176 80 176Z', 5],
        ['M66 88C64 58 82 40 104 40C126 40 140 58 137 80C134 100 117 104 110 120C105 132 100 142 90 148', 4],
        ['M84 96C82 74 104 62 114 78C121 92 101 100 98 114C95 127 84 130 76 122', 4],
      ],
      fill: ['M80 176C62 176 60 158 61 140C56 126 46 110 46 82C46 44 72 20 104 20C138 20 160 46 157 82C155 108 139 118 130 135C121 154 106 176 80 176Z'],
    },
    heart: {
      line: [
        ['M100 176C44 136 22 106 22 74C22 48 40 30 63 30C79 30 93 38 100 53C107 38 121 30 137 30C160 30 178 48 178 74C178 106 156 136 100 176Z', 5],
        ['M10 100H64L74 84L88 126L104 58L118 114L126 100H190', 4],
      ],
      fill: ['M100 176C44 136 22 106 22 74C22 48 40 30 63 30C79 30 93 38 100 53C107 38 121 30 137 30C160 30 178 48 178 74C178 106 156 136 100 176Z'],
    },
    imaging: {
      line: [
        ['M100 192C100 166 98 152 94 134', 10],
        ['M94 134C88 112 72 102 54 94M94 134C98 106 116 92 140 84', 7],
        ['M54 94C42 88 34 76 32 62M54 94C54 76 60 62 72 50M140 84C150 78 162 76 174 78M140 84C136 68 128 56 114 48', 4],
        ['M32 62C30 50 24 42 16 36M32 62C36 52 40 46 42 34M72 50C72 40 78 32 86 26M72 50C66 42 62 32 62 20M114 48C112 38 114 28 120 18M114 48C106 42 100 34 98 24M174 78C180 72 186 66 190 58M174 78C180 82 186 88 192 90M42 86C32 88 22 94 14 102M150 80C154 66 162 54 172 46M112 104C126 108 138 116 144 130', 2.5],
        ['M168 144A20 20 0 1 1 128 144A20 20 0 1 1 168 144', 3],
      ],
      fill: ['M160 144A12 12 0 1 1 136 144A12 12 0 1 1 160 144'],
    },
    agriculture: {
      line: [
        ['M100 62C64 40 32 66 36 108C40 148 68 180 100 168C132 180 160 148 164 108C168 66 136 40 100 62Z', 5],
        ['M100 62C98 46 102 34 110 22', 5],
        ['M108 40C120 18 144 14 162 20C154 42 130 50 108 40ZM108 40C124 34 142 28 162 20', 3],
        ['M14 40V14H40M160 14H186V40M186 160V186H160M40 186H14V160', 4],
      ],
      fill: ['M100 62C64 40 32 66 36 108C40 148 68 180 100 168C132 180 160 148 164 108C168 66 136 40 100 62Z'],
    },
    robotics: {
      line: [
        ['M34 180H110L98 152H46Z', 4],
        ['M64 144L46 84M82 140L64 82M54 72L118 36M64 88L128 52M130 50L156 88M142 42L168 80', 4],
        ['M84 142A12 12 0 1 1 60 142A12 12 0 1 1 84 142M68 80A13 13 0 1 1 42 80A13 13 0 1 1 68 80M144 44A12 12 0 1 1 120 44A12 12 0 1 1 144 44', 4],
        ['M162 86L146 100L148 120M162 86L180 96L178 118', 5],
        ['M146 180V150H178V180Z', 4],
        ['M16 180H190', 3],
      ],
      fill: ['M34 180H110L98 152H46Z', 'M46 84L64 144L82 140L64 82Z', 'M54 72L118 36L128 52L64 88Z'],
    },
  };

  const canvas = document.getElementById('points');
  const rows = [...document.querySelectorAll('.topics li')];
  const names = rows.map(r => r.dataset.topic);

  // Same random numbers on every visit, so the drawing always looks the same.
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  // Turn a figure into COUNT points: dense on the lines, sparse in the shading.
  const sample = figure => {
    const size = 400;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.scale(size / 200, size / 200);
    g.lineCap = g.lineJoin = 'round';
    g.globalAlpha = .09;
    figure.fill.forEach(p => g.fill(new Path2D(p)));
    g.globalAlpha = 1;
    figure.line.forEach(([p, w]) => { g.lineWidth = w * .7; g.stroke(new Path2D(p)); });
    const px = g.getImageData(0, 0, size, size).data;
    const cells = [];
    const sums = [];
    let total = 0;
    for (let i = 0; i < size * size; i++) {
      const a = px[i * 4 + 3];
      if (a) { total += a; cells.push(i); sums.push(total); }
    }
    return Array.from({ length: COUNT }, () => {
      const t = rand() * total;
      let lo = 0, hi = sums.length - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; sums[m] < t ? lo = m + 1 : hi = m; }
      const i = cells[lo];
      return [(i % size + rand()) / size, (Math.floor(i / size) + rand()) / size];
    });
  };

  if (canvas && canvas.getContext && names.every(n => FIGURES[n])) {
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const targets = Object.fromEntries(names.map(n => [n, sample(FIGURES[n])]));
    const noise = Array.from({ length: COUNT }, () => [rand(), rand()]);
    const delay = noise.map(() => rand() * .35);
    const drift = noise.map(() => [(rand() - .5) * .5, (rand() - .5) * .5]);
    const radius = noise.map(() => .6 + rand() * .7);
    let now = noise.map(p => [...p]);
    let from = now, to = now, start = 0, frame = 0, tour = 0, touched = false, current = '';

    const draw = () => {
      const s = canvas.width;
      const dot = Math.max(1, s / 460);
      ctx.clearRect(0, 0, s, s);
      ctx.fillStyle = '#111';
      ctx.beginPath();
      now.forEach(([x, y], i) => {
        const r = radius[i] * dot;
        ctx.moveTo(x * s + r, y * s);
        ctx.arc(x * s, y * s, r, 0, 7);
      });
      ctx.fill();
    };

    const step = time => {
      start = start || time;
      const t = Math.min(1, (time - start) / MOVE);
      now = to.map(([x, y], i) => {
        const k = Math.max(0, Math.min(1, (t - delay[i]) / .65));
        const e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
        const loose = Math.sin(Math.PI * e) * .35;   // points spread out on the way
        return [
          from[i][0] + (x - from[i][0]) * e + drift[i][0] * loose,
          from[i][1] + (y - from[i][1]) * e + drift[i][1] * loose,
        ];
      });
      draw();
      frame = t < 1 ? requestAnimationFrame(step) : 0;
    };

    const show = name => {
      if (name === current) return;
      current = name;
      rows.forEach(r => r.classList.toggle('on', r.dataset.topic === name));
      cancelAnimationFrame(frame);
      from = now;
      to = targets[name];
      start = 0;
      if (still.matches) { now = to; draw(); } else frame = requestAnimationFrame(step);
    };

    const choose = name => { touched = true; clearTimeout(tour); show(name); };
    rows.forEach(r => {
      ['pointerenter', 'focusin', 'click'].forEach(e => r.addEventListener(e, () => choose(r.dataset.topic)));
    });

    // First visit to the section: show every figure once, then rest on the first.
    const play = i => {
      if (touched) return;
      show(names[i % names.length]);
      if (i < names.length && !still.matches) tour = setTimeout(() => play(i + 1), MOVE + HOLD);
    };

    const fit = () => {
      canvas.width = canvas.height = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2));
      draw();
    };
    new ResizeObserver(fit).observe(canvas);
    const seen = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { seen.disconnect(); play(0); }
    }, { threshold: .4 });
    seen.observe(canvas);
  }
}
