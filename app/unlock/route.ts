import { ACCESS_COOKIE, accessMode, accessToken, codeMatches } from "@/lib/access";
import { allowGuess, visitorOf } from "@/lib/ai/limits";

const NINETY_DAYS = 90 * 24 * 60 * 60;

/** Only paths on this site, so the screen cannot be used to send people elsewhere. */
function safePath(value: unknown) {
  return typeof value === "string" && /^\/(?!\/)[!-[\]-~]*$/.test(value) ? value : "/";
}

function escape(text: string) {
  return text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

/** A page of its own, without the app's menu, so nothing of the app shows before the code. */
function screen(next: string, message: string, status: number) {
  const shut = accessMode() === "unset";
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Enter your code · SuperMentor</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:1rem;background:#e0fdfb;color:#17302f;font:1rem/1.5 system-ui,sans-serif}
main{width:100%;max-width:24rem;padding:2rem;border-radius:24px;background:#fff;box-shadow:0 4px 22px rgba(20,60,60,.12)}
h1{margin:0 0 .3rem;font-size:1.4rem}p{margin:0 0 1.2rem;color:#4b6463}label{display:block;font-weight:600;margin-bottom:.4rem}
input{width:100%;padding:.8rem 1rem;border:1px solid #9db5b4;border-radius:14px;font:inherit;font-size:1.1rem}
button{width:100%;margin-top:1rem;padding:.8rem;border:0;border-radius:14px;background:#2b7270;color:#fff;font:inherit;font-weight:600;cursor:pointer}
input:focus-visible,button:focus-visible{outline:3px solid #2b7270;outline-offset:2px}.error{margin:.6rem 0 0;color:#a32018}
</style></head><body><main><h1>SuperMentor</h1>
${
  shut
    ? "<p>This copy isn’t open yet. Its access code has not been set.</p>"
    : `<p>Enter the code you were given. You only need to do this once in this browser.</p>
<form method="post" action="/unlock"><input type="hidden" name="next" value="${escape(next)}">
<label for="code">Access code</label>
<input id="code" name="code" type="password" autocomplete="off" required autofocus${message ? ' aria-invalid="true" aria-describedby="error"' : ""}>
${message ? `<p class="error" id="error" role="alert">${message}</p>` : ""}
<button type="submit">Open SuperMentor</button></form>`
}
</main></body></html>`;
  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

export function GET(request: Request) {
  const next = safePath(new URL(request.url).searchParams.get("next"));
  if (accessMode() === "open") return new Response(null, { status: 303, headers: { Location: next } });
  return screen(next, "", 200);
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const next = safePath(form?.get("next"));
  const entered = form?.get("code");
  if (!allowGuess(visitorOf(request))) return screen(next, "Too many tries. Please wait 10 minutes.", 429);
  if (typeof entered !== "string" || !codeMatches(entered)) {
    return screen(next, "That code is not right. Check it and try again.", 401);
  }
  const secure = request.headers.get("x-forwarded-proto") === "https" ? "; Secure" : "";
  return new Response(null, {
    status: 303,
    headers: {
      Location: next,
      "Cache-Control": "no-store",
      "Set-Cookie": `${ACCESS_COOKIE}=${accessToken()}; Path=/; Max-Age=${NINETY_DAYS}; HttpOnly; SameSite=Lax${secure}`,
    },
  });
}
