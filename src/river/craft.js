import * as T from "three";
const { PI, cos, sin, abs, pow } = Math;

// Details share the world's primitive batches. All dimensions are local to
// the timber frames, boat hulls or bodies, so fittings move with their parent.
export function craft({
  part,
  beam,
  box,
  ball,
  geom,
  pipe,
  wood,
  black,
  red,
  reed,
  gray,
  stone,
  color,
}) {
  const jade = 0x2a625b,
    patina = 0x518578,
    brass = 0xcb9241;
  const ring = new T.TorusGeometry(1, 0.087, 5, 20);
  function hoop(g, x, y, z, r, c) {
    const o = part(g, ring, c, x, y, z, r, r, r);
    o.rotation.x = PI / 2;
    return o;
  }
  function gallery(g, w, d, h, main) {
    const z = d * 0.5,
      step = w / 8;
    for (let k = 0; k < 8; k++) {
      const x = step * (k - 3.5);
      // Framed transoms and diagonal lattice, recessed behind the columns.
      for (let y of [1.31, h - 0.86, h - 0.65])
        box(g, x, y, z - 0.35, step, 0.088, 0.1, y > h - 1 ? jade : red);
      for (let j = 0; j < 3; j++) {
        const xx = x + (step * (j - 1)) / 3;
        if (h > 3) {
          for (const sign of [-1, 1]) {
            box(g, xx, 0.703, z + 0.008, 0.046, 0.762, 0.046, red).rotation.z =
              0.48 * sign;
            beam(
              g,
              [xx - step / 6, h - 1.04 + 0.17 * sign, z - 0.36],
              [xx + step / 6, h - 1.04 - 0.17 * sign, z - 0.36],
              0.024,
              brass,
              true,
            );
          }
        }
      }
      if (main) {
        box(
          g,
          x,
          2.06,
          z - 0.97,
          step - 0.08,
          1.77,
          0.08,
          k % 3 === 0 ? 0xb58652 : 0x7f4c36,
        );
        for (let j = -2; j <= 2; j++)
          box(g, x + j * 0.3, 2.1, z - 0.897, 0.054, 1.78, 0.076, wood);
        for (let j = -3; j <= 3; j++)
          box(g, x, 2.1 + j * 0.257, z - 0.86, step, 0.04, 0.041, wood);
      }
    }
    for (let k = 0; k <= 8; k++) {
      const x = step * (k - 4);
      for (let y of [0.19, 0.41, h - 0.94, h - 0.87])
        box(g, x, y, z, 0.276, 0.053, 0.29, brass);
      box(g, x, 0.18, z, 0.39, 0.36, 0.39, 0x737069);
      for (let j = 0; j < 3; j++) {
        const y = h - 0.85 + j * 0.248;
        box(
          g,
          x,
          y,
          z + 0.26,
          0.36 + j * 0.206,
          0.124,
          0.8 + j * 0.22,
          j === 1 ? patina : jade,
        );
        box(
          g,
          x,
          y - 0.045,
          z + 0.693 + j * 0.108,
          0.239 + j * 0.17,
          0.044,
          0.055,
          brass,
        );
      }
      for (const side of [-1, 1]) {
        if (k + side < 0 || k + side > 8) continue;
        const b = beam(
          g,
          [x, h - 1.03, z + 0.07],
          [x + step * 0.47 * side, h - 0.32, z + 0.07],
          0.091,
          red,
          true,
        );
        b.scale.z = 0.11;
        ball(
          g,
          x + step * 0.22 * side,
          h - 0.71,
          z + 0.14,
          0.083,
          0.081,
          0.044,
          brass,
        );
      }
    }
    // Smaller bells and carved fascia at the upturned corners.
    for (let side of [-1, 1]) {
      const x = (w / 2 + 1.16) * side,
        y = h + 0.88,
        tip = z + 1.16;
      beam(g, [x, y, tip], [x, y - 0.47, tip], 0.012, black);
      part(g, pipe, brass, x, y - 0.5, tip, 0.091, 0.136, 0.091);
      hoop(g, x, y - 0.56, tip, 0.115, brass);
      ball(g, x, y - 0.63, tip, 0.039, 0.055, 0.039, wood);
      beam(g, [x, y - 0.64, tip], [x - 0.07, y - 0.9, tip], 0.022, red);
    }
    for (const y of [h - 0.124, h - 0.014])
      box(
        g,
        0,
        y,
        z + 0.91,
        w + 0.86,
        0.088,
        0.144,
        y === h - 0.124 ? jade : brass,
      );
  }
  function templeTrim(g) {
    // Low overhang below the theatre and a shallow second row of columns.
    for (let i = -24; i <= 24; i++) {
      let x = i * 0.286,
        y = 8.5 + 0.22 * pow(abs(i / 24), 5);
      box(g, x, y, 2.25, 0.286, 0.089, 1.54, gray).rotation.x = 0.22;
      beam(g, [x, y + 0.19, 1.5], [x, y - 0.12, 3.01], 0.046, 0x695f54);
      box(g, x, y - 0.208, 2.81, 0.11, 0.106, 0.46, red).rotation.x = 0.22;
    }
    for (let i = -3; i <= 3; i++) {
      const x = i * 2.11;
      box(g, x, 7.49, 2.67, 0.144, 1.66, 0.142, wood);
      box(g, x, 8.19, 2.67, 0.54, 0.106, 0.25, brass);
    }
    for (let i = -14; i <= 14; i++) {
      for (let j of [-1, 1])
        box(g, i + 0.235 * j, 6.99, 3.62, 0.049, 0.61, 0.078, stone);
      box(g, i, 6.83, 3.6, 0.96, 0.116, 0.128, stone);
      if (abs(i) % 4 === 2) {
        box(g, i, 5.98, 3.78, 0.362, 0.21, 0.65, 0x817364);
        box(g, i, 5.951, 4.109, 0.194, 0.086, 0.024, black);
      }
    }
    for (let side of [-1, 1]) {
      box(g, side * 15, 7.35, -4.6, 0.158, 0.134, 16.58, stone);
      for (let j = 0; j < 25; j++)
        box(g, side * 15, 6.96, 3.4 - j * 0.65, 0.128, 0.78, 0.125, stone);
      for (let i = 0; i < 15; i++) {
        const w = i % 2 ? 0.74 : 0.55;
        box(
          g,
          side * (15.14 - w / 2),
          i * 0.46 + 0.18,
          3.39,
          w,
          0.437,
          0.502,
          i % 2 ? 0xb29d85 : 0x99826a,
        );
      }
    }
  }
  function span(b, z, h) {
    // Masonry courses on the spandrels, with individual projecting keystones.
    for (const s of [-1, 1]) {
      const ox = 2.64 * s;
      for (let j = 0; j < 13; j++) {
        for (let k = -3; k <= 3; k++) {
          const u = 0.88 * k + (j % 2 ? 0.16 : -0.16),
            y = 0.59 + j * 0.445;
          if (
            y >
            h -
              3.34 +
              Math.sqrt(Math.max(0, 3.18 ** 2 - (abs(u) - 0.33) ** 2)) +
              0.22
          )
            box(
              b,
              ox,
              y,
              z + u,
              0.11,
              0.425,
              0.86,
              color(0xac947a, 0.73 + 0.12 * sin(j + 4 * k)),
            );
        }
      }
      for (let j = 0; j < 8; j++) {
        const v = z - 3.17;
        box(
          b,
          ox,
          j * 0.55 + 0.21,
          v,
          0.56,
          0.517,
          0.641,
          j % 2 ? 0x78644e : 0x92775c,
        );
      }
      box(b, s * 2.68, h - 0.29, z, 0.46, 0.576, 0.376, 0xd8b587);
      ball(b, s * 2.94, h - 0.268, z, 0.075, 0.154, 0.132, 0xab8050);
      for (let k = 0; k < 6; k++) {
        const v = z - 3.17 + ((k + 0.5) * 6.35) / 6;
        box(b, s * 2.6, 6.64, v, 0.174, 0.16, 0.92, 0xb19773);
        for (let side of [-1, 1])
          box(
            b,
            s * 2.6,
            6.85,
            v + side * 0.192,
            0.112,
            0.573,
            0.085,
            0xac8966,
          ).rotation.x = side * 0.56;
      }
    }
  }
  function boat(g, canopy, visitor = false) {
    // Continuous bent strakes on either side. A single reusable hull mesh
    // keeps the bows fair between station points.
    for (const [geo, tint] of skins) part(g, geo, tint, 0, 0, 0);
    for (const s of [-1, 1]) {
      box(g, 3.44 * s, 0.786, 0, 0.116, 0.37, 0.594, 0x813e24);
      box(g, 3.44 * s, 0.973, 0, 0.124, 0.038, 0.603, brass);
      for (let j of [-1, 1])
        ball(g, 3.51 * s, 0.867, j * 0.158, 0.023, 0.041, 0.041, brass);
    }
    if (canopy) {
      beam(g, [2.45, 0.56, -0.22], [2.13, 4.39, -0.22], 0.04, reed);
      beam(g, [2.13, 4.39, -0.22], [-1.61, 1.27, -0.48], 0.013, 0xae8756);
      for (let x of [-1.8, 1.5]) {
        box(g, x, 0.561, 0, 0.161, 0.104, 1.69, 0x804621);
        for (let s of [-1, 1])
          beam(g, [x, 0.56, 0.77 * s], [x, 1.2, 0.73 * s], 0.028, reed);
      }
    }
    if (visitor || canopy) {
      for (let j = 0; j < 5; j++) {
        const o = hoop(
          g,
          2.44,
          0.7 + j * 0.028,
          0.018,
          0.208 + 0.019 * cos(j * 1.34),
          j % 2 ? 0xab7d4b : 0xc49756,
        );
        o.rotation.z = 0.16;
      }
      beam(g, [2.21, 0.688, 0.066], [1.52, 0.614, 0.53], 0.017, reed);
      for (let j of [-1, 1]) {
        beam(
          g,
          [2.93, 0.741, j * 0.225],
          [2.93, 0.964, j * 0.225],
          0.051,
          wood,
        );
        beam(
          g,
          [2.93, 0.939, j * 0.121],
          [2.93, 0.939, j * 0.334],
          0.044,
          black,
        );
      }
    }
  }
  const skins = [];
  for (let j = 0; j < 5; j++) {
    const v = [],
      idx = [];
    for (const side of [-1, 1]) {
      for (let i = -20; i <= 20; i++) {
        const u = i / 20,
          x = u * 3.52,
          sheer = 0.306 * pow(u, 4);
        const width = 0.914 - 0.601 * u * u;
        const a = v.length / 3;
        for (let k of [0, 1]) {
          const y = (j + k) * 0.13 - 0.015;
          v.push(x, y + sheer, side * (width * (0.99 + 0.066 * y) - 0.015));
        }
        if (i > -20) idx.push(a - 2, a, a + 1, a - 2, a + 1, a - 1);
      }
    }
    skins.push([
      geom(v, idx),
      [0x372c22, 0x573527, 0x784c32, 0x884226, 0x40251a][j],
    ]);
  }
  function costume(spine, head, index, wearsHat) {
    const sash = index % 2 === 0 ? 0x936031 : 0x593626;
    for (let j of [-1, 1]) {
      beam(
        spine,
        [0.076, 0.61, 0.105 * j],
        [0.142, 0.46, 0.012],
        0.012,
        0x463528,
        true,
      );
      beam(
        spine,
        [0.078, 0.554, 0.16 * j],
        [0.134, 0.484, 0.073 * j],
        0.013,
        sash,
        true,
      );
      beam(
        head,
        [0.096, 0.037, 0.026 * j],
        [0.078, 0.032, 0.065 * j],
        0.006,
        0x412622,
      );
      ball(head, 0.075, 0.006, 0.048 * j, 0.017, 0.014, 0.019, 0x894224);
    }
    beam(head, [0.11, -0.051, -0.024], [0.11, -0.051, 0.024], 0.005, 0x713928);
    for (let j = 0; j < 4; j++) {
      const y = 0.448 - j * 0.071,
        x = 0.144 - j * 0.004;
      beam(spine, [x, y, -0.036], [x, y, 0.039], 0.005, sash);
      ball(spine, x + 0.006, y, 0.023, 0.009, 0.009, 0.009, 0x41271b);
    }
    beam(spine, [0.142, 0.46, 0.012], [0.127, 0.17, 0.012], 0.006, black);
    box(spine, 0.086, 0.124, 0.132, 0.05, 0.13, 0.049, sash).rotation.z = 0.23;
    if (wearsHat) {
      for (let j = 1; j < 5; j++)
        hoop(head, 0, 0.079 + j * 0.028, 0, 0.306 - j * 0.056, 0x966937);
    } else {
      box(head, -0.124, 0.004, 0.073, 0.023, 0.14, 0.064, 0xcab38b).rotation.z =
        -0.2;
    }
  }
  return { boat, costume, span, gallery, templeTrim };
}
