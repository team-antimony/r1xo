const SITEKEY = "0x4AAAAAAGg_FUrOje8HquDS";

function parseDispositionFilename(header, fallback) {
  if (!header) return fallback;
  const match = /filename="([^"]+)"/i.exec(header);
  return match && match[1] ? match[1] : fallback;
}

function setButtonsEnabled(scope, enabled) {
  scope.querySelectorAll("button[type='submit'], [data-dl-btn]").forEach((btn) => {
    btn.disabled = !enabled;
  });
}

function resetWidget(widgetId, scope) {
  if (widgetId && window.turnstile && typeof window.turnstile.reset === "function") {
    window.turnstile.reset(widgetId);
  }
  setButtonsEnabled(scope, false);
}

function renderExplicitWidgets() {
  if (!window.turnstile || typeof window.turnstile.render !== "function") {
    return;
  }

  document.querySelectorAll("[data-turnstile-slot]").forEach((slot) => {
    if (slot.dataset.rendered === "1") return;
    slot.dataset.rendered = "1";

    const action = slot.dataset.action || "launcher-download";
    const sitekey = slot.dataset.sitekey || SITEKEY;
    const scope =
      slot.closest("[data-download-hub]") ||
      slot.closest("form") ||
      document;

    const widgetId = window.turnstile.render(slot, {
      sitekey,
      action,
      theme: "dark",
      callback() {
        setButtonsEnabled(scope, true);
      },
      "expired-callback"() {
        setButtonsEnabled(scope, false);
      },
      "error-callback"() {
        setButtonsEnabled(scope, false);
      },
    });

    scope.dataset.widgetId = String(widgetId);
  });
}

async function submitLauncherFetch(target, token, setStatus) {
  const fd = new FormData();
  fd.set("target", target);
  fd.set("cf-turnstile-response", token);

  setStatus("Verifying and preparing download...", "");
  const res = await fetch("/api/launcher-download", {
    method: "POST",
    body: fd,
  });

  if (!res.ok) {
    const msg = (await res.text()).trim() || `Download failed (${res.status}).`;
    setStatus(msg, "is-err");
    return;
  }

  const filename = parseDispositionFilename(
    res.headers.get("Content-Disposition"),
    `r1xo-launcher-${target}.zip`
  );
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  setStatus(`Download started: ${filename}`, "is-ok");
}

function initDownloadHubs() {
  document.querySelectorAll("[data-download-hub]").forEach((hub) => {
    const statusEl = hub.querySelector("[data-dl-status]");
    const launcherForm = hub.querySelector("form[data-dl-kind='launcher']");
    const serverForm = hub.querySelector("form[data-dl-kind='server']");

    const setStatus = (msg, kind = "") => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = `launcher-dl-status ${kind}`.trim();
    };

    const getToken = () => {
      const widgetId = hub.dataset.widgetId;
      if (widgetId && window.turnstile && typeof window.turnstile.getResponse === "function") {
        return window.turnstile.getResponse(widgetId) || "";
      }
      return "";
    };

    if (launcherForm) {
      launcherForm.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        const widgetId = hub.dataset.widgetId;
        const token = getToken();
        if (!token) {
          setStatus("Complete the verification check first.", "is-err");
          return;
        }
        const target = String(new FormData(launcherForm).get("target") || "windows-x86_64");
        setButtonsEnabled(hub, false);
        try {
          await submitLauncherFetch(target, token, setStatus);
        } catch {
          setStatus("Network error while downloading launcher.", "is-err");
        } finally {
          resetWidget(widgetId, hub);
        }
      });
    }

    if (serverForm) {
      serverForm.addEventListener("submit", (ev) => {
        const widgetId = hub.dataset.widgetId;
        const token = getToken();
        if (!token) {
          ev.preventDefault();
          setStatus("Complete the verification check first.", "is-err");
          return;
        }
        let hidden = serverForm.querySelector("input[name='cf-turnstile-response']");
        if (!hidden) {
          hidden = document.createElement("input");
          hidden.type = "hidden";
          hidden.name = "cf-turnstile-response";
          serverForm.appendChild(hidden);
        }
        hidden.value = token;
        setStatus("Opening server data download...", "");
        setTimeout(() => resetWidget(widgetId, hub), 250);
      });
    }
  });
}

function initLauncherForms() {
  document.querySelectorAll("[data-launcher-download] form").forEach((form) => {
    if (form.closest("[data-download-hub]")) return;
    const statusEl = form.querySelector("[data-dl-status]");

    const setStatus = (msg, kind = "") => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = `launcher-dl-status ${kind}`.trim();
    };

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const widgetId = form.dataset.widgetId;
      const fd = new FormData(form);
      const token = fd.get("cf-turnstile-response");
      if (!token) {
        setStatus("Complete the verification check first.", "is-err");
        return;
      }

      setButtonsEnabled(form, false);
      try {
        const target = String(fd.get("target") || "windows-x86_64");
        await submitLauncherFetch(target, String(token), setStatus);
      } catch {
        setStatus("Network error while downloading launcher.", "is-err");
      } finally {
        resetWidget(widgetId, form);
      }
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  initDownloadHubs();
  initLauncherForms();
  if (window.turnstile) {
    renderExplicitWidgets();
  } else {
    const timer = setInterval(() => {
      if (window.turnstile) {
        clearInterval(timer);
        renderExplicitWidgets();
      }
    }, 100);
    setTimeout(() => clearInterval(timer), 10_000);
  }
});
