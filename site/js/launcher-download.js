const SITEKEY = "0x4AAAAAAGg_FUrOje8HquDS";

function parseDispositionFilename(header, fallback) {
  if (!header) return fallback;
  const match = /filename="([^"]+)"/i.exec(header);
  return match && match[1] ? match[1] : fallback;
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
    const form = slot.closest("form");
    const submitBtn = form ? form.querySelector("button[type='submit']") : null;

    const widgetId = window.turnstile.render(slot, {
      sitekey,
      action,
      theme: "dark",
      callback() {
        if (submitBtn) submitBtn.disabled = false;
      },
      "expired-callback"() {
        if (submitBtn) submitBtn.disabled = true;
      },
      "error-callback"() {
        if (submitBtn) submitBtn.disabled = true;
      },
    });

    if (form) {
      form.dataset.widgetId = String(widgetId);
    }
  });
}

function initLauncherForms() {
  document.querySelectorAll("[data-launcher-download] form").forEach((form) => {
    const statusEl = form.querySelector("[data-dl-status]");
    const submitBtn = form.querySelector("button[type='submit']");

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
        setStatus("Complete the Turnstile verification check first.", "is-err");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      setStatus("Verifying and preparing download...", "");

      try {
        const res = await fetch("/api/launcher-download", {
          method: "POST",
          body: fd,
        });

        if (!res.ok) {
          const msg = (await res.text()).trim() || `Download failed (${res.status}).`;
          setStatus(msg, "is-err");
          return;
        }

        const target = String(fd.get("target") || "windows-x86_64");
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
      } catch {
        setStatus("Network error while downloading launcher.", "is-err");
      } finally {
        if (widgetId && window.turnstile && typeof window.turnstile.reset === "function") {
          window.turnstile.reset(widgetId);
          if (submitBtn) submitBtn.disabled = true;
        } else if (submitBtn) {
          submitBtn.disabled = false;
        }
      }
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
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
