// Pub golf: Yelp proxy for Cloudflare Workers (free plan).
// The Yelp API key must stay secret and Yelp doesn't allow calls straight from a web page,
// so the site asks this worker, and the worker asks Yelp with the key.
//
// Set up (see README.md): create a Worker, paste this file, then add
//   - a secret named YELP_API_KEY (your Yelp Fusion API key)
//   - optionally a variable ALLOWED_ORIGIN (default: https://slacamera44-pixel.github.io)
//
// Only GET /search is allowed, with the few parameters the site uses, and answers are cached
// for an hour to save your Yelp quota.

const PARAMS = ["latitude", "longitude", "radius", "categories", "limit", "offset", "sort_by"];

export default {
  async fetch(request, env, ctx) {
    const origin = env.ALLOWED_ORIGIN || "https://slacamera44-pixel.github.io";
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const url = new URL(request.url);
    if (request.method !== "GET" || url.pathname !== "/search") {
      return new Response("Not found", { status: 404, headers: cors });
    }
    const from = request.headers.get("Origin");
    if (from && from !== origin) return new Response("Forbidden", { status: 403, headers: cors });
    if (!env.YELP_API_KEY) return new Response("YELP_API_KEY is not set", { status: 500, headers: cors });

    const q = new URLSearchParams();
    for (const k of PARAMS) if (url.searchParams.has(k)) q.set(k, url.searchParams.get(k));
    const lat = Number(q.get("latitude")), lon = Number(q.get("longitude"));
    if (!isFinite(lat) || !isFinite(lon)) return new Response("latitude and longitude required", { status: 400, headers: cors });
    q.set("radius", String(Math.min(40000, Math.max(100, Number(q.get("radius")) || 1000))));
    q.set("limit", String(Math.min(50, Math.max(1, Number(q.get("limit")) || 50))));
    q.set("categories", q.get("categories") || "bars");

    const target = "https://api.yelp.com/v3/businesses/search?" + q;
    const cache = caches.default, key = new Request(target);
    let res = await cache.match(key);
    if (!res) {
      const yr = await fetch(target, { headers: { Authorization: "Bearer " + env.YELP_API_KEY, Accept: "application/json" } });
      res = new Response(yr.body, { status: yr.status, headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" } });
      if (yr.ok) ctx.waitUntil(cache.put(key, res.clone()));
    }
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  },
};
