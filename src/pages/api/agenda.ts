import type { APIRoute } from "astro";

// Schedule API used by the source site.
const AGENDA_URL = "https://agenda18.com/agenda.json?v=1.07";
const IMG_BASE = "https://img.agenda18.com";

// On-demand endpoint: Cloudflare runs it as a Worker function.
export const prerender = false;

// In-memory TTL cache so we don't hammer the upstream from the edge.
let cached: { events: AgendaEvent[]; at: number } | null = null;
const TTL_MS = 60_000;

type AgendaEvent = {
  id: number;
  time: string;
  title: string;
  date: string;
  sport: string;
  flag: string;
  embeds: { name: string; lang: string | null; iframe: string }[];
};

// The source site serves embeds as /embed/eventos.html?r=<base64> where `r` is
// the real stream URL base64-encoded. Decode it so the stream is embedded
// directly on our site instead of going through their player page.
function decodeEmbed(embedIframe: string): string {
  try {
    const qIndex = embedIframe.indexOf("?");
    const query = qIndex >= 0 ? embedIframe.slice(qIndex + 1) : "";
    const r = new URLSearchParams(query).get("r");
    if (r) {
      // atob + TextDecoder == Buffer.from(r, "base64").toString("utf-8"),
      // but works on Cloudflare's workerd runtime too.
      const binary = atob(r);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const decoded = new TextDecoder().decode(bytes);
      if (/^https?:\/\//.test(decoded)) return decoded;
    }
  } catch {
    /* fall through to raw path */
  }
  return embedIframe;
}

function respond(events: AgendaEvent[], status: number, message?: string) {
  const body = message ? { events, error: message } : { events };
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      // Cache at the Cloudflare edge for 60s so each upstream poll is shared
      // across all visitors.
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

export const GET: APIRoute = async () => {
  const now = Date.now();
  if (cached && now - cached.at < TTL_MS) {
    return respond(cached.events, 200);
  }

  try {
    const res = await fetch(AGENDA_URL, {
      headers: { "user-agent": "futbollibre-astro (+cloudflare)" },
    });
    if (!res.ok) {
      return respond([], 502, `upstream ${res.status}`);
    }
    const json: any = await res.json();

    const events: AgendaEvent[] = (json.data || []).map((e: any) => {
      const a = e?.attributes ?? {};
      const embeds = (a.embeds?.data || []).map((emb: any) => ({
        name: emb?.attributes?.embed_name ?? "Ver",
        lang: emb?.attributes?.idioma ?? null,
        iframe: decodeEmbed(emb?.attributes?.embed_iframe ?? ""),
      }));
      const flagPath = a.country?.data?.attributes?.image?.data?.attributes?.url;
      return {
        id: e.id,
        time: a.diary_hour ?? "",
        title: a.diary_description ?? "",
        date: a.date_diary ?? "",
        sport: a.deportes ?? "",
        flag: flagPath ? IMG_BASE + flagPath : "",
        embeds,
      };
    });

    cached = { events, at: Date.now() };
    return respond(events, 200);
  } catch (err) {
    return respond([], 500, String(err));
  }
};
