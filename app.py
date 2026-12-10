"""Aryan Parihar — Interactive Game Developer Portfolio (Streamlit)."""

from __future__ import annotations

import html
from pathlib import Path
from typing import Any

import streamlit as st

BASE_DIR = Path(__file__).resolve().parent
ASSETS_DIR = BASE_DIR / "assets"

WORLDS: list[dict[str, Any]] = [
    {
        "id": "wildbound",
        "number": "World 1",
        "genre": "Creature-catching RPG",
        "title": "Wildbound: Creature Quest",
        "engine": "Roblox Studio",
        "engine_group": "Roblox Studio",
        "accent": "#8bd450",
        "image": ASSETS_DIR / "wildbound.jpg",
        "caption": "Tall-grass encounter with starter Flamkit and custom Fight / Run battle HUD.",
        "tags": ["Roblox Studio", "Luau", "Multiplayer", "ModuleScript"],
        "summary": (
            "A creature-catching adventure in the spirit of classic monster RPGs, "
            "with every creature and name designed from scratch. Wander the tall grass, "
            "trigger wild encounters, and build your team."
        ),
        "highlights": [
            "Starting map with tall-grass random encounters and a Fight / Run battle UI",
            "Three original starter creatures defined in a data-driven ModuleScript",
            "Fair monetisation only: VIP pass, partner hats, speed shoes, and orb bundles — nothing pay-to-win",
            "Next up: trainer battles and coins, evolution, a beach and cave area, PvP, and trading",
        ],
        "meta": [
            ("Status", "Preparing public launch"),
            ("Role", "Solo dev, design & scripting"),
        ],
        "architecture": [
            "CreatureRegistry ModuleScript centralizes species stats, elemental typing, learnsets, and evolution hooks.",
            "Tall-grass region triggers evaluate weighted encounter tables on the server before invoking client HUD transitions.",
            "Client/server RemoteEvents validate capture rolls, orb inventory, and fair cosmetic Game Passes.",
        ],
    },
    {
        "id": "survival",
        "number": "World 2",
        "genre": "Third-person survival",
        "title": "Survival Engine",
        "engine": "Unity 6.3 LTS",
        "engine_group": "Unity",
        "accent": "#5ec8f2",
        "image": ASSETS_DIR / "survival_engine.jpg",
        "caption": "Stylized pine forest river crossing with Chomper threat, circular compass, and 8-slot hotbar.",
        "tags": ["Unity 6.3 LTS", "C#", "Cinemachine", "Team Project"],
        "summary": (
            "A third-person survival game set by a river in a stylised pine forest. "
            "Gather resources, manage your inventory, and survive the night while Chompers roam the woods."
        ),
        "highlights": [
            "Dynamic day and night cycle with moonlight and shifting ambient atmosphere",
            "Chomper enemies, player inventory manager, and a responsive survival HUD",
            "Circular minimap and compass plus an 8-slot hotbar for quick items",
            "Tiled terrain, river water shaders, wooden bridges, and a Cinemachine follow camera",
        ],
        "meta": [
            ("Team", "Aryan Parihar, Piyush Raj"),
            ("Deliverable", "College project with a full GDD"),
        ],
        "architecture": [
            "TimeOfDayController drives directional sun/moon lighting curves and nocturnal enemy aggression.",
            "ScriptableObject item definitions power the 8-slot hotbar, stack limits, and quick-equip callbacks.",
            "Cinemachine third-person rig blends collision avoidance smoothly across forest terrain and bridges.",
        ],
    },
    {
        "id": "dragon",
        "number": "World 3",
        "genre": "Action RPG",
        "title": "Dragon's Reach",
        "engine": "Unity",
        "engine_group": "Unity",
        "accent": "#ff5a36",
        "image": ASSETS_DIR / "dragons_reach.jpg",
        "caption": "Third-person knight confronting the Ancient Dragon with boss HP bar and Souls-style gauges.",
        "tags": ["Unity", "C#", "Boss AI", "Souls-like"],
        "summary": (
            "A third-person sword-combat game built around a dragon boss fight, "
            "growing into a Souls-inspired world with places to explore between the battles."
        ),
        "highlights": [
            "Melee sword combat against a multi-phase Ancient Dragon boss",
            "Survival layer: inventory, foraging and eating to heal, and day/night progression",
            "Circular health and stamina gauges integrated into the combat HUD",
            "An explorable goblin town in Level 1 that connects seamlessly into Level 2",
        ],
        "meta": [
            ("Credits", "Aryan Parihar, Piyush Raj"),
            ("Status", "Expanding levels"),
        ],
        "architecture": [
            "Animator state machine coordinates melee combos, dodge i-frames, and stamina consumption.",
            "Phase-driven Boss AI transitions between melee sweeps, breath attacks, and aerial pressure as HP drops.",
            "Level streaming & scene transitions connect the Level 1 goblin settlement to the Level 2 boss arena.",
        ],
    },
    {
        "id": "heist",
        "number": "World 4",
        "genre": "Stealth heist",
        "title": "Ruin Heist",
        "engine": "Unity",
        "engine_group": "Unity",
        "accent": "#ffd166",
        "image": ASSETS_DIR / "ruin_heist.jpg",
        "caption": "Infiltrating moonlit temple ruins past a patrolling guard's vision cone toward the treasure chest.",
        "tags": ["Unity", "C#", "NavMesh AI", "Stealth"],
        "summary": (
            "Slip into an ancient ruin, find the treasure chest, and get out alive. "
            "The moment you step inside, a guard starts hunting you."
        ),
        "highlights": [
            "Navigable ancient ruin level built around a single high-tension objective",
            "Guard AI that detects the player on entry and gives relentless NavMesh chase",
            "Complete steal-and-escape loop with clear win and lose states",
            "Also built a streamlined version as a college assessment",
        ],
        "meta": [
            ("Scope", "Core loop prototype"),
            ("Role", "Solo dev"),
        ],
        "architecture": [
            "Unity NavMeshAgent handles obstacle avoidance around ruined pillars and tight archways.",
            "Trigger zone and line-of-sight cone checks flip Guard AI from patrol into active pursuit.",
            "GameLoopManager tracks chest pickup state, extraction trigger, and instant restart flow.",
        ],
    },
    {
        "id": "racing",
        "number": "World 5",
        "genre": "3D Arcade Racing",
        "title": "Apex Drift: 3D Car Racing",
        "engine": "Unity",
        "engine_group": "Unity",
        "accent": "#a78bfa",
        "image": ASSETS_DIR / "car_racing.jpg",
        "caption": "Coastal mountain dusk circuit featuring custom vehicle drift physics, AI rivals, and speed HUD.",
        "tags": ["Unity", "C#", "3D Physics", "AI Waypoints"],
        "summary": (
            "A 3D car racing game built in Unity with custom player-controlled vehicle movement physics, "
            "waypoint-following AI race opponents, lap tracking, and interactive circuit logic."
        ),
        "highlights": [
            "Custom wheel-collider and lateral-grip vehicle physics tuned for responsive cornering",
            "AI race opponents navigating circuit waypoints with dynamic speed adjustments",
            "Real-time checkpoint validation, lap counter, and speedometer HUD",
            "Dusk coastal highway circuit with banking curves and barrier collision handling",
        ],
        "meta": [
            ("Scope", "Complete 3D circuit build"),
            ("Role", "Solo dev"),
        ],
        "architecture": [
            "CarController manages torque curves, steering falloff at high speed, and drift slip thresholds.",
            "WaypointCircuit guides AI opponents with look-ahead steering and overtaking offsets.",
            "RaceManager tracks split times, ordered checkpoints, and podium finish triggers.",
        ],
    },
]

TOOLKIT = [
    {
        "title": "Unity 6",
        "accent": "#5ec8f2",
        "desc": (
            "C# gameplay scripting, Animator and state machines, Cinemachine cameras, "
            "Terrain tools, NavMesh enemy AI, and UI Toolkit HUDs."
        ),
    },
    {
        "title": "Roblox Studio",
        "accent": "#8bd450",
        "desc": (
            "Luau scripting, ModuleScripts for game data, client/server RemoteEvents, "
            "encounter systems, Game Passes, and Developer Products."
        ),
    },
    {
        "title": "Game Design",
        "accent": "#ffd166",
        "desc": (
            "Game design documents, core loops, boss and encounter design, "
            "and fair monetisation that never sells power."
        ),
    },
    {
        "title": "Engineering & AI",
        "accent": "#ff5a36",
        "desc": (
            "Git and GitHub, team collaboration, plus full-stack (MERN) and AI/ML "
            "projects including browser agents and anomaly detection."
        ),
    },
]

TIMELINE = [
    ("2023", "Started B.Tech Computer Science & Engineering at Lovely Professional University (LPU)."),
    ("Unity Projects", "Built Ruin Heist, Dragon's Reach, 3D Car Racing, and Survival Engine with a full GDD."),
    ("Roblox Studio", "Designed Wildbound: Creature Quest from scratch, preparing for public launch."),
    ("Now", "Seeking remote internships and collaborations in Game Development, Full-Stack, or AI."),
]


def inject_styles() -> None:
    """Apply the custom dusk level-select theme and typography."""
    st.markdown(
        """
        <style>
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Rubik:wght@400;500;600&display=swap');

        :root {
            --bg: #15111d;
            --bg2: #1e1829;
            --card: #251e33;
            --ink: #f3eee6;
            --mut: #b9b0c6;
            --line: #3a3049;
            --ember: #ff5a36;
            --sky: #5ec8f2;
            --grass: #8bd450;
            --gold: #ffd166;
        }

        html, body, [data-testid="stAppViewContainer"] {
            background-color: var(--bg);
            color: var(--ink);
            font-family: 'Rubik', system-ui, -apple-system, sans-serif;
        }

        h1, h2, h3, h4, .chakra {
            font-family: 'Chakra Petch', system-ui, sans-serif !important;
            color: var(--ink);
        }

        #MainMenu, footer, header[data-testid="stHeader"] {
            background: transparent;
        }

        .block-container {
            max-width: 1240px;
            padding-top: 2rem;
            padding-bottom: 3rem;
        }

        .eyebrow-pill {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 999px;
            border: 1px solid var(--line);
            background: var(--card);
            color: var(--gold);
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            margin-bottom: 10px;
        }

        .hero-title {
            font-family: 'Chakra Petch', system-ui, sans-serif;
            font-size: clamp(2.4rem, 5vw, 4.2rem);
            font-weight: 700;
            line-height: 0.98;
            letter-spacing: -0.02em;
            margin: 0 0 10px 0;
        }

        .hero-sub {
            font-size: 1.15rem;
            color: var(--mut);
            margin: 0 0 14px 0;
            font-weight: 500;
        }

        .stat-box {
            background: var(--card);
            border: 1px solid var(--line);
            border-radius: 14px;
            padding: 14px 16px;
        }

        .stat-box strong {
            display: block;
            font-family: 'Chakra Petch', system-ui, sans-serif;
            font-size: 1.45rem;
            line-height: 1.15;
            color: var(--ink);
        }

        .stat-box span {
            display: block;
            margin-top: 4px;
            font-size: 0.82rem;
            color: var(--mut);
        }

        .world-card {
            background: var(--bg2);
            border: 1px solid var(--line);
            border-radius: 18px;
            padding: 22px;
            margin-bottom: 22px;
        }

        .tag-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 12px;
        }

        .tag-chip {
            padding: 3px 11px;
            border-radius: 999px;
            border: 1px solid var(--line);
            background: var(--card);
            font-size: 12.5px;
            color: var(--mut);
        }

        .tag-chip.accent {
            color: var(--ink);
            font-weight: 500;
        }

        .world-eyebrow {
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.03em;
            margin-bottom: 4px;
        }

        .world-title {
            font-family: 'Chakra Petch', system-ui, sans-serif;
            font-size: 1.95rem;
            font-weight: 700;
            line-height: 1.1;
            margin: 0 0 10px 0;
        }

        .world-desc {
            color: var(--mut);
            margin: 0 0 12px 0;
            line-height: 1.55;
        }

        .world-list {
            list-style: none;
            padding: 0;
            margin: 0 0 16px 0;
        }

        .world-list li {
            position: relative;
            padding-left: 18px;
            margin-bottom: 7px;
            font-size: 0.94rem;
            color: var(--ink);
        }

        .world-list li::before {
            content: "◆";
            position: absolute;
            left: 0;
            top: 0;
            font-size: 11px;
            color: var(--world-accent, var(--ember));
        }

        .meta-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
            margin-top: 8px;
        }

        .meta-cell {
            background: var(--card);
            border: 1px solid var(--line);
            border-radius: 12px;
            padding: 10px 13px;
        }

        .meta-cell span {
            display: block;
            font-size: 11.5px;
            color: var(--mut);
        }

        .meta-cell strong {
            font-size: 13.5px;
            color: var(--ink);
        }

        .toolkit-card {
            background: var(--card);
            border: 1px solid var(--line);
            border-radius: 16px;
            padding: 20px;
            height: 100%;
        }

        .toolkit-card h3 {
            margin: 0 0 8px 0;
            font-size: 1.3rem;
        }

        .toolkit-card p {
            margin: 0;
            color: var(--mut);
            font-size: 0.94rem;
            line-height: 1.55;
        }

        .timeline-wrap {
            border-left: 2px solid var(--line);
            padding-left: 20px;
            margin-top: 8px;
        }

        .timeline-item {
            position: relative;
            margin-bottom: 18px;
        }

        .timeline-item::before {
            content: "";
            position: absolute;
            left: -27px;
            top: 5px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--ember);
            border: 2px solid var(--bg);
        }

        .timeline-item b {
            display: block;
            font-family: 'Chakra Petch', system-ui, sans-serif;
            font-size: 1.05rem;
            color: var(--ink);
        }

        .timeline-item span {
            color: var(--mut);
            font-size: 0.93rem;
        }

        .contact-banner {
            background: linear-gradient(135deg, #ff5a36, #c23a2a);
            border-radius: 20px;
            padding: 28px 30px;
            margin-bottom: 20px;
        }

        .contact-banner h2 {
            color: #ffffff !important;
            margin: 0 0 8px 0;
        }

        .contact-banner p {
            color: rgba(255, 255, 255, 0.92);
            margin: 0;
        }

        [data-testid="stImage"] img {
            border-radius: 14px;
            border: 1px solid var(--line);
            box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
        }

        .stTabs [data-baseweb="tab-list"] {
            gap: 8px;
            border-bottom: 1px solid var(--line);
            padding-bottom: 4px;
        }

        .stTabs [data-baseweb="tab"] {
            background: var(--card);
            border: 1px solid var(--line);
            border-radius: 10px 10px 0 0;
            color: var(--mut);
            padding: 8px 16px;
        }

        .stTabs [aria-selected="true"] {
            background: var(--bg2) !important;
            border-color: var(--gold) !important;
            color: var(--ink) !important;
        }
        </style>
        """,
        unsafe_allow_html=True,
    )


def init_state() -> None:
    """Initialize interactive portfolio session state."""
    defaults = {
        "spotlight_world": "wildbound",
        "wildbound_log": "A wild Flamkit (Lv. 5) appeared in the tall grass!",
        "wildbound_hp": 100,
        "survival_night": False,
        "survival_slot": "Axe",
        "dragon_hp": 70,
        "heist_alerted": True,
        "racing_lap": 2,
        "contact_submissions": [],
    }
    for key, val in defaults.items():
        if key not in st.session_state:
            st.session_state[key] = val


def render_hero() -> None:
    """Render hero header, summary metrics, and interactive level-select bar."""
    left, right = st.columns([1.35, 1], gap="large")
    with left:
        st.markdown('<div class="eyebrow-pill">Level Select · Game Dev Portfolio</div>', unsafe_allow_html=True)
        st.markdown('<h1 class="hero-title">Aryan Parihar</h1>', unsafe_allow_html=True)
        st.markdown(
            '<p class="hero-sub">Game developer building in Unity 6 &amp; Roblox Studio</p>',
            unsafe_allow_html=True,
        )
        st.write(
            "CSE student at Lovely Professional University. I build worlds people can explore: "
            "creature-catching adventures, survival forests, dragon boss fights, stealth heists, "
            "and 3D arcade racing circuits."
        )
        btn_col1, btn_col2, btn_col3, _ = st.columns([1, 1, 1, 1.5])
        with btn_col1:
            st.link_button("GitHub", "https://github.com/aryanparihar157", width="stretch")
        with btn_col2:
            st.link_button("LinkedIn", "https://www.linkedin.com/in/aryanparihar987/", width="stretch")
        with btn_col3:
            st.link_button("Email", "mailto:parihararyan88089@gmail.com", width="stretch")

    with right:
        s1, s2, s3 = st.columns(3, gap="small")
        with s1:
            st.markdown(
                '<div class="stat-box"><strong>5</strong><span>playable worlds</span></div>',
                unsafe_allow_html=True,
            )
        with s2:
            st.markdown(
                '<div class="stat-box"><strong>2</strong><span>game engines</span></div>',
                unsafe_allow_html=True,
            )
        with s3:
            st.markdown(
                '<div class="stat-box"><strong>C# · Luau</strong><span>languages</span></div>',
                unsafe_allow_html=True,
            )

        st.markdown("##### Quick Level Select")
        st.caption("Pick a world to jump straight into its Spotlight view or test its HUD mechanics below.")
        level_cols = st.columns(5, gap="small")
        short_names = ["1. Wildbound", "2. Survival", "3. Dragon", "4. Heist", "5. Racing"]
        for col, world, label in zip(level_cols, WORLDS, short_names):
            with col:
                is_active = st.session_state.spotlight_world == world["id"]
                if st.button(
                    label,
                    key=f"hero-lvl-{world['id']}",
                    type="primary" if is_active else "secondary",
                    width="stretch",
                ):
                    st.session_state.spotlight_world = world["id"]
                    st.rerun()


def render_world_mechanic(world_id: str) -> None:
    """Render an interactive mini-HUD widget tailored to each game world."""
    if world_id == "wildbound":
        st.info(st.session_state.wildbound_log)
        st.progress(st.session_state.wildbound_hp / 100, text=f"Wild Flamkit HP: {st.session_state.wildbound_hp}%")
        c1, c2, c3 = st.columns(3)
        if c1.button("⚔️ Fight", key="wb-fight", width="stretch"):
            st.session_state.wildbound_hp = max(10, st.session_state.wildbound_hp - 35)
            st.session_state.wildbound_log = "Your starter used Dash! Wild Flamkit took 35% damage."
            st.rerun()
        if c2.button("🟣 Wild Orb", key="wb-orb", width="stretch"):
            st.session_state.wildbound_log = "Threw a Wild Orb... Gotcha! Flamkit was added to your party."
            st.session_state.wildbound_hp = 100
            st.rerun()
        if c3.button("🏃 Run", key="wb-run", width="stretch"):
            st.session_state.wildbound_hp = 100
            st.session_state.wildbound_log = "Got away safely! Exploring the tall grass again..."
            st.rerun()

    elif world_id == "survival":
        phase = "🌙 Moonlight Patrol (Chompers Active)" if st.session_state.survival_night else "☀️ Golden Sunset (Safe Gathering)"
        st.caption(f"{phase} · Equipped Hotbar Slot: **{st.session_state.survival_slot}**")
        c1, c2 = st.columns([1.2, 2])
        if c1.button("Toggle Day / Night", key="surv-cycle", width="stretch"):
            st.session_state.survival_night = not st.session_state.survival_night
            st.rerun()
        slot = c2.radio(
            "Hotbar Slot",
            ["Axe", "Berries", "Torch", "Wood"],
            horizontal=True,
            label_visibility="collapsed",
            key="surv-slot-radio",
        )
        st.session_state.survival_slot = slot

    elif world_id == "dragon":
        hp = st.session_state.dragon_hp
        st.progress(hp / 100, text=f"Ancient Dragon Boss HP: {hp}%")
        c1, c2 = st.columns(2)
        if c1.button("🗡️ Sword Strike (-25% HP)", key="dr-strike", width="stretch"):
            st.session_state.dragon_hp = max(0, hp - 25)
            st.rerun()
        if c2.button("🔄 Reset Boss Fight", key="dr-reset", width="stretch"):
            st.session_state.dragon_hp = 70
            st.rerun()

    elif world_id == "heist":
        state_msg = "🚨 GUARD ALERTED — NavMesh Pursuit Active!" if st.session_state.heist_alerted else "🕵️ STEALTH INTACT — Guard Patrolling"
        if st.session_state.heist_alerted:
            st.warning(state_msg)
        else:
            st.success(state_msg)
        if st.button("Toggle Guard Detection State", key="heist-toggle", width="stretch"):
            st.session_state.heist_alerted = not st.session_state.heist_alerted
            st.rerun()

    elif world_id == "racing":
        lap = st.session_state.racing_lap
        speed = 186 + (lap * 14)
        st.caption(f"🏎️ Telemetry · Speed: **{speed} KM/H** · Lap **{lap} / 3** · Position: **1st / 4**")
        c1, c2 = st.columns(2)
        if c1.button("🏁 Advance Lap", key="race-lap", width="stretch"):
            st.session_state.racing_lap = 1 if lap >= 3 else lap + 1
            st.rerun()
        if c2.button("🔥 Boost Drift", key="race-boost", width="stretch"):
            st.toast("Nitro drift engaged — apex cleared at 212 KM/H!")


def render_world_copy(world: dict[str, Any]) -> None:
    """Render world tags, title, summary, bullet list, and metadata."""
    accent = world["accent"]
    tags_html = "".join(
        f'<span class="tag-chip {"accent" if idx == 0 else ""}" '
        f'style="{"border-color:" + accent + ";" if idx == 0 else ""}">{html.escape(tag)}</span>'
        for idx, tag in enumerate(world["tags"])
    )
    bullets_html = "".join(
        f'<li style="--world-accent:{accent};">{html.escape(item)}</li>'
        for item in world["highlights"]
    )
    meta_html = "".join(
        f'<div class="meta-cell"><span>{html.escape(k)}</span><strong>{html.escape(v)}</strong></div>'
        for k, v in world["meta"]
    )

    st.markdown(
        f"""
        <div class="tag-row">{tags_html}</div>
        <div class="world-eyebrow" style="color:{accent};">{html.escape(world["number"])} · {html.escape(world["genre"])}</div>
        <h3 class="world-title">{html.escape(world["title"])}</h3>
        <p class="world-desc">{html.escape(world["summary"])}</p>
        <ul class="world-list">{bullets_html}</ul>
        <div class="meta-grid">{meta_html}</div>
        """,
        unsafe_allow_html=True,
    )


def render_worlds_tab() -> None:
    """Render filterable showcase of all gaming worlds with alternating screenshots."""
    f1, f2 = st.columns([2, 1])
    with f1:
        engine_filter = st.segmented_control(
            "Filter by Engine",
            ["All Worlds (5)", "Unity (4)", "Roblox Studio (1)"],
            default="All Worlds (5)",
        )
    with f2:
        view_mode = st.radio(
            "Layout",
            ["Full World Showcase", "Spotlight Inspector"],
            horizontal=True,
        )

    if view_mode == "Spotlight Inspector":
        world_map = {w["id"]: w for w in WORLDS}
        selected = world_map.get(st.session_state.spotlight_world, WORLDS[0])
        chosen_title = st.selectbox(
            "Select World",
            [w["title"] for w in WORLDS],
            index=[w["id"] for w in WORLDS].index(selected["id"]),
        )
        selected = next(w for w in WORLDS if w["title"] == chosen_title)
        st.session_state.spotlight_world = selected["id"]

        col_img, col_info = st.columns([1.15, 1], gap="large")
        with col_img:
            st.image(str(selected["image"]), caption=selected["caption"], width="stretch")
            render_world_mechanic(selected["id"])
        with col_info:
            render_world_copy(selected)
            with st.expander("System Architecture & GDD Breakdown", expanded=True):
                for line in selected["architecture"]:
                    st.markdown(f"- {line}")
        return

    filtered = [
        w
        for w in WORLDS
        if engine_filter in (None, "All Worlds (5)")
        or (engine_filter == "Unity (4)" and w["engine_group"] == "Unity")
        or (engine_filter == "Roblox Studio (1)" and w["engine_group"] == "Roblox Studio")
    ]

    for idx, world in enumerate(filtered):
        with st.container(border=True):
            if idx % 2 == 0:
                col_a, col_b = st.columns([1.1, 1], gap="large")
                art_col, copy_col = col_a, col_b
            else:
                col_a, col_b = st.columns([1, 1.1], gap="large")
                copy_col, art_col = col_a, col_b

            with art_col:
                st.image(str(world["image"]), caption=world["caption"], width="stretch")
                with st.expander("Interactive HUD Preview"):
                    render_world_mechanic(world["id"])

            with copy_col:
                render_world_copy(world)
                with st.expander("System Architecture & Devlog"):
                    for line in world["architecture"]:
                        st.markdown(f"- {line}")


def render_gallery_tab() -> None:
    """Render dedicated widescreen screenshot gallery."""
    st.subheader("High-Resolution Gameplay Screenshots")
    st.caption("Select any world for full-width inspection, or browse the complete 5-world visual grid.")

    chosen = st.selectbox("Featured Screenshot", [f"{w['number']} — {w['title']}" for w in WORLDS])
    featured = WORLDS[[f"{w['number']} — {w['title']}" for w in WORLDS].index(chosen)]

    st.image(str(featured["image"]), caption=f"{featured['title']} ({featured['engine']}) — {featured['caption']}", width="stretch")

    st.markdown("---")
    st.markdown("#### All Worlds Contact Sheet")
    row1 = st.columns(3, gap="medium")
    for col, world in zip(row1, WORLDS[:3]):
        with col:
            st.image(str(world["image"]), caption=f"{world['number']}: {world['title']}", width="stretch")
    row2 = st.columns(2, gap="medium")
    for col, world in zip(row2, WORLDS[3:]):
        with col:
            st.image(str(world["image"]), caption=f"{world['number']}: {world['title']}", width="stretch")


def render_toolkit_tab() -> None:
    """Render game development toolkit and engineering skills."""
    st.subheader("Engines, Design & Engineering Toolkit")
    cols = st.columns(4, gap="medium")
    for col, item in zip(cols, TOOLKIT):
        with col:
            st.markdown(
                f"""
                <div class="toolkit-card" style="border-top: 3px solid {item['accent']};">
                    <h3>{html.escape(item['title'])}</h3>
                    <p>{html.escape(item['desc'])}</p>
                </div>
                """,
                unsafe_allow_html=True,
            )

    st.markdown("### Core Technical Highlights")
    c1, c2 = st.columns(2, gap="large")
    with c1:
        st.markdown(
            """
            - **Unity 6 & C# Systems:** Animator state machines, Cinemachine follow/combat rigs, NavMesh enemy pursuit, Terrain sculpting, and UI Toolkit HUDs.
            - **Roblox Studio & Luau:** Data-driven `ModuleScript` creature tables, client/server `RemoteEvent` validation, and non-pay-to-win Game Passes.
            """
        )
    with c2:
        st.markdown(
            """
            - **Game Design & Documentation:** Full Game Design Documents (GDD), core gameplay loop balancing, multi-phase boss encounters, and clear win/lose states.
            - **Full-Stack & AI Outside Games:** MERN stack applications, browser-controlling AI agents, and ML weather-station anomaly detection.
            """
        )


def render_about_tab() -> None:
    """Render bio, portrait, credits, and timeline."""
    left, right = st.columns([1.05, 1], gap="large")
    with left:
        p_col, bio_col = st.columns([0.42, 1], gap="medium")
        profile_path = ASSETS_DIR / "profile.jpg"
        with p_col:
            if profile_path.exists():
                st.image(str(profile_path), caption="Aryan Parihar", width="stretch")
        with bio_col:
            st.subheader("About Me")
            st.write(
                "I'm Aryan, a B.Tech Computer Science student at Lovely Professional University in Punjab, India. "
                "I learn best by building, so most of what I know comes from shipping playable prototypes and pushing them further."
            )
            st.write(
                "Away from games I build AI and web projects, including a browser-controlling agent and an ML system "
                "for spotting anomalies in weather-station data."
            )
            st.write(
                "Special thanks to my teammate **Piyush Raj**, and to **Mrs. Manpreet Kaur** for her guidance on my college game projects."
            )

    with right:
        st.subheader("Journey & Milestones")
        items_html = "".join(
            f'<div class="timeline-item"><b>{html.escape(year)}</b><span>{html.escape(text)}</span></div>'
            for year, text in TIMELINE
        )
        st.markdown(f'<div class="timeline-wrap">{items_html}</div>', unsafe_allow_html=True)


def render_contact_tab() -> None:
    """Render contact banner, links, and interactive inquiry form."""
    st.markdown(
        """
        <div class="contact-banner">
            <h2>Let's build something playable</h2>
            <p>Open to remote internships and collaborations in game development (Unity / Roblox), full-stack engineering, and AI.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

    left, right = st.columns([1, 1.2], gap="large")
    with left:
        st.markdown("#### Direct Details")
        st.markdown(
            """
            - **Name:** Aryan Parihar
            - **Based in:** Punjab / Kanpur, India
            - **Looking for:** Remote internship
            - **Email:** `parihararyan88089@gmail.com`
            - **Phone:** `+91 9555953830`
            """
        )
        b1, b2 = st.columns(2)
        b1.link_button("GitHub Profile", "https://github.com/aryanparihar157", width="stretch")
        b2.link_button("LinkedIn Profile", "https://www.linkedin.com/in/aryanparihar987/", width="stretch")

    with right:
        st.markdown("#### Send a Quick Inquiry")
        with st.form("contact_form", clear_on_submit=True):
            name = st.text_input("Your Name", placeholder="Alex Rivera")
            email = st.text_input("Email", placeholder="alex@studio.dev")
            topic = st.selectbox(
                "Collaboration Focus",
                ["Game Development Internship", "Unity / Roblox Collaboration", "Full-Stack / AI Role", "General Feedback"],
            )
            message = st.text_area("Message", placeholder="Tell me about the game, team, or internship opportunity...")
            submitted = st.form_submit_button("Send Message", type="primary", width="stretch")
            if submitted:
                if not name.strip() or not email.strip() or not message.strip():
                    st.error("Please fill in your name, email, and message.")
                else:
                    st.session_state.contact_submissions.append(
                        {"name": name.strip(), "email": email.strip(), "topic": topic, "message": message.strip()}
                    )
                    st.success(f"Thanks, {name.strip()}! Your inquiry about '{topic}' has been recorded.")

        if st.session_state.contact_submissions:
            with st.expander(f"Recorded Session Inquiries ({len(st.session_state.contact_submissions)})"):
                for entry in st.session_state.contact_submissions:
                    st.markdown(f"**{entry['name']}** (`{entry['email']}`) — *{entry['topic']}*\n\n{entry['message']}")
                    st.divider()


def main() -> None:
    st.set_page_config(
        page_title="Aryan Parihar · Game Developer Portfolio",
        page_icon="🎮",
        layout="wide",
        initial_sidebar_state="collapsed",
    )
    inject_styles()
    init_state()
    render_hero()

    st.markdown("---")
    tab_worlds, tab_gallery, tab_toolkit, tab_about, tab_contact = st.tabs(
        [
            "🎮 Worlds & Games",
            "🖼️ Screenshot Gallery",
            "🛠️ Toolkit",
            "👤 About & Timeline",
            "📬 Contact",
        ]
    )

    with tab_worlds:
        render_worlds_tab()
    with tab_gallery:
        render_gallery_tab()
    with tab_toolkit:
        render_toolkit_tab()
    with tab_about:
        render_about_tab()
    with tab_contact:
        render_contact_tab()

    st.markdown("---")
    st.caption("Aryan Parihar · Game developer · Built with care, one world at a time.")


if __name__ == "__main__":
    main()
