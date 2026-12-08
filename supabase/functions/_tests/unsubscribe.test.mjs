// Unsubscribe links in bulk mail carry an encrypted token for the recipient, so no address sits in a URL.
import assert from "node:assert/strict";
import { createCipheriv, createHmac, randomBytes } from "node:crypto";
import { test } from "node:test";
import { loadFunction } from "./harness.mjs";

const KEY = randomBytes(32);
const BASE = "https://function.test/unsubscribe-email";

// The same construction the mail sender uses: AES-256-GCM with an IV derived from the address.
const tokenFor = (email, key = KEY) => {
  const iv = createHmac("sha256", key).update(`unsubscribe-iv:${email}`).digest().subarray(0, 12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const sealed = Buffer.concat([cipher.update(email, "utf8"), cipher.final(), cipher.getAuthTag()]);
  return Buffer.concat([iv, sealed]).toString("base64url");
};

async function setup(seed = []) {
  const fn = await loadFunction("unsubscribe-email", { env: { UNSUBSCRIBE_KEY: KEY.toString("base64") } });
  const handler = globalThis.__edgeHandler;
  fn.world.tables.email_suppressions = seed;
  const call = async (url, init) => {
    const response = await handler(new Request(url, init));
    return { status: response.status, body: await response.json() };
  };
  const saved = () => fn.world.tables.email_suppressions.map(({ email, source }) => ({ email, source }));
  return { fn, call, saved };
}

const oneClick = {
  method: "POST",
  headers: { "content-type": "application/x-www-form-urlencoded" },
  body: "List-Unsubscribe=One-Click",
};
const json = (body) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

test("a mailbox provider's one-click request unsubscribes the person the link was made for", async (t) => {
  const { fn, call, saved } = await setup();
  t.after(() => fn.dispose());
  const res = await call(`${BASE}?t=${tokenFor("parent@example.com")}`, oneClick);
  assert.equal(res.status, 200);
  assert.deepEqual(saved(), [{ email: "parent@example.com", source: "one-click" }]);
});

test("opening the link looks up the address and records nothing", async (t) => {
  const { fn, call, saved } = await setup();
  t.after(() => fn.dispose());
  const res = await call(`${BASE}?t=${tokenFor("parent@example.com")}`, { method: "GET" });
  assert.equal(res.status, 200);
  assert.equal(res.body.email, "parent@example.com");
  assert.equal(res.body.suppressed, false);
  assert.deepEqual(saved(), []);
});

test("confirming on the page with the token unsubscribes that address", async (t) => {
  const { fn, call, saved } = await setup();
  t.after(() => fn.dispose());
  const res = await call(BASE, json({ token: tokenFor("parent@example.com"), source: "unsubscribe-page" }));
  assert.equal(res.status, 200);
  assert.deepEqual(saved(), [{ email: "parent@example.com", source: "unsubscribe-page" }]);
});

test("a tampered link or one made with another key is refused and records nothing", async (t) => {
  const { fn, call, saved } = await setup();
  t.after(() => fn.dispose());
  const good = tokenFor("parent@example.com");
  const tampered = `${good.slice(0, 20)}${good[20] === "A" ? "B" : "A"}${good.slice(21)}`;
  for (const token of [tampered, tokenFor("parent@example.com", randomBytes(32)), "not-a-token"]) {
    const res = await call(`${BASE}?t=${token}&email=someone-else@example.com`, oneClick);
    assert.equal(res.status, 400);
  }
  assert.deepEqual(saved(), []);
});

test("typing an address on the page still works as before", async (t) => {
  const { fn, call, saved } = await setup();
  t.after(() => fn.dispose());
  const res = await call(BASE, json({ email: " Parent@Example.com ", source: "unsubscribe-page" }));
  assert.equal(res.status, 200);
  assert.deepEqual(saved(), [{ email: "parent@example.com", source: "unsubscribe-page" }]);
});
