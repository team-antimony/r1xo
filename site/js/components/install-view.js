/**
 * Install guide renderer: mounts pure CSS radio-switched tabs once (zero click listeners).
 */

import { INSTALL_TABS } from "../content/install.js";
import { escapeHtml, renderCodeBlock } from "./ui.js";

function renderTabPanel(tab) {
  const calloutHtml = tab.callout
    ? `
      <div class="callout callout-${escapeHtml(tab.callout.tone || "blue")}">
        <div class="callout-title">${escapeHtml(tab.callout.title)}</div>
        <div class="callout-body">${tab.callout.body}</div>
      </div>
    `
    : "";

  const stepsHtml = tab.steps
    .map(
      (step, idx) => `
        <li class="step-item">
          <span class="step-num">${String(idx + 1).padStart(2, "0")}</span>
          <div class="step-body">
            <h4>${escapeHtml(step.title)}</h4>
            <p>${step.body}</p>
            ${renderCodeBlock(step.code)}
          </div>
        </li>
      `
    )
    .join("");

  return `
    <div class="install-panel" role="tabpanel" id="panel-${escapeHtml(tab.id)}">
      <div class="install-summary">
        <p>${escapeHtml(tab.summary)}</p>
        <span class="badge badge-blue">${escapeHtml(tab.label)}</span>
      </div>
      ${calloutHtml}
      <ol class="step-list">${stepsHtml}</ol>
    </div>
  `;
}

export function initInstallView() {
  const shell = document.getElementById("install-tabs-shell");
  if (!shell) return;

  const radiosHtml = INSTALL_TABS.map(
    (tab, idx) => `
      <input
        type="radio"
        name="install-tab"
        id="install-tab-${escapeHtml(tab.id)}"
        class="install-tab-radio"
        ${idx === 0 ? "checked" : ""}
      >
    `
  ).join("");

  const labelsHtml = INSTALL_TABS.map(
    (tab) => `
      <label for="install-tab-${escapeHtml(tab.id)}" class="tab-btn" role="tab">
        <span>${escapeHtml(tab.label)}</span>
      </label>
    `
  ).join("");

  const panelsHtml = INSTALL_TABS.map(renderTabPanel).join("");

  shell.innerHTML = `
    ${radiosHtml}
    <div class="tab-bar" role="tablist" aria-label="Install target">${labelsHtml}</div>
    <div class="install-panels">${panelsHtml}</div>
  `;
}
