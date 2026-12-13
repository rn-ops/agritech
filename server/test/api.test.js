import assert from "node:assert/strict";
import { once } from "node:events";
import test, { after, before } from "node:test";
import app from "../src/app.js";

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}/api/v1`;
});

after(async () => {
  server.close();
  await once(server, "close");
});

test("health endpoint returns the API status envelope", async () => {
  const response = await fetch(`${baseUrl}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.success, true);
  assert.equal(body.data.status, "ok");
  assert.equal(body.data.service, "agritech-api");
});

test("unknown API routes return a consistent not-found response", async () => {
  const response = await fetch(`${baseUrl}/does-not-exist`);
  const body = await response.json();

  assert.equal(response.status, 404);
  assert.equal(body.success, false);
  assert.equal(body.error.message, "Route not found");
});

test("registration validates input before accessing the database", async () => {
  const response = await fetch(`${baseUrl}/auth/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Farmer" }),
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.equal(body.success, false);
  assert.match(body.error.message, /Email is required/);

  const invalidBodyResponse = await fetch(`${baseUrl}/auth/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "null",
  });
  assert.equal(invalidBodyResponse.status, 400);
});

test("farm and admin APIs reject requests without a bearer token", async () => {
  const farmResponse = await fetch(`${baseUrl}/farms`);
  const adminResponse = await fetch(`${baseUrl}/admin/reports`);

  assert.equal(farmResponse.status, 401);
  assert.equal(adminResponse.status, 401);
});

test("weather rejects invalid coordinates without contacting the provider", async () => {
  const previousKey = process.env.WEATHER_API_KEY;
  process.env.WEATHER_API_KEY = "test-key";
  try {
    const response = await fetch(`${baseUrl}/weather/current?lat=91&lon=2`);
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.match(body.error.message, /Latitude/);
  } finally {
    if (previousKey === undefined) {
      delete process.env.WEATHER_API_KEY;
    } else {
      process.env.WEATHER_API_KEY = previousKey;
    }
  }
});
