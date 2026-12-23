import * as T from "three";
const { sin, cos, PI } = Math;
const { smoothstep: ease, clamp } = T.MathUtils;
const period = 36;
const turns = [0, 6, 12, 18];
const mod = (x, n) => x - n * Math.floor(x / n);
const fill = (u) => ease(u, 0.58, 1.57);
const move = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
export const docks = [
  { x: -51, z: 21.05, side: -1 },
  { x: 183.4, z: -12.35, side: 1 },
];

// A continuous walking loop with two half-turns. Distance, not elapsed
// time, drives the gait so a stopped porter can bend without marching.
export function porter(t, idx, station) {
  const q = mod(t - turns[idx], period),
    dock = docks[station];
  const home = 12.72,
    radius = 1.13,
    run = home + PI * radius;
  function travel(u) {
    u = clamp(u, 0, 1);
    const k = 0.05;
    if (u < k) return (u * u) / (2 * k * (1 - k));
    if (u > 1 - k) return 1 - (1 - u) ** 2 / (2 * k * (1 - k));
    return (u - k / 2) / (1 - k);
  }
  const back = travel((q - 2.3) / 15.7),
    out = travel((q - 20.3) / 15.7);
  let d = run * (back + out);
  let theta = Math.min(PI, d / radius),
    x = radius * sin(theta) - Math.max(0, d - PI * radius),
    z = radius * (cos(theta) - 1);
  if (d > run) {
    let v = d - run,
      turn = Math.min(PI, v / radius);
    x = -home - radius * sin(turn) + Math.max(0, v - PI * radius);
    z = -radius * (1 + cos(turn));
    theta = PI + turn;
  }
  const pulse = (u) => ease(u, 0.01, 0.69) * (1 - ease(u, 1.56, 2.29));
  const tip = pulse(q),
    collect = pulse(q - 18);
  const stand = Math.max(tip, collect);
  const speed = Math.min(
    1,
    Math.min(back, 1 - back) * 110 + Math.min(out, 1 - out) * 110,
  );
  return {
    x: dock.x + x * dock.side,
    z: dock.z + (z - 0.252) * dock.side,
    yaw: theta + (dock.side < 0 ? PI : 0),
    stride: (back + out) * 15 + idx * 0.21,
    stand,
    speed,
    tip,
    collect,
    loaded: 1 - fill(q) + fill(q - 18),
  };
}
export function freightRoute() {
  const curve = (points) =>
    new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z)));
  // An inbound leg from upstream, two moorings and an outbound leg past
  // the next bend. The ends of the loop lie beyond the navigable views.
  const tracks = [
    curve([
      [-139, -178],
      [-104, -91],
      [-84, -40],
      [-74, -10.78],
      [-68, 4],
      [-59, 16.7],
      [-54, 19.8],
      [-51, 19.8],
    ]),
    curve([
      [-51, 19.8],
      [-49.6, 19.8],
      [-45, 13],
      [-22, 4],
      [10, -24],
      [37, -40],
      [55, -42],
      [68, -33],
      [73, -16],
      [76, -4],
      [86, 7],
      [103, 11],
      [125, 7],
      [148, 4],
      [163, 4],
      [175, 1],
      [178.9, -6],
      [181.8, -11.1],
      [183.4, -11.1],
    ]),
    curve([
      [183.4, -11.1],
      [187, -11.1],
      [199, -6],
      [223, -9],
      [247, -22],
      [279, -43],
      [312, -73],
      [355, -118],
    ]),
  ];
  // Trapezoidal speed profile with zero velocity at the pier.
  function leg(i, seconds, duration) {
    const ramp = 6,
      trip = duration - ramp;
    let u = (seconds - ramp / 2) / trip;
    if (seconds < ramp) u = seconds ** 2 / (2 * ramp * trip);
    if (seconds > duration - ramp)
      u = 1 - (duration - seconds) ** 2 / (2 * ramp * trip);
    const p = tracks[i].getPointAt(clamp(u, 0, 1)),
      v = tracks[i].getTangentAt(clamp(u, 0, 1));
    // The pilot swings the hull parallel to the quay before coming alongside.
    // The bow and stern need clearance throughout the turn.
    let yaw = -Math.atan2(v.z, v.x);
    if (i === 0 || (i === 1 && seconds < 10)) yaw *= ease(19.8 - p.z, 0, 4.8);
    else if ((i === 1 && seconds > duration - 10) || (i === 2 && seconds < 10))
      yaw *= ease(p.z + 11.1, 0, 4.8);
    return [
      p.x,
      p.z,
      yaw,
      Math.min(1, seconds / ramp, (duration - seconds) / ramp),
    ];
  }
  const sum = (q) => turns.reduce((v, k) => v + fill(q - k - 0.29), 0) / 4;
  return (t, n) => {
    const age = mod(t - n * period + 102, 360) - 102;
    let pose, load;
    if (age < 0) {
      pose = leg(0, age + 102, 102);
      load = 0;
    } else if (age < 21) {
      pose = [-51, 19.8, 0, 0];
      load = sum(age) * 0.5;
    } else if (age < 144) {
      pose = leg(1, age - 21, 123);
      load = 0.5;
    } else if (age < 165) {
      pose = [183.4, -11.1, 0, 0];
      load = 0.5 + sum(age - 144) * 0.5;
    } else {
      pose = leg(2, age - 165, 93);
      load = 1;
    }
    const [x, z, yaw, speed] = pose;
    return { x, z, yaw, speed, load };
  };
}
export function traffic({
  actors,
  group,
  hull,
  worker,
  part,
  box,
  beam,
  ball,
  rock,
  ticks,
  wood,
  reed,
  black,
  scene,
  mist,
  water,
}) {
  const wakes = riverWakes(water);
  const position = freightRoute();
  for (let n = 0; n < 10; n++) {
    let g = group(actors);
    hull(g, false);
    const rower = worker(0, 0, 0, 0, "oar", n % 3);
    g.add(rower);
    rower.position.set(-2.46, 0.62, 0);
    const payload = group(g);
    for (let k of [-1, 1]) {
      box(g, 0, 0.73, 0.63 * k, 3.58, 0.47, 0.079, wood);
      box(g, 1.77 * k, 0.72, 0, 0.083, 0.46, 1.32, wood);
      box(g, 0, 0.965, 0.63 * k, 3.64, 0.06, 0.093, reed);
      for (let i = -4; i <= 4; i++)
        box(g, i * 0.4, 0.76, 0.692 * k, 0.068, 0.494, 0.068, black);
    }
    for (let i = -3; i <= 3; i++)
      for (let j = -1; j <= 1; j++)
        ball(
          payload,
          i * 0.45,
          0.07 * cos(i * 2.35 + j),
          j * 0.34,
          0.4,
          0.25,
          0.28,
          0xe2d5b7,
        );
    const trails = [],
      wash = new T.Group();
    scene.add(wash);
    for (let sign of [-1, 1]) {
      const wake = new T.Mesh(
        new T.PlaneGeometry(5, 0.47),
        new T.MeshBasicMaterial({
          color: 0xfff4d8,
          transparent: true,
          map: mist,
          depthWrite: false,
          opacity: 0.52,
        }),
      );
      wake.rotation.set(-PI / 2, 0, -0.26 * sign);
      wash.add(wake);
      wake.position.set(-2.32, 0.05, sign * 0.94);
      trails.push(wake);
    }
    ticks.push((t) => {
      const { x, z, yaw, speed, load } = position(t, n);
      wakes[n].set(x, z, speed * cos(yaw), -speed * sin(yaw));
      g.position.set(x, 0.014 * sin(t * 1.9 + n) - load * 0.054, z);
      g.rotation.set(
        0.013 * sin(t * 1.23 + n),
        yaw,
        0.0065 * cos(t * 1.57 + n),
        "YXZ",
      );
      payload.position.y = 0.33 + load * 0.745;
      payload.scale.y = 0.19 + load * 0.95;
      rower.userData.speed = speed;
      wash.position.copy(g.position);
      wash.rotation.y = yaw;
      for (let trail of trails) {
        trail.position.y = 0.047 - g.position.y;
        trail.material.opacity = (0.59 + 0.16 * cos(t * 6)) * speed;
      }
    });
  }
  // The line, salt stream and hold level use the same berth clock.
  for (let [which, dock] of docks.entries()) {
    const mooring = group(actors, dock.x, 1.52, dock.z);
    if (which === 0) mooring.rotation.y = PI;
    for (let k of [-1, 1]) {
      const x = k * 3.53;
      beam(mooring, [x, -1.75, 0.12], [x, 0.49, 0.12], 0.123, wood);
      for (let j = 0; j < 4; j++)
        beam(
          mooring,
          [x, 0.23 + j * 0.04, 0.12],
          [x, 0.27 + j * 0.04, 0.12],
          0.143,
          reed,
        );
      const rope = group(
        actors,
        dock.x + x * dock.side,
        1.83,
        dock.z + 0.13 * dock.side,
      );
      if (which === 0) rope.rotation.y = PI;
      beam(rope, [0, 0, 0], [-k * 0.63, -1.09, 1.142], 0.024, 0xb5884b);
      ticks.push((t) => {
        const p = mod(t, period);
        rope.scale.setScalar(
          0.0001 + 0.9999 * ease(p, 0, 0.27) * (1 - ease(p, 20.42, 20.93)),
        );
      });
    }
    const table = group(mooring, -12.72, 0, -3.36);
    box(table, 0, 0.43, 0, 3.54, 0.86, 0.74, wood);
    for (let j = 0; j < 4; j++)
      box(table, 0, 0.16 + 0.216 * j, 0, 3.64, 0.169, 0.81, 0x996636);
    for (let j = -4; j < 5; j++)
      ball(table, 0.371 * j, 0.86, 0, 0.4, 0.24, 0.35, 0xede1c8);
    for (let k of [-1, 1]) {
      const outlet = group(mooring, k * 0.825, 0, 0);
      for (const j of [-1, 1])
        beam(outlet, [0.27 * j, -0.48, 0], [0.27 * j, 0.18, 0.59], 0.028, wood);
      const chute = box(outlet, 0, 0.105, 0.57, 0.636, 0.043, 0.97, reed);
      chute.rotation.x = 0.45;
      for (let j of [-1, 1])
        box(
          outlet,
          0.307 * j,
          0.174,
          0.57,
          0.046,
          0.145,
          0.97,
          wood,
        ).rotation.x = 0.45;
      for (let j = 0; j < 38; j++) {
        let salt = part(actors, rock, 0xf9e8c8, 0, 0, 0),
          phase = j / 38;
        ticks.push((t) => {
          const u = mod(t * 1.73 + phase, 1),
            q = mod(t - u * 0.58, period);
          const pouring = turns.some((st) => q > st + 0.59 && q < st + 1.57);
          salt.scale.setScalar(pouring ? 0.019 + 0.008 * sin(j) : 0.00001);
          const f = move(u, 0.29, 0.77);
          salt.position.set(
            dock.x + (k * 0.823 + 0.127 * sin(j * 71 + t * 2)) * dock.side,
            2.166 -
              0.359 * Math.min(1, (u / 0.29) ** 2) -
              0.39 * f -
              0.436 * move(u, 0.77, 1) ** 2,
            dock.z + (0.166 + u * 1.253) * dock.side,
          );
        });
      }
    }
  }
}

// The footpaths join on the level approaches beyond the last arches.
// Walk distance stays continuous when a porter rounds either end.
export function crossing(t, index) {
  const radius = 1.18,
    run = 45.7,
    half = run + PI * radius;
  const travel =
    t * 1.05 +
    [0.02, 0.108, 0.212, 0.369, 0.524, 0.769, 0.832][index] * 2 * half;
  const section = mod(travel, half);
  const side = mod(travel, 2 * half) < half ? 1 : -1;
  const a = Math.max(0, section - run) / radius;
  return {
    x: -side * radius * cos(a),
    z: side * (Math.min(section, run) - run / 2 + radius * sin(a)),
    yaw: a - (side * PI) / 2,
    speed: 1,
    stand: 0,
    tip: 0,
    loaded: index % 3 === 1 ? 0 : 1,
    stride: travel / 1.12,
  };
}

// A shallow V spreads out from each moving hull. Its slopes perturb both
// the reflected shore and the sun's highlight, and dissipate at the mooring.
export function riverWakes(water) {
  const boats = Array.from({ length: 10 }, () => new T.Vector4());
  water.material.uniforms.wakeBoats = { value: boats };
  water.material.fragmentShader =
    "uniform vec4 wakeBoats[10];\n" +
    water.material.fragmentShader
      .replace(
        "vec3 worldToEye =",
        `
    float wakeFoam=0.;
    for(int i=0;i<10;i++){
      vec4 vessel=wakeBoats[i];
      vec2 delta=worldPosition.xz-vessel.xy;
      if(dot(delta,delta)>165.) continue;
      float speed=length(vessel.zw);
      if(speed<.02)continue;
      vec2 tangent=vessel.zw/speed, lateral=vec2(-tangent.y,tangent.x);
      float behind=2.86-dot(delta,tangent);
      float crossFlow=dot(delta,lateral);
      float radius=abs(crossFlow);
      float crest=radius-.55-.24*behind;
      float amount=smoothstep(0.,1.8,behind)*(1.-smoothstep(3.,14.,behind))*speed;
      float slope=sin(crest*12.-.43*sin(1.46*behind+time*7.))*exp(-abs(crest)*1.84);
      surfaceNormal.xz+=lateral*(sign(crossFlow)*slope*amount*.19);
      wakeFoam+=exp(-abs(crest)*6.)*amount*(.11+.6*abs(noise.x));
    }
    surfaceNormal=normalize(surfaceNormal);
    vec3 worldToEye =`,
      )
      .replace(
        "vec3 outgoingLight = albedo;",
        "vec3 outgoingLight = albedo + vec3(.72,.76,.68)*wakeFoam;",
      );
  return boats;
}
