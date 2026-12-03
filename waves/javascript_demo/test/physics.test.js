import { test, describe } from "node:test";
import assert from "node:assert/strict";

import { Vector, innerProduct } from "../geometry.js";
import { System } from "../springs.js";

// The approximate eigenvectors hard-coded in main.js for the demo buttons.
const EIGENVECTORS = [
  [29, 50, 58, 50, 29],
  [-50, -50, 0, 50, 50],
  [58, 0, -58, 0, 58],
  [-50, 50, 0, -50, 50],
  [-29, 50, -58, 50, -29]
];

const WIDTH = 1000;
const NUM_BEADS = 5;
const STEPS = 2000;

function interiorYs(system) {
  return system.beads.slice(1, -1).map(b => b.position.y);
}

function makeSystem(displacements) {
  const system = new System(WIDTH, NUM_BEADS);
  displacements.forEach((y, i) => {
    system.beads[i + 1].position.y = y;
  });
  return system;
}

// |cos(angle)| between two vectors in R^n.
function absCosine(a, b) {
  const dot = a.reduce((acc, v, i) => acc + v * b[i], 0);
  return Math.abs(dot) / (Math.hypot(...a) * Math.hypot(...b));
}

// Run the simulation and return the smallest |cosine| between the bead
// displacements and `direction` over all steps (skipping steps where the
// string is momentarily flat, since the angle is meaningless there).
function minAlignmentDuringSimulation(system, direction) {
  let minAlignment = 1;
  for (let t = 0; t < STEPS; t++) {
    system.simulateStep();
    const ys = interiorYs(system);
    if (Math.hypot(...ys) > 1) {
      minAlignment = Math.min(minAlignment, absCosine(ys, direction));
    }
  }
  return minAlignment;
}

describe("Vector", () => {
  test("arithmetic", () => {
    const a = new Vector(1, 2);
    const b = new Vector(3, -4);
    assert.deepEqual([a.add(b).x, a.add(b).y], [4, -2]);
    assert.deepEqual([a.subtract(b).x, a.subtract(b).y], [-2, 6]);
    assert.deepEqual([a.scale(3).x, a.scale(3).y], [3, 6]);
    assert.equal(innerProduct(a, b), -5);
  });

  test("norm and normalization", () => {
    const v = new Vector(3, 4);
    assert.equal(v.norm(), 5);
    const n = v.normalized();
    assert.ok(Math.abs(n.norm() - 1) < 1e-12);
    assert.ok(Math.abs(n.x - 0.6) < 1e-12);
    assert.ok(Math.abs(n.y - 0.8) < 1e-12);
  });

  test("projection", () => {
    const p = new Vector(2, 3).project(new Vector(5, 0));
    assert.ok(Math.abs(p.x - 2) < 1e-12);
    assert.ok(Math.abs(p.y) < 1e-12);
  });

  test("toString rounds to two decimals", () => {
    assert.equal(new Vector(1.23456, -7.891).toString(), "(1.23, -7.89)");
  });
});

describe("System", () => {
  test("starts as an evenly spaced flat string at rest", () => {
    const system = new System(WIDTH, NUM_BEADS);
    assert.equal(system.beads.length, NUM_BEADS + 2);
    system.beads.forEach((bead, i) => {
      assert.equal(bead.position.x, -WIDTH / 2 + 25 + i * 150);
      assert.equal(bead.position.y, 0);
    });
  });

  test("a flat string is in equilibrium", () => {
    const system = new System(WIDTH, NUM_BEADS);
    for (let t = 0; t < 100; t++) {
      system.simulateStep();
    }
    for (const y of interiorYs(system)) {
      assert.ok(Math.abs(y) < 1e-9, `expected y=0, got ${y}`);
    }
  });

  test("endpoints stay fixed", () => {
    const system = makeSystem([0, 50, 0, 0, 0]);
    const [left, right] = [system.beads[0], system.beads[NUM_BEADS + 1]];
    const before = [left.position.x, left.position.y, right.position.x, right.position.y];
    for (let t = 0; t < STEPS; t++) {
      system.simulateStep();
    }
    assert.deepEqual(
      [left.position.x, left.position.y, right.position.x, right.position.y],
      before
    );
  });

  test("oscillation stays bounded and finite", () => {
    const initial = [0, 50, 0, 0, 0];
    const system = makeSystem(initial);
    for (let t = 0; t < STEPS; t++) {
      system.simulateStep();
      for (const bead of system.beads) {
        assert.ok(Number.isFinite(bead.position.x) && Number.isFinite(bead.position.y));
        // Allow some slack for numerical integration error.
        assert.ok(Math.abs(bead.position.y) < 2 * Math.max(...initial));
      }
    }
  });

  EIGENVECTORS.forEach((eigenvector, k) => {
    test(`eigenvector ${k + 1} keeps its shape while oscillating`, () => {
      const system = makeSystem(eigenvector);
      const alignment = minAlignmentDuringSimulation(system, eigenvector);
      assert.ok(alignment > 0.95, `min alignment ${alignment} <= 0.95`);
    });
  });

  test("a non-eigenvector start does not keep its shape", () => {
    const initial = [0, 50, 0, 0, 0];
    const system = makeSystem(initial);
    const alignment = minAlignmentDuringSimulation(system, initial);
    assert.ok(alignment < 0.5, `min alignment ${alignment} >= 0.5`);
  });
});
