# Aryan Parihar — Game Developer Portfolio

A full gaming portfolio featuring high-resolution stylized gameplay screenshots and interactive HUD previews for five worlds built in **Unity 6** and **Roblox Studio**, hosted with **Streamlit** (plus a standalone static HTML/CSS/JS version).

## Worlds Featured

1. **World 1 · Wildbound: Creature Quest** (`Roblox Studio` / `Luau`) — Creature-catching RPG with tall-grass encounters, ModuleScript data architecture, and fair monetisation.
2. **World 2 · Survival Engine** (`Unity 6.3 LTS` / `C#`) — Third-person survival prototype with day/night cycle, Chomper AI, Cinemachine camera, minimap compass, and hotbar HUD.
3. **World 3 · Dragon's Reach** (`Unity` / `C#`) — Souls-inspired action RPG featuring a multi-phase dragon boss fight, survival mechanics, and connected levels.
4. **World 4 · Ruin Heist** (`Unity` / `C#`) — NavMesh stealth-and-escape prototype with guard detection and win/lose loop.
5. **World 5 · Apex Drift: 3D Car Racing** (`Unity` / `C#`) — 3D arcade racing circuit with custom drift physics, AI waypoint rivals, and lap HUD.

## Structure

```text
gaming-portfolio/
├── app.py                   # Interactive Streamlit gaming portfolio
├── requirements.txt         # Python dependencies (streamlit, pillow)
├── .streamlit/config.toml   # Dusk dark theme configuration
├── assets/                  # High-res gameplay screenshots & portrait
├── index.html               # Standalone static version
├── style.css
├── script.js
└── README.md
```

## Run the Streamlit App

```bash
uv venv
uv pip install -r requirements.txt
.venv\Scripts\streamlit.exe run app.py
```
