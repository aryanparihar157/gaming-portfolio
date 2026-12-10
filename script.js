(() => {
  'use strict';

  const WORKS = [
    {
      id: 'wildbound',
      idx: '01',
      badge: 'FEATURED',
      title: 'Wildbound: Creature Quest',
      hook: 'TALL-GRASS ENCOUNTERS · MODULESCRIPT RPG',
      engine: 'ROBLOX STUDIO · LUAU · MULTIPLAYER',
      genres: ['Creature RPG', 'Turn-Based', 'Fair Economy'],
      pitch:
        'A creature-catching adventure in the spirit of classic monster RPGs, with every creature and name designed from scratch. Wander the tall grass, trigger wild encounters, and build your team without pay-to-win.',
      image: 'assets/wildbound.jpg',
      statusText: 'ROBLOX STUDIO · PREPARING PUBLIC LAUNCH',
      controls: 'WASD / ARROWS: Walk Tall Grass · [1] Fight · [2] Throw Orb · [3] Run',
      meta: 'ROLE: Solo Dev & Scripting · STATUS: Launch Prep',
      architecture: [
        'CreatureRegistry ModuleScript defines starter species, elemental typing, base stats, and learnsets.',
        'Server-side tall-grass zone triggers evaluate weighted wild encounter rolls and sync battle state via RemoteEvents.',
        'Non-pay-to-win monetisation supporting VIP Pass, Partner Hats, Speed Shoes, and Orb Bundles.',
        'Roadmap: trainer battles & coins, creature evolution, beach & cave areas, PvP, and trading.',
      ],
    },
    {
      id: 'survival',
      idx: '02',
      badge: 'TEAM GDD',
      title: 'Survival Engine',
      hook: 'DAY / NIGHT FOREST · CHOMPER ENEMIES',
      engine: 'UNITY 6.3 LTS · C# · CINEMACHINE',
      genres: ['3rd-Person Survival', 'Inventory HUD', 'Team Project'],
      pitch:
        'A third-person survival game set by a river in a stylised pine forest. Gather berries, manage your 8-slot hotbar, and survive the night while Chompers roam across the wooden bridge.',
      image: 'assets/survival_engine.jpg',
      statusText: 'UNITY 6.3 LTS · COLLEGE GDD DELIVERABLE',
      controls: 'WASD / ARROWS: Move Survivor · [N] Toggle Day / Moonlight · Gather glowing berries',
      meta: 'TEAM: Aryan Parihar, Piyush Raj · DELIVERABLE: Full GDD',
      architecture: [
        'Dynamic day/night lighting system shifting directional sun curves to moonlight.',
        'Chomper enemy patrol & aggro state machine paired with player Inventory Manager and survival HUD.',
        'Circular compass minimap + 8-slot quick-use item hotbar across tiled terrain, river, and bridges.',
        'Cinemachine follow camera rig tuned for forest canopy and river-bank visibility.',
      ],
    },
    {
      id: 'dragon',
      idx: '03',
      badge: 'BOSS AI',
      title: "Dragon's Reach",
      hook: 'MULTI-PHASE DRAGON BOSS · SOULS-LIKE COMBAT',
      engine: 'UNITY · C# · BOSS AI · SOULS-LIKE',
      genres: ['Action RPG', 'Boss Fight', 'Melee Combat'],
      pitch:
        'A third-person sword-combat game built around an Ancient Dragon boss fight, growing into a Souls-inspired world with a goblin town in Level 1 connecting directly into Level 2.',
      image: 'assets/dragons_reach.jpg',
      statusText: 'UNITY · EXPANDING CONNECTED LEVELS',
      controls: 'A / D or ARROWS: Strafe · SPACE: Sword Slash · SHIFT: Dodge Roll',
      meta: 'CREDITS: Aryan Parihar, Piyush Raj · STATUS: Expanding Levels',
      architecture: [
        'Melee sword combat with circular health and stamina gauges on the HUD.',
        'Multi-phase Ancient Dragon boss AI escalating fire breath and sweep cadences.',
        'Survival layer supporting foraging, eating to heal, inventory management, and day/night cycle.',
        'Explorable goblin town in Level 1 seamlessly transitioning into Level 2.',
      ],
    },
    {
      id: 'heist',
      idx: '04',
      badge: 'STEALTH',
      title: 'Ruin Heist',
      hook: 'NAVMESH GUARD PURSUIT · STEAL & ESCAPE',
      engine: 'UNITY · C# · NAVMESH AI · STEALTH',
      genres: ['Stealth Heist', 'NavMesh AI', 'Core Loop'],
      pitch:
        'Slip into moonlit ancient temple ruins, find the treasure chest, and get out alive. The moment you step inside the guard’s trigger zone or vision cone, NavMesh pursuit engages.',
      image: 'assets/ruin_heist.jpg',
      statusText: 'UNITY · NAVMESH STEALTH PROTOTYPE',
      controls: 'WASD / ARROWS: Sneak · Reach the Gold Chest, then escape to the Exit Gate',
      meta: 'SCOPE: Core Loop Prototype · ROLE: Solo Dev',
      architecture: [
        'Navigable stone ruin level built around a tight single-goal stealth loop.',
        'Guard AI using Unity NavMeshAgent to patrol pillars and chase on player detection.',
        'Complete steal-and-escape state machine with instant win/lose transitions.',
        'Also shipped a streamlined variant as a college gameplay programming assessment.',
      ],
    },
    {
      id: 'racing',
      idx: '05',
      badge: '3D PHYSICS',
      title: 'Apex Drift: 3D Car Racing',
      hook: 'CUSTOM VEHICLE PHYSICS · AI OPPONENTS',
      engine: 'UNITY · C# · 3D PHYSICS · AI WAYPOINTS',
      genres: ['Arcade Racing', 'Vehicle Physics', 'AI Waypoints'],
      pitch:
        'A 3D car racing game built in Unity featuring custom player-controlled vehicle physics, waypoint-driven AI opponents, corner drifting, and lap/checkpoint circuit logic.',
      image: 'assets/car_racing.jpg',
      statusText: 'UNITY · 3D CIRCUIT BUILD',
      controls: 'W / UP: Accelerate · S / DOWN: Brake · A / D: Steer & Drift',
      meta: 'SCOPE: 3D Racing Circuit · ROLE: Solo Dev',
      architecture: [
        'Custom WheelCollider torque, suspension damping, and lateral drift grip curves.',
        'Waypoint-following AI race opponents with speed modulation on tight coastal hairpins.',
        'Ordered checkpoint validation, lap counter, and real-time speedometer HUD.',
      ],
    },
  ];

  let activeIndex = 0;
  let activeRaf = null;
  let cleanupGame = null;

  /* ---------- 1. World Clock Marquee ---------- */
  function startWorldClocks() {
    const track = document.getElementById('clock-marquee');
    if (!track) return;

    const zones = [
      { city: 'NEW DELHI', tz: 'Asia/Kolkata', label: 'IST', highlight: true },
      { city: 'TOKYO', tz: 'Asia/Tokyo', label: 'JST' },
      { city: 'LONDON', tz: 'Europe/London', label: 'GMT' },
      { city: 'NEW YORK', tz: 'America/New_York', label: 'EST' },
      { city: 'SAN FRANCISCO', tz: 'America/Los_Angeles', label: 'PST' },
    ];

    const render = () => {
      const now = new Date();
      const items = zones.map((z) => {
        const time = new Intl.DateTimeFormat('en-GB', {
          timeZone: z.tz,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        const cls = z.highlight ? 'clock-ist' : '';
        return `<span class="${cls}">${z.city} ${time} ${z.label}</span>`;
      });
      const strip = items.join('<span>/</span>');
      track.innerHTML = `${strip}<span>/</span>${strip}`;
    };

    render();
    setInterval(render, 1000);
  }

  /* ---------- 2. Light / Dark Theme Toggle ---------- */
  function setupThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const lblA = document.getElementById('theme-label-a');
    const lblB = document.getElementById('theme-label-b');
    if (!btn || !lblA || !lblB) return;

    const applyTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      lblA.textContent = theme === 'light' ? 'LIGHT' : 'DARK';
      lblB.textContent = theme === 'light' ? 'DARK' : 'LIGHT';
      try {
        localStorage.setItem('aryan_portfolio_theme', theme);
      } catch {}
    };

    let saved = 'light';
    try {
      saved = localStorage.getItem('aryan_portfolio_theme') || 'light';
    } catch {}
    applyTheme(saved);

    btn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(curr === 'light' ? 'dark' : 'light');
    });
  }

  /* ---------- 3. Fullscreen Menu Overlay ---------- */
  function setupMenuOverlay() {
    const fab = document.getElementById('menu-toggle');
    const overlay = document.getElementById('nav-overlay');
    if (!fab || !overlay) return;

    const toggle = (open) => {
      const next = typeof open === 'boolean' ? open : overlay.hidden;
      overlay.hidden = !next;
      fab.classList.toggle('is-open', next);
      fab.setAttribute('aria-expanded', String(next));
      document.body.style.overflow = next ? 'hidden' : '';
    };

    fab.addEventListener('click', () => toggle());
    overlay.querySelectorAll('[data-nav-close]').forEach((el) => {
      el.addEventListener('click', () => toggle(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.hidden) {
        toggle(false);
      }
    });

    return () => toggle(false);
  }

  /* ---------- 4. Works Switcher & Cover Stage ---------- */
  function renderWorksSidebar() {
    const list = document.getElementById('works-list');
    const counter = document.getElementById('works-counter');
    if (!list || !counter) return;

    const active = WORKS[activeIndex];
    counter.textContent = `[ ${active.idx} / 0${WORKS.length} TITLES ]`;

    list.innerHTML = '';
    WORKS.forEach((w, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `work-tab ${i === activeIndex ? 'is-active' : ''}`;
      btn.innerHTML = `
        <div class="work-tab-top">
          <span>${w.idx}</span>
          <span class="work-badge-mini">${w.badge}</span>
        </div>
        <h3 class="work-tab-title">${w.title}</h3>
        <p class="work-tab-hook">${w.hook}</p>
      `;
      btn.addEventListener('click', () => selectWork(i));
      list.appendChild(btn);
    });
  }

  function renderWorkDetail() {
    const w = WORKS[activeIndex];
    const header = document.getElementById('detail-header');
    const coverImg = document.getElementById('cover-img');
    const badgeText = document.getElementById('cover-badge-text');
    const coverMeta = document.getElementById('cover-meta');
    const coverTitle = document.getElementById('cover-title');
    const coverHook = document.getElementById('cover-hook');
    const strip = document.getElementById('controls-strip');

    if (header) {
      header.innerHTML = `
        <div class="detail-top-row">
          <div>
            <div class="detail-engine">${w.engine}</div>
            <h3 class="detail-title">${w.title}</h3>
            <div class="detail-genres">${w.genres.map((g) => `<span>${g}</span>`).join('')}</div>
          </div>
          <button type="button" class="play-now-btn" id="hdr-play-btn">▶ PLAY DEMO</button>
        </div>
        <p class="detail-pitch">${w.pitch}</p>
        <div class="detail-actions">
          <button type="button" class="launch-cream-btn" id="hdr-launch-btn">▶ LAUNCH INTERACTIVE DEMO</button>
          <button type="button" class="breakdown-inv-btn" id="hdr-breakdown-btn">&lt;/&gt; TECHNICAL BREAKDOWN →</button>
        </div>
      `;

      document.getElementById('hdr-play-btn')?.addEventListener('click', startDemo);
      document.getElementById('hdr-launch-btn')?.addEventListener('click', startDemo);
      document.getElementById('hdr-breakdown-btn')?.addEventListener('click', () => openBreakdowns(w.id));
    }

    if (coverImg) {
      coverImg.src = w.image;
      coverImg.alt = `${w.title} gameplay screenshot`;
    }
    if (badgeText) badgeText.textContent = w.statusText;
    if (coverMeta) coverMeta.textContent = `WORLD ${w.idx} · ${w.genres[0].toUpperCase()}`;
    if (coverTitle) coverTitle.textContent = w.title;
    if (coverHook) coverHook.textContent = w.hook;
    if (strip) {
      strip.innerHTML = `
        <span>CONTROLS: ${w.controls}</span>
        <span>${w.meta}</span>
      `;
    }
  }

  function selectWork(index) {
    stopDemo();
    activeIndex = (index + WORKS.length) % WORKS.length;
    renderWorksSidebar();
    renderWorkDetail();
  }

  /* ---------- 5. Playable HTML5 Canvas Mini-Demos ---------- */
  function stopDemo() {
    if (activeRaf !== null) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
    if (cleanupGame) {
      cleanupGame();
      cleanupGame = null;
    }
    const cover = document.getElementById('player-cover');
    const live = document.getElementById('player-live');
    if (cover) cover.hidden = false;
    if (live) live.hidden = true;
  }

  function startDemo() {
    stopDemo();
    const w = WORKS[activeIndex];
    const cover = document.getElementById('player-cover');
    const live = document.getElementById('player-live');
    const title = document.getElementById('live-title');
    const canvas = document.getElementById('game-canvas');
    const hud = document.getElementById('canvas-hud-overlay');
    if (!cover || !live || !canvas || !hud) return;

    cover.hidden = true;
    live.hidden = false;
    if (title) title.textContent = `PLAYABLE DEMO · ${w.title.toUpperCase()}`;
    canvas.focus();

    const ctx = canvas.getContext('2d');
    const keys = {};
    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keys[e.key.toLowerCase()] = true;
    };
    const onKeyUp = (e) => {
      keys[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let tickFn = null;
    if (w.id === 'wildbound') tickFn = createWildboundGame(ctx, keys, hud);
    else if (w.id === 'survival') tickFn = createSurvivalGame(ctx, keys, hud);
    else if (w.id === 'dragon') tickFn = createDragonGame(ctx, keys, hud);
    else if (w.id === 'heist') tickFn = createHeistGame(ctx, keys, hud);
    else tickFn = createRacingGame(ctx, keys, hud);

    const loop = () => {
      tickFn();
      activeRaf = requestAnimationFrame(loop);
    };
    activeRaf = requestAnimationFrame(loop);

    cleanupGame = () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  function createWildboundGame(ctx, keys, hud) {
    const player = { x: 140, y: 270 };
    let battle = false;
    let enemyHp = 100;
    let steps = 0;
    let msg = 'Walk into the tall grass patch to trigger a wild Flamkit encounter!';

    return () => {
      if (!battle) {
        let moved = false;
        if (keys['w'] || keys['arrowup']) { player.y -= 3.5; moved = true; }
        if (keys['s'] || keys['arrowdown']) { player.y += 3.5; moved = true; }
        if (keys['a'] || keys['arrowleft']) { player.x -= 3.5; moved = true; }
        if (keys['d'] || keys['arrowright']) { player.x += 3.5; moved = true; }
        player.x = Math.max(30, Math.min(930, player.x));
        player.y = Math.max(30, Math.min(510, player.y));
        if (moved && player.x > 460 && player.y > 140 && player.y < 430) {
          steps++;
          if (steps > 35) {
            battle = true;
            enemyHp = 100;
            steps = 0;
            msg = 'A wild Flamkit appeared! Press [1] Fight, [2] Throw Wild Orb, [3] Run';
          }
        }
      } else {
        if (keys['1']) {
          keys['1'] = false;
          enemyHp = Math.max(10, enemyHp - 35);
          msg = `Starter used Tackle! Flamkit HP: ${enemyHp}% — Press [2] Wild Orb!`;
        } else if (keys['2']) {
          keys['2'] = false;
          msg = 'Gotcha! Wild Flamkit joined your party! Walk grass for another encounter.';
          battle = false;
        } else if (keys['3']) {
          keys['3'] = false;
          msg = 'Escaped safely! Walk tall grass to encounter again.';
          battle = false;
        }
      }

      ctx.fillStyle = '#3b7d2b';
      ctx.fillRect(0, 0, 960, 540);
      ctx.fillStyle = '#53a63b';
      ctx.fillRect(460, 140, 440, 290);
      ctx.fillStyle = '#8bd450';
      for (let gx = 480; gx < 890; gx += 32) {
        for (let gy = 160; gy < 415; gy += 36) {
          ctx.fillRect(gx, gy, 10, 18);
          ctx.fillRect(gx + 12, gy + 5, 8, 13);
        }
      }
      ctx.fillStyle = '#b2c7ab';
      ctx.fillRect(player.x - 14, player.y - 14, 28, 28);
      ctx.fillStyle = '#6a0c06';
      ctx.fillRect(player.x - 8, player.y - 8, 16, 16);

      if (battle) {
        ctx.fillStyle = 'rgba(20, 8, 7, 0.9)';
        ctx.fillRect(40, 40, 880, 460);
        ctx.strokeStyle = '#8bd450';
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, 880, 460);
        ctx.fillStyle = '#ff6b35';
        ctx.beginPath();
        ctx.arc(690, 220, 58, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(630, 120, 120, 14);
        ctx.fillStyle = '#8bd450';
        ctx.fillRect(630, 120, (enemyHp / 100) * 120, 14);
        ctx.fillStyle = '#f3eee6';
        ctx.font = 'bold 26px Space Grotesk, sans-serif';
        ctx.fillText('WILD FLAMKIT (LV. 5)', 90, 140);
        ctx.font = '18px monospace';
        ctx.fillText('[1] FIGHT    [2] THROW ORB    [3] RUN', 90, 430);
      }

      hud.textContent = msg;
    };
  }

  function createSurvivalGame(ctx, keys, hud) {
    const p = { x: 180, y: 270 };
    const chomper = { x: 760, y: 270, dir: 1 };
    const berries = [
      { x: 140, y: 120, taken: false },
      { x: 260, y: 420, taken: false },
      { x: 780, y: 120, taken: false },
      { x: 820, y: 420, taken: false },
    ];
    let night = false;
    let score = 0;

    return () => {
      if (keys['n']) { keys['n'] = false; night = !night; }
      if (keys['w'] || keys['arrowup']) p.y -= 3.5;
      if (keys['s'] || keys['arrowdown']) p.y += 3.5;
      if (keys['a'] || keys['arrowleft']) p.x -= 3.5;
      if (keys['d'] || keys['arrowright']) p.x += 3.5;
      p.x = Math.max(24, Math.min(936, p.x));
      p.y = Math.max(24, Math.min(516, p.y));

      chomper.y += (night ? 3.2 : 1.8) * chomper.dir;
      if (chomper.y > 460 || chomper.y < 80) chomper.dir *= -1;

      berries.forEach((b) => {
        if (!b.taken && Math.hypot(p.x - b.x, p.y - b.y) < 28) {
          b.taken = true;
          score++;
        }
      });

      ctx.fillStyle = night ? '#1b2b28' : '#4a8543';
      ctx.fillRect(0, 0, 960, 540);
      ctx.fillStyle = night ? '#1c445c' : '#3a9ac4';
      ctx.fillRect(430, 0, 100, 540);
      ctx.fillStyle = '#7c4f2b';
      ctx.fillRect(410, 230, 140, 80);

      berries.forEach((b) => {
        if (!b.taken) {
          ctx.fillStyle = '#ff5a36';
          ctx.beginPath();
          ctx.arc(b.x, b.y, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.fillStyle = '#7c3ea3';
      ctx.fillRect(chomper.x - 18, chomper.y - 18, 36, 36);
      ctx.fillStyle = '#5ec8f2';
      ctx.fillRect(p.x - 14, p.y - 14, 28, 28);

      hud.textContent = `${night ? 'MOONLIGHT' : 'DAYLIGHT'} ([N] toggle) · BERRIES: ${score}/4 · Avoid the purple Chomper!`;
    };
  }

  function createDragonGame(ctx, keys, hud) {
    const knight = { x: 220, y: 380, slash: 0, hp: 100 };
    let dragonHp = 100;
    const fireballs = [];
    let frame = 0;

    return () => {
      frame++;
      if (keys['a'] || keys['arrowleft']) knight.x -= 4.5;
      if (keys['d'] || keys['arrowright']) knight.x += 4.5;
      if (keys['shift']) knight.x += (keys['a'] ? -9 : 9);
      knight.x = Math.max(50, Math.min(880, knight.x));

      if (keys[' '] && knight.slash <= 0 && dragonHp > 0) {
        keys[' '] = false;
        knight.slash = 14;
        if (knight.x > 520) {
          dragonHp = Math.max(0, dragonHp - 20);
        }
      }
      if (knight.slash > 0) knight.slash--;

      if (frame % 55 === 0 && dragonHp > 0) {
        fireballs.push({ x: 680, y: 240, vx: -5.2, vy: (knight.y - 240) / 80 });
      }

      ctx.fillStyle = '#240f17';
      ctx.fillRect(0, 0, 960, 540);
      ctx.fillStyle = '#14090d';
      ctx.fillRect(0, 420, 960, 120);

      // Dragon
      ctx.fillStyle = dragonHp > 0 ? '#cc3229' : '#4a2127';
      ctx.fillRect(670, 160, 190, 260);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(690, 195, 18, 12);

      // Boss HP Bar
      ctx.fillStyle = '#140807';
      ctx.fillRect(220, 32, 520, 18);
      ctx.fillStyle = '#ff5a36';
      ctx.fillRect(222, 34, (dragonHp / 100) * 516, 14);

      // Knight
      ctx.fillStyle = '#b2c7ab';
      ctx.fillRect(knight.x - 18, knight.y - 44, 36, 84);
      if (knight.slash > 0) {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(knight.x + 18, knight.y - 30, 66, 10);
      }

      for (let i = fireballs.length - 1; i >= 0; i--) {
        const f = fireballs[i];
        f.x += f.vx;
        f.y += f.vy;
        ctx.fillStyle = '#ff7b47';
        ctx.beginPath();
        ctx.arc(f.x, f.y, 12, 0, Math.PI * 2);
        ctx.fill();
        if (Math.abs(f.x - knight.x) < 24 && Math.abs(f.y - knight.y) < 40) {
          knight.hp = Math.max(0, knight.hp - 15);
          fireballs.splice(i, 1);
        } else if (f.x < 0) {
          fireballs.splice(i, 1);
        }
      }

      hud.textContent = dragonHp === 0
        ? 'ANCIENT DRAGON FELLED! Click Restart above for rematch.'
        : `KNIGHT HP: ${knight.hp}% · DRAGON HP: ${dragonHp}% · Move close & press SPACE to slash!`;
    };
  }

  function createHeistGame(ctx, keys, hud) {
    const thief = { x: 80, y: 270, hasLoot: false };
    let angle = 0;
    let status = 'STEALTH INTACT · Grab the gold chest on the right, then return left!';

    return () => {
      if (keys['w'] || keys['arrowup']) thief.y -= 3.5;
      if (keys['s'] || keys['arrowdown']) thief.y += 3.5;
      if (keys['a'] || keys['arrowleft']) thief.x -= 3.5;
      if (keys['d'] || keys['arrowright']) thief.x += 3.5;
      thief.x = Math.max(24, Math.min(936, thief.x));
      thief.y = Math.max(24, Math.min(516, thief.y));

      angle += 0.024;
      const gx = 480;
      const gy = 270;
      const dx = thief.x - gx;
      const dy = thief.y - gy;
      const dist = Math.hypot(dx, dy);
      const aToP = Math.atan2(dy, dx);
      const diff = Math.abs(Math.atan2(Math.sin(aToP - angle), Math.cos(aToP - angle)));

      if (dist < 220 && diff < 0.36) {
        thief.x = 80;
        thief.y = 270;
        thief.hasLoot = false;
        status = 'GUARD ALERTED! Reset to ruin entrance.';
      }
      if (!thief.hasLoot && Math.hypot(thief.x - 860, thief.y - 270) < 40) {
        thief.hasLoot = true;
        status = 'TREASURE SECURED! Escape back to the left exit!';
      }
      if (thief.hasLoot && thief.x < 90) {
        status = 'HEIST COMPLETE! Escaped the ruins with the gold!';
      }

      ctx.fillStyle = '#1b243b';
      ctx.fillRect(0, 0, 960, 540);
      ctx.fillStyle = '#33415e';
      ctx.fillRect(250, 120, 48, 90);
      ctx.fillRect(250, 330, 48, 90);

      // Guard vision cone
      ctx.fillStyle = 'rgba(255, 209, 102, 0.32)';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.arc(gx, gy, 220, angle - 0.36, angle + 0.36);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ff5a36';
      ctx.fillRect(gx - 14, gy - 14, 28, 28);

      // Treasure chest
      ctx.fillStyle = thief.hasLoot ? '#475569' : '#ffd166';
      ctx.fillRect(840, 250, 40, 40);

      // Thief
      ctx.fillStyle = '#b2c7ab';
      ctx.fillRect(thief.x - 12, thief.y - 12, 24, 24);

      hud.textContent = status;
    };
  }

  function createRacingGame(ctx, keys, hud) {
    const car = { x: 480, y: 440, angle: 0, speed: 0 };
    let laps = 1;
    let passedHalf = false;

    return () => {
      if (keys['w'] || keys['arrowup']) car.speed = Math.min(7.5, car.speed + 0.16);
      else if (keys['s'] || keys['arrowdown']) car.speed = Math.max(-2.5, car.speed - 0.2);
      else car.speed *= 0.96;

      if (Math.abs(car.speed) > 0.2) {
        if (keys['a'] || keys['arrowleft']) car.angle -= 0.05;
        if (keys['d'] || keys['arrowright']) car.angle += 0.05;
      }

      car.x += Math.cos(car.angle) * car.speed;
      car.y += Math.sin(car.angle) * car.speed;
      car.x = Math.max(40, Math.min(920, car.x));
      car.y = Math.max(40, Math.min(500, car.y));

      if (car.y < 140) passedHalf = true;
      if (passedHalf && car.y > 400 && car.x > 440 && car.x < 520) {
        passedHalf = false;
        laps = laps >= 3 ? 1 : laps + 1;
      }

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 960, 540);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 110;
      ctx.strokeRect(140, 100, 680, 340);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(475, 385, 10, 110);

      ctx.save();
      ctx.translate(car.x, car.y);
      ctx.rotate(car.angle);
      ctx.fillStyle = '#ff5a36';
      ctx.fillRect(-20, -11, 40, 22);
      ctx.restore();

      const kmh = Math.round(Math.abs(car.speed) * 28);
      hud.textContent = `SPEED: ${kmh} KM/H · LAP ${laps}/3 · Drive around the circuit!`;
    };
  }

  /* ---------- 6. Modals (Breakdowns & CV) & Toast ---------- */
  function openBreakdowns(focusId) {
    const modal = document.getElementById('breakdowns-modal');
    const body = document.getElementById('breakdowns-body');
    if (!modal || !body) return;

    body.innerHTML = WORKS.map(
      (w) => `
      <article class="case-study-card" id="cs-${w.id}">
        <div class="mono-label">CASE STUDY ${w.idx} · ${w.engine}</div>
        <h3>${w.title}</h3>
        <p>${w.pitch}</p>
        <div class="case-study-grid">
          <img src="${w.image}" alt="${w.title} screenshot">
          <div>
            <div class="mono-label" style="margin-bottom:10px;">ENGINEERING &amp; DESIGN NOTES</div>
            <ul>
              ${w.architecture.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
        </div>
      </article>
    `
    ).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (focusId) {
      document.getElementById(`cs-${focusId}`)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function setupModals(closeNavOverlay) {
    const bdModal = document.getElementById('breakdowns-modal');
    const cvModal = document.getElementById('cv-modal');

    const closeAll = () => {
      if (bdModal) bdModal.hidden = true;
      if (cvModal) cvModal.hidden = true;
      document.body.style.overflow = '';
    };

    const openCv = () => {
      closeNavOverlay?.();
      if (cvModal) {
        cvModal.hidden = false;
        document.body.style.overflow = 'hidden';
      }
    };

    const openBd = () => {
      closeNavOverlay?.();
      openBreakdowns(null);
    };

    document.getElementById('open-breakdowns-btn')?.addEventListener('click', openBd);
    document.getElementById('ov-breakdowns-btn')?.addEventListener('click', openBd);
    document.getElementById('footer-breakdowns-btn')?.addEventListener('click', openBd);
    document.getElementById('stage-breakdown-btn')?.addEventListener('click', () => openBreakdowns(WORKS[activeIndex].id));

    document.getElementById('open-cv-btn')?.addEventListener('click', openCv);
    document.getElementById('ov-cv-btn')?.addEventListener('click', openCv);
    document.getElementById('contact-cv-btn')?.addEventListener('click', openCv);

    document.getElementById('bd-close-btn')?.addEventListener('click', closeAll);
    document.getElementById('cv-close-btn')?.addEventListener('click', closeAll);
    document.getElementById('cv-print-btn')?.addEventListener('click', () => window.print());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });
  }

  function setupPlayerControls() {
    document.getElementById('stage-play-btn')?.addEventListener('click', startDemo);
    document.getElementById('live-stop-btn')?.addEventListener('click', stopDemo);
    document.getElementById('live-restart-btn')?.addEventListener('click', startDemo);
    document.getElementById('live-fullscreen-btn')?.addEventListener('click', () => {
      const stage = document.getElementById('player-stage');
      if (!stage) return;
      if (document.fullscreenElement) document.exitFullscreen?.();
      else stage.requestFullscreen?.();
    });

    document.getElementById('prev-work-btn')?.addEventListener('click', () => selectWork(activeIndex - 1));
    document.getElementById('next-work-btn')?.addEventListener('click', () => selectWork(activeIndex + 1));
  }

  function setupCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    if (!btn || !toast) return;

    let timer = null;
    btn.addEventListener('click', async () => {
      const email = 'parihararyan88089@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        toast.textContent = `COPIED ${email.toUpperCase()}`;
      } catch {
        toast.textContent = `EMAIL: ${email.toUpperCase()}`;
      }
      toast.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => { toast.hidden = true; }, 2500);
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    startWorldClocks();
    setupThemeToggle();
    const closeOverlay = setupMenuOverlay();
    renderWorksSidebar();
    renderWorkDetail();
    setupPlayerControls();
    setupModals(closeOverlay);
    setupCopyEmail();
  });
})();
