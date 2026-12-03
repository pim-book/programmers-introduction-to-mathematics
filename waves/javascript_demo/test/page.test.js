// Smoke test for the built demo: loads index.html (which loads
// build/main.bundle.js) in jsdom and drives it like a user would.
// Run `yarn build` first so the bundle reflects the current sources.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { JSDOM, VirtualConsole } from "jsdom";

const indexPath = fileURLToPath(new URL("../index.html", import.meta.url));
const bundlePath = fileURLToPath(new URL("../build/main.bundle.js", import.meta.url));

// The demo's coordinate system puts y=0 at this SVG row.
const ORIGIN_Y = 300;
// The simulation advances every 25ms; wait long enough for many steps.
const SETTLE_MS = 500;

let dom;
const pageErrors = [];

function beadYs(window) {
  return [...window.document.querySelectorAll("circle")].map(
    c => ORIGIN_Y - Number(c.getAttribute("cy"))
  );
}

function absCosine(a, b) {
  const dot = a.reduce((acc, v, i) => acc + v * b[i], 0);
  return Math.abs(dot) / (Math.hypot(...a) * Math.hypot(...b));
}

before(async () => {
  assert.ok(existsSync(bundlePath), "build/main.bundle.js is missing; run `yarn build`");

  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", err => pageErrors.push(err));
  virtualConsole.on("error", (...args) => pageErrors.push(args.join(" ")));

  dom = await JSDOM.fromFile(indexPath, {
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    virtualConsole
  });
  await new Promise(resolve => dom.window.addEventListener("load", resolve));
});

after(() => {
  // Stops the simulation's setInterval so the test process can exit.
  dom?.window.close();
});

test("renders the string, beads, and force arrows without errors", () => {
  const { document } = dom.window;
  assert.deepEqual(pageErrors, []);
  assert.equal(document.querySelectorAll("svg").length, 1);
  assert.equal(document.querySelectorAll("circle").length, 7, "beads");
  assert.equal(document.querySelectorAll("path").length, 7, "arrowheads");
  // 6 string segments + 7 force vectors
  assert.equal(document.querySelectorAll("line").length, 13, "lines");
  assert.ok(!document.body.innerHTML.includes("NaN"), "NaN in rendered SVG");
});

test("the simulation animates", async () => {
  const first = beadYs(dom.window);
  await sleep(SETTLE_MS);
  const second = beadYs(dom.window);
  assert.notDeepEqual(first, second);
  // The endpoints never move.
  assert.equal(second[0], 0);
  assert.equal(second[6], 0);
});

test("eigenvector buttons set the inputs and excite that mode", async () => {
  const { document } = dom.window;
  const eig2 = [-50, -50, 0, 50, 50];

  document.getElementById("eig2").click();
  const inputs = [...document.querySelectorAll("input")].map(i => Number(i.value));
  assert.deepEqual(inputs, eig2);

  await sleep(SETTLE_MS);
  const interior = beadYs(dom.window).slice(1, -1);
  assert.ok(absCosine(interior, eig2) > 0.95, `beads ${interior} not in mode ${eig2}`);
  assert.deepEqual(pageErrors, []);
});

test("reset button uses the typed-in displacements", async () => {
  const { document } = dom.window;
  const custom = [10, 20, 30, 40, 50];
  [...document.querySelectorAll("input")].forEach((input, i) => {
    input.value = String(custom[i]);
  });
  document.getElementById("reset_positions").click();
  // The SVG redraws on the next 25ms tick; shortly after it, the beads have
  // started from rest and so should still be near the requested positions.
  await sleep(40);
  const interior = beadYs(dom.window).slice(1, -1);
  interior.forEach((y, i) => {
    assert.ok(Math.abs(y - custom[i]) < 5, `bead ${i + 1}: ${y} vs ${custom[i]}`);
  });
  assert.deepEqual(pageErrors, []);
});
