import * as T from "three";
import { Water } from "three/addons/objects/Water.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Local dimensions in metres. YC-s18 gives the spacing of the pans and poles.
// The salt room, winch and balance are interpretive adjoining bays.
export function boilingHouse({
  scene,
  shed,
  actors,
  group,
  box,
  part,
  beam,
  ball,
  pipe,
  rock,
  geom,
  wood,
  reed,
  black,
  color,
  water,
  normals,
  mist,
  chalk,
  mobile,
  ticks,
  darkPatch,
}) {
  const { PI, sin, cos, pow } = Math,
    tau = 2 * PI;
  const ox = 174,
    oy = 1.54,
    oz = -24.1;
  let seed = 411;
  const r = (a = 0, b = 1) =>
    a +
    (b - a) *
      ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const twine = 0xb68c53,
    iron = 0x37312a,
    rattan = 0xb37d43;
  const clock = { value: 0 },
    details = new T.Group();
  scene.add(details);
  details.position.set(ox, oy, oz);
  const pans = [],
    surfaces = [],
    obstacles = [],
    wakes = [new T.Vector2(), new T.Vector2()];
  const visible = (g, x, y, z, m) => {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    details.add(o);
    return o;
  };
  const patch = (x, z, w, d) => darkPatch(details, x, 0.013, z, w, d);
  const pole = (g, x, y, z, h, rad, c) =>
    part(g, pipe, c, x, y, z, rad, h, rad);
  const hoopCache = new Map();
  function hoop(g, x, y, z, rad, w, c) {
    const key = Math.round((w / rad) * 1000);
    if (!hoopCache.has(key))
      hoopCache.set(key, new T.TorusGeometry(1, w / rad, 5, 36));
    const o = part(g, hoopCache.get(key), c, x, y, z, rad, rad, rad);
    o.rotation.x = PI / 2;
    return o;
  }
  // Vertically ribbed surfaces for wrapped salt packages, kiln plaster and wicker.
  function turn(profile, k = 48, wear = 0.008, fold = 0) {
    let v = [],
      f = [];
    for (let j = 0; j < profile.length; j++) {
      let [rad, y] = profile[j];
      for (let i = 0; i < k; i++) {
        let a = (tau * i) / k,
          d =
            rad *
            (1 +
              wear *
                (sin(7 * a + 0.43 * y) +
                  0.63 * cos(19 * a - 3 * y) +
                  r(-0.43, 0.43)) +
              fold * sin(a * 17 + 2 * y));
        v.push(d * sin(a), y + wear * r(-0.61, 0.61), d * cos(a));
        if (j) {
          let b = (j - 1) * k + i,
            c = (j - 1) * k + ((i + 1) % k);
          f.push(b, c, b + k, c, c + k, b + k);
        }
      }
    }
    return geom(v, f);
  }
  const bowl = turn(
    [
      [1.49, 0.008],
      [1.47, 0.085],
      [1.45, 0.21],
      [1.394, 0.38],
      [1.371, 0.66],
      [1.303, 0.94],
      [1.27, 1.042],
      [1.222, 1.057],
      [1.172, 1.04],
      [1.15, 0.92],
      [1.11, 0.71],
      [0, 0.61],
    ],
    96,
    0.012,
  );
  const panRim = turn(
    [
      [1.14, 0.881],
      [1.187, 1.019],
      [1.236, 1.044],
      [1.227, 1.076],
      [1.182, 1.064],
      [1.143, 0.993],
      [1.13, 0.82],
    ],
    96,
    0.003,
  );
  const door = new T.PlaneGeometry(0.52, 0.285);
  const coals = new T.ShaderMaterial({
    uniforms: { t: clock, grain: { value: chalk } },
    vertexShader: `varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D grain; uniform float t; varying vec2 st;
   void main(){vec2 p=st;float h=texture2D(grain,vec2(p.x*.058,p.y*.021-t*.076)).r;
   float q=texture2D(grain,vec2(p.x*.183,p.y*.11-t*.13)).r;
   float f=clamp(sin(3.14*p.x)*(.67+.65*h+.25*q)-p.y,0.,1.);
   float heat=(.5+.5*q)*pow(f,.74);
   vec3 c=vec3(.13,.022,.003)+vec3(2.96,.51,.039)*heat*heat+vec3(.054,.114,.29)*smoothstep(.58,1.,p.y)*h;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   }`,
  });
  function kiln(x, z, id) {
    const g = group(shed, x, 0, z);
    const off = x < 0 ? 0.57 : -0.61;
    part(g, bowl, 0xc0ad94, 0, 0, 0);
    part(g, panRim, 0x282728, 0, 0, 0);
    // Chalky salt deposits over broken plaster, thickest at the lip.
    for (let j = 0; j < 305; j++) {
      const a = r(0, tau),
        w = r(0.012, 0.071),
        y = r() > 0.45 ? r(0.99, 1.057) : 1 - pow(r(), 2.8) * 0.67;
      const d = y > 1 ? r(1.21, 1.29) : 1.286 + (1 - y) * 0.161;
      part(
        g,
        rock,
        color(0xe8dec2, r(0.7, 1.08)),
        d * sin(a),
        y,
        d * cos(a),
        w,
        r(0.45, 1.19) * w,
        w * 0.72,
      ).rotation.y = a;
    }
    for (let i = 0; i < 97; i++) {
      const a = r(0, tau),
        d = r(1.41, 1.82);
      part(
        g,
        rock,
        0xe7d8b9,
        d * sin(a),
        0.009,
        d * cos(a),
        0.026 * r(0.18, 1),
        r(0.004, 0.017),
        r(0.006, 0.036),
      );
    }
    const gate = group(g);
    gate.rotation.y = off;
    box(gate, 0, 0.32, 1.435, 0.658, 0.423, 0.128, 0x301e14);
    for (let k of [-1, 1]) {
      box(gate, k * 0.3, 0.32, 1.513, 0.08, 0.37, 0.055, 0x453127);
      box(gate, 0, 0.32 + 0.177 * k, 1.52, 0.7, 0.064, 0.074, 0x372a27);
      for (let j of [-1, 1])
        ball(
          gate,
          k * 0.298,
          0.32 + j * 0.177,
          1.566,
          0.018,
          0.018,
          0.015,
          iron,
        );
    }
    visible(
      door,
      x + 1.516 * sin(off),
      0.32,
      z + 1.516 * cos(off),
      coals,
    ).rotation.y = off;
    beam(gate, [0.24, 0.17, 1.5], [0.24, 0.11, 1.73], 0.038, iron);
    beam(gate, [0.24, 0.11, 1.73], [0.88, 0.11, 1.73], 0.037, iron);
    for (let a of [0.34, 0.79])
      beam(gate, [a, 0.11, 1.73], [a + 0.052, 0.11, 1.73], 0.054, 0x996435);
    const loc = new T.Vector3(x + 1.68 * sin(off), 0.32, z + 1.68 * cos(off));
    const flame = new T.Sprite(
      new T.SpriteMaterial({
        map: mist,
        transparent: true,
        opacity: 0.41,
        depthWrite: false,
        blending: T.AdditiveBlending,
        color: 0xff721d,
      }),
    );
    flame.position.copy(loc);
    flame.scale.set(1.56, 0.94, 1);
    details.add(flame);
    if (id < 2) {
      const light = new T.PointLight(0xff7523, 2, 2.52, 1.8);
      light.position.copy(loc);
      details.add(light);
      ticks.push((t) => {
        light.intensity = 1.83 + 0.15 * sin(16 * t + id) + 0.22 * sin(8 * t);
        flame.material.opacity = 0.39 + 0.044 * cos(22 * t);
      });
    }
    patch(x, z, 4.97, 4.97);
    pans.push([x + ox, z + oz]);
    const circle = new T.CircleGeometry(1.17, 76);
    circle.translate(x, -z, 0);
    surfaces.push(circle);
    // A half-lid made from individual split bamboo slats and two cross battens.
    const cover = group(g, 0, 1.106, 0);
    cover.rotation.y = id === 0 ? 0.29 : id * 0.92;
    const count = id === 0 ? 6 : id === 2 ? 17 : 10;
    for (let i = 0; i < count; i++) {
      let q = -1.155 + i * 0.09,
        span = sqrtSafe(1.255 * 1.255 - q * q);
      box(
        cover,
        0,
        0.009 * sin(i),
        q,
        2 * span,
        0.04,
        0.084,
        color(0xbd8954, r(0.72, 1.21)),
      );
    }
    for (let k of [-1, 1])
      box(
        cover,
        0.39 * k,
        0.043,
        -1.174 + count * 0.045,
        0.073,
        0.04,
        0.09 * count,
        wood,
      );
  }
  function sqrtSafe(x) {
    return Math.sqrt(Math.max(x, 0.01));
  }
  kiln(-5.3, 0.1, 0);
  kiln(5.3, -3.55, 1);
  kiln(-5.3, -3.55, 2);
  kiln(-1.86, -3.55, 3);

  // One reflected camera serves all four pans. Never recurse into the river pass.
  const brine = new Water(mergeGeometries(surfaces), {
    textureWidth: mobile ? 384 : 768,
    textureHeight: mobile ? 256 : 512,
    waterNormals: normals,
    sunDirection: new T.Vector3(-0.8, 0.5, -0.2).normalize(),
    sunColor: 0xffdaa0,
    waterColor: 0x44665b,
    distortionScale: 0.35,
  });
  brine.rotation.x = -PI / 2;
  brine.position.y = 1.013;
  details.add(brine);
  brine.material.uniforms.size.value = 13;
  const wakeUniforms = brine.material.uniforms;
  wakeUniforms.tip1 = { value: wakes[0] };
  wakeUniforms.tip2 = { value: wakes[1] };
  brine.material.fragmentShader =
    "uniform vec2 tip1,tip2;\n" +
    brine.material.fragmentShader
      .replace(
        "vec3 diffuseLight =",
        `
    vec2 tip=worldPosition.x>174.?tip2:tip1;
    vec2 d=worldPosition.xz-tip;float L=length(d);
    vec2 eddy=d/(.012+L)*.17*cos(35.*L-9.*time)*exp(-2.9*L);
    surfaceNormal=normalize(surfaceNormal+vec3(eddy.x,0.,eddy.y));
    vec3 diffuseLight =`,
      )
      .replace("0.02 + 0.98", "0.31 + 0.69")
      .replace(
        "vec3 outgoingLight = albedo;",
        `vec3 outgoingLight=albedo*1.16+vec3(.044,.051,.042);
  float foam=texture2D(normalSampler,worldPosition.xz*.431+time*.061).r;
  vec2 wp=worldPosition.xz-vec2(174.,-24.1);
  float edge=min(min(distance(wp,vec2(-5.3,.1)),distance(wp,vec2(-5.3,-3.55))),
                 min(distance(wp,vec2(-1.86,-3.55)),distance(wp,vec2(5.3,-3.55))));
  float froth=texture2D(normalSampler,worldPosition.zx*.73-time*.013).g;
  float crust=smoothstep(.88,1.18,edge+.47*(foam-.5)+.34*(froth-.5));
  outgoingLight=mix(outgoingLight,vec3(.78,.701,.526)*(.38+froth),.85*crust);
  outgoingLight+=vec3(.52,.47,.42)*smoothstep(.57,.69,foam)*exp(-L*4.);`,
      );
  for (let [a, b] of [
    [brine, water],
    [water, brine],
  ]) {
    const render = a.onBeforeRender;
    a.onBeforeRender = (...args) => {
      let prior = b.visible;
      b.visible = false;
      try {
        render(...args);
      } finally {
        b.visible = prior;
      }
    };
  }
  function contact(index, x, z) {
    wakes[index].set(x, z);
  }
  // Rising steam grows and curls in the moving air. Individual bubbles collapse at the surface.
  const beads = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 4),
    new T.MeshBasicMaterial({
      color: 0xe0d5b1,
      transparent: true,
      opacity: 0.64,
      depthWrite: false,
    }),
    pans.length * 64,
  );
  const placements = [],
    tmp = new T.Object3D();
  for (const [cx, cz] of pans) {
    let x = cx - ox,
      z = cz - oz;
    for (let i = 0; i < 64; i++) {
      let theta = r(0, tau),
        D = r() > 0.45 ? r(0.95, 1.143) : r(0.14, 1.136);
      placements.push([
        x + D * sin(theta),
        z + D * cos(theta),
        r(),
        r(0.42, 1.45),
        r(0.004, 0.026),
      ]);
    }
    for (let i = 0; i < 16; i++) {
      const s = new T.Sprite(
        new T.SpriteMaterial({
          map: mist,
          color: 0xfff3d6,
          transparent: true,
          depthWrite: false,
        }),
      );
      details.add(s);
      let a = r(),
        x0 = x + r(-0.83, 0.83),
        z0 = z + r(-0.61, 0.61),
        rate = r(0.21, 0.41);
      ticks.push((t) => {
        if (!details.visible) return;
        let u = (rate * t + a) % 1;
        s.position.set(
          x0 + 0.57 * u * sin(t * 0.88 + i) + 0.33 * u,
          1.027 + u * 2.48,
          z0 + 0.25 * cos(t * 0.87 + i),
        );
        s.scale.set(0.73 + 1.47 * u, 0.83 + 1.38 * u, 1);
        s.material.opacity = 0.36 * sin(pow(u, 0.66) * PI) * pow(1 - u, 0.95);
      });
    }
  }
  details.add(beads);
  ticks.push((t) => {
    if (!details.visible) return;
    clock.value = t;
    brine.material.uniforms.time.value = t * 1.3;
    placements.forEach(([x, z, ph, rate, R], i) => {
      const u = (ph + rate * t) % 1,
        v = R * pow(u, 0.77);
      tmp.position.set(x + 0.016 * u, 1.013, z);
      tmp.scale.set(v, 0.65 * v, v);
      tmp.updateMatrix();
      beads.setMatrixAt(i, tmp.matrix);
    });
    beads.instanceMatrix.needsUpdate = true;
  });

  // Mortised frames, stone shoes, louvered windows and the roof seen from below.
  const timber = 0x503626,
    board = 0x795438,
    slate = 0x51493d;
  for (let side of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      let z = (0.35 + i * 0.58) * side;
      const y = 4.14 + 2.64 * pow(1 - Math.abs(z) / 7.5, 1.62);
      box(
        shed,
        0,
        y,
        z,
        22,
        0.099,
        0.64,
        color(timber, r(0.68, 1.03)),
      ).rotation.x = side * Math.atan(0.58 * pow(1 - Math.abs(z) / 7.5, 0.62));
      if (i % 3 === 0)
        beam(shed, [-11, y - 0.16, z], [11, y - 0.16, z], 0.117, wood);
    }
    const x = side * 9.95;
    box(shed, x, 0.54, 0, 0.16, 1.08, 12, 0x968570);
    for (let j = 0; j <= 6; j++) {
      let z = j * 2 - 6;
      for (let h of [1.08, 2.41, 3.51])
        box(shed, x, h, 0, 0.21, 0.106, 12.1, wood);
      if (j < 6)
        for (let i = 0; i < 7; i++)
          box(shed, x, 2.28, z + 0.27 * (i + 1), 0.118, 2.34, 0.096, timber);
      box(shed, x, 0.4, z, 0.51, 0.81, 0.5, slate);
    }
  }
  for (let x of [-8.1, 0, 8.1])
    for (let z of [-1.63, 4.19]) {
      if (x === 0 && z > 0) continue;
      pole(shed, x, 2.13, z, 4.28, 0.183, timber);
      pole(shed, x, 0.34, z, 0.71, 0.266, 0x726655);
      pole(shed, x, 0.7, z, 0.1, 0.28, 0x8e806d);
      for (let i = 0; i < 4; i++)
        hoop(shed, x, 2.96 + i * 0.035, z, 0.186, 0.017, twine);
      for (let k of [-1, 1])
        beam(shed, [x, 3.04, z], [x + k * 1.02, 4, z], 0.094, wood);
      patch(x, z, 1.27, 1.27);
      obstacles.push([x, z, 0.48]);
    }
  for (let z of [-1.63, 4.19]) box(shed, 0, 3.97, z, 21, 0.17, 0.26, wood);
  for (let h of [0.14, 1, 2.36, 2.99, 3.87])
    box(shed, 0, h, -5.97, 20, 0.13, 0.18, wood);
  for (let i = 0; i < 40; i++)
    box(
      shed,
      i * 0.5 - 9.75,
      1.22,
      -6.02,
      0.451,
      2.22,
      0.07,
      color(board, r(0.6, 1)),
    );
  // Bamboo joints and suspension ropes. Downpipes terminate over real basins.
  function bamboo(a, b, rad) {
    beam(shed, a, b, rad, 0xa2753e);
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      length = A.distanceTo(B);
    for (let t = 0.12; t < length - 0.04; t += 0.52) {
      let pos = (f) =>
        A.clone()
          .lerp(B, f / length)
          .toArray();
      beam(shed, pos(t), pos(t + 0.022), rad * 1.12, 0x583b21);
      beam(shed, pos(t + 0.022), pos(t + 0.045), rad * 1.13, 0xc6a46a);
    }
  }
  bamboo([-10, 2.72, -0.92], [7, 2.49, -0.92], 0.086);
  for (let x of [-8, -4, -0.3, 4, 6]) {
    let y = 2.72 - (x + 10) * 0.0135;
    for (let side of [-1, 1]) {
      beam(
        shed,
        [x, y - 0.088, -0.92],
        [x, y + 0.26, -0.92 + 0.17 * side],
        0.014,
        twine,
      );
    }
    beam(shed, [x, y, -0.92], [x, 4, -1.63], 0.014, twine);
  }
  for (let [x, z] of [
    [-5.91, 0.31],
    [-1.62, -3.27],
    [5.81, -3.17],
  ]) {
    const y = 2.72 - (x + 10) * 0.0135;
    bamboo([x, y, -0.92], [x, y - 0.19, z], 0.048);
    bamboo([x, y - 0.19, z], [x, 1.52, z], 0.038);
    pole(shed, x, 1.267, z, 0.51, 0.008, 0xd8e8df);
    for (let i = 0; i < 3; i++)
      hoop(shed, x, y - 0.195 - i * 0.03, z, 0.047, 0.009, wood);
  }
  // Plaited baskets with crossing vertical ribs and a double-wound rim.
  const weave = turn(
    [
      [0.01, 0.01],
      [0.34, 0.016],
      [0.41, 0.16],
      [0.476, 0.57],
      [0.44, 0.57],
      [0.331, 0.05],
      [0, 0.05],
    ],
    40,
    0.005,
    0.019,
  );
  function basket(x, y, z, size, filled = false, hanging = false) {
    let g = group(shed, x, y, z);
    g.scale.setScalar(size);
    part(g, weave, 0x80522f, 0, 0, 0);
    for (let j = 0; j < 17; j++)
      hoop(
        g,
        0,
        0.069 + j * 0.031,
        0,
        0.378 + 0.00605 * j,
        j === 16 ? 0.019 : 0.011,
        j % 2 ? rattan : 0x966536,
      );
    for (let k = 0; k < 16; k++) {
      let a = (k * tau) / 16;
      beam(
        g,
        [0.364 * sin(a), 0.051, 0.364 * cos(a)],
        [0.488 * sin(a), 0.577, 0.488 * cos(a)],
        0.012,
        wood,
      );
      if (hanging && k % 4 === 0)
        beam(
          g,
          [0.477 * sin(a), 0.56, 0.477 * cos(a)],
          [0, (3.94 - y) / size, 0],
          0.009,
          twine,
        );
    }
    if (filled) {
      ball(g, 0, 0.54, 0, 0.451, 0.16, 0.45, 0xeee5d4);
      for (let j = 0; j < 65; j++) {
        let a = r(0, tau),
          d = r(0.02, 0.43);
        part(
          g,
          rock,
          0xfff5df,
          d * sin(a),
          0.54 + 0.16 * sqrtSafe(1 - (d / 0.45) ** 2),
          d * cos(a),
          0.036,
          0.024,
          0.034,
        );
      }
    }
    if (!hanging) {
      patch(x, z, 1.52 * size, 1.52 * size);
      obstacles.push([x, z, size * 0.5 + 0.18]);
    }
  }
  basket(-3.32, 1.98, -1.63, 1.44, false, true);
  basket(-7.89, 0, -0.54, 1.08, true);
  basket(-7.77, 0, 0.5, 0.87, true);
  basket(-7.86, 0, 1.49, 1.14);
  basket(-3.43, 0, -1.52, 0.9, true);
  basket(-2.34, 0, -1.5, 0.67);
  basket(2.86, 0, 1.38, 1.12, true);
  for (let i = 0; i < 5; i++) {
    const x = -7.35 + i * 0.23;
    beam(shed, [x, 0.12, -5.27], [x + 0.54, 2.51, -5.85], 0.027, reed);
    box(shed, x, 0.13, -5.26, 0.22, 0.21, 0.051, board).rotation.z = -0.21;
  }
  // The rope peels off the near tangent of the vertical drum, runs under
  // a guide and over a sheave to the brine tube. Every turn follows the same
  // length of rope, including at the reversals.
  const winch = group(actors, ox + 1.39, oy, oz - 4.1);
  const wellX = 3.34,
    wellZ = -3.08;
  pole(winch, 0, 2, 0, 4, 0.142, black);
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12;
    for (let h of [0.59, 1.74]) {
      beam(winch, [0, h, 0], [1.18 * sin(a), h, 1.18 * cos(a)], 0.073, wood);
      pole(winch, 1.11 * sin(a), h, 1.11 * cos(a), 0.185, 0.03, iron);
    }
    beam(
      winch,
      [0.94 * sin(a), 0.5, 0.94 * cos(a)],
      [0.94 * sin(a), 1.87, 0.94 * cos(a)],
      0.056,
      wood,
    );
  }
  for (let y of [0.62, 1.7]) hoop(winch, 0, y, 0, 1.014, 0.084, timber);
  for (let i = 0; i < 27; i++) {
    const h = 0.735 + i * 0.034;
    hoop(
      winch,
      0,
      h,
      0,
      1.009 + 0.007 * cos(i * 2),
      0.018,
      color(twine, r(0.56, 1.22)),
    );
    if (i % 4 === 0) hoop(winch, 0, h + 0.015, 0, 1.017, 0.007, 0xdfbe7c);
  }
  for (let j = 0; j < 5; j++) {
    let a = (j * tau) / 5;
    beam(
      winch,
      [1.033 * sin(a), 0.69, 1.033 * cos(a)],
      [1.033 * sin(a + 0.018), 1.65, 1.033 * cos(a + 0.018)],
      0.016,
      0x603323,
    );
  }
  beam(winch, [0, 0.46, -1.36], [0, 0.46, 1.36], 0.078, board);
  pole(shed, 1.39, 0.189, -4.1, 0.37, 0.36, slate);
  pole(shed, 1.39, 0.39, -4.1, 0.09, 0.22, iron);
  patch(1.39, -4.1, 3.78, 3.78);
  obstacles.push([1.39, -4.1, 1.61], [wellX, wellZ, 0.94]);
  const well = group(shed, wellX, 0, wellZ);
  patch(wellX, wellZ, 2.21, 2.18);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      let a = ((i + 0.5 * (j % 2)) * tau) / 12;
      box(
        well,
        0.442 * sin(a),
        0.098 + j * 0.196,
        0.442 * cos(a),
        0.272,
        0.185,
        0.237,
        color(0x827664, 0.78 + 0.18 * cos(a * 7 + j)),
      ).rotation.y = a;
    }
  hoop(well, 0, 0.598, 0, 0.454, 0.065, 0x746955);
  pole(well, 0, 0.534, 0, 0.025, 0.38, 0x1a1c18);
  hoop(well, 0, 0.541, 0, 0.321, 0.023, 0x314342);
  for (const k of [-1, 1]) {
    const z = wellZ + k * 0.642;
    if (k === 1) {
      // A cross brace leaves the mouth of the well accessible from the front.
      box(shed, 3.088, 3.565, z, 0.169, 0.87, 0.176, timber);
      beam(shed, [3.088, 3.17, z], [3.088, 3.86, z + 0.79], 0.075, wood, true);
    } else box(shed, 3.088, 2, z, 0.169, 4, 0.176, timber);
    if (k === -1) box(shed, 3.088, 0.213, z, 0.287, 0.42, 0.293, slate);
    beam(shed, [3.085, 2.76, z], [2.08, 3.85, z], 0.077, wood, true);
    for (let j = 0; j < 4; j++)
      box(shed, 3.088, 3.41 + j * 0.039, z, 0.193, 0.031, 0.21, twine);
  }
  box(shed, 3.088, 3.91, wellZ, 0.29, 0.22, 1.99, wood);
  const line = (x1, h1, x2, h2) =>
    beam(shed, [x1, h1, wellZ], [x2, h2, wellZ], 0.019, twine);
  line(1.39, 1.55, 2.64, 1.55);
  line(2.82, 1.73, 2.82, 3.34);
  function sheave(x, y, rad, top) {
    const wheel = group(actors, ox + x, oy + y, oz + wellZ);
    for (let k of [-1, 1]) {
      const rim = hoop(wheel, 0, 0, 0.041 * k, rad, 0.032, board);
      rim.rotation.x = 0;
    }
    for (let i = 0; i < 8; i++) {
      let a = (i * PI) / 4;
      beam(wheel, [0, 0, 0], [rad * cos(a), rad * sin(a), 0], 0.019, wood);
      const start = top ? PI : 1.5 * PI,
        length = top ? PI : 0.5 * PI;
      let b = start + ((top ? -1 : 1) * i * length) / 8,
        c = b + ((top ? -1 : 1) * length) / 8;
      line(
        x + rad * cos(b),
        y + rad * sin(b),
        x + rad * cos(c),
        y + rad * sin(c),
      );
    }
    beam(shed, [x, y, wellZ - 0.75], [x, y, wellZ + 0.75], 0.058, iron);
    if (!top) {
      beam(
        shed,
        [x, y, wellZ - 0.64],
        [3.09, y, wellZ - 0.64],
        0.08,
        wood,
        true,
      );
      beam(
        shed,
        [x, y, wellZ - 0.64],
        [3.09, 0.39, wellZ - 0.64],
        0.056,
        wood,
        true,
      );
    }
    return wheel;
  }
  const guide = sheave(2.64, 1.73, 0.18, false),
    pulley = sheave(3.08, 3.34, 0.26, true);
  const tube = group(actors, ox + wellX, oy, oz + wellZ);
  pole(tube, 0, -0.69, 0, 1.37, 0.116, 0xb58a46);
  for (let j = 0; j < 6; j++) {
    const h = -0.065 - 0.247 * j;
    hoop(tube, 0, h, 0, 0.12, 0.014, j % 2 ? iron : wood);
    if (j % 2 === 0) hoop(tube, 0, h - 0.035, 0, 0.12, 0.011, twine);
  }
  for (let k of [-1, 1])
    beam(tube, [0.11 * k, -0.044, 0], [0, 0.21, 0], 0.014, twine);
  const freeLine = pole(actors, ox + wellX, 0, oz + wellZ, 1, 0.019, twine);
  const drops = Array.from({ length: 13 }, () =>
    ball(actors, 0, 0, 0, 0.013, 0.031, 0.013, 0xb7caba),
  );
  ticks.push((t) => {
    const travel = 1.87 * (0.5 - 0.5 * cos(0.736 * t));
    const y = 0.746 + travel;
    tube.position.y = oy + y;
    freeLine.position.y = oy + (y + 0.21 + 3.34) * 0.5;
    freeLine.scale.y = 3.34 - y - 0.21;
    winch.rotation.y = -travel / 1.02;
    guide.rotation.z = -travel / 0.18;
    pulley.rotation.z = travel / 0.26;
    drops.forEach((drop, i) => {
      const age = (t * 2.31 + i / 13) % 1;
      const from = y - 1.37;
      drop.position.set(
        ox + wellX + 0.097 * sin(i * 5),
        oy + from - (from - 0.54) * age * age,
        oz + wellZ + 0.082 * cos(i * 5),
      );
      drop.scale
        .set(0.012, 0.019 + age * 0.017, 0.012)
        .multiplyScalar(T.MathUtils.smoothstep(from, 0.57, 0.66) + 0.0001);
    });
  });

  // A small suspended lamp grazes the rope and the stone lining.
  const lamp = group(shed, 1.19, 2.43, -2.36);
  beam(lamp, [0, 0.27, 0], [0, 1.51, 0.03], 0.013, iron);
  for (let k = 0; k < 3; k++) {
    let a = (k * tau) / 3;
    beam(
      lamp,
      [0.168 * cos(a), -0.094, 0.168 * sin(a)],
      [0, 0.33, 0],
      0.007,
      iron,
    );
  }
  pole(lamp, 0, -0.114, 0, 0.046, 0.185, iron);
  pole(lamp, 0, -0.048, 0, 0.105, 0.111, 0x8d5033);
  hoop(lamp, 0, 0.006, 0, 0.105, 0.012, twine);
  const fire = visible(
    new T.SphereGeometry(1, 8, 6),
    1.19,
    2.502,
    -2.36,
    new T.MeshBasicMaterial({ color: 0xffe79a }),
  );
  const glow = new T.Sprite(
    new T.SpriteMaterial({
      map: mist,
      transparent: true,
      color: 0xff9034,
      blending: T.AdditiveBlending,
      depthWrite: false,
      opacity: 0.78,
    }),
  );
  glow.scale.set(0.93, 0.93, 1);
  glow.position.copy(fire.position);
  details.add(glow);
  const lampLight = new T.PointLight(0xffb664, 5.7, 4.8, 1.72);
  lampLight.position.set(1.58, 2.33, -2.04);
  details.add(lampLight);
  ticks.push((t) => {
    const light = 1 + 0.07 * sin(t * 8.4) + 0.041 * cos(t * 21);
    lampLight.intensity = 5.9 * light;
    fire.scale.set(0.034, 0.084 * light, 0.034);
    fire.rotation.z = 0.16 * sin(t * 6);
    glow.material.opacity = 0.73 * light;
  });
  // A suspended steelyard pivots as the counterweight travels along its arm.
  const sackGeo = turn(
    [
      [0, 0.015],
      [0.321, 0.016],
      [0.382, 0.079],
      [0.398, 0.27],
      [0.38, 0.54],
      [0.336, 0.61],
      [0.095, 0.67],
      [0.06, 0.734],
      [0.101, 0.8],
      [0, 0.787],
    ],
    48,
    0.015,
    0.011,
  );
  function packageAt(parent, x, y, z, size) {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    part(g, sackGeo, color(0xc9ad85, r(0.86, 1.23)), 0, 0, 0);
    for (let k = 0; k < 6; k++) {
      const a = (k * tau) / 6;
      beam(
        g,
        [0, 0.684, 0],
        [0.393 * sin(a), 0.544, 0.393 * cos(a)],
        0.009,
        wood,
      );
      beam(
        g,
        [0.393 * sin(a), 0.544, 0.393 * cos(a)],
        [0.397 * sin(a), 0.076, 0.397 * cos(a)],
        0.008,
        wood,
      );
    }
    for (let h of [0.26, 0.31, 0.36]) hoop(g, 0, h, 0, 0.407, 0.009, 0x976e4e);
    hoop(g, 0, 0.724, 0, 0.085, 0.016, wood);
  }
  for (let k = 0; k < 4; k++)
    for (let j = 0; j < 2; j++)
      packageAt(shed, 7.83 + k * 0.14, 0, 0.13 + j * 0.96 + k * 0.86, 0.89);
  for (let j = 0; j < 3; j++) packageAt(shed, 6.85, 0, 0.14 + j * 0.93, 1.07);
  obstacles.push([7.8, 1.6, 1.81]);
  const station = group(shed, 5.23, 0, 1.25);
  for (let k of [-1, 1]) {
    box(station, 0, 1.61, 1.91 * k, 0.193, 3.22, 0.18, wood);
    box(station, 0, 0.1, 1.91 * k, 0.94, 0.2, 0.43, board);
    for (let j = 0; j < 6; j++)
      hoop(station, 0, 2.89 + 0.031 * j, 1.91 * k, 0.13, 0.014, twine);
  }
  box(station, 0, 3.13, 0, 0.236, 0.196, 4.5, wood);
  beam(station, [0, 3.12, -0.47], [0, 2.48, -0.47], 0.026, twine);
  const balance = group(actors, ox + 5.23, oy + 2.46, oz + 0.78);
  beam(balance, [0, 0, -1.16], [0, 0, 2.16], 0.045, board);
  for (let j = 0; j < 43; j++)
    beam(
      balance,
      [0, 0, j * 0.046],
      [0, 0, j * 0.046 + 0.009],
      0.047,
      j % 5 ? twine : 0xffd799,
    );
  const weight = group(balance);
  beam(weight, [0, 0, 0], [0, -0.49, 0], 0.012, twine);
  pole(weight, 0, -0.57, 0, 0.23, 0.116, iron);
  hoop(weight, 0, -0.56, 0, 0.122, 0.02, 0x926633);
  const sling = group(balance, 0, 0, -0.79);
  packageAt(sling, 0, -2.14, 0, 1.22);
  for (let k = 0; k < 4; k++) {
    const a = ((k + 0.5) * PI) / 2,
      X = 0.51 * sin(a),
      Z = 0.51 * cos(a);
    beam(sling, [0, 0, 0], [X, -1.44, Z], 0.015, twine);
    beam(sling, [X, -1.44, Z], [X, -2.11, Z], 0.015, twine);
    beam(sling, [X, -2.11, Z], [0, -2.13, 0], 0.017, twine);
  }
  ticks.push((t) => {
    const q = sin(0.91 * t);
    balance.rotation.x = 0.069 * q + 0.012 * sin(t * 2.73);
    weight.position.z = 1.35 + 0.21 * cos(t * 0.91);
    weight.rotation.x = -balance.rotation.x + 0.038 * sin(1.55 * t);
    sling.rotation.x = -balance.rotation.x + 0.031 * sin(1.3 * t + 0.3);
  });
  patch(5.23, 0, 1.83, 1.83);
  obstacles.push([5.23, 0, 0.85], [5.23, 3.16, 0.41], [5.23, 1.91, 0.39]);
  // Tally desk, stacked thread-bound ledgers, inkstone and brush cup
  const desk = group(shed, 4.72, 0, 4.34);
  box(desk, 0, 0.86, 0, 0.96, 0.105, 1.97, board);
  for (let k of [-1, 1])
    for (let j of [-1, 1])
      box(desk, k * 0.365, 0.42, 0.84 * j, 0.096, 0.84, 0.097, wood);
  for (let i = 0; i < 4; i++) {
    let g = group(desk, 0, 0.925 + i * 0.043, -0.42);
    g.rotation.y = 0.051 * i;
    box(g, 0, 0, 0, 0.393, 0.035, 0.306, 0xe4c697);
    box(g, 0, 0.021, 0, 0.399, 0.009, 0.31, 0x304148);
    for (let j = 0; j < 4; j++)
      box(g, -0.15 + 0.095 * j, 0.027, -0.13, 0.012, 0.009, 0.064, twine);
  }
  pole(desk, 0.23, 1.03, 0.49, 0.24, 0.105, 0x754020);
  for (let j = 0; j < 5; j++)
    beam(
      desk,
      [0.23, 0.939, 0.49],
      [0.23 + r(-0.132, 0.13), r(1.28, 1.43), 0.49 + r(-0.13, 0.13)],
      0.01,
      reed,
    );
  box(desk, -0.19, 0.93, 0.37, 0.18, 0.057, 0.241, iron);
  patch(4.72, 4.34, 2.01, 2.8);
  obstacles.push([4.72, 4.34, 1.17]);
  return { details, brine, pans, obstacles, contact };
}
