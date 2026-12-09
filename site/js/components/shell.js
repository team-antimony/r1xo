/**
 * Shared floating glass header and compact centered footer across all pages.
 * Uses canonical branding/r1xo/svg assets exclusively.
 */

import { SITE_CONFIG } from "../config.js";
import { escapeHtml } from "./ui.js";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "./index.html" },
  { id: "download", label: "Download", href: "./download.html" },
  { id: "servers", label: "Servers", href: "./servers.html" },
  { id: "install", label: "Install", href: "./install.html" },
  { id: "docs", label: "Documentation", href: "./docs.html" },
  { id: "faq", label: "FAQ", href: "./faq.html" }
];

export function initShell(activePage = "home") {
  const headerMount = document.getElementById("site-header-mount");
  if (headerMount) {
    const linksHtml = NAV_ITEMS.map(
      (item) =>
        `<a class="nav-link ${item.id === activePage ? "active" : ""}" href="${item.href}">${escapeHtml(item.label)}</a>`
    ).join("");

    headerMount.innerHTML = `
      <div class="nav-wrap">
        <input type="checkbox" id="nav-drawer-toggle" class="nav-drawer-input" aria-label="Toggle navigation">
        <header class="site-header">
          <a class="brand-link" href="./index.html" aria-label="R1XO home">
            <img class="brand-logo" src="./assets/r1xo-logo.svg" alt="R1XO" height="22">
          </a>

          <nav class="nav-links" aria-label="Primary">${linksHtml}</nav>

          <div class="header-actions">
            <a class="btn btn-outline btn-sm btn-desktop" href="${escapeHtml(SITE_CONFIG.urls.clientRepo)}" target="_blank" rel="noopener">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/>
              </svg>
              <span>GitHub</span>
            </a>
            <label
              for="nav-drawer-toggle"
              class="nav-toggle"
              id="nav-toggle"
              aria-label="Toggle navigation"
              aria-controls="mobile-drawer"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/>
              </svg>
            </label>
          </div>
        </header>

        <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
          ${linksHtml}
          <a class="nav-link" href="${escapeHtml(SITE_CONFIG.urls.clientRepo)}" target="_blank" rel="noopener">GitHub &#8599;</a>
        </nav>
      </div>
    `;
  }

  if (headerMount) {
    const navWrap = headerMount.querySelector(".nav-wrap");
    const drawerToggle = headerMount.querySelector("#nav-drawer-toggle");
    if (navWrap && drawerToggle) {
      const mobile = window.matchMedia("(max-width: 720px)");
      let lastY = window.scrollY;
      let frame = 0;
      const setHidden = (hidden) => {
        navWrap.classList.toggle("is-hidden", hidden);
      };
      const update = () => {
        frame = 0;
        const y = window.scrollY;
        if (!mobile.matches || y <= 16 || drawerToggle.checked) {
          setHidden(false);
        } else if (y > lastY + 8 && y > 72) {
          setHidden(true);
        } else if (y < lastY - 8) {
          setHidden(false);
        }
        lastY = y;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!frame) frame = requestAnimationFrame(update);
        },
        { passive: true }
      );
      mobile.addEventListener?.("change", () => {
        setHidden(false);
        lastY = window.scrollY;
      });
    }
  }

  const footerMount = document.getElementById("site-footer-mount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <img class="footer-logo" src="./assets/r1xo-logo.svg" alt="R1XO" height="26">
          <nav class="footer-nav" aria-label="Footer">
            <a href="./servers.html">Servers</a>
            <a href="./install.html">Install</a>
            <a href="./docs.html">Documentation</a>
            <a href="./faq.html">FAQ</a>
            <a href="${escapeHtml(SITE_CONFIG.urls.launcherRepo)}" target="_blank" rel="noopener">Launcher source</a>
            <a href="${escapeHtml(SITE_CONFIG.urls.clientRepo)}" target="_blank" rel="noopener">Client source</a>
            <a href="${escapeHtml(SITE_CONFIG.urls.serverRepo)}" target="_blank" rel="noopener">Server source</a>
            <a href="${escapeHtml(SITE_CONFIG.urls.releases)}">Download</a>
          </nav>
          <p class="footer-legal">
            r1xo is an independent open-source project (${escapeHtml(SITE_CONFIG.license)}).
            Call of Duty: Online (使命召唤OL / 使命召唤Online) is a trademark of Activision Publishing, Inc. and Tencent.
            No game files or assets are distributed here.
          </p>
        </div>
        <div class="footer-strip" aria-hidden="true"></div>
      </footer>
    `;
  }
}
