// Opens the real index.html in Chrome, straight from disk, and taps through it.
// Run with: npm run test:taps
// Set CHROME_PATH if Chrome is not in a usual place. Nothing needs installing.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.join(__dirname, "..");
const chrome = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].find(file => file && fs.existsSync(file));

if (!chrome) {
  console.error("Chrome was not found, so nothing was tested. Set CHROME_PATH and try again.");
  process.exit(2);
}

// This function runs inside the page.
function tapThrough() {
  const results = [];
  const q = selector => document.querySelector(selector);
  const texts = selector => [...document.querySelectorAll(selector)].map(e => e.innerText.trim());
  const check = (group, name, ok) => results.push({ group, name, ok: Boolean(ok) });
  const shown = e => e && e.getClientRects().length > 0;
  const lastReply = () => texts(".msg:not(.me)").pop();
  const heading = () => (q("main h2") || {}).innerText;
  let where = "";

  // WCAG contrast between text and the nearest solid background behind it. Text drawn
  // straight onto the sky or hills has no single background, so it is not measured.
  const light = colour => {
    const [r, g, b] = colour.match(/[\d.]+/g).slice(0, 3).map(v => v / 255)
      .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  function contrast(element) {
    for (let e = element; e; e = e.parentElement) {
      const back = getComputedStyle(e).backgroundColor;
      if (back !== "rgba(0, 0, 0, 0)") {
        const [a, b] = [light(getComputedStyle(element).color), light(back)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      }
      if (e.id === "scene") return null;
    }
    return null;
  }
  function checkAccess(name) {
    const withText = [...document.querySelectorAll("body *")].filter(e => shown(e) && !e.closest("svg, script") &&
      [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
    const faint = withText.filter(e => { const c = contrast(e); return c !== null && c < 4.5; });
    check("Every screen: text contrast is at least 4.5 to 1", name + faint.map(e => ` "${e.innerText}"`), !faint.length);
    check("Every screen: keyboard focus lands on something visible", name,
      document.activeElement !== document.body && shown(document.activeElement));
    const buttons = [...document.querySelectorAll("button, a")].filter(shown);
    check("Every screen: every button and link has a name", name,
      buttons.every(b => (b.getAttribute("aria-label") || b.innerText).trim()));
  }

  function tap(selector) {
    const button = q(selector);
    if (!shown(button)) throw new Error(`${where}: no visible button for ${selector}`);
    button.focus();
    button.click();
    check("Every screen: help is visible, or one tap away", `${where} > ${selector}`,
      shown(q("#person")) || shown(q('main a[href="tel:131114"]')));
    check("Every screen: no broken text or typing boxes", `${where} > ${selector}`,
      !/undefined|NaN|\[object/.test(document.body.innerText) &&
      !q("input, textarea, form, [contenteditable]"));
    checkAccess(`${where} > ${selector}`);
  }
  const goHome = () => { tap("#stop"); tap('[data-o="home"]'); };

  try {
    const { starts, followUps, support } = REPLIES;
    where = "first screen";
    check("Reply file loads", "all starts are shown, in order",
      JSON.stringify(texts("main button")) === JSON.stringify(starts.map(s => s.label)));

    for (const start of starts) {
      for (const choice of ["write", "calm", "quiet", "person", "small"]) {
        where = `${start.label} > ${choice}`;
        const group = "Start and choice routes";
        tap(`[data-o="#${start.id}"]`);
        const replied = lastReply() === start.reply && shown(q("#foot"));
        tap(`main [data-o="${choice}"]`);
        const arrived = {
          write: () => heading() === "Write anything, or nothing",
          calm: () => heading() === "Breathe with the circle",
          quiet: () => shown(q("#hush")),
          person: () => heading() === "Talk to a person",
          small: () => lastReply() === start.step,
        }[choice]();
        check(group, where, replied && arrived);
        tap("#back");
        const wentBack = lastReply() === start.reply;
        tap("#back");
        check("Go back returns the way you came", where, wentBack && q("main button").innerText === starts[0].label);
      }
    }

    where = "follow-ups";
    const group = "Follow-up replies";
    for (const answer of ["helped", "nope"]) {
      tap(`[data-o="#${starts[0].id}"]`);
      tap('main [data-o="small"]');
      tap(`main [data-o="${answer}"]`);
      check(group, answer, lastReply() === followUps[answer]);
      goHome();
    }
    tap(`[data-o="#${starts[0].id}"]`);
    tap('main [data-o="write"]');
    tap('main [data-o="done"]');
    check(group, "after writing", lastReply() === followUps.written);
    tap('main [data-o="quiet"]');
    tap("#ret");
    check(group, "after being quiet", lastReply() === followUps.back);

    where = "calming activities";
    tap('main [data-o="calm"]');
    for (const title of ["Breathe with the circle", "Three things you can see", "Change the sky", "A soft sound"]) {
      check("Calming activities", title, heading() === title);
      tap('main [data-o="next"]');
    }

    where = "all wording and feedback";
    tap("#stop");
    tap('[data-o="feed"]');
    tap('[data-f="0"]');
    goHome();
    tap("#words");
    tap("#back");

    where = "support page";
    tap("#person");
    const links = [...document.querySelectorAll("main .big a")].map(a => a.getAttribute("href"));
    check("Support page", "every contact is shown, in order",
      JSON.stringify(links) === JSON.stringify(support.contacts.map(c => c.link)));
  } catch (error) {
    check("Script ran to the end", String(error), false);
  }
  return results;
}

// Copies the demo to a temporary folder, optionally without the reply file, and runs a function in it.
function runInChrome(fn, { withReplies }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "start-anywhere-"));
  try {
    const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
    const probe = `<script>{const r=(${fn})();const p=document.createElement("pre");p.id="results";` +
      `p.textContent=btoa(encodeURIComponent(JSON.stringify(r)));document.body.append(p)}</script>`;
    fs.writeFileSync(path.join(dir, "index.html"), page.replace(/<\/body>/, () => probe + "</body>"));
    if (withReplies) fs.copyFileSync(path.join(root, "replies.js"), path.join(dir, "replies.js"));
    const html = execFileSync(chrome, [
      "--headless", "--disable-gpu", "--no-first-run", "--window-size=1000,800",
      "--host-resolver-rules=MAP * ~NOTFOUND", // no network, so the web font is not requested
      `--user-data-dir=${path.join(dir, "profile")}`, "--dump-dom",
      require("node:url").pathToFileURL(path.join(dir, "index.html")).href,
    ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60000, maxBuffer: 1e8 });
    const found = html.match(/<pre id="results">([^<]*)<\/pre>/);
    if (!found) throw new Error("The page did not report any results.");
    return JSON.parse(decodeURIComponent(Buffer.from(found[1], "base64").toString()));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

const results = runInChrome(tapThrough, { withReplies: true });
results.push(...runInChrome(function () {
  const text = document.querySelector("main").innerText;
  return [{
    group: "If the reply file is missing",
    name: "crisis numbers are still shown",
    ok: typeof REPLIES === "undefined" && text.includes("13 11 14") && text.includes("000"),
  }];
}, { withReplies: false }));

const groups = {};
for (const { group, ok } of results) {
  groups[group] ??= { passed: 0, total: 0 };
  groups[group].total++;
  if (ok) groups[group].passed++;
}
for (const [group, { passed, total }] of Object.entries(groups)) console.log(`${passed}/${total}  ${group}`);
const failed = results.filter(r => !r.ok);
for (const f of failed) console.log(`FAILED  ${f.group}: ${f.name}`);
console.log(failed.length ? `\n${failed.length} of ${results.length} checks failed.` : `\nAll ${results.length} checks passed.`);
process.exitCode = failed.length ? 1 : 0;
