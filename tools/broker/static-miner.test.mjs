// Run after installing the SDK as described in networks/testnet-broker.md.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

for (const [budget, args] of [
  ["1e309", ["list", "model"]],
  ["Infinity", ["admit", "model", "miner", "https://example.org"]],
]) {
  test(`${args[0]} rejects ${budget} before looking up the model`, () => {
    const result = spawnSync(process.execPath, ["static-miner.mjs", ...args], {
      cwd: new URL(".", import.meta.url),
      encoding: "utf8",
      // A bad URL keeps the test offline even if validation regresses.
      env: { ...process.env, FLOP_CATALOG_URL: "invalid", MAX_BUDGET_FLOP: budget, MAX_DURATION_BLOCKS: "3600" },
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /MAX_BUDGET_FLOP/);
  });
}
