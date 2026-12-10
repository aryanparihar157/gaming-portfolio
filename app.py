"""Aryan Parihar — Swiss Neo-Brutalist Game Developer Portfolio (Streamlit Host)."""

from __future__ import annotations

import base64
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

BASE_DIR = Path(__file__).resolve().parent
ASSETS_DIR = BASE_DIR / "assets"


@st.cache_data(show_spinner=False)
def build_embedded_portfolio_html() -> str:
    """Assemble index.html with inlined CSS, JS, and base64-encoded assets for Streamlit."""
    html_text = (BASE_DIR / "index.html").read_text(encoding="utf-8")
    css_text = (BASE_DIR / "style.css").read_text(encoding="utf-8")
    js_text = (BASE_DIR / "script.js").read_text(encoding="utf-8")

    # Inline stylesheet and script
    html_text = html_text.replace(
        '<link rel="stylesheet" href="style.css">',
        f"<style>\n{css_text}\n</style>",
    )
    html_text = html_text.replace(
        '<script src="script.js"></script>',
        f"<script>\n{js_text}\n</script>",
    )

    # Inline local assets as data URIs so they work seamlessly inside Streamlit's iframe
    for img_path in ASSETS_DIR.glob("*"):
        if img_path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        mime = "image/png" if img_path.suffix.lower() == ".png" else "image/jpeg"
        b64 = base64.b64encode(img_path.read_bytes()).decode("ascii")
        data_uri = f"data:{mime};base64,{b64}"
        html_text = html_text.replace(f"assets/{img_path.name}", data_uri)

    return html_text


def main() -> None:
    st.set_page_config(
        page_title="aryan. — Game Developer Portfolio",
        page_icon="🎮",
        layout="wide",
        initial_sidebar_state="collapsed",
    )

    # Make the Streamlit viewport cleanly full-bleed for the portfolio iframe
    st.markdown(
        """
        <style>
        #MainMenu, header[data-testid="stHeader"], footer, div[data-testid="stToolbar"] {
            display: none !important;
        }
        .block-container {
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
        }
        iframe[title="streamlit.components.v1.html"],
        div[data-testid="stHtml"] iframe,
        section[data-testid="stMain"] iframe {
            position: fixed !important;
            inset: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            border: 0 !important;
        }
        </style>
        """,
        unsafe_allow_html=True,
    )

    components.html(build_embedded_portfolio_html(), height=900, scrolling=True)


if __name__ == "__main__":
    main()
