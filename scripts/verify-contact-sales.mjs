// Synthetic check that /api/contact-sales fails closed and never logs the inquiry.
//
//   npm run build && node scripts/verify-contact-sales.mjs
//
// Starts `next start` against a local stub of the Resend API (RESEND_BASE_URL),
// so nothing leaves the machine. Exits non-zero on the first failed check.
// Also checks that every page with the form offers email and booking
// alternatives, including in the error state (needs a Playwright Chromium).
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { chromium } from "playwright";

const PORT = 3917;
const MARKER = "SYNTHMARKER7f3";
// Reserved .invalid domain, assembled at runtime so no address is written down.
const REPLY = [`${MARKER}-reply`, "example.invalid"].join("@");
const INQUIRY = {
  fullName: `${MARKER} Name`,
  email: REPLY,
  organization: `${MARKER} Org`,
  role: `${MARKER} Role`,
  orgType: "Government",
  message: `${MARKER} message body`,
  plan: "Enterprise",
  sourcePage: "/pricing",
};

// Every page that renders <ContactSalesForm />.
const FORM_PAGES = [
  "/pricing",
  "/pricing?plan=Enterprise",
  "/government",
  "/nonprofit",
  "/healthcare",
  "/education",
  "/public-safety",
  "/small-business",
];
const MAILTO = 'href="mailto:hello@grantcomply.app"';
// The booking link is CTA_DEMO's href, read from the source rather than copied.
const BOOKING_URL = readFileSync("lib/content.ts", "utf8").match(
  /CTA_DEMO: CTA = \{[^}]*href: "([^"]+)"/,
)[1];
const BOOKING = `href="${BOOKING_URL}"`;

let stubMode = "ok";
const stubRequests = [];
const stub = createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    stubRequests.push(JSON.parse(body || "{}"));
    if (stubMode === "drop") return req.socket.destroy();
    const [status, payload] = {
      ok: [200, { id: "synthetic-id" }],
      "ok-no-id": [200, {}],
      reject: [500, { name: "internal_server_error", message: `echo ${REPLY}` }],
    }[stubMode];
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(payload));
  });
});
await new Promise((r) => stub.listen(0, "127.0.0.1", r));
const stubUrl = `http://127.0.0.1:${stub.address().port}`;

let failures = 0;
function check(name, cond) {
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}`);
  if (!cond) failures++;
}

async function withServer(env, fn) {
  const base = { ...process.env };
  for (const k of ["RESEND_API_KEY", "CONTACT_TO", "RESEND_FROM"]) delete base[k];
  const proc = spawn("node_modules/.bin/next", ["start", "-p", String(PORT)], {
    env: { ...base, ...env, RESEND_BASE_URL: stubUrl, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
    detached: true, // own process group, so the whole server tree is stopped
  });
  let logs = "";
  proc.stdout.on("data", (d) => (logs += d));
  proc.stderr.on("data", (d) => (logs += d));
  for (let i = 0; i < 100 && !logs.includes("Ready"); i++) {
    await new Promise((r) => setTimeout(r, 200));
  }
  try {
    await fn(() => logs);
  } finally {
    const exited = new Promise((r) => proc.once("exit", r));
    process.kill(-proc.pid, "SIGTERM");
    await exited;
  }
}

async function post() {
  const res = await fetch(`http://127.0.0.1:${PORT}/api/contact-sales`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(INQUIRY),
  });
  return { status: res.status, body: await res.json().catch(() => ({})) };
}

const CONFIGURED = {
  RESEND_API_KEY: "re_synthetic",
  CONTACT_TO: "synthetic-destination",
  RESEND_FROM: "synthetic-sender",
};

await withServer({}, async (logs) => {
  const r = await post();
  check("no config: 503, no ok", r.status === 503 && r.body.ok === undefined);
  check("no config: no send attempted", stubRequests.length === 0);
  check("no config: logs name all three vars",
    /missing RESEND_API_KEY, CONTACT_TO, RESEND_FROM/.test(logs()));
  check("no config: logs carry no inquiry data", !logs().includes(MARKER));

  for (const page of FORM_PAGES) {
    const html = await (await fetch(`http://127.0.0.1:${PORT}${page}`)).text();
    const alt = html.match(/Prefer not to use the form\?[\s\S]*?<\/p>/)?.[0] ?? "";
    check(`${page}: static HTML offers email and booking link`,
      alt.includes(MAILTO) && alt.includes(BOOKING));
  }

  const browser = await chromium.launch();
  try {
    const tab = await browser.newPage();
    await tab.goto(`http://127.0.0.1:${PORT}/government#contact-sales`);
    await tab.fill('#contact-sales input[type="email"]', REPLY);
    await tab.fill('#contact-sales input[type="text"]', `${MARKER} Name`);
    await tab.click('button[type="submit"]');
    const alert = tab.locator('#contact-sales [role="alert"]');
    await alert.waitFor({ timeout: 10000 });
    const errorHtml = await alert.innerHTML();
    check("error state: says not sent, offers email and booking link",
      errorHtml.includes("Your message was not sent") &&
        errorHtml.includes(MAILTO) && errorHtml.includes(BOOKING) &&
        !(await tab.content()).includes("Thanks!"));
  } finally {
    await browser.close();
  }
});

const { CONTACT_TO: _omitTo, ...noTo } = CONFIGURED;
await withServer(noTo, async (logs) => {
  const r = await post();
  check("CONTACT_TO unset: 503, no fallback send",
    r.status === 503 && stubRequests.length === 0);
  check("CONTACT_TO unset: log names it", /missing CONTACT_TO\b/.test(logs()));
});

await withServer({ ...CONFIGURED, RESEND_FROM: "   " }, async () => {
  const r = await post();
  check("RESEND_FROM blank: 503, no fallback send",
    r.status === 503 && stubRequests.length === 0);
});

await withServer(CONFIGURED, async (logs) => {
  for (const mode of ["reject", "drop", "ok-no-id"]) {
    stubMode = mode;
    const r = await post();
    check(`provider ${mode}: 502, no ok`, r.status === 502 && r.body.ok === undefined);
  }
  check("provider failures: logs carry no inquiry data or provider text",
    !logs().includes(MARKER) && !logs().includes("example.invalid"));

  stubMode = "ok";
  stubRequests.length = 0;
  const r = await post();
  const sent = stubRequests[0] ?? {};
  check("configured send: 200 { ok: true }", r.status === 200 && r.body.ok === true);
  check("configured send: uses CONTACT_TO and RESEND_FROM exactly",
    [sent.to].flat().join() === "synthetic-destination");
  check("configured send: from is RESEND_FROM", sent.from === "synthetic-sender");
});

stub.close();
console.log(failures ? `\n${failures} check(s) failed` : "\nall checks passed");
process.exit(failures ? 1 : 0);
