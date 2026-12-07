const ALLOWED_TARGETS = new Set([
  "windows-x86_64",
  "windows-x86",
  "linux-x86_64",
  "linux-aarch64",
  "macos-aarch64",
]);

const ALLOWED_CHANNELS = new Set(["release", "beta"]);
const DEFAULT_R2_PUBLIC_URL = "https://releases.imaginary.network";

function fail(status, message, extraHeaders = {}) {
  return new Response(message, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function getExpectedHostnames(env) {
  const raw =
    typeof env.TURNSTILE_HOSTNAMES === "string" && env.TURNSTILE_HOSTNAMES.trim()
      ? env.TURNSTILE_HOSTNAMES
      : "r1xo.imaginary.network";
  return new Set(
    raw
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean)
  );
}

function isSafeLauncherPath(path) {
  if (typeof path !== "string" || !path.startsWith("launcher/")) return false;
  if (path.startsWith("/") || path.includes("..") || path.includes("\\")) return false;
  return true;
}

function sanitizeFilename(name, fallback) {
  const base = (typeof name === "string" ? name : fallback).split("/").pop() || fallback;
  const clean = base.replace(/[^a-zA-Z0-9._-]/g, "");
  return clean || fallback;
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    return fail(405, "POST the launcher download form.", { Allow: "POST" });
  }
  return handlePost({ request, env });
}

async function handlePost({ request, env }) {
  const expectedHostnames = getExpectedHostnames(env);
  if (!env.TURNSTILE_SECRET || expectedHostnames.size === 0) {
    return fail(403, "forbidden");
  }

  let target = "";
  let channel = "release";
  let token = "";

  try {
    const ct = (request.headers.get("Content-Type") || "").toLowerCase();
    if (ct.includes("application/json")) {
      const body = await request.json();
      target = String(body?.target || "").trim();
      if (body?.channel) channel = String(body.channel).trim();
      token = body?.["cf-turnstile-response"] ?? body?.token ?? "";
    } else {
      const form = await request.formData();
      target = String(form.get("target") || "").trim();
      const ch = form.get("channel");
      if (ch) channel = String(ch).trim();
      token = form.get("cf-turnstile-response") ?? "";
    }
  } catch {
    return fail(400, "Bad download request.");
  }

  if (!ALLOWED_TARGETS.has(target)) {
    return fail(400, "Unsupported launcher target.");
  }
  if (!ALLOWED_CHANNELS.has(channel)) {
    return fail(400, "Unsupported release channel.");
  }
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return fail(403, "forbidden");
  }

  let verifyResult;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get("CF-Connecting-IP") || "",
      }),
    });
    if (!res.ok) {
      return fail(403, "forbidden");
    }
    verifyResult = await res.json();
  } catch {
    return fail(403, "forbidden");
  }

  if (
    verifyResult?.success !== true ||
    (verifyResult?.action !== "launcher-download" && verifyResult?.action !== "download") ||
    !expectedHostnames.has(verifyResult?.hostname)
  ) {
    return fail(403, "forbidden");
  }

  const manifestKey = `channels/${channel}.json`;

  if (env.RELEASES_BUCKET) {
    let manifest;
    try {
      const manifestObj = await env.RELEASES_BUCKET.get(manifestKey);
      if (!manifestObj) return fail(404, "Release manifest not found.");
      manifest = await manifestObj.json();
    } catch {
      return fail(502, "Failed to read release manifest.");
    }

    const asset = manifest?.launcher?.targets?.[target];
    if (!asset || !isSafeLauncherPath(asset.path)) {
      return fail(404, `No ${channel} launcher build published for ${target} yet.`);
    }

    const obj = await env.RELEASES_BUCKET.get(asset.path);
    if (!obj) {
      return fail(404, `Launcher archive missing for ${target}.`);
    }

    const filename = sanitizeFilename(asset.name, `r1xo-launcher-${target}.zip`);
    const headers = new Headers({
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    if (typeof obj.size === "number") {
      headers.set("Content-Length", String(obj.size));
    }
    return new Response(obj.body, { status: 200, headers });
  }

  const r2Base = (
    typeof env.R2_PUBLIC_URL === "string" && env.R2_PUBLIC_URL.trim()
      ? env.R2_PUBLIC_URL
      : DEFAULT_R2_PUBLIC_URL
  ).replace(/\/+$/, "");

  let manifest;
  try {
    const mRes = await fetch(`${r2Base}/${manifestKey}`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!mRes.ok) return fail(404, "Release manifest not found.");
    manifest = await mRes.json();
  } catch {
    return fail(502, "Failed to fetch release manifest.");
  }

  const asset = manifest?.launcher?.targets?.[target];
  if (!asset || !isSafeLauncherPath(asset.path)) {
    return fail(404, `No ${channel} launcher build published for ${target} yet.`);
  }

  const filename = sanitizeFilename(asset.name, `r1xo-launcher-${target}.zip`);
  try {
    const objRes = await fetch(`${r2Base}/${asset.path}`, {
      signal: AbortSignal.timeout(30_000),
    });
    if (!objRes.ok || !objRes.body) {
      return fail(404, `Launcher archive missing for ${target}.`);
    }
    const headers = new Headers({
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    const cl = objRes.headers.get("Content-Length");
    if (cl) headers.set("Content-Length", cl);
    return new Response(objRes.body, { status: 200, headers });
  } catch {
    return fail(502, "Failed to stream launcher archive.");
  }
}
