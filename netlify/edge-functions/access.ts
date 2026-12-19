// Voyage Summary Builder — private access (two personal passwords).
//
// Who can enter is decided HERE, on Netlify's servers, before the page is sent.
// The passwords are NOT in this file or in GitHub: they live in Netlify →
// Project configuration → Environment variables (scope: Functions):
//
//   ACCESS_JC       password for JC          (at least 8 characters)
//   ACCESS_TAARUN   password for Taarun      (at least 8 characters)
//   ACCESS_SECRET   optional, any long random text (adds one more lock)
//
// Change a password  -> edit its variable, then trigger a new deploy.
// Cancel someone     -> delete (or empty) its variable, then trigger a new deploy.
// Changing a password or removing it also closes that person's open sessions.

import type { Config, Context } from "@netlify/edge-functions";
import { COVER_IMAGE } from "../lib/cover-image.ts";

const COOKIE = "vsb_session";
const SESSION_DAYS = 7;
const MIN_LENGTH = 8;
const enc = new TextEncoder();

type Account = { id: string; label: string; env: string };
const ACCOUNTS: Account[] = [
  { id: "jc", label: "JC", env: "ACCESS_JC" },
  { id: "taarun", label: "Taarun", env: "ACCESS_TAARUN" },
];

const hex = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sha256(text: string): Promise<string> {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

async function hmac(key: string, message: string): Promise<string> {
  const k = await crypto.subtle.importKey(
    "raw",
    enc.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(message)));
}

// Compares two texts without revealing, by timing, how much of them matched.
async function sameText(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

function passwordOf(acc: Account): string {
  // Spaces before or after (easy to paste by mistake) do not count.
  const value = (Netlify.env.get(acc.env) ?? "").trim();
  return value.length >= MIN_LENGTH ? value : ""; // too short or empty = cancelled
}

async function sessionKey(acc: Account, password: string): Promise<string> {
  const secret = Netlify.env.get("ACCESS_SECRET") ?? "";
  return await hmac(secret + "|" + acc.id, await sha256(password));
}

async function makeToken(acc: Account, password: string): Promise<string> {
  const expires = Date.now() + SESSION_DAYS * 24 * 3600 * 1000;
  const body = `${acc.id}.${expires}`;
  return `${body}.${await hmac(await sessionKey(acc, password), body)}`;
}

async function readCookie(request: Request): Promise<string> {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === COOKIE) return rest.join("=");
  }
  return "";
}

async function isSignedIn(request: Request): Promise<boolean> {
  const [id, expires, signature] = (await readCookie(request)).split(".");
  if (!id || !expires || !signature) return false;
  const acc = ACCOUNTS.find((a) => a.id === id);
  if (!acc) return false;
  const password = passwordOf(acc);
  if (!password) return false;
  if (!(Number(expires) > Date.now())) return false;
  const expected = await hmac(await sessionKey(acc, password), `${id}.${expires}`);
  return await sameText(signature, expected);
}

const cookieHeader = (value: string, maxAge: number) =>
  `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

// Extra locks sent with every answer: the site cannot be shown inside another
// website, files are read only as what they say they are, the private address is
// not passed on to other sites, and camera, microphone and location stay off.
const SECURITY_HEADERS: Record<string, string> = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "no-referrer",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
};
const APP_CSP = "frame-ancestors 'self'";
// The sign-in page may only use what is written inside it and send its form here.
const LOGIN_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; " +
  "form-action 'self'; frame-ancestors 'none'; base-uri 'none'";

function secure(headers: Headers, csp: string) {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  headers.set("content-security-policy", csp);
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

function page(options: { selected?: string; error?: string; status?: number; locked?: boolean; path?: string }) {
  const { selected = "", error = "", status = 200, locked = false, path = "/" } = options;
  // No name is chosen at first, so nobody tries their password as "JC" by mistake.
  const names = `<option value="" disabled${selected ? "" : " selected"}>Choose your name</option>` + ACCOUNTS.map(
    (a) =>
      `<option value="${a.id}"${a.id === selected ? " selected" : ""}>${escapeHtml(a.label)}</option>`,
  ).join("");
  const body = locked
    ? `<p class="note">Access has not been set up yet.<br>Please contact JC.</p>`
    : `<form method="post" action="${escapeHtml(path)}" autocomplete="on">
        <label for="who">Name</label>
        <div class="field"><select id="who" name="who" autocomplete="username" required>${names}</select></div>
        <label for="pw">Password</label>
        <div class="field pw">
          <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
          <button type="button" class="eye" id="eye" aria-label="Show or hide password">Show</button>
        </div>
        ${error ? `<p class="error" role="alert">${escapeHtml(error)}</p>` : ""}
        <button class="go" type="submit">Enter</button>
      </form>`;
  const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Voyage Summary Builder · Private access</title>
<style>
  *{box-sizing:border-box}
  html,body{height:100%;margin:0}
  body{font-family:"Nunito Sans","Avenir Next",Avenir,"Helvetica Neue",Arial,sans-serif;color:#fff;background:#16304a;
    display:flex;align-items:center;justify-content:center;padding:24px;position:relative;overflow:hidden}
  .bg{position:fixed;inset:-24px;z-index:0;
    background:linear-gradient(180deg,rgba(16,39,64,.70),rgba(16,39,64,.82)),url('__COVER__') center/cover no-repeat;
    filter:blur(2px) saturate(.9);transform:scale(1.05)}
  .card{position:relative;z-index:1;width:100%;max-width:420px;background:rgba(16,39,64,.55);border:1px solid rgba(201,165,90,.35);
    border-radius:20px;padding:44px 36px 34px;box-shadow:0 24px 60px rgba(0,0,0,.35);backdrop-filter:blur(6px)}
  .rule{width:56px;height:3px;background:#C9A55A;border-radius:2px;margin:0 auto 22px}
  h1{margin:0;text-align:center;font-weight:700;font-size:21px;letter-spacing:.22em;line-height:1.35}
  .sub{margin:8px 0 28px;text-align:center;font-size:14px;color:#c9d6e2;letter-spacing:.04em}
  label{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#C9A55A;margin:16px 0 6px;font-weight:700}
  .field{position:relative}
  select,input{width:100%;height:50px;border-radius:12px;border:1px solid rgba(255,255,255,.22);
    background:rgba(255,255,255,.95);color:#223A50;font:600 17px/1 inherit;font-family:inherit;padding:0 16px;outline:none}
  select{appearance:none;-webkit-appearance:none;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='9'><path d='M1 1l6 6 6-6' fill='none' stroke='%23223A50' stroke-width='2'/></svg>");
    background-repeat:no-repeat;background-position:right 18px center}
  select:focus,input:focus{border-color:#C9A55A;box-shadow:0 0 0 3px rgba(201,165,90,.35)}
  .pw input{padding-right:78px}
  .eye{position:absolute;right:8px;top:8px;height:34px;padding:0 12px;border:0;border-radius:8px;
    background:#e8edf2;color:#223A50;font:700 13px inherit;font-family:inherit;cursor:pointer}
  .go{width:100%;height:52px;margin-top:24px;border:0;border-radius:12px;background:#C9A55A;color:#223A50;
    font:800 16px inherit;font-family:inherit;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
  .go:hover{background:#d6b56e}
  .error{margin:14px 0 0;padding:10px 12px;border-radius:10px;background:rgba(190,60,60,.22);
    border:1px solid rgba(255,150,150,.45);font-size:14px;text-align:center}
  .note{text-align:center;line-height:1.6;color:#dbe5ee;margin:6px 0 0}
  .foot{margin:26px 0 0;text-align:center;font-size:12px;line-height:1.55;color:#9fb3c6}
</style></head>
<body><div class="bg"></div><main class="card">
  <div class="rule"></div>
  <h1>VOYAGE SUMMARY<br>BUILDER</h1>
  <p class="sub">Private access</p>
  ${body}
  <p class="foot">Independent tool created by a Future Cruise Consultant.<br>Not an official Oceania Cruises product.</p>
</main>
<script>
  var eye=document.getElementById('eye'),pw=document.getElementById('pw');
  if(eye&&pw){eye.addEventListener('click',function(){var s=pw.type==='password';pw.type=s?'text':'password';eye.textContent=s?'Hide':'Show';});}
</script>
</body></html>`;
  const response = new Response(html.replace("__COVER__", COVER_IMAGE), {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, nofollow",
    },
  });
  secure(response.headers, LOGIN_CSP);
  return response;
}

// Where to go after signing in: the page that was asked for, or the
// Cruise Desk menu (Voyage Summary, Itineraries & Promotions, Ports Map)
// when the address was just the home page. Only addresses of this site.
function afterSignIn(pathname: string): string {
  if (pathname === "/" || pathname === "/index.html") return "/desk/";
  return /^\/[^/\\]/.test(pathname) ? pathname : "/desk/";
}

export default async (request: Request, context: Context) => {
  const url = new URL(request.url);
  const active = ACCOUNTS.filter((a) => passwordOf(a));

  if (url.pathname === "/logout") {
    return new Response(null, {
      status: 303,
      headers: { location: "/", "set-cookie": cookieHeader("", 0), "cache-control": "no-store" },
    });
  }

  // Guest summaries (QR / WhatsApp links): public, show only the summary carried in the link.
  if (url.pathname === "/guest" || url.pathname.startsWith("/guest/")) {
    const response = await context.next();
    const out = new Response(response.body, response);
    out.headers.set("cache-control", "no-cache");
    out.headers.set("x-robots-tag", "noindex, nofollow");
    secure(out.headers, APP_CSP);
    return out;
  }

  if (active.length === 0) return page({ status: 503, locked: true });

  if (await isSignedIn(request)) {
    const response = await context.next();
    const out = new Response(response.body, response);
    out.headers.set("cache-control", "private, max-age=0, must-revalidate");
    out.headers.set("x-robots-tag", "noindex, nofollow");
    secure(out.headers, APP_CSP);
    return out;
  }

  if (request.method === "POST") {
    // A sign-in sent from another website is refused.
    const origin = request.headers.get("origin");
    let foreign = false;
    try {
      foreign = !!origin && origin !== "null" && new URL(origin).host !== url.host;
    } catch {
      foreign = true;
    }
    if (foreign) return page({ status: 403, error: "Please sign in from this page.", path: url.pathname });
    const form = await request.formData().catch(() => null);
    const who = String(form?.get("who") ?? "");
    const typed = String(form?.get("password") ?? "").trim();
    const acc = active.find((a) => a.id === who);
    if (acc && (await sameText(typed, passwordOf(acc)))) {
      return new Response(null, {
        status: 303,
        headers: {
          location: afterSignIn(url.pathname),
          "set-cookie": cookieHeader(await makeToken(acc, passwordOf(acc)), SESSION_DAYS * 86400),
          "cache-control": "no-store",
        },
      });
    }
    await new Promise((r) => setTimeout(r, 1200)); // slows down guessing
    return page({ selected: who, error: "That name and password do not match.", status: 401, path: url.pathname });
  }

  const root = url.pathname === "/" || url.pathname === "/index.html";
  return page({ status: root ? 200 : 401, path: url.pathname });
};

export const config: Config = { path: "/*", onError: "fail" };
