import './cal-embed.js';
import './hero-video.js';

// Scroll reveal
const hiddenReveals = document.querySelectorAll('.reveal:not(.is-visible)');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  hiddenReveals.forEach((el) => revealObserver.observe(el));
} else {
  hiddenReveals.forEach((el) => el.classList.add('is-visible'));
}

// Wrap standalone social SVG images with links where applicable
const SOCIAL_LINKS = [
  { name: 'Instagram', asset: '/assets/social-instagram.svg', href: 'https://www.instagram.com/' },
  { name: 'TikTok', asset: '/assets/social-tiktok.svg', href: 'https://www.tiktok.com/' },
  { name: 'YouTube', asset: '/assets/social-youtube.svg', href: 'https://www.youtube.com/' },
  { name: 'Facebook', asset: '/assets/social-meta.svg', href: 'https://www.facebook.com/' },
  { name: 'Snapchat', asset: '/assets/social-snapchat.svg', href: 'https://www.snapchat.com/' },
];

SOCIAL_LINKS.forEach(({ name, asset, href }) => {
  document.querySelectorAll(`img[src="${asset}"]`).forEach((img) => {
    if (img.closest('a')) return;
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'social-brand-link';
    link.setAttribute('aria-label', `Open ${name}`);
    link.title = `Open ${name}`;
    img.replaceWith(link);
    img.setAttribute('alt', '');
    link.append(img);
  });
});

// Interactive Darwin Benchmark Chart
const MODEL_ICONS = {
  darwin: '/assets/launchpoint-tile.svg',
  gemini: '/assets/models/gemini-color.svg',
  gpt: '/assets/models/openai.svg',
  claude: '/assets/models/claude-color.svg',
  muse: '/assets/models/metaai-color.svg',
};

const BENCHMARKS = {
  virality: {
    rows: [
      { label: 'Darwin Rerank', icon: MODEL_ICONS.darwin, type: 'federated', score: 94.8 },
      { label: 'Gemini 3.6 Flash', icon: MODEL_ICONS.gemini, score: 87.2 },
      { label: 'GPT-5.6 Sol', icon: MODEL_ICONS.gpt, score: 83.5 },
      { label: 'Claude Fable 5', icon: MODEL_ICONS.claude, score: 79.1 },
      { label: 'Muse Spark 1.1', icon: MODEL_ICONS.muse, score: 72.6 },
    ],
  },
  fraud: {
    rows: [
      { label: 'Darwin Rerank', icon: MODEL_ICONS.darwin, type: 'federated', score: 97.2 },
      { label: 'Claude Fable 5', icon: MODEL_ICONS.claude, score: 90.8 },
      { label: 'Gemini 3.6 Flash', icon: MODEL_ICONS.gemini, score: 86.3 },
      { label: 'Muse Spark 1.1', icon: MODEL_ICONS.muse, score: 81.7 },
      { label: 'GPT-5.6 Sol', icon: MODEL_ICONS.gpt, score: 77.4 },
    ],
  },
  similarity: {
    rows: [
      { label: 'Darwin Rerank', icon: MODEL_ICONS.darwin, type: 'federated', score: 97.6 },
      { label: 'Gemini 3.6 Flash', icon: MODEL_ICONS.gemini, score: 88.4 },
      { label: 'Claude Fable 5', icon: MODEL_ICONS.claude, score: 84.9 },
      { label: 'GPT-5.6 Sol', icon: MODEL_ICONS.gpt, score: 79.2 },
      { label: 'Muse Spark 1.1', icon: MODEL_ICONS.muse, score: 71.5 },
    ],
  },
  payments: {
    rows: [
      { label: 'Darwin Rerank', icon: MODEL_ICONS.darwin, type: 'federated', score: 98.1 },
      { label: 'GPT-5.6 Sol', icon: MODEL_ICONS.gpt, score: 92.4 },
      { label: 'Claude Fable 5', icon: MODEL_ICONS.claude, score: 88.9 },
      { label: 'Gemini 3.6 Flash', icon: MODEL_ICONS.gemini, score: 84.2 },
      { label: 'Muse Spark 1.1', icon: MODEL_ICONS.muse, score: 76.8 },
    ],
  },
  organicPaid: {
    rows: [
      { label: 'Darwin Rerank', icon: MODEL_ICONS.darwin, type: 'federated', score: 96.4 },
      { label: 'Gemini 3.6 Flash', icon: MODEL_ICONS.gemini, score: 89.7 },
      { label: 'Claude Fable 5', icon: MODEL_ICONS.claude, score: 85.1 },
      { label: 'GPT-5.6 Sol', icon: MODEL_ICONS.gpt, score: 80.3 },
      { label: 'Muse Spark 1.1', icon: MODEL_ICONS.muse, score: 73.9 },
    ],
  },
};

const chartEl = document.querySelector('.chart');
const chartSourceEl = document.querySelector('[data-chart-source]');
if (chartEl && chartSourceEl) {
  const renderBenchmark = (tab = 'virality') => {
    const data = BENCHMARKS[tab];
    chartEl.innerHTML = data.rows
      .map(
        ({ label, icon, score, type }) => `
          <div class="bar-row${type === 'federated' ? ' is-federated' : ''}">
            <div class="bar-label"><img src="${icon}" alt="" width="18" height="18" /><span>${label}</span></div>
            <div class="bar-track">
              <div class="bar-fill" style="--value:${score}%"></div>
            </div>
            <div class="bar-score">${score.toFixed(1)}%</div>
          </div>`
      )
      .join('');
    chartSourceEl.textContent = 'Evaluated in a recent campaign using real data.';
  };

  renderBenchmark();

  document.querySelectorAll('[data-benchmark-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-benchmark-tab]').forEach((btn) => btn.setAttribute('aria-selected', 'false'));
      tabBtn.setAttribute('aria-selected', 'true');
      renderBenchmark(tabBtn.dataset.benchmarkTab);
    });
  });
}

// Mobile Menu Drawer
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('[data-mobile-menu]');
if (menuToggle && mobileMenu) {
  const inertTargets =
    'inert' in HTMLElement.prototype
      ? [document.querySelector('main'), document.querySelector('footer')].filter(Boolean)
      : [];

  const setMenuOpen = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    inertTargets.forEach((el) => {
      el.inert = open;
    });
  };

  menuToggle.addEventListener('click', () => setMenuOpen(mobileMenu.hidden));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

// Scale Field Particle Funnel Canvas
function initScaleField() {
  const container = document.querySelector('[data-scale-field]');
  const canvas = container?.querySelector('.scale-canvas');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labels = [...container.querySelectorAll('.scale-labels li')];
  let funnelStart = 0.3;
  let funnelEnd = 0.62;
  let funnelMid = 0.46;

  const smoothstep = (edge0, edge1, x) => {
    const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
    return t * t * (3 - 2 * t);
  };

  let width = 0;
  let height = 0;
  let particles = [];

  const resetParticle = (p, x) => {
    p.x = x;
    p.y0 = height * (0.06 + Math.random() * 0.88);
    p.offset = (Math.random() - 0.5) * 5;
    p.speed = width / (10 + Math.random() * 6);
    p.rejected = Math.random() < 0.05;
    return p;
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const [, second, third] = labels.map((li) => li.getBoundingClientRect().left - canvas.getBoundingClientRect().left);
    if (third > second + 40) {
      funnelEnd = third / width;
      funnelStart = Math.max(second / width - 0.1, 0.05);
      funnelMid = (second / width + funnelEnd) / 2;
    }

    const count = Math.min(Math.round((width * height) / (width < 600 ? 80 : 150)), 4200);
    particles = Array.from({ length: count }, () => resetParticle({}, Math.random() * width));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const centerY = height / 2;
    for (const p of particles) {
      const progress = p.x / width;
      if (p.rejected) {
        const t = smoothstep(funnelStart, funnelEnd, Math.min(progress, funnelMid));
        const rejectProgress = Math.max(progress - funnelMid, 0) / (funnelEnd - funnelMid);
        const alphaFade = 1 - Math.min(rejectProgress, 1);
        if (alphaFade <= 0) continue;
        const y =
          p.y0 +
          (centerY + p.offset - p.y0) * t +
          rejectProgress * rejectProgress * height * 0.3 * (p.y0 < centerY ? -1 : 1);
        const flagged = progress > funnelMid - 0.04;
        ctx.globalAlpha = flagged ? alphaFade : 0.28 + 0.62 * t;
        ctx.fillStyle = flagged ? '#e8612d' : '#090b0c';
        const size = flagged ? 2.4 : 1.8 - 0.5 * t;
        ctx.fillRect(p.x, y, size, size);
      } else {
        const t = smoothstep(funnelStart, funnelEnd, progress);
        const y = p.y0 + (centerY + p.offset - p.y0) * t;
        ctx.globalAlpha = 0.28 + 0.62 * t;
        ctx.fillStyle = '#090b0c';
        const size = 1.8 - 0.5 * t;
        ctx.fillRect(p.x, y, size, size);
      }
    }
    ctx.globalAlpha = 1;
  };

  let rafId = 0;
  let lastTime = 0;
  let visible = false;

  const tick = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    for (const p of particles) {
      p.x += p.speed * dt;
      if (p.x > width + 4) resetParticle(p, -Math.random() * 24);
    }
    draw();
    rafId = requestAnimationFrame(tick);
  };

  const syncPlayback = () => {
    cancelAnimationFrame(rafId);
    if (!reducedMotion && visible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  resize();
  draw();

  new ResizeObserver(() => {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      resize();
      draw();
    }
  }).observe(canvas);

  if (!reducedMotion) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }).observe(canvas);
    document.addEventListener('visibilitychange', syncPlayback);
  }
}
initScaleField();

// Count-up on Scale Labels
function initScaleCounters() {
  const items = document.querySelectorAll('[data-scale-field] .scale-labels li');
  if (!items.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateCount = (el) => {
    const target = Number(el.dataset.countTo);
    const { countPrefix = '', countSuffix = '' } = el.dataset;
    const format = (v) => `${countPrefix}${Math.round(v).toLocaleString('en-US')}${countSuffix}`;
    const finalStr = el.textContent;
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    const colDelay = parseFloat(getComputedStyle(el.closest('li')).getPropertyValue('--col')) || 0;
    const startTime = performance.now() + colDelay + Number(el.dataset.countDelay || 220);
    const duration = 1300;

    const frame = (now) => {
      const p = Math.min(Math.max((now - startTime) / duration, 0), 1);
      const eased = 1 - (1 - p) ** 4;
      el.textContent = p === 1 ? finalStr : format(target * eased);
      if (p < 1) requestAnimationFrame(frame);
    };

    el.textContent = format(0);
    requestAnimationFrame(frame);
  };

  const activate = (li) => {
    li.classList.add('is-live');
    if (!reducedMotion) li.querySelectorAll('[data-count-to]').forEach(animateCount);
  };

  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach(activate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          activate(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  items.forEach((li) => observer.observe(li));
}
initScaleCounters();

// Scale feature stages responsively
function initFeatureStageScaling() {
  const arts = document.querySelectorAll('.feature-art');
  if (!arts.length) return;

  const updateScale = (art) => {
    const stage = art.querySelector(':scope > .feature-stage');
    if (!stage) return;
    const scale = Math.min(art.clientWidth / 380, art.clientHeight / 315);
    stage.style.setProperty('--stage-scale', Math.max(scale, 0).toFixed(4));
  };

  arts.forEach(updateScale);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver((entries) => entries.forEach((e) => updateScale(e.target)));
    arts.forEach((art) => ro.observe(art));
  } else {
    window.addEventListener('resize', () => arts.forEach(updateScale));
  }
}
initFeatureStageScaling();

// Card 1: Darwin Scan
function initDarwinScan() {
  const scene = document.querySelector('[data-darwin-scan]');
  if (!scene) return;
  const bay = scene.querySelector('.scan-bay');
  const dust = scene.querySelector('.scan-dust');
  const rows = [...scene.querySelectorAll('.scan-row')];
  const consoleEl = scene.querySelector('.scan-console');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const creators = [
    {
      avatar: '/assets/creators/face-01.webp',
      network: 'tiktok',
      views: '2.1M',
      engagement: '6.4% ER',
      passes: true,
      thoughts: ['Matching content brief', 'Identifying hook compatibility'],
    },
    {
      avatar: '/assets/creators/face-02.webp',
      network: 'instagram',
      views: '840K',
      engagement: '3.4% ER',
      passes: true,
      thoughts: ['Verifying audience geo', 'Reading brand voice fit'],
    },
    {
      avatar: '/assets/creators/face-08.webp',
      network: 'instagram',
      views: '92K',
      engagement: '0.4% ER',
      passes: false,
      thoughts: ['Checking engagement pattern', 'Cross-checking view sources'],
    },
    {
      avatar: '/assets/creators/face-09.webp',
      network: 'youtube',
      views: '1.3M',
      engagement: '5.2% ER',
      passes: true,
      thoughts: ['Matching content brief', 'Reading brand voice fit'],
    },
    {
      avatar: '/assets/creators/face-03.webp',
      network: 'tiktok',
      views: '3.4M',
      engagement: '7.1% ER',
      passes: true,
      thoughts: ['Verifying audience geo', 'Identifying hook compatibility'],
    },
    {
      avatar: '/assets/creators/face-04.webp',
      network: 'youtube',
      views: '210K',
      engagement: '0.8% ER',
      passes: false,
      thoughts: ['Checking engagement pattern', 'Cross-checking view sources'],
    },
  ];

  rows.forEach((row, idx) => {
    row._creator = creators[idx % creators.length];
  });

  function animateConsoleHeight(fn) {
    const prev = consoleEl.offsetHeight;
    consoleEl.style.height = 'auto';
    fn();
    const next = consoleEl.offsetHeight;
    consoleEl.style.height = `${prev}px`;
    consoleEl.offsetWidth;
    consoleEl.style.height = `${next}px`;
  }

  function appendLine(text) {
    animateConsoleHeight(() => {
      consoleEl.querySelectorAll('.scan-line').forEach((line) => line.classList.add('is-dim'));
      const line = document.createElement('div');
      line.className = 'scan-line';
      line.textContent = text;
      const dots = document.createElement('i');
      dots.className = 'scan-dots';
      dots.append(document.createElement('b'), document.createElement('b'), document.createElement('b'));
      line.append(dots);
      consoleEl.append(line);
    });
  }

  function showVerdict(passed) {
    consoleEl.classList.toggle('is-low', !passed);
    animateConsoleHeight(() => {
      consoleEl.replaceChildren();
      const verdict = document.createElement('div');
      verdict.className = 'scan-verdict';
      verdict.append(document.createElement('i'), document.createTextNode(passed ? 'Passed.' : 'Rejected.'));
      consoleEl.append(verdict);
    });
  }

  function resetConsole() {
    consoleEl.classList.remove('is-in');
    consoleEl.style.height = '';
    consoleEl.replaceChildren();
  }

  if (reducedMotion) {
    rows[0].classList.add('is-read');
    consoleEl.classList.add('is-in');
    showVerdict(true);
    return;
  }

  function setRowData(row, creator) {
    row._creator = creator;
    row.querySelector('.scan-pfp').src = creator.avatar;
    const netImg = row.querySelector('.scan-net');
    if (netImg && netImg.tagName === 'IMG') {
      netImg.src = `/assets/social-${creator.network}.svg`;
    } else if (netImg) {
      const replacement = document.createElement('img');
      replacement.className = 'scan-net';
      replacement.alt = '';
      replacement.src = `/assets/social-${creator.network}.svg`;
      netImg.replaceWith(replacement);
    }
    row.querySelector('.scan-stats b').textContent = creator.views;
    row.querySelector('.scan-stats > span').textContent = creator.engagement;
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const queue = [...rows];
  let nextCreatorIdx = rows.length;
  let runId = 0;

  async function loop(id) {
    while (id === runId) {
      const head = queue[0];
      bay.classList.add('is-scanning');
      head.classList.add('is-read');
      consoleEl.classList.remove('is-low');
      consoleEl.replaceChildren();
      consoleEl.classList.add('is-in');

      appendLine('Scanning');
      await wait(540);
      if (id !== runId) return;

      appendLine(head._creator.thoughts[0]);
      await wait(540);
      if (id !== runId) return;

      appendLine(head._creator.thoughts[1]);
      await wait(560);
      if (id !== runId) return;

      bay.classList.remove('is-scanning');
      const passed = head._creator.passes;
      showVerdict(passed);
      await wait(750);
      if (id !== runId) return;

      head.classList.add(passed ? 'is-exit-pass' : 'is-exit-fail');
      if (!passed) {
        dust.classList.remove('is-bursting');
        dust.offsetWidth;
        dust.classList.add('is-bursting');
      }

      await wait(passed ? 780 : 600);
      if (id !== runId) return;

      resetConsole();
      head.classList.add('is-teleport');
      head.classList.remove('slot-0', 'is-read', 'is-exit-pass', 'is-exit-fail');
      head.classList.add('slot-4');
      setRowData(head, creators[nextCreatorIdx % creators.length]);
      nextCreatorIdx += 1;
      head.offsetWidth;
      head.classList.remove('is-teleport');
      queue.push(queue.shift());

      await wait(620);
      if (id !== runId) return;

      queue.forEach((row, idx) => {
        row.classList.remove('slot-0', 'slot-1', 'slot-2', 'slot-3', 'slot-4');
        row.classList.add(`slot-${idx}`);
      });

      await wait(950);
    }
  }

  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (entry.isIntersecting) loop(runId);
    },
    { threshold: 0.15 }
  ).observe(scene);
}
initDarwinScan();

// Card 2: Fraud Verification Chart
function initFraudChart() {
  const root = document.querySelector('[data-fraud-chart]');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const viewsEl = root.querySelector('.fraud-views');
  const chartBox = root.querySelector('.fraud-chart');
  const lines = [...root.querySelectorAll('.fraud-line')];
  const chips = [...root.querySelectorAll('.fraud-chip:not(.fraud-chip-spike)')];
  const spikePath = root.querySelector('.fraud-spike');
  const spikeChip = root.querySelector('.fraud-chip-spike');
  const dust = root.querySelector('.fraud-dust');
  const fmt = new Intl.NumberFormat('en-US');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const BASE_VIEWS = 1182440;
  const INCREMENTS = [4212, 2833, 5104, 3391, 4577, 2960, 3742, 5230];
  const SPIKES = [
    { d: 'M136 128 L152 124 L160 62 L168 90 L176 28 L184 70 L194 20', x: 194, y: 20 },
    { d: 'M136 128 L148 122 L158 76 L166 32 L174 66 L184 42 L194 16', x: 194, y: 16 },
    { d: 'M136 128 L154 120 L162 54 L170 82 L180 24 L188 56 L194 22', x: 194, y: 22 },
  ];

  const POINTS = 23;
  const STEP_X = 10;
  const PERIOD = 950;
  const series = [
    { el: root.querySelector('.fraud-line-a'), band: [32, 66], incs: [4, 26, 7, 3, 31, 10, 4, 22, 5, 16] },
    { el: root.querySelector('.fraud-line-b'), band: [65, 88], incs: [3, 17, 5, 21, 4, 4, 14, 6, 19, 3, 9] },
    { el: root.querySelector('.fraud-line-c'), band: [88, 106], incs: [2, 11, 3, 15, 4, 9, 2, 13, 5] },
  ];

  function resetSeries() {
    series.forEach((s, idx) => {
      s.chip = chips[idx];
      s.values = [];
      s.cursor = 0;
      let val = 0;
      for (let i = 0; i < POINTS; i += 1) {
        s.values.push(val);
        val += s.incs[s.cursor];
        s.cursor = (s.cursor + 1) % s.incs.length;
      }
      s.formingTarget = s.values[POINTS - 1] + s.incs[s.cursor];
      s.lo = s.values[0];
      s.hi = s.values[POINTS - 1];
    });
  }

  function buildPath(pts) {
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i += 1) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    return `${d} L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  }

  function renderSeries(s, frac, dt) {
    const { values, band } = s;
    const lastVal = values[POINTS - 1];
    const headVal = lastVal + (s.formingTarget - lastVal) * frac;
    const tailVal = values[0] + (values[1] - values[0]) * frac;
    const [topY, botY] = band;
    const lerp = Number.isFinite(dt) ? 1 - Math.exp(-dt / 420) : 1;

    s.lo += (tailVal - s.lo) * lerp;
    s.hi += (headVal - s.hi) * lerp;
    const span = s.hi - s.lo || 1;
    const toY = (v) => botY - ((v - s.lo) / span) * (botY - topY);

    const pts = [[2, toY(tailVal)]];
    for (let i = 1; i < POINTS; i += 1) {
      pts.push([2 + i * STEP_X - frac * STEP_X, toY(values[i])]);
    }
    const headY = toY(headVal);
    pts.push([222, headY]);

    s.el.setAttribute('d', buildPath(pts));
    s.chip.style.top = `${(headY - 10).toFixed(1)}px`;
  }

  function streamLines(id) {
    let prev = performance.now();
    let accum = 0;

    function frame(now) {
      if (id !== runId) return;
      const dt = now - prev;
      accum += dt;
      prev = now;

      while (accum >= PERIOD) {
        accum -= PERIOD;
        series.forEach((s) => {
          s.values.push(s.formingTarget);
          s.values.shift();
          s.cursor = (s.cursor + 1) % s.incs.length;
          s.formingTarget = s.values[POINTS - 1] + s.incs[s.cursor];
        });
      }

      const frac = accum / PERIOD;
      series.forEach((s) => renderSeries(s, frac, dt));
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function countViews(from, to, duration) {
    return new Promise((resolve) => {
      const start = performance.now();
      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - p) ** 3;
        viewsEl.textContent = fmt.format(Math.round(from + (to - from) * eased));
        if (p < 1) requestAnimationFrame(step);
        else resolve();
      }
      requestAnimationFrame(step);
    });
  }

  function flash(el) {
    el.classList.add('is-flash');
    window.setTimeout(() => el.classList.remove('is-flash'), 450);
  }

  let runId = 0;
  async function run(id) {
    let totalViews = BASE_VIEWS;
    let incIdx = 0;
    let spikeIdx = 0;

    const bumpViews = () => {
      totalViews += INCREMENTS[incIdx % INCREMENTS.length];
      incIdx += 1;
      viewsEl.textContent = fmt.format(totalViews);
      flash(viewsEl);
    };

    chartBox.classList.add('no-anim');
    lines.forEach((l) => l.classList.add('is-hidden'));
    chips.forEach((c) => c.classList.add('is-hidden'));
    spikePath.classList.remove('is-drawn', 'is-bad', 'is-gone');
    spikeChip.classList.add('is-hidden');
    spikeChip.classList.remove('is-bad');
    dust.classList.remove('is-bursting');
    viewsEl.textContent = fmt.format(0);
    resetSeries();
    series.forEach((s) => renderSeries(s, 0, Infinity));
    chartBox.offsetWidth;
    chartBox.classList.remove('no-anim');

    await wait(350);
    if (id !== runId) return;

    lines.forEach((l, i) => window.setTimeout(() => l.classList.remove('is-hidden'), i * 150));
    chips.forEach((c, i) => window.setTimeout(() => c.classList.remove('is-hidden'), 640 + i * 150));
    await countViews(0, totalViews, 1150);
    if (id !== runId) return;

    await wait(400);
    streamLines(id);

    while (id === runId) {
      for (let i = 0; i < 3; i += 1) {
        await wait(1650);
        if (id !== runId) return;
        bumpViews();
      }

      const spike = SPIKES[spikeIdx % SPIKES.length];
      spikeIdx += 1;
      spikePath.setAttribute('d', spike.d);
      spikeChip.style.left = `${spike.x - 10}px`;
      spikeChip.style.top = `${spike.y - 10}px`;

      await wait(700);
      if (id !== runId) return;

      spikePath.classList.add('is-drawn');
      window.setTimeout(() => spikeChip.classList.remove('is-hidden'), 430);
      await wait(1000);
      if (id !== runId) return;

      bumpViews();
      await wait(550);
      if (id !== runId) return;

      spikePath.classList.add('is-bad');
      spikeChip.classList.add('is-bad');
      await wait(1100);
      if (id !== runId) return;

      spikePath.classList.add('is-gone');
      spikeChip.classList.add('is-hidden');
      dust.classList.add('is-bursting');
      await wait(700);
      if (id !== runId) return;

      bumpViews();
      chartBox.classList.add('no-anim');
      spikePath.classList.remove('is-drawn', 'is-bad', 'is-gone');
      spikeChip.classList.remove('is-bad');
      dust.classList.remove('is-bursting');
      chartBox.offsetWidth;
      chartBox.classList.remove('no-anim');
    }
  }

  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (entry.isIntersecting) run(runId);
    },
    { threshold: 0.3 }
  ).observe(root);
}
initFraudChart();

// Card 3: Creator Payout Tally
function initPayoutTally() {
  const root = document.querySelector('[data-payout-tally]');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rows = [...root.querySelectorAll('.payout-rules li')];
  const amounts = rows.map((r) => r.querySelector('.rule-amount'));
  const viewsSpan = rows[0].querySelector('.rule-copy > span');
  const totalAmountEl = root.querySelector('.payout-amount');
  const rulesAppliedEl = root.querySelector('.payout-total-copy > span');
  const totalBox = root.querySelector('.payout-total');

  const usdFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const numFmt = new Intl.NumberFormat('en-US');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const BONUS_SUM = 520;
  const VIEW_STEPS = [212, 487, 155, 331, 268, 149, 402];

  function animateValue(el, from, to, duration, formatter) {
    return new Promise((resolve) => {
      const start = performance.now();
      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - p) ** 3;
        el.textContent = formatter(from + (to - from) * eased);
        if (p < 1) requestAnimationFrame(step);
        else resolve();
      }
      requestAnimationFrame(step);
    });
  }

  function flash(el) {
    el.classList.add('is-flash');
    window.setTimeout(() => el.classList.remove('is-flash'), 450);
  }

  let runId = 0;
  async function run(id) {
    let views = 1200000;
    let stepIdx = 0;

    viewsSpan.textContent = '1.2M verified views';
    amounts.forEach((el) => {
      el.textContent = '—';
      el.classList.add('is-pending');
    });
    totalAmountEl.textContent = usdFmt.format(0);
    rulesAppliedEl.textContent = '0 rules applied';
    totalBox.classList.remove('is-ready');
    rows.forEach((r) => r.classList.remove('is-eval', 'is-eval-gray'));

    await wait(450);
    if (id !== runId) return;

    const rules = [
      { amount: 1200, format: (v) => `$${numFmt.format(Math.round(v))}` },
      { amount: 500, format: (v) => `+$${numFmt.format(Math.round(v))}` },
      { amount: 20, format: (v) => `+$${numFmt.format(Math.round(v))}` },
      { amount: 0 },
    ];

    let running = 0;
    for (let i = 0; i < rules.length; i += 1) {
      const rule = rules[i];
      rows[i].classList.add(rule.amount ? 'is-eval' : 'is-eval-gray');
      amounts[i].classList.remove('is-pending');

      if (rule.amount) {
        const prev = running;
        running += rule.amount;
        animateValue(amounts[i], 0, rule.amount, 500, rule.format);
        await animateValue(totalAmountEl, prev, running, 560, (v) => usdFmt.format(v));
      } else {
        amounts[i].textContent = 'No base';
        await wait(430);
      }
      if (id !== runId) return;

      rulesAppliedEl.textContent = `${i + 1} rule${i ? 's' : ''} applied`;
      const row = rows[i];
      window.setTimeout(() => row.classList.remove('is-eval', 'is-eval-gray'), 480);
      await wait(190);
      if (id !== runId) return;
    }

    totalBox.classList.add('is-ready');
    while (id === runId) {
      await wait(2150);
      if (id !== runId) return;
      views += VIEW_STEPS[stepIdx % VIEW_STEPS.length];
      stepIdx += 1;
      const cpm = Math.round(views / 10) / 100;
      viewsSpan.textContent = `${numFmt.format(views)} verified views`;
      amounts[0].textContent = usdFmt.format(cpm);
      totalAmountEl.textContent = usdFmt.format(cpm + BONUS_SUM);
      flash(viewsSpan);
      flash(amounts[0]);
      flash(totalAmountEl);
    }
  }

  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (entry.isIntersecting) run(runId);
    },
    { threshold: 0.3 }
  ).observe(root);
}
initPayoutTally();

// Source Cast Animation
function initSourceCast() {
  const root = document.querySelector('[data-source-cast]');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const brief = root.querySelector('[data-cast-brief]');
  const briefTitle = root.querySelector('[data-brief-title]');
  const briefCount = root.querySelector('[data-brief-count]');

  const CREATORS = [
    { avatar: '/assets/creators/face-01.webp', pos: '', handle: '@kayla.lifts', stats: '212K · 6.2% ER' },
    { avatar: '/assets/creators/face-02.webp', pos: '', handle: '@marcusrms', stats: '1.3M · 5.1% ER' },
    { avatar: '/assets/creators/face-08.webp', pos: '', handle: '@sofia.eats', stats: '84K · 7.4% ER' },
    { avatar: '/assets/creators/face-09.webp', pos: '', handle: '@dev.dunks', stats: '438K · 4.8% ER' },
    { avatar: '/assets/creators/face-03.webp', pos: '', handle: '@jj.campus', stats: '96K · 8.1% ER' },
    { avatar: '/assets/creators/face-04.webp', pos: '', handle: '@tanaka.fpv', stats: '2.1M · 1.9% ER' },
    { avatar: '/assets/creators/creator-max.jpg', pos: '50% 22%', handle: '@max.eats', stats: '1.8M · 4.4% ER' },
    { avatar: '/assets/creators/face-10.webp', pos: '', handle: '@ava.trains', stats: '640K · 5.7% ER' },
    { avatar: '/assets/creators/creator-rae.jpg', pos: '', handle: '@rae.cams', stats: '158K · 6.8% ER' },
  ];

  const BRIEFS = [
    { title: 'Trail running launch', picks: ['@kayla.lifts', '@jj.campus', '@ava.trains'] },
    { title: 'Campus energy drop', picks: ['@jj.campus', '@sofia.eats', '@marcusrms'] },
    { title: 'Home espresso series', picks: ['@sofia.eats', '@max.eats', '@kayla.lifts'] },
  ];

  const STREAM_X = 26;
  const SLOT_X = 196;
  const SLOT_Y = [106, 160, 214];
  const GAP_Y = 54;
  const SPEED = 27;
  const PICK_Y = 150;
  const SPRING = 'cubic-bezier(.3, 1.4, .5, 1)';

  root.querySelectorAll('.cast-static').forEach((el) => el.remove());

  const cards = CREATORS.map((identity) => {
    const el = document.createElement('div');
    el.className = 'cast-card';
    el.innerHTML =
      '<svg class="cast-ring" viewBox="0 0 150 44" preserveAspectRatio="none"><rect x="1" y="1" width="148" height="42" rx="11" pathLength="1" /></svg><img alt="" /><span><b></b><em></em></span>';
    root.append(el);
    return { el, y: 0, mode: 'stream', identity };
  });

  function applyIdentity(card, identity) {
    card.identity = identity;
    const img = card.el.querySelector('img');
    img.src = identity.avatar;
    img.style.objectPosition = identity.pos;
    card.el.querySelector('b').textContent = identity.handle;
    card.el.querySelector('em').textContent = identity.stats;
  }

  function setPos(card, x, y, extra = '') {
    card.el.style.transform = `translate(${x}px, ${Math.round(y * 10) / 10}px)${extra}`;
  }

  let runId = 0;

  function start(id) {
    let briefIdx = 0;
    let picked = 0;
    let flying = false;
    let canPick = true;

    const later = (ms, fn) =>
      window.setTimeout(() => {
        if (id === runId) fn();
      }, ms);

    briefTitle.textContent = BRIEFS[0].title;
    briefTitle.classList.remove('is-out');
    briefCount.textContent = '0 of 3';
    briefCount.classList.remove('is-done', 'is-flash');
    brief.classList.remove('is-pulse');

    cards.forEach((card, idx) => {
      card.mode = 'stream';
      card.el.className = 'cast-card';
      card.el.style.transition = 'none';
      card.el.style.opacity = '';
      card.y = idx * GAP_Y - 20;
      applyIdentity(card, CREATORS[idx]);
      setPos(card, STREAM_X, card.y);
    });

    const maxStreamY = () => cards.reduce((max, c) => (c.mode === 'stream' ? Math.max(max, c.y) : max), 260);

    function pickCard(card) {
      flying = true;
      const slotIdx = picked;
      card.mode = 'flying';
      card.el.style.transition = `transform .2s ${SPRING}, box-shadow .2s ease, background-color .2s ease`;
      card.el.classList.add('is-lift');
      setPos(card, STREAM_X, card.y, ' scale(1.05)');

      later(60, () => card.el.classList.add('is-ringed'));
      later(420, () => {
        card.el.style.transition = `transform .54s ${SPRING}, width .54s ${SPRING}, box-shadow .3s ease, background-color .3s ease`;
        card.el.classList.remove('is-lift');
        card.el.classList.add('is-slotted');
        setPos(card, SLOT_X, SLOT_Y[slotIdx]);
      });

      later(960, () => {
        card.mode = 'slot';
        flying = false;
        picked += 1;
        briefCount.textContent = `${picked} of 3`;
        briefCount.classList.add('is-flash');
        later(240, () => briefCount.classList.remove('is-flash'));

        if (picked === 3) {
          canPick = false;
          briefCount.classList.add('is-done');
          brief.classList.add('is-pulse');
          later(520, () => brief.classList.remove('is-pulse'));
          later(1500, cycleBrief);
        }
      });
    }

    function cycleBrief() {
      cards
        .filter((c) => c.mode === 'slot')
        .forEach((card, idx) => {
          later(idx * 90, () => {
            card.mode = 'absorbing';
            card.el.style.transition = 'transform .38s cubic-bezier(.55, 0, .9, .45), opacity .3s ease';
            card.el.classList.add('is-absorbing');
            setPos(card, SLOT_X + 30, 54, ' scale(.5)');
          });
        });

      later(700, () => {
        briefTitle.classList.add('is-out');
        later(190, () => {
          briefIdx = (briefIdx + 1) % BRIEFS.length;
          briefTitle.textContent = BRIEFS[briefIdx].title;
          briefCount.textContent = '0 of 3';
          briefCount.classList.remove('is-done');
          briefTitle.classList.remove('is-out');
          picked = 0;
        });

        const activeHandles = new Set(cards.filter((c) => c.mode !== 'absorbing').map((c) => c.identity.handle));
        let nextY = Math.max(maxStreamY() + GAP_Y, 335);

        cards
          .filter((c) => c.mode === 'absorbing')
          .forEach((card) => {
            const replacement = CREATORS.find((c) => !activeHandles.has(c.handle));
            if (replacement) {
              activeHandles.add(replacement.handle);
              applyIdentity(card, replacement);
            } else {
              activeHandles.add(card.identity.handle);
            }
            card.mode = 'stream';
            card.el.className = 'cast-card';
            card.el.style.transition = 'none';
            card.el.style.opacity = '';
            card.y = nextY;
            nextY += GAP_Y;
            setPos(card, STREAM_X, card.y);
          });

        later(300, () => {
          canPick = true;
        });
      });
    }

    let prevTime = performance.now();
    function frame(now) {
      if (id !== runId) return;
      const dt = Math.min(64, now - prevTime);
      prevTime = now;
      const currentBrief = BRIEFS[briefIdx];

      cards.forEach((card) => {
        if (card.mode !== 'stream') return;
        const prevY = card.y;
        card.y -= (SPEED * dt) / 1000;

        if (card.y < -56) {
          card.y = Math.max(maxStreamY() + GAP_Y, 335);
          const others = new Set(cards.filter((c) => c !== card).map((c) => c.identity.handle));
          const fresh = CREATORS.find((c) => !others.has(c.handle));
          if (fresh) applyIdentity(card, fresh);
          setPos(card, STREAM_X, card.y);
          return;
        }

        setPos(card, STREAM_X, card.y);
        if (
          canPick &&
          !flying &&
          picked < 3 &&
          prevY > PICK_Y &&
          card.y <= PICK_Y &&
          currentBrief.picks.includes(card.identity.handle) &&
          !cards.some((c) => c !== card && (c.mode === 'slot' || c.mode === 'flying') && c.identity.handle === card.identity.handle)
        ) {
          pickCard(card);
        }
      });

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (entry.isIntersecting) start(runId);
    },
    { threshold: 0.15 }
  ).observe(root);
}
initSourceCast();

// Track Performance Chart
function initTrackChart() {
  const root = document.querySelector('[data-track-chart]');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const revealRect = root.querySelector('[data-track-reveal]');
  const playhead = root.querySelector('[data-track-playhead]');
  const markA = root.querySelector('[data-track-mark-a]');
  const markB = root.querySelector('[data-track-mark-b]');
  const lineA = root.querySelector('[data-mark-line-a]');
  const lineB = root.querySelector('[data-mark-line-b]');
  const peakLabel = root.querySelector('[data-track-peak]');
  const peakDot = root.querySelector('[data-track-peak-dot]');
  const liveDot = root.querySelector('[data-track-live-dot]');
  const liveLine = root.querySelector('[data-track-live-line]');
  const liveVal = root.querySelector('[data-track-live-value]');

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const SWEEP_MS = 3400;
  const CHART_W = 294;
  const BASE_Y = 132;
  const PX_PER_M = 30;
  const START_VIEWS = 1400000;
  const MAX_VIEWS = 1580000;
  const JITTER = [0, 600, 260, 1100, 480, 900];
  const toY = (v) => BASE_Y - (v / 1e6) * PX_PER_M;
  const fmtM = (v) => `${(v / 1e6).toFixed(2)}M`;

  let runId = 0;

  function pulseLiveDot() {
    liveDot.classList.remove('is-pulse');
    liveDot.offsetWidth;
    liveDot.classList.add('is-pulse');
  }

  function sweepPlayhead(id) {
    return new Promise((resolve) => {
      const start = performance.now();
      let showedA = false;
      let showedB = false;
      let showedPeak = false;

      function frame(now) {
        if (id !== runId) return;
        const p = Math.min(1, (now - start) / SWEEP_MS);
        const x = p * CHART_W;

        playhead.setAttribute('x1', x.toFixed(1));
        playhead.setAttribute('x2', x.toFixed(1));
        revealRect.setAttribute('width', x.toFixed(1));

        if (!showedA && x >= 49) {
          showedA = true;
          markA.classList.remove('is-hidden');
          lineA.classList.remove('is-hidden');
        }
        if (!showedB && x >= 189) {
          showedB = true;
          markB.classList.remove('is-hidden');
          lineB.classList.remove('is-hidden');
        }
        if (!showedPeak && x >= 203) {
          showedPeak = true;
          peakDot.classList.remove('is-hidden');
          window.setTimeout(() => {
            if (id === runId) peakLabel.classList.remove('is-hidden');
          }, 150);
        }

        if (p < 1) requestAnimationFrame(frame);
        else resolve();
      }

      requestAnimationFrame(frame);
    });
  }

  async function run(id) {
    let liveViews = START_VIEWS;
    [markA, markB, lineA, lineB, peakLabel, peakDot, liveDot, liveLine, liveVal].forEach((el) =>
      el.classList.add('is-hidden')
    );
    playhead.classList.add('is-hidden');
    revealRect.setAttribute('width', '0');
    liveVal.textContent = fmtM(liveViews);
    liveDot.style.top = `${toY(liveViews).toFixed(1)}px`;
    liveLine.setAttribute('y2', toY(liveViews).toFixed(1));
    root.offsetWidth;

    await wait(500);
    if (id !== runId) return;

    playhead.classList.remove('is-hidden');
    await sweepPlayhead(id);
    if (id !== runId) return;

    playhead.classList.add('is-hidden');
    await wait(300);
    if (id !== runId) return;

    liveDot.classList.remove('is-hidden');
    liveLine.classList.remove('is-hidden');
    liveVal.classList.remove('is-hidden');
    pulseLiveDot();

    let step = 0;
    while (id === runId) {
      await wait(1700 + JITTER[step % JITTER.length]);
      if (id !== runId) return;
      liveViews = Math.min(MAX_VIEWS, liveViews + Math.max(800, Math.round(0.16 * (MAX_VIEWS - liveViews))));
      liveVal.textContent = fmtM(liveViews);
      const y = toY(liveViews).toFixed(1);
      liveDot.style.top = `${y}px`;
      liveLine.setAttribute('y2', y);
      pulseLiveDot();
      step += 1;
    }
  }

  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (entry.isIntersecting) run(runId);
    },
    { threshold: 0.3 }
  ).observe(root);
}
initTrackChart();

// Reward Phone Loop
function initRewardPhone() {
  const phone = document.querySelector('[data-reward-phone]');
  if (!phone || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const note = phone.querySelector('[data-phone-note]');
  const noteAmount = phone.querySelector('[data-note-amount]');
  const balance = phone.querySelector('[data-phone-amount]');
  const cta = phone.querySelector('[data-phone-cta]');
  const touch = phone.querySelector('[data-phone-touch]');
  const rowsEl = phone.querySelector('[data-phone-rows]');
  const initialRows = rowsEl.innerHTML;
  const usdFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const AMOUNTS = [328, 512.5, 176.25, 841];

  let runId = 0;
  async function run(id) {
    let idx = 0;
    const later = (ms, fn) =>
      window.setTimeout(() => {
        if (id === runId) fn();
      }, ms);

    note.style.transition = 'none';
    note.classList.add('is-hidden');
    note.offsetWidth;
    note.style.transition = '';

    balance.textContent = usdFmt.format(0);
    balance.classList.add('is-zero');
    balance.classList.remove('is-stamp', 'is-drop');
    cta.classList.remove('is-press', 'is-dim');
    touch.classList.remove('is-on');
    phone.classList.remove('is-buzz');
    rowsEl.innerHTML = initialRows;

    await wait(600);
    while (id === runId) {
      const amount = AMOUNTS[idx % AMOUNTS.length];
      idx += 1;
      balance.textContent = usdFmt.format(amount);
      balance.classList.remove('is-zero');
      balance.classList.add('is-stamp');
      later(420, () => balance.classList.remove('is-stamp'));

      await wait(1800);
      if (id !== runId) return;
      touch.classList.add('is-on');
      await wait(100);
      if (id !== runId) return;
      cta.classList.add('is-press');
      await wait(130);
      if (id !== runId) return;
      cta.classList.remove('is-press');
      touch.classList.remove('is-on');
      cta.classList.add('is-dim');

      await wait(620);
      if (id !== runId) return;
      noteAmount.textContent = usdFmt.format(amount);
      note.classList.remove('is-hidden');

      later(80, () => balance.classList.add('is-drop'));
      later(330, () => {
        balance.textContent = usdFmt.format(0);
        balance.classList.add('is-zero');
        balance.classList.remove('is-drop');
      });
      later(400, () => {
        phone.classList.add('is-buzz');
        window.setTimeout(() => phone.classList.remove('is-buzz'), 240);
      });

      await wait(340);
      if (id !== runId) return;

      const row = document.createElement('div');
      row.className = 'phone-row is-new';
      row.innerHTML = `<span><b>${usdFmt.format(amount)}</b><span>Today</span></span><i>Completed</i>`;
      rowsEl.prepend(row);
      while (rowsEl.children.length > 2) rowsEl.lastElementChild.remove();

      later(300, () => cta.classList.remove('is-dim'));
      await wait(2300);
      if (id !== runId) return;
      note.classList.add('is-hidden');
      await wait(1100);
    }
  }

  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (entry.isIntersecting) run(runId);
    },
    { threshold: 0.3 }
  ).observe(phone);
}
initRewardPhone();

// Shared helper for Compliance Scene Loops
const SCENE_STOPPED = Symbol('scene stopped');
function observeSceneLoop(el, runner) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let runId = 0;
  new IntersectionObserver(
    ([entry]) => {
      runId += 1;
      if (!entry.isIntersecting) return;
      const myId = runId;
      runner(
        (ms) =>
          new Promise((resolve, reject) => {
            window.setTimeout(() => (myId === runId ? resolve() : reject(SCENE_STOPPED)), ms);
          })
      ).catch((err) => {
        if (err !== SCENE_STOPPED) throw err;
      });
    },
    { threshold: 0.3 }
  ).observe(el);
}

const restartClass = (el, cls) => {
  el.classList.remove(cls);
  el.offsetWidth;
  el.classList.add(cls);
};

// Compliance 1: Contracts
function initContractDoc() {
  const doc = document.querySelector('[data-contract-doc]');
  if (!doc) return;
  const terms = [...doc.querySelectorAll('[data-doc-term]')];
  const statusEl = doc.querySelector('[data-doc-status]');
  const initialTerms = terms.map((t) => t.textContent);
  const amendments = [
    [2, '4 reels'],
    [0, '18 months'],
    [2, initialTerms[2]],
    [0, initialTerms[0]],
  ];

  const setStatus = (text, pending) => {
    statusEl.textContent = text;
    statusEl.classList.toggle('is-pending', pending);
  };

  const sign = async (wait, label) => {
    doc.classList.remove('is-unsigned');
    await wait(1300);
    setStatus(label, false);
    doc.classList.add('is-stamped');
    restartClass(doc, 'is-thump');
  };

  observeSceneLoop(doc, async (wait) => {
    doc.classList.add('is-unsigned');
    doc.classList.remove('is-stamped', 'is-thump');
    terms.forEach((t, idx) => {
      t.textContent = initialTerms[idx];
      t.classList.add('is-blank');
      t.classList.remove('is-changed');
    });
    setStatus('Awaiting signature', true);
    await wait(500);

    for (const term of terms) {
      term.classList.remove('is-blank');
      await wait(240);
    }
    await wait(350);
    await sign(wait, 'Signed · Jordan Ellis');

    for (let i = 0; ; i += 1) {
      await wait(2600);
      const [termIdx, nextVal] = amendments[i % amendments.length];
      const termEl = terms[termIdx];
      termEl.classList.add('is-blank');
      await wait(240);
      termEl.textContent = nextVal;
      termEl.classList.remove('is-blank');
      termEl.classList.add('is-changed');
      await wait(500);
      doc.classList.remove('is-stamped');
      doc.classList.add('is-unsigned');
      setStatus('Terms changed · Re-sign sent', true);
      await wait(1500);
      await sign(wait, 'Re-signed · Jordan Ellis');
      await wait(700);
      termEl.classList.remove('is-changed');
    }
  });
}
initContractDoc();

// Compliance 2: Tax Records
function initTaxRecords() {
  const tax = document.querySelector('[data-tax-records]');
  if (!tax) return;

  const rows = [...tax.querySelectorAll('.tax-rows li')];
  const chips = rows.map((r) => r.querySelector('.tax-chip'));
  const finalLabels = chips.map((c) => c.textContent);
  const progressEl = tax.querySelector('[data-tax-progress]');
  const einEl = tax.querySelector('[data-tax-ein]');
  const countEl = tax.querySelector('[data-tax-count]');
  const finalEin = einEl.textContent;
  const workingLabels = ['Requesting', 'Matching IRS', 'Filing'];

  const setChip = (chip, text, cls) => {
    chip.textContent = text;
    chip.className = `tax-chip ${cls}`;
  };

  observeSceneLoop(tax, async (wait) => {
    while (true) {
      chips.forEach((c) => setChip(c, 'Pending', 'is-pending'));
      rows.forEach((r) => r.classList.remove('is-active'));
      progressEl.style.setProperty('--progress', 0);
      countEl.textContent = '0 of 3 complete';
      countEl.classList.remove('is-live');
      einEl.textContent = 'EIN ••·•••····';
      await wait(700);

      for (let i = 0; i < rows.length; i += 1) {
        restartClass(rows[i], 'is-active');
        setChip(chips[i], workingLabels[i], 'is-working');
        if (i === 1) {
          for (let j = 0; j < 12; j += 1) {
            const digits = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
            einEl.textContent = `EIN ••·•••${digits}`;
            await wait(70);
          }
          einEl.textContent = finalEin;
          await wait(160);
        } else {
          await wait(900);
        }
        setChip(chips[i], finalLabels[i], 'is-done');
        rows[i].classList.remove('is-active');
        progressEl.style.setProperty('--progress', (i + 1) / rows.length);
        countEl.textContent = `${i + 1} of 3 complete`;
        countEl.classList.add('is-live');
        await wait(380);
      }

      await wait(3200);
    }
  });
}
initTaxRecords();

// Compliance 3: Disclosures
function initDisclosurePost() {
  const post = document.querySelector('[data-disclosure-post]');
  if (!post) return;

  const labelEl = post.querySelector('[data-post-label]');
  const adEl = post.querySelector('[data-post-ad]');
  const checkEl = post.querySelector('[data-post-check]');
  const checkCopyEl = post.querySelector('[data-post-check-copy]');
  const paidLabel = labelEl.textContent;
  const adTag = adEl.textContent;

  const setCheck = (text, cls = '') => {
    checkCopyEl.textContent = text;
    checkEl.className = `post-check ${cls}`;
  };

  observeSceneLoop(post, async (wait) => {
    while (true) {
      labelEl.textContent = 'Original audio';
      adEl.textContent = '';
      adEl.className = 'post-ad';
      setCheck('Checking disclosure…');
      await wait(500);

      restartClass(post, 'is-scanning');
      await wait(1200);
      post.classList.remove('is-scanning');

      adEl.textContent = 'no #ad';
      adEl.classList.add('is-missing');
      setCheck('Payout on hold · Missing #ad', 'is-hold');
      await wait(2000);

      adEl.className = 'post-ad is-typing';
      adEl.textContent = '';
      for (const ch of adTag) {
        await wait(170);
        adEl.textContent += ch;
      }
      await wait(260);
      adEl.classList.remove('is-typing');

      labelEl.classList.add('is-swap');
      await wait(220);
      labelEl.textContent = paidLabel;
      labelEl.classList.remove('is-swap');
      await wait(250);

      setCheck('Re-checking…');
      restartClass(post, 'is-scanning');
      await wait(1200);
      post.classList.remove('is-scanning');
      setCheck('Disclosure verified · Payout released', 'is-clear');
      await wait(3400);
    }
  });
}
initDisclosurePost();

// Manifesto Scroll Word Reveal
const manifesto = document.querySelector('[data-manifesto]');
if (manifesto) {
  const words = [];

  function wrapTextNodes(node) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part || /^\s+$/.test(part)) {
            frag.append(document.createTextNode(part));
            return;
          }
          const span = document.createElement('span');
          span.className = 'manifesto-word';
          span.textContent = part;
          words.push(span);
          frag.append(span);
        });
        child.replaceWith(frag);
        return;
      }
      wrapTextNodes(child);
    });
  }

  manifesto.querySelectorAll('.intro-copy p').forEach(wrapTextNodes);

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafPending = 0;

  function updateWords() {
    rafPending = 0;
    if (reducedMotionQuery.matches) {
      words.forEach((w) => w.classList.add('is-dark'));
      return;
    }
    const rect = manifesto.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.max(0, Math.min(1, (vh * 0.5 - rect.top) / (vh * 0.9))) * (words.length + 12);
    words.forEach((w, idx) => {
      w.classList.toggle('is-dark', progress > idx + 0.5);
    });
  }

  function scheduleUpdate() {
    if (!rafPending) rafPending = requestAnimationFrame(updateWords);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  reducedMotionQuery.addEventListener('change', scheduleUpdate);
  updateWords();
}
