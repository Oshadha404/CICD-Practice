const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../src/server");

async function request(server, path) {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}${path}`);
  return { status: response.status, body: await response.json() };
}

test("server returns an addition result", async (context) => {
  const server = createServer().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  context.after(() => server.close());

  const response = await request(server, "/add?a=2&b=3");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { result: 5 });
});

test("server rejects missing parameters", async (context) => {
  const server = createServer().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  context.after(() => server.close());

  const response = await request(server, "/multiply?a=2");
  assert.equal(response.status, 400);
  assert.equal(response.body.error, "Both a and b parameters are required");
});

test("server rejects unknown operations", async (context) => {
  const server = createServer().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  context.after(() => server.close());

  const response = await request(server, "/unknown?a=1&b=2");
  assert.equal(response.status, 404);
  assert.equal(response.body.error, "Not found");
});
