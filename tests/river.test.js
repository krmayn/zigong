import test from "node:test";
import assert from "node:assert/strict";
import { docks, freightRoute, porter, crossing } from "../src/river/traffic.js";

const boat = freightRoute();

test("Porters return on foot and pour only into a moored boat", () => {
  for (const [station, dock] of docks.entries()) {
    for (let i = 0; i < 4; i++) {
      let last = porter(0, i, station),
        emptied = 0;
      for (let frame = 1; frame <= 36 * 30; frame++) {
        const t = frame / 30,
          p = porter(t, i, station);
        assert(Math.hypot(last.x - p.x, last.z - p.z) < 0.04);
        if (p.tip > 0) {
          const vessel = boat(t, station === 0 ? 0 : 6);
          assert.equal(p.x, dock.x);
          assert.equal(vessel.x, dock.x);
          assert.equal(vessel.speed, 0);
          assert(Math.abs(vessel.z - dock.z) < 1.26);
        }
        if (p.loaded === 0 && last.loaded > 0) emptied++;
        last = p;
      }
      assert.equal(emptied, 1);
      assert.deepEqual(last, porter(0, i, station));
    }
  }
});

test("Freight boats take turns, keep their cargo between stops and cast off loaded", () => {
  for (let t = 0; t < 360; t++) {
    const fleet = Array.from({ length: 10 }, (_, n) => boat(t, n));
    for (const dock of docks) {
      const moored = fleet.filter((v) => v.x === dock.x && v.speed === 0);
      assert.equal(moored.length, t % 36 <= 21 ? 1 : 0);
    }
  }
  for (const [t, load] of [
    [0, 0],
    [21, 0.5],
    [144, 0.5],
    [165, 1],
    [250, 1],
  ])
    assert.equal(boat(t, 0).load, load);
  let prev = boat(-102, 0);
  for (let i = -1019; i < 2580; i++) {
    const v = boat(i / 10, 0);
    assert(v.load >= prev.load);
    assert(Math.hypot(prev.x - v.x, prev.z - v.z) < 0.35);
    assert(Math.abs(prev.yaw - v.yaw) < 0.24);
    prev = v;
  }
});

test("Bow and stern clear both quays and the landing steps", () => {
  for (let i = -1020; i < 2580; i++) {
    const { x, z, yaw } = boat(i / 10, 0);
    for (let j = -8; j <= 8; j++) {
      for (const side of [-1, 1]) {
        const along = 0.44 * j,
          across = 0.9 * side * (1 - 0.7 * (j / 8) ** 2);
        const X = x + along * Math.cos(yaw) + across * Math.sin(yaw);
        const Z = z - along * Math.sin(yaw) + across * Math.cos(yaw);
        if (X > -56.5 && X < -29.5)
          assert(Z < (Math.abs(X + 40) < 3 ? 16.88 : 21.05));
        if (X > 157 && X < 191)
          assert(Z > (Math.abs(X - 174) < 3 ? -8.18 : -12.35));
      }
    }
  }
});

test("Bridge porters stay on the deck through both turns without resetting", () => {
  for (let i = 0; i < 7; i++) {
    let previous = crossing(0, i);
    for (let f = 1; f <= 3600; f++) {
      const now = crossing(f / 30, i);
      assert(Math.abs(now.x) <= 1.19 && Math.abs(now.z) < 24.1);
      assert(
        Math.abs(Math.hypot(now.x - previous.x, now.z - previous.z) - 0.035) <
          0.00001,
      );
      assert(now.stride > previous.stride);
      previous = now;
    }
  }
});
