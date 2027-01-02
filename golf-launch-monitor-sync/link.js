// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Reginald Stadlbauer
// Golf Stats Sync (Golf Launch Monitor Sync) - built from https://github.com/golf-launch-monitor-sync/golf-launch-monitor-sync
"use strict";
(() => {
  // packages/spec/src/b64url.ts
  var KEY_LEN = 32;
  var NONCE_LEN = 24;
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var B64URL = /^[A-Za-z0-9_-]*$/;
  function unb64url(text, length, most) {
    if (typeof text !== "string" || !B64URL.test(text) || text.length % 4 === 1) return null;
    const out = new Uint8Array(Math.floor(text.length * 3 / 4));
    let bits = 0;
    let acc = 0;
    let n = 0;
    for (const ch of text) {
      acc = acc << 6 | ALPHABET.indexOf(ch);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out[n++] = acc >> bits & 255;
      }
    }
    if (bits > 0 && (acc & (1 << bits) - 1) !== 0) return null;
    if (length !== void 0 && out.length !== length) return null;
    if (most !== void 0 && out.length > most) return null;
    return out;
  }
  var validKey = (text) => unb64url(text, KEY_LEN) !== null;
  var validNonce = (text) => unb64url(text, NONCE_LEN) !== null;

  // packages/spec/src/deepLinks.ts
  var MAX_LEN = 2048;
  var KINDS = /* @__PURE__ */ new Set(["lm", "hcp", "pro"]);
  var READ_KINDS = /* @__PURE__ */ new Set(["hcp", "pro"]);
  var CODE = /^[0-9A-Za-z-]{6,64}$/;
  var PROVIDER = /^[a-z][a-z0-9_-]{1,39}$/;
  var MAX_PROVIDERS = 10;
  var TARGET = /^(?:https:\/\/[A-Za-z0-9.-]+(?::\d{1,5})?|http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?)(?:\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*)?$/;
  var SCHEME = /^([a-z][a-z0-9+.-]*):/;
  var NEVER_RETURN = /* @__PURE__ */ new Set(["javascript", "data", "file", "vbscript", "about", "blob", "glmsync"]);
  var LINK = /^glmsync:\/\/(pair|sync|test|read|signin)\/?(?:\?([^#]*))?$/;
  var BAD_ESCAPE = /%(?![0-9A-Fa-f]{2})/;
  var SPACE = /[\s\x1c-\x1f]/;
  function decode(s) {
    return decodeURIComponent(s.replace(/\+/g, " "));
  }
  function params(query, allowed) {
    const out = /* @__PURE__ */ new Map();
    for (const part of query ? query.split("&") : []) {
      if (!part) continue;
      if (BAD_ESCAPE.test(part)) return "invalid:encoding";
      const eq = part.indexOf("=");
      let key;
      let value;
      try {
        key = decode(eq < 0 ? part : part.slice(0, eq));
        value = decode(eq < 0 ? "" : part.slice(eq + 1));
      } catch {
        return "invalid:encoding";
      }
      if (!allowed.has(key)) continue;
      if (out.has(key)) return `duplicate:${key}`;
      if (!value) return `empty:${key}`;
      out.set(key, value);
    }
    return out;
  }
  function validTarget(url) {
    return url.length <= MAX_LEN && TARGET.test(url);
  }
  function validReturn(url) {
    const m = SCHEME.exec(url);
    if (!m || url.length > MAX_LEN || SPACE.test(url)) return false;
    const scheme = m[1];
    if (NEVER_RETURN.has(scheme)) return false;
    if (scheme === "http") return /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?(?:\/|$)/.test(url);
    if (scheme === "https") return /^https:\/\/[A-Za-z0-9.-]+(?::\d{1,5})?(?:\/|$)/.test(url);
    return url.startsWith(`${scheme}://`);
  }
  function providersOf(provider) {
    if (provider === void 0 || provider === null) return [];
    const ids = provider.split(",");
    if (ids.length > MAX_PROVIDERS || new Set(ids).size !== ids.length || !ids.every((i) => PROVIDER.test(i))) return null;
    return ids;
  }
  var PAIR_LINK_KEYS = /* @__PURE__ */ new Set(["target", "code", "provider", "kind", "return", "mode", "key", "nonce"]);
  var SIGNIN_KEYS = /* @__PURE__ */ new Set(["target", "provider", "key", "nonce", "return"]);
  var SYNC_KEYS = /* @__PURE__ */ new Set(["target", "return"]);
  var TEST_KEYS = /* @__PURE__ */ new Set(["target", "code"]);
  var READ_KEYS = /* @__PURE__ */ new Set(["kind", "return"]);
  function pair(p) {
    const target = p.get("target");
    const code = p.get("code");
    if (target === void 0) return { ok: false, error: "missing:target" };
    if (code === void 0) return { ok: false, error: "missing:code" };
    if (!validTarget(target)) return { ok: false, error: "invalid:target" };
    if (!CODE.test(code)) return { ok: false, error: "invalid:code" };
    const provider = p.get("provider");
    if (provider !== void 0 && providersOf(provider) === null) return { ok: false, error: "invalid:provider" };
    const kind = p.get("kind");
    if (kind !== void 0 && !KINDS.has(kind)) return { ok: false, error: "invalid:kind" };
    const back = p.get("return");
    if (back !== void 0 && !validReturn(back)) return { ok: false, error: "invalid:return" };
    const mode = p.get("mode");
    if (mode !== void 0) {
      if (mode !== "signin" || (kind ?? "lm") !== "lm") return { ok: false, error: "invalid:mode" };
      if (p.has("key") || p.has("nonce")) {
        const err = keyNonce(p);
        if (err) return { ok: false, error: err };
      }
    } else if (p.has("key") || p.has("nonce")) return { ok: false, error: `unexpected:${p.has("key") ? "key" : "nonce"}` };
    const key = p.get("key");
    const nonce = p.get("nonce");
    return {
      ok: true,
      action: "pair",
      target,
      code,
      ...provider === void 0 ? {} : { provider },
      ...kind === void 0 ? {} : { kind },
      ...back === void 0 ? {} : { return: back },
      ...mode === void 0 ? {} : { mode },
      ...key === void 0 ? {} : { key },
      ...nonce === void 0 ? {} : { nonce }
    };
  }
  function keyNonce(p) {
    for (const k of ["key", "nonce", "return"]) if (!p.has(k)) return `missing:${k}`;
    if (!validKey(p.get("key"))) return "invalid:key";
    if (!validNonce(p.get("nonce"))) return "invalid:nonce";
    return null;
  }
  function signin(p) {
    for (const k of ["provider", "key", "nonce", "return"]) if (!p.has(k)) return { ok: false, error: `missing:${k}` };
    const target = p.get("target");
    if (target !== void 0 && !validTarget(target)) return { ok: false, error: "invalid:target" };
    const provider = p.get("provider");
    if (!PROVIDER.test(provider)) return { ok: false, error: "invalid:provider" };
    const err = keyNonce(p);
    if (err) return { ok: false, error: err };
    const back = p.get("return");
    if (!validReturn(back)) return { ok: false, error: "invalid:return" };
    return { ok: true, action: "signin", ...target === void 0 ? {} : { target }, provider, key: p.get("key"), nonce: p.get("nonce"), return: back };
  }
  function test(p) {
    const target = p.get("target");
    const code = p.get("code");
    if (code === void 0) return { ok: false, error: "missing:code" };
    if (target !== void 0 && !validTarget(target)) return { ok: false, error: "invalid:target" };
    if (!CODE.test(code)) return { ok: false, error: "invalid:code" };
    return { ok: true, action: "test", ...target === void 0 ? {} : { target }, code };
  }
  function parseLink(url) {
    if (typeof url !== "string" || url.length > MAX_LEN) return { ok: false, error: "invalid:link" };
    const m = LINK.exec(url);
    if (!m) return { ok: false, error: "invalid:link" };
    const query = m[2] ?? "";
    if (m[1] === "pair") {
      const p2 = params(query, PAIR_LINK_KEYS);
      return typeof p2 === "string" ? { ok: false, error: p2 } : pair(p2);
    }
    if (m[1] === "signin") {
      const p2 = params(query, SIGNIN_KEYS);
      return typeof p2 === "string" ? { ok: false, error: p2 } : signin(p2);
    }
    if (m[1] === "test") {
      const p2 = params(query, TEST_KEYS);
      return typeof p2 === "string" ? { ok: false, error: p2 } : test(p2);
    }
    if (m[1] === "read") {
      const p2 = params(query, READ_KEYS);
      if (typeof p2 === "string") return { ok: false, error: p2 };
      const kind = p2.get("kind");
      if (kind === void 0) return { ok: false, error: "missing:kind" };
      if (!READ_KINDS.has(kind)) return { ok: false, error: "invalid:kind" };
      const back2 = p2.get("return");
      if (back2 !== void 0 && !validReturn(back2)) return { ok: false, error: "invalid:return" };
      return { ok: true, action: "read", kind, ...back2 === void 0 ? {} : { return: back2 } };
    }
    const p = params(query, SYNC_KEYS);
    if (typeof p === "string") return { ok: false, error: p };
    const target = p.get("target");
    const back = p.get("return");
    if (target !== void 0 && !validTarget(target)) return { ok: false, error: "invalid:target" };
    if (back !== void 0 && !validReturn(back)) return { ok: false, error: "invalid:return" };
    return {
      ok: true,
      action: "sync",
      ...target === void 0 ? {} : { target },
      ...back === void 0 ? {} : { return: back }
    };
  }
  var UNIVERSAL = /^https:\/\/golf-launch-monitor-sync\.github\.io\/golf-launch-monitor-sync\/link\/(pair|sync|signin)\/?(?:#([^#]*))?$/;
  function parseUniversal(url) {
    if (typeof url !== "string" || url.length > MAX_LEN) return { ok: false, error: "invalid:link" };
    const m = UNIVERSAL.exec(url);
    if (!m) return { ok: false, error: "invalid:link" };
    return parseLink(`glmsync://${m[1]}?${m[2] ?? ""}`);
  }

  // packages/browser/src/messages.ts
  var en = {
    "app.name": "Golf Stats Sync",
    "app.tagline": "Your golf data from your own accounts – launch monitor and handicap record – into the app of your choice.",
    "app.unofficial.trackman": "Unofficial: not affiliated with, endorsed or supported by Trackman. Reads your own account with your own sign-in, like Trackman’s web portal.",
    "app.unofficial.foresight": "Unofficial: not affiliated with, endorsed or supported by Foresight Sports or Bushnell. Reads your own FSX Live account with this browser’s sign-in, like FSX Live’s web portal.",
    "key.title": "Trackman sign-in",
    "key.none": "Not signed in to Trackman in this browser yet.",
    "key.noneHint": "Open the Trackman portal and sign in (or just open it if you are signed in): the extension takes your sign-in from there by itself.",
    "key.ready": "Signed in, until {date}.",
    "key.readyOpen": "Signed in.",
    "key.expired": "Your Trackman sign-in has run out.",
    "key.expiredHint": "Open the Trackman portal and sign in again; syncing then goes on by itself.",
    "fsx.key.noneHint": "Open FSX Live and sign in (or just open it if you are signed in): the extension notices by itself which account it is. Your sign-in stays with the browser.",
    "fsx.key.expiredHint": "Open FSX Live and sign in again; syncing then goes on by itself.",
    "fsx.web": "FSX Live can be fetched only with the browser extension: a web page can’t reach it. Install the extension and open this link again.",
    "key.other": "The Trackman account signed in here is not the one your app has connected.",
    "key.otherHint": "Sign out in the Trackman portal and sign in with your own account – or disconnect in your app first.",
    "key.openPortal": "Open the Trackman portal",
    "key.forget": "Forget the sign-in here",
    "key.switch": "Sign in with another Trackman account",
    "key.switchHint": "Signs you out of Trackman in this browser. Then open the portal and sign in with your own account – the extension takes it from there.",
    "confirm.title": "Is this your Trackman account?",
    "confirm.activities": "{count} activities, the newest on {date}",
    "confirm.activitiesAt": "{count} activities, the newest on {date} at {place}",
    "confirm.noActivities": "No activities yet.",
    "confirm.noName": "(no name given)",
    "confirm.why": "Only your own account: data of someone else signed in on this computer must not go to your app.",
    "confirm.yes": "Yes, that’s me",
    "confirm.no": "No",
    "confirm.unavailable": "Trackman couldn’t be asked who this is right now.",
    "confirm.guard": "Enough asked of Trackman for now; try again a little later.",
    "confirm.retry": "Try again",
    "confirm.rejected": "All right: nothing is fetched with this sign-in. Sign out in the Trackman portal and sign in with your own account.",
    "confirm.checking": "Checking …",
    "confirm.done": "Connected. Your data is being fetched now.",
    "pairings.title": "Connected apps",
    "pairings.none": "Not connected with an app yet. Start in the app that should get your data: it opens a page that connects this browser.",
    "pairing.connected": "Connected with {name}",
    "pairing.never": "Nothing fetched yet.",
    "pairing.last": "{when}: {what}",
    "pairing.fetchNow": "Fetch now",
    "pairing.fetching": "Fetching …",
    "pairing.disconnect": "Disconnect",
    "pairing.disconnectAsk": "Disconnect from {name}? Nothing more is sent there; what it has stays there.",
    "pairing.history.more": "Older history: still coming, a part every few minutes.",
    "pairing.history.done": "Older history: complete.",
    "pairing.history.gaps": "Older history: complete; gaps are still being filled.",
    "last.synced": "{what}",
    "last.not_due": "Up to date – {name} plans the next look.",
    "last.busy": "Another of your devices is fetching right now.",
    "last.busy_who": "{who} is fetching right now.",
    "last.busy_since": "{who} is fetching right now, since {time}.",
    "last.who.extension": "the browser extension in another browser",
    "last.who.web": "the web app",
    "last.who.companion": "Golf Stats Sync on your phone",
    "last.who.embedded": "the app on your phone itself",
    "last.other_account": "Another Trackman account than the one {name} has connected.",
    "last.told_expired": "{name} was told your sign-in ran out.",
    "last.outdated": "{name} needs a newer version.",
    "update.extension": "{target} needs a newer version of this extension.",
    "update.web": "{target} needs a newer version of this page.",
    "update.button": "Update now",
    "update.checking": "Looking for the update …",
    "update.none": "No newer version is out yet – try again later.",
    "update.failed": "That didn’t work – try again later.",
    "last.cancelled": "Stopped.",
    "last.failed": "Didn’t work: {error}",
    "result.some": "{sessions} new sessions, {shots} shots, {rounds} new rounds",
    "result.nothing": "nothing new",
    "result.duplicates": " ({duplicates} there already)",
    "notice.auth_expired": "Your Trackman sign-in ran out – sign in again in the portal.",
    "notice.guard_limit": "Enough asked of Trackman for now; it goes on by itself later.",
    "notice.guard_limit_until": "Enough asked of Trackman for now; it goes on by itself from {time}.",
    "notice.provider_blocked": "Trackman couldn’t be reached from here.",
    "notice.provider_unavailable": "Trackman isn’t answering properly right now; it is tried again later.",
    "notice.partial": "Not everything could be fetched this time; the rest comes later.",
    "error.unreachable": "the app couldn’t be reached",
    "error.unavailable": "the app had a problem",
    "error.rate_limited": "the app asked to wait a little",
    "error.too_large": "too much at once for the app",
    "error.invalid_batch": "the app refused the data",
    "error.bad_answer": "the app answered with something unexpected",
    "error.provider_unknown": "the app doesn’t take Trackman data",
    "error.test_data": "the app’s account is no test account, so it takes no test data (nothing was stored there)",
    "error.error": "an unexpected error",
    "ended.disconnected": "{name} ended the connection ({date}).",
    "ended.revoked": "{name} no longer takes data from here (removed there, {date}).",
    "ended.ok": "OK",
    "test.enter": "Enter a test code",
    "test.badge": "Test mode – made-up data",
    "test.codeLabel": "Test code (or the test link)",
    "test.forWhich": "For which app?",
    "test.fetch": "Get the test",
    "test.fetching": "Getting the test …",
    "test.scenario": "Test “{name}” from {target}",
    "test.notice": "Made-up data from a test scenario of {target}. Nothing is asked of Trackman; the limits on requests hold as always.",
    "test.until": "The test runs until {date} at the latest.",
    "test.active": "Signed in as {player} (test since {date})",
    "test.end": "End test mode",
    "test.endAsk": "End test mode? The made-up data leaves this browser and syncing to {target} pauses. What arrived there stays there; you can delete it in that app.",
    "test.error.code": "That test code isn’t right. Check it, or get a new one in your app.",
    "test.error.unpaired": "Connect with the app first (start there), then enter the test code again.",
    "test.error.which": "Pick the app the test code is for.",
    "test.error.unavailable": "This app has no test mode.",
    "test.error.not_test_account": "Test codes only work with a test account of that app. Your connection stays as it is.",
    "test.error.expired": "That test code has expired. Get a new one in your app.",
    "test.error.rate_limited": "Too many tries: wait a little, then try again.",
    "test.error.unreachable": "The app couldn’t be reached. Check your connection and try again.",
    "test.error.revoked": "The app has ended this connection. Connect again in the app, then enter the test code.",
    "test.error.provider": "This test is for a provider this browser doesn’t sync.",
    "test.error.answer": "The app answered with a test this browser can’t read.",
    "test.error.not_kept": "This browser couldn’t keep the test (a private window, or the disk full?). Try again in a normal window.",
    "test.error.gone": "That question is no longer open. Enter the test code again.",
    "test.noticeHcp": "Made-up data from a test scenario of {target}, in place of golf.de’s pages. Nothing is asked of golf.de; Fetch all keeps its pace and its runs a day.",
    "test.endAskHcp": "End test mode? The made-up record leaves this browser, and {target} gets golf.de’s own pages again. What arrived there stays there; you can delete it in that app.",
    "guard.title": "Requests to Trackman",
    "guard.counts": "Last hour {hour} of {perHour} · last 24 hours {day} of {perDay}",
    "guard.blocked": "Paused until {time}.",
    "guard.why": "Never more than a person clicking through the portal: limits that can’t be switched off.",
    "guard.export": "Export the log",
    "connect.title": "Connect with an app",
    "connect.ask": "The app at {host} asks for your Trackman data.",
    "connect.what": "Golf Stats Sync then fetches from your own Trackman account when the app’s plan says so and sends it to {host} – nowhere else. Your sign-in stays here.",
    "connect.permission": "Your browser will ask once whether the extension may talk to {host}.",
    "connect.allow": "Allow and connect",
    "connect.cancel": "Cancel",
    "connect.working": "Connecting …",
    "connect.done": "Connected with {name}.",
    "connect.next": "Now sign in to the Trackman portal (if you aren’t already) – the rest runs by itself.",
    "connect.close": "Close",
    "connect.finished": "Done. You can close this tab.",
    "connect.denied": "Without the permission for {host} the extension can’t send data there.",
    "connect.gone": "This request to connect is no longer here. Start again in your app.",
    "connect.error.link": "This connection link isn’t valid.",
    "connect.error.provider": "This app wants data of a launch monitor this version can’t fetch.",
    "connect.error.code": "The code has run out or was used already. Start again in your app.",
    "connect.error.unreachable": "The app couldn’t be reached. Try again in a moment.",
    "connect.error.refused": "The app refused to connect.",
    "connect.error.rate_limited": "The app asked to wait a little. Try again in a few minutes.",
    "connect.error.answer": "The app answered with something unexpected.",
    "connect.askHcp": "The app at {host} asks for your handicap record from golf.de.",
    "connect.whatHcp": "Golf Stats Sync then reads along while you open your record on golf.de and sends what is new to {host} – nowhere else. Your sign-in stays on golf.de.",
    "connect.nextHcp": "Now open your History Sheet on golf.de (signed in as always): the extension reads along.",
    "connect.openHcp": "Open the History Sheet on golf.de",
    "hcp.title": "Handicap record (golf.de)",
    "hcp.connected": "Connected with {name}",
    "hcp.how": "Open golf.de signed in and tap “Fetch all” there: the extension opens your History Sheet, Scoring Record and result lists, reads along and sends what is new.",
    "hcp.fetchAllMore": "It pauses between pages and only operates golf.de’s own page: it asks golf.de nothing of its own.",
    "more.how": "How it works",
    "hcp.open": "Open the History Sheet",
    "hcp.seen": "{seen} results seen on golf.de, {fresh} not sent yet.",
    "hcp.seenNone": "Nothing seen on golf.de yet.",
    "hcp.auto": "Send by itself (a few seconds after the last page)",
    "hcp.autoFetch": "Fetch all by itself when the app says it’s due (once a day at most, in a background tab, only while you’re signed in on golf.de)",
    "hcp.send": "Send now",
    "hcp.sending": "Sending …",
    "hcp.last": "{when}: {what}",
    "hcp.brought": "{count} new or completed",
    "hcp.nothing": "nothing new",
    "hcp.notDue": "the app didn’t want anything just now",
    "hcp.failed": "didn’t work: {error}",
    "hcp.other": "Another golf.de account than the one {name} has connected: nothing is sent there.",
    "hcp.waiting": "Open “Mein Bereich” on golf.de once, so the extension knows whose record it is.",
    "hcp.signedOut": "golf.de says you aren’t signed in there.",
    "hcp.changed": "golf.de looks different from what this version knows: nothing of it was read. Please update the extension.",
    "hcp.disconnect": "Disconnect",
    "hcp.disconnectAsk": "Disconnect from {name}? Nothing more of your handicap record is sent there; what it has stays there.",
    "line.label": "Golf Stats Sync",
    "line.fresh": "{seen} results seen · {fresh} new for {name}",
    "line.freshAuto": "{seen} results seen · {fresh} new – they go to {name} in a moment",
    "line.all": "{seen} results seen · {name} has them all",
    "line.none": "reads along for {name}",
    "line.waiting": "open “Mein Bereich” once, so it knows whose record this is",
    "line.other": "another golf.de account than {name}’s – nothing is sent",
    "line.sending": "sending to {name} …",
    "line.failed": "couldn’t send ({error}) – tried again with the next page",
    "line.signedOut": "not signed in on golf.de",
    "line.changed": "this page looks different than expected – nothing read",
    "line.partChanged": "a part of golf.de looked different than expected and was left out",
    "line.partChangedIn": "a part of golf.de ({parts}) looked different than expected and was left out",
    "line.part.results": "result lists",
    "line.part.GetScoringRecords": "Scoring Record",
    "line.part.GetHandicapHistorySheet": "History Sheet",
    "line.part.GetMemberDetails": "account details",
    "line.part.card": "scorecards",
    "line.scoringSkipped": "Scoring Record not found – left out",
    "line.cardsTaken": "{count} scorecards handed over",
    "line.limit": "Fetch all has run often enough today – again from {time}",
    "line.limitTomorrow": "Fetch all has run often enough today – again tomorrow from {time}",
    "line.cardsOf": "{have} of {total} tournaments with a scorecard read",
    "line.done": "Done: everything is with {name} – {seen} results",
    "line.doneCards": "Done: everything is with {name} – {seen} results, all {cards} scorecards",
    "line.cardsLeftOut": "{count} scorecards left out",
    "line.cardsWhy.no_card": "not shown in time",
    "line.cardsWhy.out_of_sight": "not wholly in sight",
    "line.cardsWhy.no_picture": "picture not taken",
    "line.cardsWhy.late": "picture not taken in time",
    "line.cardsWhy.refused": "not taken by the app",
    "line.listsLeftOut": "{count} result lists left out",
    "line.changedWhat": "(answer: {what})",
    "line.send": "Send",
    "line.hide": "Hide",
    "pair.hcpNeedsExtension": "Reading your handicap record along on golf.de needs the browser extension (Chrome, Edge or Firefox on a computer).",
    "link.title": "Golf Stats Sync",
    "link.notInstalled": "Golf Stats Sync didn’t open on this phone – it may not be installed yet.",
    "link.open": "Open Golf Stats Sync",
    "link.installAndroid": "Install Golf Stats Sync (Android)",
    "link.installIos": "Golf Stats Sync on the iPhone (in testing)",
    "link.again": "Once it is installed, go back to your app and tap the button there again.",
    "link.computerSync": "Fetching now happens in Golf Stats Sync on your phone, or in the browser extension on a computer: open this link on your phone.",
    "link.computerSignin": "Handing your sign-in to an app happens on your phone, in Golf Stats Sync: start it in that app on your phone.",
    "link.forwarding": "On to the pairing page …",
    "link.invalid": "This page was opened without a valid link. Start again in your app.",
    "pair.title": "Connect Golf Stats Sync",
    "pair.looking": "Looking for the browser extension …",
    "pair.extension": "The extension takes over – confirm in its tab beside this one.",
    "pair.paired": "Connected with {name}. You can close this page.",
    "pair.handedOver": "The extension took over in its tab beside this one. You can close this page.",
    "pair.failed": "That didn’t work: {why}",
    "pair.invalid": "This page was opened without a valid connection link. Start again in your app.",
    "pair.noExtension": "Connecting needs the browser extension.",
    "pair.install": "Install the extension",
    "pair.waiting": "Install it and leave this page open – it connects by itself.",
    "pair.waitOver": "This page stopped waiting. Installed it meanwhile? Reload this page.",
    "pair.notInStores": "Not in the browser stores yet: see the installation guide.",
    "pair.otherBrowser": "This browser can’t run the extension: open this link in Chrome, Edge or Firefox on a computer.",
    "pair.copy": "Copy the link",
    "pair.copied": "Copied. The link works for ten minutes.",
    "pair.copyFailed": "Couldn’t copy: copy the address from the address bar.",
    "pair.phone": "On a phone, Golf Stats Sync connects in its app.",
    "web.title": "Golf Stats Sync – by hand",
    "web.intro": "Without the extension: fetch your data here while this page is open, send it to a connected app or save it as a file. Everything stays in this browser.",
    "web.extensionBetter": "With the browser extension this runs in the background.",
    "web.bookmarkHow": "Drag this button to your bookmarks bar. Then click it on the Trackman portal while you are signed in: it copies your key.",
    "web.bookmark": "Get Trackman key",
    "web.pasteLabel": "Paste your Trackman key",
    "web.pasteButton": "Use this key",
    "web.keyInvalid": "That isn’t a Trackman key.",
    "web.keyExpired": "That key has run out; get a new one from the portal.",
    "web.keyRejected": "You said this account isn’t yours. Sign in with your own in the portal.",
    "web.keyRejectedUndo": "It is mine after all",
    "web.fileTitle": "As a file",
    "web.fileNew": "New data as a file",
    "web.fileHistory": "Next part of the older history",
    "web.fileDone": "Saved: {what}.",
    "web.fileNothing": "Nothing new for a file.",
    "web.fileHow": "A file in the open format olmd/1 – most apps that take it have an import for it.",
    "home.how": "Your app plans when; the extension fetches from your own Trackman account right here and hands it over. No server in between; your sign-in stays here.",
    "home.manual": "Without the extension, by hand",
    "home.spec": "The open format and the API for apps",
    "footer.source": "Open source (MIT)",
    "footer.help": "Help",
    "wizard.progress": "Step {index} of {total}",
    "wizard.label.signin": "Sign in",
    "wizard.label.account": "Account",
    "wizard.label.load": "First data",
    "wizard.label.done": "Done",
    "wizard.yourApp": "your app",
    "wizard.unconfirmed.sign_in": "Not yet connected with {target} – sign in at {service}",
    "wizard.unconfirmed.confirm": "Not yet connected with {target} – confirm your account",
    "wizard.title.signin": "Sign in at {service}",
    "wizard.title.account": "Is this your {service} account?",
    "wizard.title.load": "Fetching your data …",
    "wizard.title.loadDone": "Done – fetching your data …",
    "wizard.title.loadHcp": "Your results …",
    "wizard.title.done": "Done",
    "wizard.brought": "{sessions} sessions, {rounds} rounds fetched",
    "wizard.broughtNone": "Nothing in your account to fetch yet.",
    "wizard.broughtResults": "{results} results sent to {target}",
    "wizard.more": "Older data follows bit by bit – about {left} sessions still to come.",
    "wizard.moreSoon": "Older data follows bit by bit.",
    "wizard.complete": "Your history is complete.",
    "wizard.hcpWaiting": "Open your History Sheet on golf.de: what you open goes to {target}.",
    "wizard.hcpMore": "More results come whenever you open further pages of your record.",
    "wizard.back": "Back to {target}",
    "wizard.backHint": "You can go back to {target} now; the rest comes by itself.",
    "wizard.backHintWeb": "You can go back to {target} now. The rest comes while this page stays open.",
    "wizard.cancel": "Cancel the connection with {target}",
    "wizard.newest": "Newest activity on {date}",
    "wizard.newestAt": "Newest activity on {date} at {place}",
    "wizard.hcpIndex": "Handicap index {index}, as of {date}",
    "wizard.hcpNamed": "golf.de named an account, without its handicap index.",
    "wizard.hcpRejected": "All right: nothing of this account is sent. Sign out on golf.de and sign in with your own.",
    "wizard.label.service": "Service",
    "wizard.title.pairStart": "Start in your app",
    "wizard.pairStartHow": "A connection starts in the app that should get your data, not here: open it and tap “Connect” there. It brings you back here by itself.",
    "wizard.pairWhat": "Your data then goes to {host} – nowhere else.",
    "wizard.title.service": "Connect with {target}",
    "wizard.connectLm": "Connect launch monitor",
    "wizard.connectHcp": "Connect handicap record",
    "wizard.serviceLm": "Launch monitor",
    "wizard.serviceHcp": "Handicap record",
    "wizard.serviceMore": "More launch monitors to follow.",
    "wizard.signinHow": "Sign in there – the extension takes it from there.",
    "connections.title": "Connections",
    "connections.new": "Connect new",
    "connections.none": "Nothing connected yet.",
    "connections.back": "All connections",
    "connections.open": "Details",
    "connections.titleAccount": "{service} · {account}",
    "connections.targets": "to {targets}",
    "connections.noApp": "not connected with an app",
    "connections.state.setup": "Not set up yet – continue",
    "connections.state.running": "Running",
    "connections.state.history": "Loading the history",
    "connections.state.expired": "Run out – sign in again",
    "connections.state.other": "Another account signed in",
    "connections.state.failed": "Last fetch failed",
    "connections.state.test": "Test mode",
    "connections.state.ended": "No longer connected with {target} – connect again there",
    "connections.state.outdated": "Update needed",
    "line.confirm": "not yet connected with {name} – confirm your account",
    "line.confirmButton": "Confirm",
    "line.rejected": "not your account – nothing goes to {name}",
    "line.fetchAll": "Fetch all",
    "line.cardsHint": "With the scorecards: tap the Golf Stats Sync icon in the toolbar first, then Fetch all",
    "line.stop": "Stop",
    "line.runStart": "fetching all for {name} – History Sheet …",
    "line.runHistory": "fetching all for {name} – History Sheet, {done} of {total}",
    "line.runScoring": "fetching all for {name} – Scoring Record …",
    "line.runLists": "fetching all for {name} – result list {done} of {total}",
    "line.runCards": "fetching all for {name} – scorecard {done} of {total}",
    "line.runToCards": "fetching all for {name} – sending, then the scorecards …",
    "line.progress": "How far Fetch all is",
    "line.runStopped.signed_out": "stopped: not signed in on golf.de any more",
    "line.runStopped.other_account": "stopped: another golf.de account is signed in",
    "line.runStopped.changed_page": "stopped: golf.de didn’t answer as expected – what was read so far goes to {name}",
    "line.runStopped.interrupted": "interrupted – what was read so far goes to {name}",
    "line.again": "Tap “Fetch all” to go on.",
    // One tournament from golf.de's page (spec 1.19.0, spec/hcp.md *Taking one tournament*): the button and its answer.
    "event.take": "Add to {name}",
    "event.taking": "Adding to {name} …",
    "event.new": "Added to your calendar in {name}.",
    "event.known": "Already in your calendar in {name}.",
    "event.updated": "Updated in your calendar in {name}.",
    "event.kept": "What you changed there stays.",
    "event.error.changed_page": "This page can’t be read – golf.de may have changed it. Nothing was sent.",
    "event.error.no_pairing": "Not connected with {name} any more.",
    "event.error.not_offered": "{name} doesn’t take tournaments.",
    "event.error.account_inactive": "Your account in {name} isn’t active right now – nothing was added.",
    "event.error.ended": "The connection with {name} has ended – connect golf.de again in {name}.",
    "event.error.rate_limited": "Enough tournaments for now – try again in {minutes} min.",
    "event.error.calendar_full": "Your calendar in {name} takes no more dates.",
    "event.error.too_old": "This tournament is too long ago for {name}.",
    "event.error.too_far_ahead": "This tournament is too far ahead for {name}.",
    "event.error.refused": "{name} didn’t take this tournament.",
    "event.error.unreachable": "{name} can’t be reached right now – try again later.",
    "event.error.failed": "That didn’t work – try again.",
    "hcp.fetchAllLimit": "Fetch all has run often enough today; tomorrow again.",
    // A professional's own pages (spec/prores.md, 1.15.0): the world rankings, sent on the player's tap.
    "pro.title": "World ranking (OWGR, Rolex)",
    "pro.service": "World ranking",
    "pro.how": "Open your own world ranking page (OWGR for men, Rolex Rankings for women) and tap “Send” in the line at the bottom. Only what it shows you goes to {target}.",
    "pro.howMore": "It reads only what the page shows you – rank, points, tournaments – and asks the site nothing of its own.",
    "pro.find": "Search for your name there and open your page.",
    "pro.openOwgr": "Open the OWGR",
    "pro.openRolex": "Open the Rolex Rankings",
    "pro.connected": "Connected with {name}",
    "pro.none": "Nothing sent yet.",
    "pro.last.sent": "{when}: {site} sent, {count} tournaments",
    "pro.last.not_due": "{when}: {site} – the app didn’t want anything just now",
    "pro.last.other_player": "{when}: {site} – the app asks whether the page is yours",
    "pro.last.rejected": "{when}: {site} – not sent, you said the page isn’t yours",
    "pro.last.other_account": "{when}: {site} – the app has another page of this ranking connected: nothing sent",
    "pro.last.failed": "{when}: {site} – didn’t work: {error}",
    "pro.question": "This page of the {site} is for “{name}”, and {targets} knows you by another name. Is this page yours?",
    "pro.questionWhy": "Only your own page: someone else’s ranking must not go to your app.",
    "pro.yes": "Yes, it’s mine",
    "pro.no": "No",
    "pro.disconnect": "Disconnect",
    "pro.disconnectAsk": "Disconnect from {name}? Nothing more of your world ranking is sent there; what it has stays there.",
    "proLine.ready": "Golf Stats Sync: send this page to {targets}",
    "proLine.send": "Send",
    "proLine.reading": "Reading the page …",
    "proLine.sent": "Sent to {targets}.",
    "proLine.notDue": "{targets} didn’t want anything just now.",
    "proLine.ask": "{targets} asks whether this page is yours.",
    "proLine.answer": "Answer",
    "proLine.rejected": "Not sent: you said this page isn’t yours.",
    "proLine.otherAccount": "{targets} has another page of this ranking connected: nothing sent.",
    "proLine.changed": "This page looks different from what Golf Stats Sync knows: nothing of it was read. Please update the extension.",
    "proLine.failed": "Didn’t work: {error}. Try again a little later.",
    "tourLine.running": "Fetching your tournaments: {done} of {total} …",
    "tourLine.limit": "Fetch all has run often enough today; tomorrow again.",
    "runLine.running": "Fetching all for you: step {done} of {total} …",
    "runLine.busy": "Fetch all is already running in another tab; it goes on there.",
    "runLine.stopped.changed_page": "Fetch all stopped: the page looked different than expected. What was read so far went out.",
    "runLine.stopped.no_answer": "Fetch all stopped: the page didn’t answer. What was read so far went out.",
    "runLine.stopped.other_player": "Fetch all stopped: another player’s page opened. Nothing was sent.",
    "seasonLine.otherTour": "Golf Stats Sync doesn’t read this tour: nothing of it was read.",
    "seasonLine.nothing": "Nothing to send on this page yet: no finished tournament and no standing.",
    "ocsLine.noResults": "This page shows no results of the season: nothing to send. Pick a season with tournaments.",
    "ocsLine.oomRead": "Rank {rank} of the Order of Merit read: it goes along when you send your profile.",
    "ocsLine.oomMissing": "You aren’t on this Order of Merit (or not in this season’s): nothing of it was read.",
    "alpsLine.pickRecord": "Pick “This Season record” under Select Report: your rounds are there. “Results” adds the par, “Order of Merit” your rank.",
    "alpsLine.fetchAll": "Tap “Fetch all”: it picks the reports under Select Report for you (your rounds, the par, your rank). Or pick them yourself.",
    "alpsLine.read": "{count} tournaments with rounds read{more}. Send them, or pick another report first.",
    "alpsLine.withPar": ", with the par",
    "alpsLine.withRank": ", rank {rank}",
    "wizard.connectPro": "Connect world ranking",
    "wizard.servicePro": "World ranking",
    "pair.proNeedsExtension": "Your world ranking page is read in your browser: that needs the browser extension (Chrome, Edge or Firefox on a computer).",
    "shape.title": "Developer tools: record a portal’s shape",
    "shape.intro": "For adding another launch monitor: records only the shape of a portal’s traffic for a developer – never your sign-in, name or numbers. Nothing is sent.",
    "shape.whatIsInTitle": "What is in the file",
    "shape.portal": "Portal",
    "shape.start": "Start recording",
    "shape.starting": "Starting …",
    "shape.recording": "Recording on {portal} since {time}: {calls} calls to {addresses} addresses seen.",
    "shape.howTo": "In the portal’s tab: sign in if asked, open your sessions, one session, page through it, an older one, and play a video if there is one. Then stop here.",
    "shape.oldTabs": "Tabs of the portal that were open before you started are recorded only once you reload them.",
    "shape.nothingYet": "Nothing seen yet. Is the portal open in the tab that opened? Reload it once if it was open already.",
    "shape.full": "The recording is full: stop it and save the file.",
    "shape.openPortal": "Open {portal} again",
    "shape.stop": "Stop recording",
    "shape.stopped": "Recorded on {portal}: {calls} calls to {addresses} addresses.",
    "shape.empty": "Nothing was recorded. Start again, open the portal in the tab that opens, and click through it before you stop.",
    "shape.whatIsIn": "The addresses the portal called (ids and anything personal replaced by placeholders), the names of fields, parameters, headers and cookies, types, lengths and number ranges rounded outward; of HTML pages the tags, the names of attributes, where links and forms go and the header cells of tables; of downloads the address, type, size, file name pattern and a CSV’s header line; of videos the address, type, codecs, length, picture size, a stream’s variants and segments, and whether the address looks signed (the scheme and how long it held, never the signature). What is not: no sign-in, no text of a page, no token, no cookie value, no name, no e-mail address, none of your numbers – short values only where you tick them below.",
    "shape.candidates": "Short values that repeat (club names, units, say). They help to map a portal’s data; tick a field only if its values say nothing about you.",
    "shape.noCandidates": "No short repeating values to add.",
    "shape.candidate": "{field} at {endpoint}: {values}",
    "shape.preview": "The file, as it will be saved",
    "shape.read": "I have read the file.",
    "shape.save": "Save the file",
    "shape.saved": "Saved as {name} in your downloads.",
    "shape.discard": "Throw the recording away",
    "shape.new": "New recording",
    "shape.interrupted": "The recording on {portal} was cut off (the browser was closed, or the extension was updated or reloaded). Start a new one.",
    "shape.error.no_permission": "The browser didn’t allow access to {portal}. Without it nothing can be recorded: start again and allow it.",
    "shape.error.unknown_portal": "This portal is not on the list.",
    "shape.error.register_failed": "The recording couldn’t start: the browser refused to read along on the portal’s pages. Reload the extension and try again.",
    "shape.error.already_recording": "A recording is running already: stop it first.",
    "shape.error.not_recording": "No recording is running.",
    "shape.error.storage_failed": "The recording couldn’t be kept in the browser’s storage. Close a few tabs and try again.",
    "shape.error.save_failed": "The file couldn’t be saved: {reason}. Try again, or check that downloads are allowed.",
    "shape.error.preview_failed": "The file couldn’t be made from this recording ({reason}). Throw it away and record again.",
    "shape.error.other": "That didn’t work: {reason}. Close this page, open it again and try once more.",
    "shape.downloads": "Also note the downloads the portal starts (where its export comes from). The browser asks once more; only the portal’s are noted: address, type, size, name pattern.",
    "shape.recordingDownloads": "Downloads of {count} kinds seen.",
    "shape.recordingMedia": "Videos of {count} kinds seen.",
    "shape.downloadsOff": "The browser’s own downloads were not noted (not ticked or not allowed on Start); files the portal makes itself still are.",
    "shape.header": "Add the header line of {file}: pick the file you saved. Only its first line goes in, by the rule for a table’s header, read here in the browser.",
    "shape.headerEmpty": "its first line is empty",
    "shape.error.no_download": "This download is no longer in the recording. Record again.",
    "shape.error.header_failed": "The file couldn’t be read ({reason}). Pick it once more.",
    "pair.gspro": "GSPro on this PC",
    "pair.gsproAbout": "Reads GSPro’s own files on this PC – nothing to install.",
    "gspro.title": "GSPro on this PC",
    "gspro.unofficial": "Unofficial: not affiliated with GSPro. Golf Stats Sync only reads GSPro’s files in the folders you pick, here on this PC, and never changes them.",
    "gspro.noPicker": "This needs Chrome or Edge on the computer GSPro runs on.",
    "gspro.pair.title": "1. Connect",
    "gspro.pair.ask": "Connect GSPro on this PC with your app ({host})?",
    "gspro.pair.button": "Connect",
    "gspro.pair.done": "Connected with {name}.",
    "gspro.pair.none": "Not connected yet. Start in your app: launch monitor data, connect on this computer.",
    "gspro.pair.failed": "That didn’t work: {why}",
    "gspro.folders.title": "2. Your two GSPro folders",
    "gspro.folders.gspro": "GSPro folder (with GSPro.db)",
    "gspro.folders.gsproHint": "Usually C:\\GSProV1: the folder GSPro is installed in.",
    "gspro.folders.runtime": "GSPro’s runtime folder (for rounds)",
    "gspro.folders.runtimeHint": "In the picker, type %USERPROFILE%\\AppData\\LocalLow in the address bar, press Enter, then choose the GSPro folder there.",
    "gspro.folders.pick": "Choose folder",
    "gspro.folders.change": "Choose another",
    "gspro.folders.allow": "Allow reading again",
    "gspro.folders.allowHint": "Choose “Allow on every visit”: next time this page reads by itself.",
    "gspro.folders.found": "Found: {file}",
    "gspro.folders.notFound": "{file} is not in this folder. Choose the folder that holds it.",
    "gspro.folders.refused": "The browser didn’t allow this folder: {why}",
    "gspro.check.title": "3. Check",
    "gspro.check.about": "How your GSPro files are built – no shots, times or names. Copy it and send it to whoever helps you set this up.",
    "gspro.check.show": "Show the check",
    "gspro.check.copy": "Copy",
    "gspro.check.copied": "Copied.",
    "gspro.check.copyFailed": "Couldn’t copy: select the text and copy it.",
    "gspro.check.missing": "Missing: {what}. Nothing is sent until it is there.",
    "gspro.units.title": "4. Units",
    "gspro.units.ask": "Which units does GSPro show? Compare with your last range shot.",
    "gspro.units.newest": "Your last range shot in the file: carry {carry}, ball speed {speed}, club {club}.",
    "gspro.units.noShot": "No range shot in the file yet: hit one on GSPro’s range, then read again.",
    "gspro.units.distance": "Distances",
    "gspro.units.speed": "Speeds",
    "gspro.units.yd": "yards",
    "gspro.units.m": "metres",
    "gspro.units.mph": "mph",
    "gspro.units.kmh": "km/h",
    "gspro.units.mps": "m/s",
    "gspro.units.suggested": "Suggested from your files; please check against GSPro.",
    "gspro.units.confirm": "That matches GSPro",
    "gspro.units.confirmed": "Units: {distance}, {speed}.",
    "gspro.units.change": "Change",
    "gspro.preview.title": "5. Before the first send",
    "gspro.preview.range": "{sessions} range sessions with {shots} shots.",
    "gspro.preview.session": "{date}: {shots} shots ({clubs}), carry {from}–{to} m",
    "gspro.preview.open": "A session still running ({rows} shots) goes once it is over.",
    "gspro.preview.rounds": "{count} rounds ready.",
    "gspro.preview.round": "{course}: {holes} holes, {score} strokes",
    "gspro.preview.roundRunning": "A round is being played: it goes once it is over.",
    "gspro.preview.noRounds": "Rounds come from the next round you play with this tab open.",
    "gspro.preview.send": "Send to {name}",
    "gspro.run.title": "Running",
    "gspro.run.keepOpen": "Leave this tab open while you play: it reads along and sends what is new.",
    "gspro.run.sendNow": "Send now",
    "gspro.run.closeSession": "Range session done",
    "gspro.run.endRound": "End the round",
    "gspro.run.roundRunning": "Round being played: it goes once it is over.",
    "gspro.run.sending": "Sending …",
    "gspro.run.sent": "Sent at {time}: {sessions} sessions and {rounds} rounds new.",
    "gspro.run.notDue": "Nothing due yet; the page looks again by itself.",
    "gspro.run.busy": "Another device is sending right now; this page tries again later.",
    "gspro.run.disconnected": "Your app ended the connection. Start again in your app.",
    "gspro.run.otherAccount": "Your app is connected with another GSPro. Disconnect there first.",
    "gspro.run.failed": "Couldn’t send just now ({why}); the page tries again.",
    "gspro.run.history": "Older range history: about {left} sessions still to come.",
    "gspro.run.readFailed": "GSPro.db couldn’t be read just now; the page tries again.",
    "gspro.run.notReady": "Not ready to send yet: {what}."
  };
  var de = {
    "app.name": "Golf Stats Sync",
    "app.tagline": "Deine Golfdaten aus deinen eigenen Konten – Launch Monitor und Stammblatt – in die App deiner Wahl.",
    "app.unofficial.trackman": "Inoffiziell: nicht mit Trackman verbunden, von Trackman weder unterstützt noch empfohlen. Liest dein eigenes Konto mit deiner Anmeldung, wie Trackmans Webportal.",
    "app.unofficial.foresight": "Inoffiziell: nicht mit Foresight Sports oder Bushnell verbunden, von ihnen weder unterstützt noch empfohlen. Liest dein eigenes FSX-Live-Konto mit der Anmeldung dieses Browsers, wie das Webportal von FSX Live.",
    "key.title": "Trackman-Anmeldung",
    "key.none": "In diesem Browser noch nicht bei Trackman angemeldet.",
    "key.noneHint": "Öffne das Trackman-Portal und melde dich an (oder öffne es einfach, wenn du angemeldet bist): Die Erweiterung übernimmt die Anmeldung von dort selbst.",
    "key.ready": "Angemeldet, bis {date}.",
    "key.readyOpen": "Angemeldet.",
    "key.expired": "Deine Trackman-Anmeldung ist abgelaufen.",
    "key.expiredHint": "Öffne das Trackman-Portal und melde dich neu an; danach geht es von selbst weiter.",
    "fsx.key.noneHint": "Öffne FSX Live und melde dich an (oder öffne es einfach, wenn du angemeldet bist): Die Erweiterung merkt selbst, welches Konto es ist. Deine Anmeldung bleibt beim Browser.",
    "fsx.key.expiredHint": "Öffne FSX Live und melde dich neu an; danach geht es von selbst weiter.",
    "fsx.web": "FSX Live geht nur mit der Browser-Erweiterung: Eine Webseite kommt dort nicht hin. Installiere die Erweiterung und öffne diesen Link noch einmal.",
    "key.other": "Das hier angemeldete Trackman-Konto ist nicht das, das deine App verbunden hat.",
    "key.otherHint": "Melde dich im Trackman-Portal ab und mit deinem eigenen Konto an – oder trenne zuerst in deiner App.",
    "key.openPortal": "Trackman-Portal öffnen",
    "key.forget": "Anmeldung hier vergessen",
    "key.switch": "Mit anderem Trackman-Konto anmelden",
    "key.switchHint": "Meldet dich in diesem Browser bei Trackman ab. Dann das Portal öffnen und mit deinem eigenen Konto anmelden – die Erweiterung übernimmt von dort.",
    "confirm.title": "Ist das dein Trackman-Konto?",
    "confirm.activities": "{count} Aktivitäten, die neueste am {date}",
    "confirm.activitiesAt": "{count} Aktivitäten, die neueste am {date} in {place}",
    "confirm.noActivities": "Noch keine Aktivitäten.",
    "confirm.noName": "(kein Name angegeben)",
    "confirm.why": "Nur dein eigenes Konto: Daten von jemand anderem, der an diesem Computer angemeldet ist, dürfen nicht in deine App.",
    "confirm.yes": "Ja, das bin ich",
    "confirm.no": "Nein",
    "confirm.unavailable": "Trackman konnte gerade nicht gefragt werden, wer das ist.",
    "confirm.guard": "Für den Moment genug bei Trackman gefragt; versuch es etwas später noch einmal.",
    "confirm.retry": "Noch einmal versuchen",
    "confirm.rejected": "Alles klar: Mit dieser Anmeldung wird nichts geholt. Melde dich im Trackman-Portal ab und mit deinem eigenen Konto an.",
    "confirm.checking": "Wird geprüft …",
    "confirm.done": "Verbunden. Deine Daten werden jetzt geholt.",
    "pairings.title": "Verbundene Apps",
    "pairings.none": "Noch mit keiner App verbunden. Fang in der App an, die deine Daten bekommen soll: Sie öffnet eine Seite, die diesen Browser verbindet.",
    "pairing.connected": "Verbunden mit {name}",
    "pairing.never": "Noch nichts geholt.",
    "pairing.last": "{when}: {what}",
    "pairing.fetchNow": "Jetzt holen",
    "pairing.fetching": "Holt …",
    "pairing.disconnect": "Trennen",
    "pairing.disconnectAsk": "Von {name} trennen? Dorthin geht dann nichts mehr; was dort ist, bleibt dort.",
    "pairing.history.more": "Ältere Historie: kommt noch, alle paar Minuten ein Stück.",
    "pairing.history.done": "Ältere Historie: vollständig.",
    "pairing.history.gaps": "Ältere Historie: vollständig, Lücken werden noch ergänzt.",
    "last.synced": "{what}",
    "last.not_due": "Aktuell – {name} plant den nächsten Blick.",
    "last.busy": "Gerade holt ein anderes Gerät von dir.",
    "last.busy_who": "Gerade holt {who}.",
    "last.busy_since": "Gerade holt {who}, seit {time}.",
    "last.who.extension": "die Browser-Erweiterung in einem anderen Browser",
    "last.who.web": "die Web-App",
    "last.who.companion": "Golf Stats Sync auf deinem Handy",
    "last.who.embedded": "die App auf deinem Handy selbst",
    "last.other_account": "Ein anderes Trackman-Konto als das, das {name} verbunden hat.",
    "last.told_expired": "{name} weiß, dass deine Anmeldung abgelaufen ist.",
    "last.outdated": "{name} braucht eine neuere Version.",
    "update.extension": "{target} braucht eine neuere Version dieser Erweiterung.",
    "update.web": "{target} braucht eine neuere Version dieser Seite.",
    "update.button": "Jetzt aktualisieren",
    "update.checking": "Suche das Update …",
    "update.none": "Noch keine neuere Version da – bitte später noch einmal.",
    "update.failed": "Das hat nicht geklappt – bitte später noch einmal.",
    "last.cancelled": "Abgebrochen.",
    "last.failed": "Hat nicht geklappt: {error}",
    "result.some": "{sessions} neue Sessions, {shots} Schläge, {rounds} neue Runden",
    "result.nothing": "nichts Neues",
    "result.duplicates": " ({duplicates} schon da)",
    "notice.auth_expired": "Deine Trackman-Anmeldung ist abgelaufen – melde dich im Portal neu an.",
    "notice.guard_limit": "Für den Moment genug bei Trackman gefragt; es geht später von selbst weiter.",
    "notice.guard_limit_until": "Für den Moment genug bei Trackman gefragt; ab {time} geht es von selbst weiter.",
    "notice.provider_blocked": "Trackman war von hier aus nicht erreichbar.",
    "notice.provider_unavailable": "Trackman antwortet gerade nicht richtig; später geht es weiter.",
    "notice.partial": "Diesmal kam nicht alles; der Rest kommt später.",
    "error.unreachable": "die App war nicht erreichbar",
    "error.unavailable": "die App hatte ein Problem",
    "error.rate_limited": "die App bat, kurz zu warten",
    "error.too_large": "zu viel auf einmal für die App",
    "error.invalid_batch": "die App hat die Daten abgelehnt",
    "error.bad_answer": "die App hat unerwartet geantwortet",
    "error.provider_unknown": "die App nimmt keine Trackman-Daten",
    "error.test_data": "das Konto der App ist kein Testkonto, darum nimmt sie keine Testdaten (dort wurde nichts gespeichert)",
    "error.error": "ein unerwarteter Fehler",
    "ended.disconnected": "{name} hat die Verbindung getrennt ({date}).",
    "ended.revoked": "{name} nimmt von hier keine Daten mehr an (dort entfernt, {date}).",
    "ended.ok": "OK",
    "test.enter": "Testcode eingeben",
    "test.badge": "Test-Modus – erfundene Daten",
    "test.codeLabel": "Testcode (oder der Test-Link)",
    "test.forWhich": "Für welche App?",
    "test.fetch": "Test holen",
    "test.fetching": "Test wird geholt …",
    "test.scenario": "Test „{name}“ von {target}",
    "test.notice": "Erfundene Daten aus einem Test-Szenario von {target}. Trackman wird nicht gefragt; die Grenzen für Anfragen gelten wie immer.",
    "test.until": "Der Test läuft höchstens bis {date}.",
    "test.active": "Angemeldet als {player} (Test seit {date})",
    "test.end": "Test-Modus beenden",
    "test.endAsk": "Test-Modus beenden? Die erfundenen Daten verlassen diesen Browser, und das Synchronisieren zu {target} pausiert. Was dort angekommen ist, bleibt dort; du kannst es in der App löschen.",
    "test.error.code": "Dieser Testcode stimmt nicht. Prüf ihn oder hol dir in deiner App einen neuen.",
    "test.error.unpaired": "Verbinde dich erst mit der App (dort anfangen), dann gib den Testcode noch einmal ein.",
    "test.error.which": "Wähle die App, für die der Testcode ist.",
    "test.error.unavailable": "Diese App hat keinen Test-Modus.",
    "test.error.not_test_account": "Testcodes gehen nur mit einem Testkonto dieser App. Deine Verbindung bleibt, wie sie ist.",
    "test.error.expired": "Dieser Testcode ist abgelaufen. Hol dir in deiner App einen neuen.",
    "test.error.rate_limited": "Zu viele Versuche: Warte kurz und versuch es dann noch einmal.",
    "test.error.unreachable": "Die App war nicht erreichbar. Prüf deine Verbindung und versuch es noch einmal.",
    "test.error.revoked": "Die App hat diese Verbindung beendet. Verbinde dich in der App neu und gib dann den Testcode ein.",
    "test.error.provider": "Dieser Test ist für einen Anbieter, den dieser Browser nicht synchronisiert.",
    "test.error.answer": "Die App hat mit einem Test geantwortet, den dieser Browser nicht lesen kann.",
    "test.error.not_kept": "Dieser Browser konnte den Test nicht speichern (ein privates Fenster oder die Festplatte voll?). Versuch es in einem normalen Fenster noch einmal.",
    "test.error.gone": "Diese Frage ist nicht mehr offen. Gib den Testcode noch einmal ein.",
    "test.noticeHcp": "Erfundene Daten aus einem Test-Szenario von {target}, anstelle der Seiten von golf.de. golf.de wird nicht gefragt; „Alles holen“ behält sein Tempo und seine Läufe am Tag.",
    "test.endAskHcp": "Test-Modus beenden? Das erfundene Stammblatt verlässt diesen Browser, und {target} bekommt wieder die Seiten von golf.de. Was dort angekommen ist, bleibt dort; du kannst es in der App löschen.",
    "guard.title": "Anfragen an Trackman",
    "guard.counts": "Letzte Stunde {hour} von {perHour} · letzte 24 Stunden {day} von {perDay}",
    "guard.blocked": "Pause bis {time}.",
    "guard.why": "Nie mehr als ein Mensch, der sich durchs Portal klickt: Grenzen, die sich nicht abschalten lassen.",
    "guard.export": "Protokoll exportieren",
    "connect.title": "Mit einer App verbinden",
    "connect.ask": "Die App unter {host} möchte deine Trackman-Daten.",
    "connect.what": "Golf Stats Sync holt dann aus deinem eigenen Trackman-Konto, wenn der Plan der App es sagt, und schickt es an {host} – nirgendwo sonst hin. Deine Anmeldung bleibt hier.",
    "connect.permission": "Dein Browser fragt einmal, ob die Erweiterung mit {host} sprechen darf.",
    "connect.allow": "Erlauben und verbinden",
    "connect.cancel": "Abbrechen",
    "connect.working": "Verbinde …",
    "connect.done": "Verbunden mit {name}.",
    "connect.next": "Melde dich jetzt im Trackman-Portal an (falls noch nicht) – der Rest läuft von selbst.",
    "connect.close": "Schließen",
    "connect.finished": "Fertig. Du kannst diesen Tab schließen.",
    "connect.denied": "Ohne die Erlaubnis für {host} kann die Erweiterung dorthin nichts schicken.",
    "connect.gone": "Diese Anfrage zum Verbinden ist nicht mehr da. Fang in deiner App noch einmal an.",
    "connect.error.link": "Dieser Link zum Verbinden ist ungültig.",
    "connect.error.provider": "Diese App will Daten eines Launch Monitors, die diese Version nicht holen kann.",
    "connect.error.code": "Der Code ist abgelaufen oder schon benutzt. Fang in deiner App noch einmal an.",
    "connect.error.unreachable": "Die App war nicht erreichbar. Versuch es gleich noch einmal.",
    "connect.error.refused": "Die App hat das Verbinden abgelehnt.",
    "connect.error.rate_limited": "Die App bat, kurz zu warten. Versuch es in ein paar Minuten noch einmal.",
    "connect.error.answer": "Die App hat unerwartet geantwortet.",
    "connect.askHcp": "Die App unter {host} möchte dein Stammblatt von golf.de.",
    "connect.whatHcp": "Golf Stats Sync liest dann mit, wenn du dein Stammblatt auf golf.de öffnest, und schickt Neues an {host} – nirgendwo sonst hin. Deine Anmeldung bleibt bei golf.de.",
    "connect.nextHcp": "Öffne jetzt dein History Sheet auf golf.de (angemeldet wie immer): die Erweiterung liest mit.",
    "connect.openHcp": "History Sheet auf golf.de öffnen",
    "hcp.title": "Stammblatt (golf.de)",
    "hcp.connected": "Verbunden mit {name}",
    "hcp.how": "Öffne golf.de angemeldet und tippe dort auf „Alles holen“: Die Erweiterung öffnet History Sheet, Scoring Record und Ergebnislisten, liest mit und schickt Neues.",
    "hcp.fetchAllMore": "Es macht Pausen zwischen den Seiten und bedient nur die Seite von golf.de: Es fragt golf.de selbst nichts.",
    "more.how": "So geht’s",
    "hcp.open": "History Sheet öffnen",
    "hcp.seen": "{seen} Ergebnisse auf golf.de gesehen, {fresh} noch nicht geschickt.",
    "hcp.seenNone": "Auf golf.de noch nichts gesehen.",
    "hcp.auto": "Von selbst schicken (ein paar Sekunden nach der letzten Seite)",
    "hcp.autoFetch": "Von selbst alles holen, wenn die App sagt, es ist fällig (höchstens einmal am Tag, in einem Tab im Hintergrund, nur solange du bei golf.de angemeldet bist)",
    "hcp.send": "Jetzt schicken",
    "hcp.sending": "Schicke …",
    "hcp.last": "{when}: {what}",
    "hcp.brought": "{count} neu oder ergänzt",
    "hcp.nothing": "nichts Neues",
    "hcp.notDue": "die App wollte gerade nichts",
    "hcp.failed": "hat nicht geklappt: {error}",
    "hcp.other": "Ein anderes golf.de-Konto als das, das {name} verbunden hat: dorthin geht nichts.",
    "hcp.waiting": "Öffne einmal „Mein Bereich“ auf golf.de, damit die Erweiterung weiß, wessen Stammblatt es ist.",
    "hcp.signedOut": "golf.de sagt, du bist dort nicht angemeldet.",
    "hcp.changed": "golf.de sieht anders aus, als diese Version es kennt: davon wurde nichts gelesen. Bitte aktualisiere die Erweiterung.",
    "hcp.disconnect": "Trennen",
    "hcp.disconnectAsk": "Von {name} trennen? Von deinem Stammblatt geht dann nichts mehr dorthin; was dort ist, bleibt.",
    "line.label": "Golf Stats Sync",
    "line.fresh": "{seen} Ergebnisse gesehen · {fresh} neu für {name}",
    "line.freshAuto": "{seen} Ergebnisse gesehen · {fresh} neu – gehen gleich an {name}",
    "line.all": "{seen} Ergebnisse gesehen · {name} hat alle",
    "line.none": "liest mit für {name}",
    "line.waiting": "öffne einmal „Mein Bereich“, damit es weiß, wessen Stammblatt das ist",
    "line.other": "ein anderes golf.de-Konto als das von {name} – es geht nichts hin",
    "line.sending": "schicke an {name} …",
    "line.failed": "konnte nicht schicken ({error}) – beim nächsten Seitenaufruf wieder",
    "line.signedOut": "bei golf.de nicht angemeldet",
    "line.changed": "diese Seite sieht anders aus als erwartet – nichts gelesen",
    "line.partChanged": "ein Teil von golf.de sah anders aus als erwartet und blieb weg",
    "line.partChangedIn": "ein Teil von golf.de ({parts}) sah anders aus als erwartet und blieb weg",
    "line.part.results": "Ergebnislisten",
    "line.part.GetScoringRecords": "Scoring Record",
    "line.part.GetHandicapHistorySheet": "History Sheet",
    "line.part.GetMemberDetails": "Kontodaten",
    "line.part.card": "Scorekarten",
    "line.scoringSkipped": "Scoring Record nicht gefunden – ausgelassen",
    "line.cardsTaken": "{count} Scorekarten übergeben",
    "line.limit": "Alles holen lief heute oft genug – wieder ab {time}",
    "line.limitTomorrow": "Alles holen lief heute oft genug – wieder morgen ab {time}",
    "line.cardsOf": "{have} von {total} Turnieren mit Scorekarte gelesen",
    "line.done": "Fertig: alles bei {name} – {seen} Ergebnisse",
    "line.doneCards": "Fertig: alles bei {name} – {seen} Ergebnisse, alle {cards} Scorekarten",
    "line.cardsLeftOut": "{count} Scorekarten ausgelassen",
    "line.cardsWhy.no_card": "nicht rechtzeitig gezeigt",
    "line.cardsWhy.out_of_sight": "nicht ganz im Bild",
    "line.cardsWhy.no_picture": "Bild nicht aufgenommen",
    "line.cardsWhy.late": "Bild nicht rechtzeitig aufgenommen",
    "line.cardsWhy.refused": "von der App nicht genommen",
    "line.listsLeftOut": "{count} Ergebnislisten ausgelassen",
    "line.changedWhat": "(Antwort: {what})",
    "line.send": "Schicken",
    "line.hide": "Ausblenden",
    "pair.hcpNeedsExtension": "Das Stammblatt auf golf.de mitzulesen braucht die Browser-Erweiterung (Chrome, Edge oder Firefox am Computer).",
    "link.title": "Golf Stats Sync",
    "link.notInstalled": "Golf Stats Sync hat sich auf diesem Handy nicht geöffnet – vielleicht ist es noch nicht installiert.",
    "link.open": "Golf Stats Sync öffnen",
    "link.installAndroid": "Golf Stats Sync installieren (Android)",
    "link.installIos": "Golf Stats Sync auf dem iPhone (im Test)",
    "link.again": "Ist es installiert, geh zurück in deine App und tippe dort noch einmal auf den Knopf.",
    "link.computerSync": "Jetzt holen geht in Golf Stats Sync auf deinem Handy oder in der Browser-Erweiterung am Computer: Öffne diesen Link auf dem Handy.",
    "link.computerSignin": "Deine Anmeldung an eine App weitergeben geht auf dem Handy, in Golf Stats Sync: starte es in dieser App auf deinem Handy.",
    "link.forwarding": "Weiter zur Seite zum Verbinden …",
    "link.invalid": "Diese Seite wurde ohne gültigen Link geöffnet. Fang in deiner App noch einmal an.",
    "pair.title": "Golf Stats Sync verbinden",
    "pair.looking": "Suche die Browser-Erweiterung …",
    "pair.extension": "Die Erweiterung übernimmt – bestätige im Tab daneben.",
    "pair.paired": "Verbunden mit {name}. Du kannst diese Seite schließen.",
    "pair.handedOver": "Die Erweiterung hat im Tab daneben übernommen. Du kannst diese Seite schließen.",
    "pair.failed": "Das hat nicht geklappt: {why}",
    "pair.invalid": "Diese Seite wurde ohne gültigen Link zum Verbinden geöffnet. Fang in deiner App noch einmal an.",
    "pair.noExtension": "Zum Verbinden braucht es die Browser-Erweiterung.",
    "pair.install": "Erweiterung installieren",
    "pair.waiting": "Installiere sie und lass diese Seite offen – sie verbindet von selbst.",
    "pair.waitOver": "Diese Seite wartet nicht mehr. Inzwischen installiert? Lade die Seite neu.",
    "pair.notInStores": "Noch nicht in den Stores der Browser: siehe die Anleitung zur Installation.",
    "pair.otherBrowser": "In diesem Browser läuft die Erweiterung nicht: Öffne diesen Link in Chrome, Edge oder Firefox am Computer.",
    "pair.copy": "Link kopieren",
    "pair.copied": "Kopiert. Der Link gilt zehn Minuten.",
    "pair.copyFailed": "Kopieren ging nicht: Kopier die Adresse aus der Adresszeile.",
    "pair.phone": "Am Handy verbindet Golf Stats Sync in seiner App.",
    "web.title": "Golf Stats Sync – von Hand",
    "web.intro": "Ohne Erweiterung: Hol deine Daten hier, solange diese Seite offen ist, schick sie an eine verbundene App oder speichere sie als Datei. Alles bleibt in diesem Browser.",
    "web.extensionBetter": "Mit der Browser-Erweiterung läuft das im Hintergrund.",
    "web.bookmarkHow": "Zieh diesen Knopf in deine Lesezeichenleiste. Klick ihn dann im Trackman-Portal an, während du angemeldet bist: Er kopiert deinen Schlüssel.",
    "web.bookmark": "Trackman-Schlüssel holen",
    "web.pasteLabel": "Trackman-Schlüssel einfügen",
    "web.pasteButton": "Diesen Schlüssel nehmen",
    "web.keyInvalid": "Das ist kein Trackman-Schlüssel.",
    "web.keyExpired": "Dieser Schlüssel ist abgelaufen; hol einen neuen aus dem Portal.",
    "web.keyRejected": "Du hast gesagt, dieses Konto ist nicht deins. Melde dich im Portal mit deinem eigenen an.",
    "web.keyRejectedUndo": "Es ist doch meins",
    "web.fileTitle": "Als Datei",
    "web.fileNew": "Neue Daten als Datei",
    "web.fileHistory": "Nächstes Stück der älteren Historie",
    "web.fileDone": "Gespeichert: {what}.",
    "web.fileNothing": "Nichts Neues für eine Datei.",
    "web.fileHow": "Eine Datei im offenen Format olmd/1 – Apps, die es annehmen, haben dafür einen Import.",
    "home.how": "Deine App plant, wann; die Erweiterung holt direkt hier aus deinem eigenen Trackman-Konto und übergibt die Daten. Kein Server dazwischen, deine Anmeldung bleibt hier.",
    "home.manual": "Ohne Erweiterung, von Hand",
    "home.spec": "Das offene Format und die API für Apps",
    "footer.source": "Open Source (MIT)",
    "footer.help": "Hilfe",
    "wizard.progress": "Schritt {index} von {total}",
    "wizard.label.signin": "Anmelden",
    "wizard.label.account": "Konto",
    "wizard.label.load": "Erste Daten",
    "wizard.label.done": "Fertig",
    "wizard.yourApp": "deiner App",
    "wizard.unconfirmed.sign_in": "Noch nicht mit {target} verbunden – bei {service} anmelden",
    "wizard.unconfirmed.confirm": "Noch nicht mit {target} verbunden – Konto bestätigen",
    "wizard.title.signin": "Bei {service} anmelden",
    "wizard.title.account": "Ist das dein {service}-Konto?",
    "wizard.title.load": "Deine Daten werden geholt …",
    "wizard.title.loadDone": "Fertig – deine Daten werden geholt …",
    "wizard.title.loadHcp": "Deine Ergebnisse …",
    "wizard.title.done": "Fertig",
    "wizard.brought": "{sessions} Sessions, {rounds} Runden geholt",
    "wizard.broughtNone": "In deinem Konto ist noch nichts zu holen.",
    "wizard.broughtResults": "{results} Ergebnisse an {target} geschickt",
    "wizard.more": "Ältere Daten kommen nach und nach – noch etwa {left} Sessions.",
    "wizard.moreSoon": "Ältere Daten kommen nach und nach.",
    "wizard.complete": "Deine Historie ist vollständig.",
    "wizard.hcpWaiting": "Öffne dein Stammblatt auf golf.de: Was du öffnest, geht an {target}.",
    "wizard.hcpMore": "Weitere Ergebnisse kommen, wann immer du weitere Seiten deines Stammblatts öffnest.",
    "wizard.back": "Zurück zu {target}",
    "wizard.backHint": "Du kannst jetzt zurück zu {target}; der Rest kommt von selbst.",
    "wizard.backHintWeb": "Du kannst jetzt zurück zu {target}. Der Rest kommt, solange diese Seite offen ist.",
    "wizard.cancel": "Verbindung mit {target} abbrechen",
    "wizard.newest": "Neueste Aktivität am {date}",
    "wizard.newestAt": "Neueste Aktivität am {date} in {place}",
    "wizard.hcpIndex": "Handicap-Index {index}, Stand {date}",
    "wizard.hcpNamed": "golf.de hat ein Konto genannt, ohne seinen Handicap-Index.",
    "wizard.hcpRejected": "Alles klar: Von diesem Konto wird nichts geschickt. Melde dich bei golf.de ab und mit deinem eigenen Konto an.",
    "wizard.label.service": "Dienst",
    "wizard.title.pairStart": "In deiner App starten",
    "wizard.pairStartHow": "Eine Verbindung beginnt in der App, die deine Daten bekommen soll, nicht hier: Öffne sie und tippe dort auf „Verbinden“. Sie bringt dich von selbst hierher zurück.",
    "wizard.pairWhat": "Deine Daten gehen dann an {host} – nirgendwo sonst hin.",
    "wizard.title.service": "Mit {target} verbinden",
    "wizard.connectLm": "Launch Monitor verbinden",
    "wizard.connectHcp": "Stammblatt verbinden",
    "wizard.serviceLm": "Launch Monitor",
    "wizard.serviceHcp": "Stammblatt",
    "wizard.serviceMore": "Weitere Launch Monitore folgen.",
    "wizard.signinHow": "Melde dich dort an – die Erweiterung übernimmt den Rest.",
    "connections.title": "Verbindungen",
    "connections.new": "Neue Verbindung",
    "connections.none": "Noch nichts verbunden.",
    "connections.back": "Alle Verbindungen",
    "connections.open": "Details",
    "connections.titleAccount": "{service} · {account}",
    "connections.targets": "an {targets}",
    "connections.noApp": "mit keiner App verbunden",
    "connections.state.setup": "Noch nicht fertig – weiter",
    "connections.state.running": "läuft",
    "connections.state.history": "lädt Historie",
    "connections.state.expired": "abgelaufen – erneut anmelden",
    "connections.state.other": "anderes Konto angemeldet",
    "connections.state.failed": "letzter Abruf fehlgeschlagen",
    "connections.state.test": "Test-Modus",
    "connections.state.ended": "Nicht mehr mit {target} verbunden – dort neu verbinden",
    "connections.state.outdated": "Update nötig",
    "line.confirm": "noch nicht mit {name} verbunden – Konto bestätigen",
    "line.confirmButton": "Bestätigen",
    "line.rejected": "nicht dein Konto – an {name} geht nichts",
    "line.fetchAll": "Alles holen",
    "line.cardsHint": "Mit den Scorekarten: erst oben auf das Symbol von Golf Stats Sync tippen, dann Alles holen",
    "line.stop": "Abbrechen",
    "line.runStart": "holt alles für {name} – History Sheet …",
    "line.runHistory": "holt alles für {name} – History Sheet, {done} von {total}",
    "line.runScoring": "holt alles für {name} – Scoring Record …",
    "line.runLists": "holt alles für {name} – Ergebnisliste {done} von {total}",
    "line.runCards": "holt alles für {name} – Scorekarte {done} von {total}",
    "line.runToCards": "holt alles für {name} – schickt, dann die Scorekarten …",
    "line.progress": "Wie weit Alles holen ist",
    "line.runStopped.signed_out": "abgebrochen: bei golf.de nicht mehr angemeldet",
    "line.runStopped.other_account": "abgebrochen: ein anderes golf.de-Konto ist angemeldet",
    "line.runStopped.changed_page": "abgebrochen: golf.de hat nicht wie erwartet geantwortet – was schon gelesen ist, geht an {name}",
    "line.runStopped.interrupted": "unterbrochen – was schon gelesen ist, geht an {name}",
    "line.again": "Tippe auf „Alles holen“, um weiterzumachen.",
    "event.take": "In {name} übernehmen",
    "event.taking": "Wird in {name} übernommen …",
    "event.new": "In deinen Kalender in {name} übernommen.",
    "event.known": "Schon in deinem Kalender in {name}.",
    "event.updated": "In deinem Kalender in {name} aktualisiert.",
    "event.kept": "Was du dort geändert hast, bleibt.",
    "event.error.changed_page": "Diese Seite kann ich nicht lesen – golf.de hat sie wohl geändert. Nichts gesendet.",
    "event.error.no_pairing": "Nicht mehr mit {name} verbunden.",
    "event.error.not_offered": "{name} nimmt keine Turniere an.",
    "event.error.account_inactive": "Dein Konto in {name} ist gerade nicht freigeschaltet – nichts übernommen.",
    "event.error.ended": "Die Verbindung mit {name} ist beendet – verbinde golf.de in {name} neu.",
    "event.error.rate_limited": "Genug Turniere für den Moment – in {minutes} Min. wieder.",
    "event.error.calendar_full": "Dein Kalender in {name} nimmt keine Termine mehr an.",
    "event.error.too_old": "Das Turnier liegt für {name} zu lange zurück.",
    "event.error.too_far_ahead": "Das Turnier liegt für {name} zu weit in der Zukunft.",
    "event.error.refused": "{name} hat das Turnier nicht angenommen.",
    "event.error.unreachable": "{name} ist gerade nicht erreichbar – versuch es später nochmal.",
    "event.error.failed": "Das hat nicht geklappt – versuch es nochmal.",
    "hcp.fetchAllLimit": "Alles holen lief heute oft genug; morgen wieder.",
    "pro.title": "Weltrangliste (OWGR, Rolex)",
    "pro.service": "Weltrangliste",
    "pro.how": "Öffne deine eigene Seite der Weltrangliste (OWGR bei den Herren, Rolex Rankings bei den Damen) und tippe unten in der Zeile auf „Schicken“. Nur, was sie zeigt, geht an {target}.",
    "pro.howMore": "Es liest nur, was die Seite dir zeigt – Rang, Punkte, Turniere – und fragt die Seite selbst nichts.",
    "pro.find": "Such dort nach deinem Namen und öffne deine Seite.",
    "pro.openOwgr": "OWGR öffnen",
    "pro.openRolex": "Rolex Rankings öffnen",
    "pro.connected": "Verbunden mit {name}",
    "pro.none": "Noch nichts geschickt.",
    "pro.last.sent": "{when}: {site} geschickt, {count} Turniere",
    "pro.last.not_due": "{when}: {site} – die App wollte gerade nichts",
    "pro.last.other_player": "{when}: {site} – die App fragt, ob die Seite deine ist",
    "pro.last.rejected": "{when}: {site} – nicht geschickt, du hast gesagt, die Seite ist nicht deine",
    "pro.last.other_account": "{when}: {site} – die App hat eine andere Seite dieser Rangliste verbunden: nichts geschickt",
    "pro.last.failed": "{when}: {site} – hat nicht geklappt: {error}",
    "pro.question": "Diese Seite der {site} ist für „{name}“, und {targets} kennt dich unter einem anderen Namen. Ist das deine Seite?",
    "pro.questionWhy": "Nur deine eigene Seite: die Rangliste von jemand anderem darf nicht in deine App.",
    "pro.yes": "Ja, das bin ich",
    "pro.no": "Nein",
    "pro.disconnect": "Trennen",
    "pro.disconnectAsk": "Von {name} trennen? Von deiner Weltrangliste geht dann nichts mehr dorthin; was dort ist, bleibt.",
    "proLine.ready": "Golf Stats Sync: diese Seite an {targets} schicken",
    "proLine.send": "Schicken",
    "proLine.reading": "Lese die Seite …",
    "proLine.sent": "An {targets} geschickt.",
    "proLine.notDue": "{targets} wollte gerade nichts.",
    "proLine.ask": "{targets} fragt, ob das deine Seite ist.",
    "proLine.answer": "Antworten",
    "proLine.rejected": "Nicht geschickt: du hast gesagt, die Seite ist nicht deine.",
    "proLine.otherAccount": "{targets} hat eine andere Seite dieser Rangliste verbunden: nichts geschickt.",
    "proLine.changed": "Die Seite sieht anders aus, als Golf Stats Sync sie kennt: davon wurde nichts gelesen. Bitte aktualisiere die Erweiterung.",
    "proLine.failed": "Hat nicht geklappt: {error}. Versuch es etwas später noch einmal.",
    "tourLine.running": "Hole deine Turniere: {done} von {total} …",
    "tourLine.limit": "Alles holen ist heute oft genug gelaufen; morgen wieder.",
    "runLine.running": "Hole alles für dich: Schritt {done} von {total} …",
    "runLine.busy": "Alles holen läuft schon in einem anderen Tab und geht dort weiter.",
    "runLine.stopped.changed_page": "Alles holen abgebrochen: die Seite sah anders aus als erwartet. Was bis dahin gelesen war, wurde geschickt.",
    "runLine.stopped.no_answer": "Alles holen abgebrochen: die Seite hat nicht geantwortet. Was bis dahin gelesen war, wurde geschickt.",
    "runLine.stopped.other_player": "Alles holen abgebrochen: die Seite eines anderen Spielers ging auf. Es wurde nichts geschickt.",
    "seasonLine.otherTour": "Diese Tour liest Golf Stats Sync nicht: davon wurde nichts gelesen.",
    "seasonLine.nothing": "Auf dieser Seite gibt es noch nichts zu schicken: kein beendetes Turnier und kein Stand.",
    "ocsLine.noResults": "Diese Seite zeigt keine Ergebnisse der Saison: nichts zu schicken. Wähle eine Saison mit Turnieren.",
    "ocsLine.oomRead": "Platz {rank} der Order of Merit gelesen: er geht mit, wenn du dein Profil schickst.",
    "ocsLine.oomMissing": "Du stehst nicht in dieser Order of Merit (oder nicht in der dieser Saison): davon wurde nichts gelesen.",
    "alpsLine.pickRecord": "Wähle unter Select Report „This Season record“: dort stehen deine Runden. „Results“ bringt das Par dazu, „Order of Merit“ deinen Rang.",
    "alpsLine.fetchAll": "Tippe auf „Alles holen“: es wählt die Berichte unter Select Report für dich (deine Runden, das Par, deinen Rang). Oder wähle sie selbst.",
    "alpsLine.read": "{count} Turniere mit Runden gelesen{more}. Schick sie, oder wähle vorher noch einen Bericht.",
    "alpsLine.withPar": ", mit Par",
    "alpsLine.withRank": ", Rang {rank}",
    "wizard.connectPro": "Weltrangliste verbinden",
    "wizard.servicePro": "Weltrangliste",
    "pair.proNeedsExtension": "Deine Seite der Weltrangliste wird in deinem Browser gelesen: dafür braucht es die Browser-Erweiterung (Chrome, Edge oder Firefox am Computer).",
    "shape.title": "Entwicklerwerkzeuge: Form eines Portals aufzeichnen",
    "shape.intro": "Für einen weiteren Launch Monitor: zeichnet nur die Form des Datenverkehrs eines Portals auf, für jemanden, der entwickelt – nie Anmeldung, Name oder Zahlen. Nichts wird verschickt.",
    "shape.whatIsInTitle": "Was in der Datei steht",
    "shape.portal": "Portal",
    "shape.start": "Aufnahme starten",
    "shape.starting": "Startet …",
    "shape.recording": "Aufnahme auf {portal} seit {time}: {calls} Aufrufe an {addresses} Adressen gesehen.",
    "shape.howTo": "Im Tab des Portals: anmelden, falls es fragt, deine Sessions öffnen, eine Session, darin blättern, eine ältere, ein Video abspielen, wenn es eins gibt. Dann hier beenden.",
    "shape.oldTabs": "Tabs des Portals, die schon vor dem Start offen waren, werden erst nach dem Neuladen aufgezeichnet.",
    "shape.nothingYet": "Noch nichts gesehen. Ist das Portal im Tab offen, der aufging? Lade ihn einmal neu, wenn er schon offen war.",
    "shape.full": "Die Aufnahme ist voll: Beende sie und speichere die Datei.",
    "shape.openPortal": "{portal} wieder öffnen",
    "shape.stop": "Aufnahme beenden",
    "shape.stopped": "Aufgezeichnet auf {portal}: {calls} Aufrufe an {addresses} Adressen.",
    "shape.empty": "Es wurde nichts aufgezeichnet. Starte neu, öffne das Portal im Tab, der aufgeht, und klick dich durch, bevor du beendest.",
    "shape.whatIsIn": "Die Adressen, die das Portal aufgerufen hat (IDs und alles Persönliche durch Platzhalter ersetzt), die Namen von Feldern, Parametern, Kopfzeilen und Cookies, Typen, Längen und nach außen gerundete Zahlenbereiche; von HTML-Seiten die Tags, die Namen von Attributen, wohin Links und Formulare führen und die Kopfzellen von Tabellen; von Downloads Adresse, Typ, Größe, Muster des Dateinamens und die Kopfzeile einer CSV; von Videos Adresse, Typ, Codecs, Länge, Bildgröße, die Varianten und Teile eines Streams und ob die Adresse signiert aussieht (das Verfahren und wie lange sie galt, nie die Signatur). Was nicht drinsteht: keine Anmeldung, kein Text einer Seite, kein Token, kein Cookie-Wert, kein Name, keine E-Mail-Adresse, keine deiner Zahlen – kurze Werte nur, wo du sie unten ankreuzt.",
    "shape.candidates": "Kurze Werte, die sich wiederholen (etwa Schlägernamen, Einheiten). Sie helfen, die Daten eines Portals zuzuordnen; kreuz ein Feld nur an, wenn seine Werte nichts über dich sagen.",
    "shape.noCandidates": "Keine kurzen, wiederkehrenden Werte zum Hinzufügen.",
    "shape.candidate": "{field} bei {endpoint}: {values}",
    "shape.preview": "Die Datei, so wie sie gespeichert wird",
    "shape.read": "Ich habe die Datei gelesen.",
    "shape.save": "Datei speichern",
    "shape.saved": "Als {name} in deinen Downloads gespeichert.",
    "shape.discard": "Aufnahme verwerfen",
    "shape.new": "Neue Aufnahme",
    "shape.interrupted": "Die Aufnahme auf {portal} wurde abgebrochen (der Browser wurde geschlossen oder die Erweiterung aktualisiert oder neu geladen). Starte eine neue.",
    "shape.error.no_permission": "Der Browser hat den Zugriff auf {portal} nicht erlaubt. Ohne ihn lässt sich nichts aufzeichnen: Starte neu und erlaube ihn.",
    "shape.error.unknown_portal": "Dieses Portal steht nicht auf der Liste.",
    "shape.error.register_failed": "Die Aufnahme konnte nicht starten: Der Browser hat das Mitlesen auf den Seiten des Portals abgelehnt. Lade die Erweiterung neu und versuch es noch einmal.",
    "shape.error.already_recording": "Es läuft schon eine Aufnahme: Beende sie zuerst.",
    "shape.error.not_recording": "Es läuft keine Aufnahme.",
    "shape.error.storage_failed": "Die Aufnahme ließ sich nicht im Speicher des Browsers halten. Schließ ein paar Tabs und versuch es noch einmal.",
    "shape.error.save_failed": "Die Datei ließ sich nicht speichern: {reason}. Versuch es noch einmal oder prüfe, ob Downloads erlaubt sind.",
    "shape.error.preview_failed": "Aus dieser Aufnahme ließ sich keine Datei machen ({reason}). Verwirf sie und nimm neu auf.",
    "shape.error.other": "Das hat nicht geklappt: {reason}. Schließ diese Seite, öffne sie neu und versuch es noch einmal.",
    "shape.downloads": "Auch die Downloads festhalten, die das Portal startet (woher sein Export kommt). Der Browser fragt noch einmal; festgehalten werden nur die des Portals: Adresse, Typ, Größe, Namensmuster.",
    "shape.recordingDownloads": "Downloads von {count} Arten gesehen.",
    "shape.recordingMedia": "Videos von {count} Arten gesehen.",
    "shape.downloadsOff": "Die eigenen Downloads des Browsers wurden nicht festgehalten (beim Start nicht angekreuzt oder nicht erlaubt); Dateien, die das Portal selbst macht, schon.",
    "shape.header": "Kopfzeile von {file} hinzufügen: Wähl die gespeicherte Datei. Nur ihre erste Zeile kommt hinein, nach der Regel für Tabellenköpfe; gelesen wird sie hier im Browser.",
    "shape.headerEmpty": "ihre erste Zeile ist leer",
    "shape.error.no_download": "Dieser Download ist nicht mehr in der Aufnahme. Nimm neu auf.",
    "shape.error.header_failed": "Die Datei ließ sich nicht lesen ({reason}). Wähl sie noch einmal.",
    "pair.gspro": "GSPro auf diesem PC",
    "pair.gsproAbout": "Liest GSPros eigene Dateien auf diesem PC – ohne Installation.",
    "gspro.title": "GSPro auf diesem PC",
    "gspro.unofficial": "Inoffiziell: nicht mit GSPro verbunden. Golf Stats Sync liest nur GSPros Dateien in den Ordnern, die du wählst, hier auf diesem PC, und ändert sie nie.",
    "gspro.noPicker": "Das braucht Chrome oder Edge auf dem Computer, auf dem GSPro läuft.",
    "gspro.pair.title": "1. Verbinden",
    "gspro.pair.ask": "GSPro auf diesem PC mit deiner App ({host}) verbinden?",
    "gspro.pair.button": "Verbinden",
    "gspro.pair.done": "Verbunden mit {name}.",
    "gspro.pair.none": "Noch nicht verbunden. Fang in deiner App an: Launch-Monitor-Daten, an diesem Computer verbinden.",
    "gspro.pair.failed": "Das hat nicht geklappt: {why}",
    "gspro.folders.title": "2. Deine zwei GSPro-Ordner",
    "gspro.folders.gspro": "GSPro-Ordner (mit GSPro.db)",
    "gspro.folders.gsproHint": "Meist C:\\GSProV1: der Ordner, in dem GSPro installiert ist.",
    "gspro.folders.runtime": "Laufzeit-Ordner von GSPro (für Runden)",
    "gspro.folders.runtimeHint": "Tipp im Auswahlfenster oben in die Adresszeile %USERPROFILE%\\AppData\\LocalLow, drück Enter und wähl dort den Ordner GSPro.",
    "gspro.folders.pick": "Ordner wählen",
    "gspro.folders.change": "Anderen wählen",
    "gspro.folders.allow": "Lesen wieder erlauben",
    "gspro.folders.allowHint": "Wähl „Bei jedem Besuch zulassen“: Beim nächsten Mal liest die Seite von selbst.",
    "gspro.folders.found": "Gefunden: {file}",
    "gspro.folders.notFound": "{file} ist nicht in diesem Ordner. Wähl den Ordner, in dem es liegt.",
    "gspro.folders.refused": "Der Browser hat diesen Ordner nicht erlaubt: {why}",
    "gspro.check.title": "3. Prüfen",
    "gspro.check.about": "Wie deine GSPro-Dateien aufgebaut sind – ohne Schläge, Zeiten oder Namen. Kopier es und schick es an den, der dir beim Einrichten hilft.",
    "gspro.check.show": "Prüfung anzeigen",
    "gspro.check.copy": "Kopieren",
    "gspro.check.copied": "Kopiert.",
    "gspro.check.copyFailed": "Kopieren ging nicht: Markier den Text und kopier ihn.",
    "gspro.check.missing": "Es fehlt: {what}. Gesendet wird nichts, bis es da ist.",
    "gspro.units.title": "4. Einheiten",
    "gspro.units.ask": "Welche Einheiten zeigt GSPro? Vergleich mit deinem letzten Range-Schlag.",
    "gspro.units.newest": "Dein letzter Range-Schlag in der Datei: Carry {carry}, Ballspeed {speed}, Schläger {club}.",
    "gspro.units.noShot": "Noch kein Range-Schlag in der Datei: Schlag einen auf GSPros Range und lies dann neu.",
    "gspro.units.distance": "Weiten",
    "gspro.units.speed": "Geschwindigkeiten",
    "gspro.units.yd": "Yards",
    "gspro.units.m": "Meter",
    "gspro.units.mph": "mph",
    "gspro.units.kmh": "km/h",
    "gspro.units.mps": "m/s",
    "gspro.units.suggested": "Vorschlag aus deinen Dateien; bitte mit GSPro vergleichen.",
    "gspro.units.confirm": "Passt zu GSPro",
    "gspro.units.confirmed": "Einheiten: {distance}, {speed}.",
    "gspro.units.change": "Ändern",
    "gspro.preview.title": "5. Vor dem ersten Senden",
    "gspro.preview.range": "{sessions} Range-Sessions mit {shots} Schlägen.",
    "gspro.preview.session": "{date}: {shots} Schläge ({clubs}), Carry {from}–{to} m",
    "gspro.preview.open": "Eine laufende Session ({rows} Schläge) geht, sobald sie vorbei ist.",
    "gspro.preview.rounds": "{count} Runden bereit.",
    "gspro.preview.round": "{course}: {holes} Löcher, {score} Schläge",
    "gspro.preview.roundRunning": "Eine Runde läuft: Sie geht, sobald sie vorbei ist.",
    "gspro.preview.noRounds": "Runden kommen ab der nächsten Runde, die du bei offenem Tab spielst.",
    "gspro.preview.send": "An {name} senden",
    "gspro.run.title": "Läuft",
    "gspro.run.keepOpen": "Lass diesen Tab beim Spielen offen: Er liest mit und sendet, was neu ist.",
    "gspro.run.sendNow": "Jetzt senden",
    "gspro.run.closeSession": "Range-Session beendet",
    "gspro.run.endRound": "Runde beenden",
    "gspro.run.roundRunning": "Runde läuft: Sie geht, sobald sie vorbei ist.",
    "gspro.run.sending": "Sende …",
    "gspro.run.sent": "Gesendet um {time}: {sessions} Sessions und {rounds} Runden neu.",
    "gspro.run.notDue": "Noch nichts fällig; die Seite schaut von selbst wieder.",
    "gspro.run.busy": "Ein anderes Gerät sendet gerade; die Seite versucht es später.",
    "gspro.run.disconnected": "Deine App hat die Verbindung beendet. Fang in deiner App neu an.",
    "gspro.run.otherAccount": "Deine App ist mit einem anderen GSPro verbunden. Trenn dort zuerst.",
    "gspro.run.failed": "Senden ging gerade nicht ({why}); die Seite versucht es wieder.",
    "gspro.run.history": "Ältere Range-Historie: noch etwa {left} Sessions.",
    "gspro.run.readFailed": "GSPro.db ließ sich gerade nicht lesen; die Seite versucht es wieder.",
    "gspro.run.notReady": "Noch nicht bereit zum Senden: {what}."
  };

  // packages/browser/src/i18n.ts
  function pickLang(languages) {
    for (const l of languages ?? []) {
      const base = l.toLowerCase().split("-")[0];
      if (base === "de") return "de";
      if (base === "en") return "en";
    }
    return "en";
  }
  var OWN = {
    foresight: {
      "app.unofficial.trackman": "app.unofficial.foresight",
      "key.noneHint": "fsx.key.noneHint",
      "key.expiredHint": "fsx.key.expiredHint"
    }
  };
  function named(text, service) {
    return text.replace(/Trackman-/g, `${service.replace(/ /g, "-")}-`).replace(/Trackman/g, service);
  }
  function translator(lang2, service) {
    const dict = lang2 === "de" ? de : en;
    const own = service && service.id !== "trackman" ? OWN[service.id] ?? {} : null;
    return (key, vars = {}) => {
      const k = own?.[key] ?? key;
      let text = dict[k] ?? en[k] ?? k;
      if (own && service) text = named(text, service.name);
      return text.replace(/\{(\w+)\}/g, (m, name) => name in vars ? String(vars[name]) : m);
    };
  }

  // packages/browser/src/render.ts
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    for (const c of children) {
      if (c === null || c === void 0 || c === false) continue;
      el.append(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }
  function fill(el, ...children) {
    el.replaceChildren(...children.filter((c) => c !== null && c !== void 0 && c !== false));
  }

  // apps/web/src/texts.ts
  var lang = pickLang(navigator.languages);
  var t = translator(lang);
  function texts(titleKey) {
    document.documentElement.lang = lang;
    document.title = t(titleKey);
    for (const el of document.querySelectorAll("[data-t]")) el.textContent = t(el.dataset.t);
  }
  var $ = (id) => document.getElementById(id);

  // apps/web/src/pairPage.ts
  function phonePlatform(userAgent) {
    return /iPhone|iPad|iPod/.test(userAgent) ? "ios" : /Android/.test(userAgent) ? "android" : null;
  }

  // apps/web/src/linkPage.ts
  var COMPANION_APK_URL = "https://golf-launch-monitor-sync.github.io/golf-launch-monitor-sync/downloads/golf-launch-monitor-sync-companion.apk";
  var COMPANION_IOS_URL = "https://golf-launch-monitor-sync.github.io/golf-launch-monitor-sync/downloads/#iphone";
  var enc = encodeURIComponent;
  function linkPage(href, userAgent, pairPage2) {
    const link = parseUniversal(href);
    if (!link.ok || link.action !== "pair" && link.action !== "sync" && link.action !== "signin") return { show: "invalid" };
    const platform = phonePlatform(userAgent);
    if (platform) {
      const fragment = href.slice(href.indexOf("#") + 1);
      const open = `glmsync://${link.action}${href.includes("#") && fragment ? `?${fragment}` : ""}`;
      return { show: "phone", action: link.action, open, platform };
    }
    if (link.action === "sync") return { show: "computer-sync" };
    if (link.action === "signin") return { show: "computer-signin" };
    const keys = [`target=${enc(link.target)}`, `code=${enc(link.code)}`];
    if (link.provider !== void 0) keys.push(`provider=${enc(link.provider)}`);
    if (link.kind !== void 0) keys.push(`kind=${link.kind}`);
    return { show: "forward", to: `${pairPage2}#${keys.join("&")}` };
  }

  // apps/web/src/link.ts
  texts("link.title");
  var main = $("link");
  var pairPage = `${location.href.split("#")[0].split("/link/")[0]}/pair`;
  var page = linkPage(location.href, navigator.userAgent, pairPage);
  switch (page.show) {
    case "forward":
      fill(main, h("p", { "data-test": "link-status" }, t("link.forwarding")));
      location.replace(page.to);
      break;
    case "phone":
      fill(
        main,
        h("p", { "data-test": "link-status" }, t("link.notInstalled")),
        h("p", {}, h("a", { class: "button", href: page.open, "data-test": "link-open" }, t("link.open"))),
        h("p", {}, page.platform === "android" ? h("a", { href: COMPANION_APK_URL, "data-test": "link-install" }, t("link.installAndroid")) : h("a", { href: COMPANION_IOS_URL, "data-test": "link-install" }, t("link.installIos"))),
        h("p", { class: "muted small" }, t("link.again"))
      );
      break;
    case "computer-sync":
      fill(main, h("p", { "data-test": "link-status" }, t("link.computerSync")));
      break;
    case "computer-signin":
      fill(main, h("p", { "data-test": "link-status" }, t("link.computerSignin")));
      break;
    default:
      fill(main, h("p", { class: "note warn", "data-test": "link-status" }, t("link.invalid")));
  }
})();
