import * as T from "three";
const { sin, cos, PI } = Math,
  tau = 2 * PI;

// A separate seed keeps the banks unchanged when the number of leaves changes.
export function riverside({
  scene,
  stage,
  actors,
  group,
  part,
  beam,
  ball,
  black,
  ticks,
  geom,
  color,
}) {
  let state = 39814;
  const random = (a = 0, b = 1) =>
    a +
    (b - a) *
      ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296);
  const clock = { value: 0 };
  ticks.push((t) => (clock.value = t));

  // Draw a spray of overlapping leaves once. Crossed sprays catch the light
  // around a solid shadow-casting core, with the tips moving in the breeze.
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 384;
  const pen = sheet.getContext("2d");
  const tones = [
    "#304435",
    "#425637",
    "#495e3b",
    "#566c42",
    "#657746",
    "#7e8d4e",
    "#99a251",
    "#b4ad5f",
  ];
  for (let j = 0; j < 110; j++) {
    const a = j * 2.39996,
      d = 144 * Math.sqrt(j / 110) * random(0.73, 1.08),
      x = 192 + cos(a) * d,
      y = 202 + sin(a) * d;
    for (let k = 0; k < 39; k++) {
      const ang = random(0, tau),
        rad = random(1, 39);
      let u = x + cos(ang) * rad,
        v = y + sin(ang) * rad;
      pen.fillStyle =
        tones[
          Math.min(
            7,
            Math.max(
              0,
              Math.floor(
                3.85 +
                  (185 - v) * 0.017 +
                  (u - 185) * 0.006 +
                  random(-1.7, 1.3),
              ),
            ),
          )
        ];
      pen.beginPath();
      pen.ellipse(u, v, random(5, 16), random(2.2, 6.2), ang * 0.92, 0, tau);
      pen.fill();
    }
  }
  const map = new T.CanvasTexture(sheet);
  map.colorSpace = T.SRGBColorSpace;
  const leaves = new T.MeshBasicMaterial({
    map,
    alphaTest: 0.37,
    side: T.DoubleSide,
  });
  leaves.onBeforeCompile = (s) => {
    s.uniforms.wind = clock;
    s.vertexShader =
      "uniform float wind;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
    #include <begin_vertex>
    float phase=wind*1.21+instanceMatrix[3].x*.66+instanceMatrix[3].z*.37;
    transformed.x+=.025*sin(phase+position.y*2.)*(position.y+.52);
    transformed.y+=.008*cos(1.61*phase+3.*position.x);`,
      );
  };
  const clusters = new Map(),
    sprig = new T.Object3D();
  function spray(x, y, z, w, h, angle, tilt, tint = 1) {
    const key = Math.floor(x / 32) + "/" + Math.floor(z / 32);
    if (!clusters.has(key)) clusters.set(key, []);
    sprig.position.set(x, y, z);
    sprig.rotation.set(tilt, angle, random(-0.29, 0.29), "YXZ");
    sprig.scale.set(w, h, 1);
    sprig.updateMatrix();
    clusters
      .get(key)
      .push([
        sprig.matrix.clone(),
        new T.Color(tint, tint, tint * random(0.86, 1.21)),
      ]);
  }
  function crown(o) {
    const { x, y, z } = o.position,
      { x: w, y: h, z: d } = o.scale;
    o.scale.multiplyScalar(0.23);
    // Preserve dappled gaps between the lighter outer boughs.
    o.tint.multiplyScalar(0.76);
    const angle = random(0, PI);
    spray(
      x,
      y,
      z,
      Math.max(d, w) * 3.26,
      h * 3.05,
      angle,
      random(-0.68, 0.68),
      random(0.38, 0.99),
    );
    if (random() < 0.76)
      spray(
        x,
        y,
        z,
        d * 3.07,
        h * 3.23,
        angle + PI / 2,
        random(-0.47, 0.58),
        0.71,
      );
  }
  const hill = new T.IcosahedronGeometry(1, 6),
    pos = hill.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    let m =
      1 +
      0.064 * sin(7 * x + 5 * z) * cos(8 * z - 2 * x) +
      0.031 * cos(19 * y + 14 * x + 9 * z);
    pos.setXYZ(i, x * m, y * m, z * m);
  }
  hill.computeVertexNormals();
  const leaf = geom(
    [
      -0.052, 0, 0, 0.052, 0, 0, 0.016, 0.6, 0.082, -0.02, 0.6, 0.082, 0, 1,
      0.27,
    ],
    [0, 1, 2, 0, 2, 3, 3, 2, 4],
  );
  function bankPlants(x, z) {
    const h = random(0.48, 1.44);
    for (let i = 0; i < 21; i++) {
      const a = random(0, tau),
        d = random(0.07, 1.14),
        t = h * random(0.38, 1.32);
      const m = part(
        stage,
        leaf,
        color(i % 5 === 1 ? 0x99954b : 0x526035, random(0.55, 1.3)),
        x + d * cos(a),
        0.88,
        z + d * sin(a),
        t,
        t,
        t,
      );
      m.rotation.set(random(-0.14, 0.78), a, random(-0.54, 0.54), "YXZ");
    }
    for (let j = 0; j < 2; j++)
      spray(x, 0.98, z, 2.8, 1.79, j * 1.54, -0.3, 0.78);
  }
  function ivy(p, x, y, z, length) {
    for (let i = 0; i < 4; i++) {
      const h = length * random(0.4, 1);
      for (let j = 0; j < 15; j++) {
        const b = p.localToWorld(
          new T.Vector3(
            x + 0.28 * (i - 2) + 0.11 * sin(i + j * 0.67) + 0.053 * cos(j * 7),
            y - (j * h) / 15,
            z + random(0.06, 0.1),
          ),
        );
        spray(
          b.x,
          b.y,
          b.z,
          (18 - j) * random(0.018, 0.04),
          random(0.22, 0.38),
          p.getWorldQuaternion(new T.Quaternion()).y * 2,
          -0.07,
          random(0.31, 0.61),
        );
      }
    }
  }
  function finish() {
    const plane = new T.PlaneGeometry(1, 1);
    for (let cells of clusters.values()) {
      const g = new T.InstancedMesh(plane, leaves, cells.length);
      cells.forEach(([m, c], i) => {
        g.setMatrixAt(i, m);
        g.setColorAt(i, c);
      });
      scene.add(g);
    }
    clusters.clear();
  }
  // Small swifts bank and glide in loose groups over the channel.
  const wing = geom(
    [
      0.063, 0, 0.013, -0.092, 0, 0, 0.004, 0.014, 0.17, -0.083, 0.008, 0.182,
      -0.164, -0.018, 0.347,
    ],
    [0, 1, 2, 2, 1, 3, 2, 3, 4],
  );
  for (let i = 0; i < 13; i++) {
    const g = group(actors),
      wings = [];
    const n = i % 3;
    ball(g, 0, 0, 0, 0.136, 0.031, 0.04, 0x2b2b23);
    for (let side of [-1, 1]) {
      const w = group(g);
      const feather = part(w, wing, 0x292725, 0, 0, 0);
      if (side < 0) feather.rotation.x = PI;
      wings.push(w);
      beam(g, [-0.08, 0, 0], [-0.195, 0, 0.049 * side], 0.011, black);
    }
    const phase = i * 2.83;
    ticks.push((t) => {
      const a = t * (0.244 + i * 0.004) + phase,
        r = 14 + 2.6 * (i % 4),
        flap = t * 17 + phase;
      const x = [-68, 91, 153][n],
        z = [-19, 1, -1][n];
      g.position.set(
        x + r * 1.3 * cos(a),
        10.7 + 1.7 * sin(2 * a) + 0.4 * i,
        z + r * sin(a),
      );
      g.rotation.set(
        0.34 + 0.22 * cos(a * 2),
        -Math.atan2(cos(a), -1.3 * sin(a)),
        0.12 * sin(2 * a),
        "YXZ",
      );
      wings[0].rotation.x =
        0.16 +
        (0.06 +
          0.78 * T.MathUtils.smoothstep(sin(0.94 * t + phase), -0.24, 0.24)) *
          sin(flap);
      wings[1].rotation.x = -wings[0].rotation.x;
    });
  }
  return { finish, crown, hill, bankPlants, ivy };
}
