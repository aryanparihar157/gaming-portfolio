(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /** Deterministic PRNG so procedural SVG scenes look clean and consistent. */
  function createRng(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  /* ---------- 1. Procedural SVG Scene Details ---------- */
  function populateStars() {
    const group = document.getElementById('stars');
    if (!group) return;
    const rng = createRng(4207);
    for (let i = 0; i < 65; i++) {
      const cx = (rng() * 1180 + 10).toFixed(1);
      const cy = (rng() * 175 + 10).toFixed(1);
      const r = (rng() * 1.4 + 0.6).toFixed(2);
      const opacity = (rng() * 0.6 + 0.25).toFixed(2);
      group.appendChild(svgEl('circle', { cx, cy, r, fill: '#fff4d6', opacity }));
    }
  }

  function populateTallGrass() {
    const group = document.getElementById('grass1');
    if (!group) return;
    const rng = createRng(1337);
    const colors = ['#2b661d', '#357a24', '#42912d', '#58ad3c'];
    for (let x = 18; x < 626; x += 11) {
      const baseY = 308 + rng() * 68;
      const height = 28 + rng() * 34;
      const lean = (rng() - 0.5) * 18;
      const color = colors[Math.floor(rng() * colors.length)];
      const d = `M ${x} ${baseY} Q ${(x + lean * 0.4).toFixed(1)} ${(baseY - height * 0.55).toFixed(1)} ${(x + lean).toFixed(1)} ${(baseY - height).toFixed(1)} Q ${(x + 5 + lean * 0.4).toFixed(1)} ${(baseY - height * 0.5).toFixed(1)} ${x + 7} ${baseY} Z`;
      group.appendChild(svgEl('path', { d, fill: color }));
    }
  }

  function populateFarPines() {
    const group = document.getElementById('farpines');
    if (!group) return;
    const rng = createRng(9012);
    for (let x = 8; x < 635; x += 22) {
      const scale = 0.65 + rng() * 0.55;
      const y = 236 - (rng() * 10);
      const g = svgEl('g', {
        transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})`,
      });
      g.appendChild(svgEl('polygon', {
        points: '-12,0 0,-54 12,0',
        fill: '#3c6e4e',
      }));
      group.appendChild(g);
    }
  }

  function populateEmbers() {
    const group = document.getElementById('embers');
    if (!group) return;
    const rng = createRng(7741);
    for (let i = 0; i < 42; i++) {
      const cx = (rng() * 620 + 10).toFixed(1);
      const cy = (rng() * 320 + 20).toFixed(1);
      const r = (rng() * 2.4 + 1.0).toFixed(2);
      const fill = rng() > 0.35 ? '#ffd166' : '#ff7b47';
      const opacity = (rng() * 0.65 + 0.25).toFixed(2);
      group.appendChild(svgEl('circle', { cx, cy, r, fill, opacity }));
    }
  }

  /* ---------- 2. Interactive SVG Preview Controls ---------- */
  function setupWildboundPreview() {
    const title = document.getElementById('wildbound-hud-title');
    const sub = document.getElementById('wildbound-hud-sub');
    const fightBtn = document.getElementById('btn-fight');
    const runBtn = document.getElementById('btn-run');
    const flamkit = document.getElementById('flamkit');
    if (!title || !sub || !fightBtn || !runBtn || !flamkit) return;

    let step = 0;
    const onFight = () => {
      step = (step + 1) % 3;
      if (step === 1) {
        title.textContent = 'Flamkit used Ember Spark!';
        sub.textContent = 'Critical hit! Wild creature HP dropped to 25%.';
        flamkit.setAttribute('transform', 'translate(412, 172)');
      } else if (step === 2) {
        title.textContent = 'Threw a Wild Orb... Gotcha!';
        sub.textContent = 'Flamkit was added to your party ModuleScript.';
        flamkit.setAttribute('transform', 'translate(420, 178)');
      } else {
        title.textContent = 'A wild Flamkit appeared!';
        sub.textContent = 'Starter Lv. 5 · Fire-type · Click a move';
      }
    };

    const onRun = () => {
      step = 0;
      title.textContent = 'Got away safely!';
      sub.textContent = 'Exploring tall grass... Click FIGHT to encounter again.';
      flamkit.setAttribute('transform', 'translate(420, 178)');
    };

    bindActivation(fightBtn, onFight);
    bindActivation(runBtn, onRun);
  }

  function setupSurvivalPreview() {
    const cycleBtn = document.getElementById('survival-cycle-btn');
    const skyRect = document.getElementById('survival-sky-rect');
    const celestial = document.getElementById('survival-celestial');
    const statusText = document.getElementById('survival-hud-status');
    const slots = document.querySelectorAll('#survival-hotbar .hotbar-slot');
    if (!cycleBtn || !skyRect || !celestial || !statusText) return;

    let isNight = false;
    let activeLabel = 'Axe';

    const updateStatus = () => {
      const phase = isNight ? 'Moonlight' : 'Daylight';
      statusText.textContent = `${phase} · Equipped: ${activeLabel} (click compass or hotbar)`;
      statusText.setAttribute('fill', isNight ? '#f3eee6' : '#15111d');
    };

    bindActivation(cycleBtn, () => {
      isNight = !isNight;
      skyRect.setAttribute('fill', isNight ? 'url(#w2sky-night)' : 'url(#w2sky)');
      celestial.setAttribute('fill', isNight ? '#dce8ff' : '#ffe7a8');
      updateStatus();
    });

    slots.forEach((slot) => {
      slot.addEventListener('click', () => {
        slots.forEach((s) => {
          const rect = s.querySelector('rect');
          if (rect) {
            rect.setAttribute('stroke', '#3a3049');
            rect.setAttribute('stroke-width', '1.5');
          }
        });
        const rect = slot.querySelector('rect');
        if (rect) {
          rect.setAttribute('stroke', '#5ec8f2');
          rect.setAttribute('stroke-width', '2');
        }
        activeLabel = slot.dataset.label || 'Empty';
        updateStatus();
      });
    });
  }

  function setupDragonPreview() {
    const strikeBtn = document.getElementById('knight-strike-btn');
    const hpFill = document.getElementById('dragon-hp-fill');
    const hpLabel = document.getElementById('dragon-hp-label');
    if (!strikeBtn || !hpFill || !hpLabel) return;

    const maxWidth = 334;
    let hp = 70;

    bindActivation(strikeBtn, () => {
      if (hp <= 0) {
        hp = 100;
        hpLabel.textContent = 'Ancient Dragon (Phase 1)';
      } else {
        hp = Math.max(0, hp - 25);
        hpLabel.textContent = hp === 0 ? 'Ancient Dragon felled! Click knight to rematch' : `Ancient Dragon (${hp}% HP)`;
      }
      hpFill.setAttribute('width', String(Math.round((hp / 100) * maxWidth)));
    });
  }

  function setupHeistPreview() {
    const alertBtn = document.getElementById('heist-alert-btn');
    const badgeBg = document.getElementById('heist-badge-bg');
    const badgeDot = document.getElementById('heist-badge-dot');
    const badgeText = document.getElementById('heist-badge-text');
    const cone = document.getElementById('heist-cone');
    if (!alertBtn || !badgeBg || !badgeDot || !badgeText || !cone) return;

    let alerted = true;
    bindActivation(alertBtn, () => {
      alerted = !alerted;
      if (alerted) {
        badgeBg.setAttribute('stroke', '#ffd166');
        badgeDot.setAttribute('fill', '#ff5a36');
        badgeText.setAttribute('fill', '#ffd166');
        badgeText.textContent = 'Guard alerted!';
        cone.setAttribute('points', '354,234 560,174 560,310');
        cone.setAttribute('opacity', '1');
      } else {
        badgeBg.setAttribute('stroke', '#8bd450');
        badgeDot.setAttribute('fill', '#8bd450');
        badgeText.setAttribute('fill', '#8bd450');
        badgeText.textContent = 'Stealth intact';
        cone.setAttribute('points', '354,234 495,206 495,274');
        cone.setAttribute('opacity', '0.55');
      }
    });
  }

  function bindActivation(el, handler) {
    el.addEventListener('click', handler);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  }

  /* ---------- 3. Engine Filter Pills ---------- */
  function setupEngineFilter() {
    const pills = document.querySelectorAll('.filter-pill');
    const games = document.querySelectorAll('.game');
    if (!pills.length || !games.length) return;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));
        games.forEach((game) => {
          const match = filter === 'all' || game.dataset.engine === filter;
          game.hidden = !match;
        });
      });
    });
  }

  /* ---------- 4. System Breakdown Modal ---------- */
  const WORLD_NOTES = {
    wildbound: {
      eyebrow: 'World 1 · Roblox Studio (Luau)',
      title: 'Wildbound: Creature Quest',
      summary: 'A creature-catching RPG built from scratch in Roblox Studio using modular Luau data tables and client-server RemoteEvents.',
      systems: [
        'Data-driven CreatureRegistry ModuleScript defining species stats, elemental types, learnsets, and starter progression.',
        'Tall-grass zone triggers that compute weighted random encounter rolls and transition cleanly into a Fight / Run battle HUD.',
        'Server-validated economy supporting cosmetic Partner Hats, VIP Pass, Speed Shoes, and Orb Bundles with zero pay-to-win power.',
        'Planned roadmap: NPC trainer battles, coin rewards, creature evolution, beach & cave biomes, PvP arena, and player trading.',
      ],
    },
    survival: {
      eyebrow: 'World 2 · Unity 6.3 LTS (C#)',
      title: 'Survival Engine',
      summary: 'Third-person wilderness survival prototype developed with teammate Piyush Raj alongside a complete Game Design Document.',
      systems: [
        'Continuous day/night lighting controller shifting sun angle, ambient sky tint, and moonlight intensity.',
        'Chomper enemy patrol & aggro behavior paired with a player Inventory Manager, quick-use hotbar, and survival HUD.',
        'Circular compass & minimap tracking cardinal orientation across tiled terrain, river crossings, and wooden bridges.',
        'Smooth third-person follow camera configured via Unity Cinemachine.',
      ],
    },
    dragon: {
      eyebrow: 'World 3 · Unity (C#)',
      title: "Dragon's Reach",
      summary: 'Souls-inspired action RPG centered around a multi-phase dragon boss encounter connected to explorable levels.',
      systems: [
        'Melee sword combat loop with stamina management, circular health/stamina HUD gauges, and telegraphed boss attacks.',
        'Multi-phase Ancient Dragon AI escalating attack patterns as boss health drops.',
        'Survival & exploration layer featuring foraging, eating to heal, inventory tracking, and a day/night cycle.',
        'World progression linking an explorable goblin town in Level 1 directly into Level 2.',
      ],
    },
    heist: {
      eyebrow: 'World 4 · Unity (C#)',
      title: 'Ruin Heist',
      summary: 'Focused stealth-and-escape prototype built around NavMesh pathfinding and immediate tension.',
      systems: [
        'Single-goal ruin layout guiding players from infiltration to treasure chest extraction.',
        'NavMesh Guard AI that switches into active pursuit the moment the player enters the ruin trigger.',
        'Complete steal-and-escape gameplay loop with clear win and lose states, plus a streamlined college assessment build.',
      ],
    },
  };

  function setupNotesModal() {
    const modal = document.getElementById('notes-modal');
    const backdrop = document.getElementById('modal-backdrop');
    const closeBtn = document.getElementById('modal-close');
    const body = document.getElementById('modal-body');
    const triggers = document.querySelectorAll('[data-world-notes]');
    if (!modal || !backdrop || !closeBtn || !body) return;

    let lastFocused = null;

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    };

    const openModal = (worldKey, trigger) => {
      const data = WORLD_NOTES[worldKey];
      if (!data) return;
      lastFocused = trigger;

      body.innerHTML = '';
      const eyebrow = document.createElement('div');
      eyebrow.className = 'modal-eyebrow';
      eyebrow.textContent = data.eyebrow;

      const heading = document.createElement('h3');
      heading.id = 'modal-title';
      heading.textContent = data.title;

      const summary = document.createElement('p');
      summary.textContent = data.summary;

      const subhead = document.createElement('h4');
      subhead.className = 'modal-section-title';
      subhead.textContent = 'Core Systems & Architecture';

      const list = document.createElement('ul');
      list.className = 'modal-list';
      data.systems.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      });

      body.append(eyebrow, heading, summary, subhead, list);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.worldNotes, btn));
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ---------- 5. Navigation, Scrollspy & Copy Email ---------- */
  function setupNavigation() {
    const toggle = document.getElementById('nav-toggle');
    const linksWrap = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-links a');
    if (toggle && linksWrap) {
      toggle.addEventListener('click', () => {
        const open = linksWrap.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      links.forEach((link) => {
        link.addEventListener('click', () => {
          linksWrap.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const sections = ['games', 'toolkit', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            links.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  function setupCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    if (!btn || !toast) return;

    let timer = null;
    const showToast = (msg) => {
      toast.textContent = msg;
      toast.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => {
        toast.hidden = true;
      }, 2600);
    };

    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || 'parihararyan88089@gmail.com';
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard`);
      } catch {
        showToast(`Email: ${value}`);
      }
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    populateStars();
    populateTallGrass();
    populateFarPines();
    populateEmbers();
    setupWildboundPreview();
    setupSurvivalPreview();
    setupDragonPreview();
    setupHeistPreview();
    setupEngineFilter();
    setupNotesModal();
    setupNavigation();
    setupCopyEmail();
  });
})();
