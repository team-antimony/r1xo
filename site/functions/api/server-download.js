const PROTON_URL = "https://drive.proton.me/urls/7EWP7T0VYW#Z5umHh1ibdYC";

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

export async function onRequestGet() {
  return new Response("POST the download form.", {
    status: 405,
    headers: { Allow: "POST", "Cache-Control": "no-store" },
  });
}

export async function onRequestPost({ request, env }) {
  const expectedHostnames = getExpectedHostnames(env);
  if (!env.TURNSTILE_SECRET || expectedHostnames.size === 0) {
    return new Response("forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  let token = "";
  try {
    const form = await request.formData();
    token = form.get("cf-turnstile-response") ?? "";
  } catch {
    return new Response("Bad form submission.", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return new Response("forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  let result;
  try {
    const verified = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: request.headers.get("CF-Connecting-IP") || "",
        }),
      }
    );
    if (!verified.ok) {
      return new Response("forbidden", {
        status: 403,
        headers: { "Cache-Control": "no-store" },
      });
    }
    result = await verified.json();
  } catch {
    return new Response("forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  if (
    result?.success !== true ||
    (result?.action !== "server-download" && result?.action !== "download") ||
    !expectedHostnames.has(result?.hostname)
  ) {
    return new Response("forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return new Response(null, {
    status: 303,
    headers: {
      Location: PROTON_URL,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
