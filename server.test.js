const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");

test("tasks can be created, toggled, and deleted", async (t) => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const base = `http://127.0.0.1:${server.address().port}`;

  const initial = await fetch(`${base}/api/tasks`).then((res) => res.json());
  assert.equal(initial.length, 2);

  const createdResponse = await fetch(`${base}/api/tasks`, {
    method: "POST",
    body: JSON.stringify({ title: "  Practice Git  " }),
  });
  assert.equal(createdResponse.status, 201);
  const task = await createdResponse.json();
  assert.equal(task.title, "Practice Git");

  const toggled = await fetch(`${base}/api/tasks/${task.id}`, { method: "PATCH" }).then((res) => res.json());
  assert.equal(toggled.done, true);
  assert.equal((await fetch(`${base}/api/tasks/${task.id}`, { method: "DELETE" })).status, 200);
  assert.equal((await fetch(`${base}/api/tasks/${task.id}`, { method: "DELETE" })).status, 404);
  assert.equal((await fetch(`${base}/api/tasks`).then((res) => res.json())).length, 2);

  for (const body of ["not json", JSON.stringify({ title: "  " })]) {
    assert.equal((await fetch(`${base}/api/tasks`, { method: "POST", body })).status, 400);
  }
  assert.equal((await fetch(base)).status, 200);
});
