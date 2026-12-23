import { craft } from "./craft.js";
import { riverside } from "./riverside.js";
import { traffic, porter, crossing } from "./traffic.js";
import { boilingHouse } from "./boiling.js";
import * as T from "three";
import { Water } from "three/addons/objects/Water.js";

export function river(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(56, 1, 0.052, 460);
  const V = (...a) => new T.Vector3(...a),
    C = (c) => new T.Color(c),
    { sin, cos, PI, sqrt, pow, abs, min, max } = Math;
  const { clamp, smoothstep } = T.MathUtils,
    tau = 2 * PI;
  let seed = 735;
  const r = (a = 0, b = 1) =>
    a +
    (b - a) *
      ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  const mobile = innerWidth < 800;
  scene.background = C(0xffd79f);
  scene.fog = new T.FogExp2(0xffdcb1, 0.012);
  const sun = new T.DirectionalLight(0xffdda2, 2.5);
  const direction = V(0.91, 0.52, -0.38).normalize();
  scene.add(sun, sun.target, new T.HemisphereLight(0xfff6e8, 0xb48972, 1.67));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, {
    near: 1,
    far: 155,
    left: -35,
    right: 35,
    top: 35,
    bottom: -35,
  });
  sun.shadow.bias = -0.00028;
  sun.shadow.normalBias = 0.025;
  const sky = new T.Mesh(
    new T.SphereGeometry(350, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { star: { value: V(0.94, 0.228, -0.36).normalize() } },
      vertexShader:
        "varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 v; uniform vec3 star;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){ vec3 d=normalize(v); float t=max(d.y,0.);
 vec2 p=d.xz/(.15+t)*vec2(1.,1.6);
 float cloud=n(p*2.)*.54+n(p*5.)*.27+n(p*14.)*.12+n(p*31.)*.07;
 vec3 c=mix(vec3(1.,.68,.4),vec3(.165,.362,.57),smoothstep(0.,.68,pow(t,.69)));
 c=mix(c,vec3(1.,.87,.68),smoothstep(.41,.82,cloud)*.6*smoothstep(.02,.26,t));
 float sd=distance(d,star);
 c+=vec3(1.,.58,.23)*(.075/(sd+.045)+.44*exp(-sd*8.));
 c+=vec3(2.,1.4,1.)*(1.-smoothstep(.026,.028,sd));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  scene.add(sky);
  // Tileable slopes for wind ripples in the planar reflection.
  const N = 256,
    normal = new Uint8Array(N * N * 4),
    waves = [];
  for (let j = 1; j <= 42; j++)
    waves.push([Math.round(r(1, 32)), Math.round(r(-31, 32)), r(0, tau)]);
  for (let i = 0; i < N * N; i++) {
    let a = 0,
      b = 0;
    for (const [x, z, k] of waves) {
      let t = cos((tau * (x * (i % N) + z * (i >> 8))) / N + k);
      a += x * t;
      b += z * t;
    }
    normal.set(
      [clamp(128 + a * 0.082, 0, 255), clamp(128 + b * 0.09, 0, 255), 255, 255],
      4 * i,
    );
  }
  const normals = new T.DataTexture(normal, N, N);
  normals.wrapS = normals.wrapT = T.RepeatWrapping;
  normals.magFilter = T.LinearFilter;
  normals.minFilter = T.LinearMipMapLinearFilter;
  normals.generateMipmaps = true;
  normals.needsUpdate = true;
  const water = new Water(new T.PlaneGeometry(540, 320), {
    textureWidth: mobile ? 384 : 640,
    textureHeight: mobile ? 256 : 432,
    waterNormals: normals,
    sunDirection: V(0.94, 0.228, -0.36).normalize(),
    sunColor: 0xffe5ae,
    waterColor: 0x286763,
    distortionScale: 1.7,
    fog: true,
  });
  water.material.uniforms.size.value = 6;
  water.material.fragmentShader = water.material.fragmentShader.replace(
    "0.02 + 0.98",
    "0.21 + 0.79",
  );
  water.rotation.x = -PI / 2;
  water.position.set(68, 0, -24);
  scene.add(water);
  const group = (p = scene, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  };
  const cube = new T.BoxGeometry(),
    pipe = new T.CylinderGeometry(1, 1, 1, 9),
    round = new T.SphereGeometry(1, 12, 9),
    rock = new T.DodecahedronGeometry(1, 0);
  const axis = V(0, 1, 0),
    ticks = [],
    stage = group(),
    actors = group();
  const surface = new T.MeshStandardMaterial({
    roughness: 0.84,
    side: T.DoubleSide,
  });
  const grain = new Uint8Array(256 * 256);
  for (let i = 0; i < grain.length; i++) grain[i] = r(0, 256);
  const chalk = new T.DataTexture(grain, 256, 256, T.RedFormat);
  chalk.wrapS = chalk.wrapT = T.RepeatWrapping;
  chalk.magFilter = T.LinearFilter;
  chalk.minFilter = T.LinearMipmapLinearFilter;
  chalk.generateMipmaps = true;
  chalk.needsUpdate = true;
  surface.onBeforeCompile = (s) => {
    s.uniforms.chalk = { value: chalk };
    s.vertexShader =
      "varying vec3 point;\n" +
      s.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
 vec4 coord=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 coord=instanceMatrix*coord;
 #endif
 point=(modelMatrix*coord).xyz;`,
      );
    s.fragmentShader =
      "varying vec3 point; uniform sampler2D chalk;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 float grit=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 vec2 uv=point.xz+point.y*vec2(.54,1.34);
 float wear=texture2D(chalk,uv*.018).r*.52+texture2D(chalk,uv*.087).r*.41+texture2D(chalk,uv*.38).r*.27;
 float fibre=texture2D(chalk,uv*vec2(.04,.71)).r;
 diffuseColor.rgb*=.49+.59*wear+.24*fibre+.095*grit;
 float stain=1.-smoothstep(.46,1.97+wear*.88,point.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.45,.64,.56),stain);
 if(point.x>161.&&point.x<187.&&point.z< -12.5){
 float edge=abs(point.y-1.54);
 float room = smoothstep(17.,20.,-point.z) * (1.-smoothstep(9.,11.,abs(point.x-174.)));
 float occlusion = .57+.32*smoothstep(.0,.44,edge);
 float boards=texture2D(chalk,point.xz*vec2(.004,.201)+.001*wear).r;
 float bands=smoothstep(.52,.87,sin(point.z*7.9+point.x*1.14+point.y*2.1));
 float beam=exp(-pow(abs(point.x-164.-edge*2.6)*.225,2.))*bands;
 diffuseColor.rgb*=mix(vec3(1.),(1.25*wear+.055)*occlusion*(vec3(.72,.69,.66)+vec3(1.85,1.49,.92)*beam),room);
 if(edge<.075)diffuseColor.rgb*=.57+boards*.75;
 }
 // Damp joints and dark runoff beneath the coping on the river wall.
 if(point.x>88.&&point.x<126.&&point.z< -9.&&point.y<6.34){
   float v=point.x*.902-point.z*.43;
   float lintel=smoothstep(.59,.85,texture2D(chalk,vec2(v*.009,point.y*.0017)).r+.26*wear);
   float algae=texture2D(chalk,vec2(v,point.y)*.004).r*.62+wear*.59;
   float drip=smoothstep(2.3,6.5,point.y+wear)*lintel;
   float damp=smoothstep(.72,1.,algae)*(1.-smoothstep(.7,3.1,point.y));
   diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.51,.47),drip*.81+damp*.84);
   diffuseColor.rgb*=.7+.46*wear+.25*texture2D(chalk,uv*.15).r;
 }
 diffuseColor.rgb*=.52+.48*smoothstep(.05,1.35,point.y);`,
      );
  };
  const loose = [];
  function part(parent, geo, color, x, y, z, w = 1, h = 1, d = 1) {
    const m = new T.Object3D();
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.geo = geo;
    m.tint = C(color);
    parent.add(m);
    loose.push(m);
    return m;
  }
  function box(p, x, y, z, w, h, d, c) {
    return part(p, cube, c, x, y, z, w, h, d);
  }
  function ball(p, x, y, z, w, h, d, c) {
    return part(p, round, c, x, y, z, w, h, d);
  }
  function beam(p, a, b, w, c, flat = false) {
    let A = V(...a),
      B = V(...b),
      v = B.clone().sub(A),
      k = A.lerp(B, 0.5);
    let o = part(p, flat ? cube : pipe, c, k.x, k.y, k.z, w, v.length(), w);
    o.quaternion.setFromUnitVectors(axis, v.normalize());
    return o;
  }
  function geom(v, f) {
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    g.setIndex(f);
    g.computeVertexNormals();
    return g;
  }
  // Batch the static houses by river reach. Moving bodies share the same draw calls.
  const animated = [],
    reaches = [];
  function batch(moving, onBridge = false) {
    scene.updateMatrixWorld(true);
    const sets = new Map(),
      deferred = [];
    for (const m of loose) {
      // The workshop is assembled before the static batch. Preserve its
      // moving parts for the per-frame instance matrices, including the scale.
      if (!moving) {
        let root = m;
        while (root.parent && root !== stage && root !== actors)
          root = root.parent;
        if (root === actors) {
          deferred.push(m);
          continue;
        }
      }
      const key =
        m.geo.id +
        ":" +
        (moving
          ? "all"
          : Math.floor(m.matrixWorld.elements[12] / 40) +
            "/" +
            Math.floor(m.matrixWorld.elements[14] / 42));
      if (!sets.has(key)) sets.set(key, []);
      sets.get(key).push(m);
    }
    for (const a of sets.values()) {
      const g = new T.InstancedMesh(a[0].geo, surface, a.length);
      a.forEach((m, i) => {
        g.setMatrixAt(i, m.matrixWorld);
        g.setColorAt(i, m.tint);
      });
      g.castShadow = true;
      g.receiveShadow = true;
      scene.add(g);
      if (!moving) {
        g.computeBoundingSphere();
        reaches.push(g);
      }
      if (moving) {
        g.frustumCulled = false;
        g.instanceMatrix.setUsage(T.DynamicDrawUsage);
        g.instanceColor.setUsage(T.DynamicDrawUsage);
        animated.push([g, a, onBridge]);
      }
    }
    loose.length = 0;
    loose.push(...deferred);
    if (!moving) stage.removeFromParent();
  }
  const wood = 0x573121,
    black = 0x291e1b,
    reed = 0xb88346,
    red = 0x913524,
    gold = 0xd7a04c,
    gray = 0x454442,
    tile = 0x383837;
  const lit = new T.MeshBasicMaterial({ color: 0xf96b2b });
  function lantern(p, x, y, z, s = 1) {
    const o = group(p, x, y, z);
    o.scale.setScalar(s);
    ball(o, 0, 0, 0, 0.245, 0.303, 0.245, 0xe75429);
    for (const k of [-1, 1]) {
      box(o, 0, k * 0.28, 0, 0.25, 0.067, 0.25, black);
      box(o, 0, k * 0.21, 0, 0.36, 0.024, 0.36, gold);
    }
    beam(o, [0, -0.27, 0], [0, -0.54, 0], 0.032, red);
    for (let j = -2; j <= 2; j++) {
      const w = 0.25 * sqrt(1 - (j * 0.355) ** 2);
      part(o, pipe, 0x873a1c, 0, j * 0.104, 0, w, 0.013, w);
    }
    const b = new T.Mesh(round, lit);
    b.scale.set(0.248, 0.291, 0.248);
    o.add(b);
    scene.attach(b);
  }
  function sign(p, title, x, y, z, w, h) {
    let can = document.createElement("canvas");
    can.width = 768;
    can.height = 224;
    let c = can.getContext("2d");
    c.fillStyle = "#331d15";
    c.fillRect(0, 0, 768, 224);
    c.lineWidth = 5;
    c.strokeStyle = "#cb9244";
    c.strokeRect(9, 9, 750, 206);
    c.fillStyle = "#ffda84";
    c.font = 'bold 143px "Noto Serif CJK SC",serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(title, 384, 112, 712);
    const map = new T.CanvasTexture(can);
    map.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map }),
    );
    m.position.set(x, y, z);
    p.add(m);
    scene.attach(m);
  }
  // X runs east and positive Z runs south. The two banks have separate
  // contours so the inside of the Shawan bend forms a projecting headland.
  const curve = (points) =>
    new T.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)));
  const sailing = curve([
    [-77, -42],
    [-68, -13],
    [-61, 1],
    [-44, 6],
    [-22, -3],
    [9, -30],
    [37, -46],
    [57, -48],
    [72, -39],
    [78, -20],
    [80, -8],
    [90, 2],
    [106, 6],
    [123, 3],
    [148, -3],
    [160, -4],
    [169, -6.87],
    [172.54, -6.97],
  ]);
  const banks = [
    [
      [-85, -127],
      [-62, -79],
      [-51, -21],
      [-43, -13],
      [-26, -23],
      [0, -47],
      [30, -63],
      [59, -66],
      [78, -59],
      [92, -44],
      [95, -30],
      [92, -21],
      [94, -11],
      [122, -24],
      [144, -23],
      [159, -18],
      [195, -18],
      [241, -31],
      [291, -63],
    ],
    [
      [-145, -99],
      [-106, -60],
      [-87, -6],
      [-77, 14],
      [-57, 25],
      [-36, 24],
      [-11, 10],
      [18, -13],
      [42, -28],
      [55, -27],
      [60, -12],
      [60, 9],
      [76, 25],
      [96, 31],
      [119, 25],
      [152, 15],
      [189, 18],
      [233, 11],
      [280, -21],
    ],
  ];
  const indexAt = (x, z) => {
    let best = 1e8,
      at = 0;
    for (let i = 0; i <= 500; i++) {
      let v = sailing.getPointAt(i / 500),
        d = Math.hypot(v.x - x, v.z - z);
      if (d < best) {
        best = d;
        at = (174 * i) / 500;
      }
    }
    return at;
  };
  const wharfAt = indexAt(-43, 6),
    templeAt = indexAt(100, 5);

  const color = (base, k) => C(base).multiplyScalar(k);
  // Curved ridges, lifted corners and tiled eaves
  function roof(p, x, y, z, w, d, h, flair = false) {
    let v = [],
      idx = [],
      n = flair ? 26 : 10;
    for (const side of [-1, 1]) {
      const start = v.length / 3;
      function pt(u, t) {
        let up = pow(abs(u), 5) * (0.12 + (flair ? 0.96 : 0.25) * t * t);
        return [
          x + u * w * 0.5 * (1 - (flair ? 0.34 : 0.07) * (1 - t)),
          y + h * pow(1 - t, 1.62) + up,
          z + side * t * d * 0.5,
        ];
      }
      for (let j = 0; j <= 6; j++)
        for (let i = 0; i <= n; i++) {
          let u = (2 * i) / n - 1,
            t = j / 6,
            a = pt(u, t);
          v.push(...a);
          if (i && j) {
            let k = start + j * (n + 1) + i;
            idx.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1);
          }
          if (i && (j === 0 || j === 6))
            beam(
              p,
              pt(u - 2 / n, t),
              a,
              j === 0 ? 0.115 : 0.078,
              j === 0 ? gray : wood,
            );
          if (j && (i === 0 || i === n || (flair && i % 2 === 0)))
            beam(
              p,
              pt(u, t - 1 / 6),
              a,
              i === 0 || i === n ? 0.09 : 0.034,
              i === 0 || i === n ? gray : 0x5a5552,
            );
        }
    }
    part(p, geom(v, idx), tile, 0, 0, 0);
    for (let i = -w / 2 + 0.18; i < w / 2 - 0.1; i += 0.28)
      box(
        p,
        x + i,
        y - 0.055 + pow(abs((i * 2) / w), 5) * (flair ? 1.03 : 0.34),
        z + d * 0.48,
        0.085,
        0.1,
        0.42,
        flair ? red : wood,
      );
    if (flair)
      for (let k of [-1, 1]) {
        for (let j = 0; j < 6; j++)
          ball(
            p,
            x + k * (w * 0.33 + j * 0.135),
            y + h + 0.16 + j * j * 0.026,
            z,
            0.17,
            0.15,
            0.15,
            j % 2 ? gold : gray,
          );
        beam(
          p,
          [x + k * w * 0.32, y + h, z],
          [x + k * w * 0.376, y + h + 0.81, z],
          0.074,
          wood,
        );
      }
  }
  function house(x, y, z, w, d, side, high, turn = 0) {
    let g = group(stage, x, y, z);
    g.rotation.y = (side > 0 ? PI : 0) + turn;
    let h = high ? 5.6 : 3.15;
    const cap = abs(sin(x * 3 + z));
    if (cap > 0.63) {
      const cloth = cap > 0.89 ? 0x984f32 : 0xae905f;
      const awning = group(g, 0, 2.75, d * 0.5 + 0.26);
      awning.rotation.x = 0.32;
      box(awning, 0, 0, 0.89, w - 0.25, 0.047, 1.78, cloth);
      for (let j = 0; j < 7; j++)
        beam(
          awning,
          [(j / 6 - 0.5) * (w - 0.3), -0.03, 0],
          [(j / 6 - 0.5) * (w - 0.3), -0.03, 1.83],
          0.036,
          wood,
        );
      for (let i = 0; i < 14; i++)
        box(
          awning,
          (w - 0.25) * (i / 14 - 0.465),
          -0.12,
          1.76,
          (w - 0.25) / 14,
          0.23,
          0.04,
          i % 2 === 0 ? cloth : color(cloth, 0.91),
        ).rotation.x = -0.32;
    }
    if (cap > 0.46 && high) {
      for (let k of [-1, 1]) {
        box(g, k * w * 0.499, 3.56, 0, 0.058, 1.36, 2.41, wood);
        for (let j = -4; j <= 4; j++)
          box(
            g,
            k * (w * 0.5 + 0.038),
            3.6,
            j * 0.24,
            0.08,
            1.15,
            0.186,
            0x49362a,
          );
        box(g, k * (w * 0.5 + 0.22), 4.44, 0, 0.73, 0.14, 2.87, gray);
        box(g, k * (w * 0.5 + 0.079), 3.54, 0, 0.12, 0.076, 2.43, reed);
      }
    }
    box(g, 0, h * 0.5, 0, w, h, d, color(0xc59970, r(0.68, 1.23)));
    for (let j = 0; j < (high ? 2 : 1); j++) {
      let a = j * 2.55 + 0.15;
      box(g, 0, a + 1.38, d / 2 + 0.022, w - 0.12, 1.94, 0.07, black);
      for (let i = -w / 2; i <= w / 2; i += 0.98) {
        box(g, i, a + 1.3, d / 2 + 0.09, 0.14, 2.84, 0.19, wood);
        box(
          g,
          i + 0.4,
          a + 1.42,
          d / 2 + 0.07,
          0.64,
          1.13,
          0.056,
          r() > 0.75 ? 0xc5894e : 0x604736,
        );
        box(g, i + 0.4, a + 1.51, d / 2 + 0.112, 0.76, 0.06, 0.065, wood);
      }
      box(g, 0, a + 2.58, d / 2 + 0.45, w + 0.22, 0.17, 1.25, wood);
      if (high && j === 1) {
        for (let i = -w / 2; i < w / 2; i += 0.35)
          box(g, i, a + 0.55, d / 2 + 0.79, 0.06, 0.92, 0.067, wood);
        box(g, 0, a + 1, d / 2 + 0.79, w, 0.1, 0.1, wood);
      }
    }
    if (r() < 0.44) lantern(g, -w * 0.33, 2.27, d / 2 + 1);
    roof(g, 0, h + 0.1, 0, w + 1, d + 1.9, r(1.05, 1.87));
  }
  const stone = 0xa78e73;
  const trim = craft({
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
  });
  const plants = riverside({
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
  });
  function tree(x, y, z, h) {
    let a = [x, y, z],
      b = [x + 0.18 * h, y + 0.6 * h, z - 0.11 * h];
    beam(stage, a, b, 0.045 * h, wood);
    for (let i = 0; i < 5; i++) {
      let k = r(0, tau),
        end = [
          x + h * 0.32 * cos(k),
          y + r(0.68, 1) * h,
          z + h * 0.32 * sin(k),
        ];
      beam(stage, b, end, 0.022 * h, wood);
      for (let j = 0; j < 9; j++) {
        const o = part(
          stage,
          rock,
          color(j % 2 ? 0x607438 : 0x274536, r(0.63, 1.35)),
          end[0] + r(-0.26, 0.26) * h,
          end[1] + r(-0.15, 0.15) * h,
          end[2] + r(-0.26, 0.26) * h,
          h * r(0.1, 0.24),
          h * r(0.071, 0.17),
          h * r(0.09, 0.24),
        );
        o.rotation.y = k;
        plants.crown(o);
        if (j % 3 === 1)
          beam(stage, end, o.position.toArray(), h * 0.008, wood);
      }
    }
  }
  function derrick(x, y, z, h) {
    const at = (k, t) => [
      x + cos((k * PI) / 2 + 0.78) * (2.2 - 1.84 * t),
      y + t * h,
      z + sin((k * PI) / 2 + 0.78) * (2.2 - 1.84 * t),
    ];
    for (let j = 0; j < 4; j++) {
      beam(stage, at(j, 0), at(j, 1), 0.115, wood);
      for (let k = 0; k < 9; k++) {
        beam(stage, at(j, k / 9), at(j + 1, k / 9), 0.067, wood);
        beam(stage, at(j, k / 9), at(j + 1, (k + 1) / 9), 0.042, wood);
      }
      beam(
        stage,
        at(j, 0.93),
        [x + 7 * cos((j * PI) / 2), y, z + 7 * sin((j * PI) / 2)],
        0.023,
        black,
      );
    }
    box(stage, x, y + h, z, 1.7, 0.24, 1.45, black);
    box(stage, x, y + h + 0.5, z, 0.11, 1.4, 0.13, wood);
  }

  for (let side of [-1, 1]) {
    const bank = curve(banks[side === -1 ? 0 : 1]);
    const line = bank.getSpacedPoints(230);
    const outline = line.map((a) => new T.Vector2(a.x, -a.z));
    for (let [x, z] of side < 0
      ? [
          [344, -185],
          [-48, -195],
        ]
      : [
          [350, 158],
          [-222, 178],
          [-216, -86],
        ])
      outline.push(new T.Vector2(x, -z));
    let g = new T.ExtrudeGeometry(new T.Shape(outline), {
      depth: 3.75,
      bevelEnabled: false,
    });
    g.rotateX(-PI / 2);
    part(stage, g, 0x81715e, 0, -2.35, 0);
    for (let i = 0; i < line.length; i++) {
      const { x, z } = line[i];
      if ((side < 0 && x > 91 && x < 125) || (side > 0 && x > -56 && x < -28))
        continue;
      if (i % 3 === 0 && abs(x + 68) > 14 && !(side < 0 && x > 154 && x < 194))
        plants.bankPlants(x, z);
      for (let j = 0; j < 3; j++)
        part(
          stage,
          rock,
          color(0x77654e, r(0.6, 1.32)),
          x + r(-0.65, 0.65),
          r(-0.45, 0.63),
          z + r(-0.76, 0.76),
          r(0.61, 1.9),
          r(0.64, 1.42),
          r(0.7, 1.5),
        ).rotation.y = r(-0.34, 0.35);
    }
    const len = bank.getLength();
    for (let i = 5; i < len; i += 10.5) {
      const u = i / len,
        q = bank.getPointAt(u),
        a = bank.getTangentAt(u),
        x = q.x,
        z = q.z;
      const out = V(-a.z, 0, a.x).multiplyScalar(side);
      const behind = (k) => q.clone().addScaledVector(out, k);
      const fort = side < 0 && x > 80 && x < 127;
      const works = side < 0 && x > 148 && x < 199;
      const approach = abs(x + 68) < 32 && abs(z + 13) < 20;
      for (let j = 0; j < 2; j++) {
        let h = behind(64 + j * 39);
        if (h.z > -99 && h.z < 65 && h.x > -139 && h.x < 227) continue;
        part(
          stage,
          plants.hill,
          color(0x374e39, r(0.65, 1.12)),
          h.x,
          -8,
          h.z,
          r(18, 39),
          r(21, 45) + j * 11,
          r(19, 32),
        );
      }
      let angle = -Math.atan2(a.z, a.x);
      if (!fort && !works && !approach) {
        let b = behind(5.7);
        if (r() < 0.64)
          house(b.x, 1.4, b.z, r(7, 10), 6, side, r() < 0.61, angle);
        else tree(b.x, 1.4, b.z, r(7, 12));
      }
      if (
        !approach &&
        !fort &&
        !(side === 1 && x > 31 && x < 82) &&
        !(side === -1 && x > 77 && x < 147)
      ) {
        let b = behind(works ? 23 : 15);
        house(b.x, 1.4, b.z, r(7.2, 11), 8, side, true, angle);
        if (x > 142 && r() < 0.57) derrick(b.x + 4, 1.4, b.z, r(15, 27));
      }
      if (
        !approach &&
        !fort &&
        !(side > 0 && x > 35 && x < 85) &&
        !(side < 0 && x > 77 && x < 145)
      )
        for (let j = 0; j < 3; j++) {
          let b = behind(works ? r(19, 25) : r(8, 22));
          tree(b.x + r(-4, 4), 1.3, b.z + r(-3, 3), r(6, 15));
        }
    }
  }
  for (let i = -185; i <= 320; i += 16)
    for (let side of [-1, 1]) {
      for (let k = 0; k < 2; k++)
        part(
          stage,
          plants.hill,
          color(0x385441, r(0.64, 1.05)),
          i,
          -8,
          side * (side < 0 ? 120 : 85) + side * k * 37,
          r(24, 40),
          r(26, 48) + k * 12,
          r(20, 35),
        );
    }
  for (let i = 0; i < 16; i++)
    tree(98 + r(-3, 21), 1.25, r(-52, -37), r(10, 19));
  // Shanhou, now called Xinqiao, crosses the upstream reach.
  const bridge = group(stage, -68, 0, -13);
  bridge.rotation.y = -Math.atan2(43, 16);
  for (let i = -3; i <= 3; i++) {
    const z = 6.35 * i,
      H = 5.88 - 0.31 * abs(i),
      R = 2.82;
    trim.span(bridge, z, H);
    box(bridge, 0, 2.4, z - 3.17, 5.65, 7, 0.76, 0x897057);
    for (let j = 0; j < 19; j++) {
      const a = (PI * j) / 19,
        b = (PI * (j + 1)) / 19;
      const pts = (t) => [z - R * cos(t), H - R - 0.52 + R * sin(t)];
      const [z1, y1] = pts(a),
        [z2, y2] = pts(b);
      const v = [];
      for (const x of [-2.6, 2.6])
        v.push(x, y1, z1, x, y2, z2, x, 6.25, z2, x, 6.25, z1);
      part(
        bridge,
        geom(v, [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 1, 1, 4, 5]),
        color(0x9d896e, r(0.78, 1.1)),
        0,
        0,
        0,
      );
      for (const side of [-1, 1]) {
        const m = (a + b) / 2;
        box(
          bridge,
          side * 2.61,
          H - R - 0.52 + (R + 0.19) * sin(m),
          z - (R + 0.19) * cos(m),
          0.31,
          0.45,
          0.51,
          color(0xb19871, r(0.78, 1.17)),
        ).rotation.x = m - PI / 2;
      }
    }
    for (let side of [-1, 1]) {
      box(bridge, side * 2.6, 6.25, z, 0.48, 0.32, 6.37, 0xc6a077);
      box(bridge, side * 2.6, 7.21, z, 0.21, 0.19, 6.37, 0xa78360);
      for (let j = 0; j < 6; j++) {
        let q = z - 3.17 + (j * 6.35) / 6;
        box(bridge, side * 2.6, 6.8, q, 0.23, 1.12, 0.24, 0xb4936c);
        ball(bridge, side * 2.6, 7.42, q, 0.165, 0.19, 0.165, 0xb4936c);
      }
    }
  }
  box(bridge, 0, 6.21, 0, 5.5, 0.2, 45, 0x8f7657);
  for (const m of [-1, 1]) {
    box(bridge, 0, 3.29, m * 24, 6, 6, 5, 0x80725f);
    for (let j = 0; j < 20; j++)
      box(
        bridge,
        0,
        3.64 - j * 0.12,
        m * (26 + j * 0.5),
        5.55,
        5 - j * 0.22,
        0.53,
        0x988369,
      );
  }
  const temple = group(stage, 108, 0, -20.65);
  temple.rotation.y = 0.445;

  function wall(p, x, y, z, w, h, d) {
    box(p, x, y + h / 2, z, w, h, d, 0x6b594a);
    for (let j = 0; j < h / 0.46; j++)
      for (let k = 0; k < w / 1.28; k++) {
        let px = x - w / 2 + 0.64 + k * 1.28 + (j % 2) * 0.39;
        box(
          p,
          px,
          y + j * 0.46 + 0.21,
          z + d / 2,
          1.26,
          0.445,
          r(0.13, 0.19),
          color(stone, r(0.74, 1.16)),
        );
      }
  }
  wall(temple, 0, -0.75, -4.6, 30, 7.1, 16);
  for (const side of [-1, 1]) {
    let corner = group(temple, side * 14.96, 0, -4.6);
    corner.rotation.y = (side * PI) / 2;
    wall(corner, 0, -0.72, 0, 16, 7.06, 0.21);
    for (let i = 0; i < 3; i++)
      plants.ivy(corner, i * 3 - 5, 5.9, 0.24, 1.3 + 0.49 * i);
  }
  for (const [x, y, h] of [
    [-12, 5.63, 2.29],
    [-10.8, 5.96, 1.04],
    [4.51, 3.51, 1.76],
    [12.6, 5.81, 3.67],
    [13.52, 5.79, 1.72],
    [-5.65, 1.38, 0.78],
  ])
    plants.ivy(temple, x, y, 3.58, h);
  box(temple, 0, 6.47, -4.58, 30.6, 0.42, 16.8, 0xb39e80);
  for (let j = -15; j <= 15; j++) {
    box(temple, j, 7, 3.61, 0.17, 0.85, 0.17, stone);
    if (j % 3 === 0) ball(temple, j, 7.47, 3.61, 0.15, 0.15, 0.15, stone);
  }
  box(temple, 0, 7.35, 3.61, 30.1, 0.13, 0.16, stone);
  function pavilion(x, y, z, w, d, h, typ) {
    const g = group(temple, x, y, z);
    box(
      g,
      0,
      h * 0.44,
      -1,
      w - 0.51,
      h * 0.9,
      d - 2,
      typ ? 0x47261c : 0xd5ad81,
    );
    box(g, 0, h * 0.89, 0, w + 0.72, 0.29, d + 0.55, red);
    for (let k = 0; k <= 8; k++) {
      let X = w * (k / 8 - 0.5);
      box(g, X, h / 2, d * 0.5, 0.24, h, 0.25, red);
      for (let j = 0; j < 3; j++)
        box(
          g,
          X,
          h - 0.3 - j * 0.24,
          d * 0.5,
          0.95 - 0.25 * j,
          0.17,
          1.42 - 0.25 * j,
          j === 1 ? gold : wood,
        );
      if (k % 2 === 1) lantern(g, X, h - 1.34, d * 0.5 + 0.17, 1.17);
    }
    for (let k = 0; k < 44; k++) {
      let X = w * (k / 44 - 0.5);
      box(
        g,
        X,
        h * 0.46,
        d * 0.5 - 0.7,
        0.063,
        h * 0.82,
        0.075,
        k % 5 === 0 ? gold : wood,
      );
      box(g, X, 0.6, d * 0.5, 0.071, 1.09, 0.071, wood);
    }
    for (let j of [0.15, 1.16, h - 0.17])
      box(g, 0, j, d * 0.5, w + 0.22, 0.14, 0.16, j === 1.16 ? gold : red);
    if (h > 3) trim.gallery(g, w, d, h, typ);
    roof(g, 0, h, 0, w + 2.5, d + 2.5, typ ? 3.12 : 1.89, true);
  }
  pavilion(0, 6.65, -2.67, 13.8, 8.3, 5.15, true);
  for (let k of [-1, 1]) {
    pavilion(k * 10.48, 6.65, -3.32, 6.9, 8.4, 3.56, false);
    pavilion(k * 10.48, 9.98, -5.9, 4.56, 4.5, 2.09, false);
    for (let i = 0; i < 6; i++)
      lantern(temple, k * 13.68, 7.6 + i * 0.94, 2, 0.84);
    beam(temple, [k * 13.68, 6.7, 1.85], [k * 13.68, 13.3, 1.85], 0.072, wood);
  }
  trim.templeTrim(temple);
  sign(temple, "王 爺 廟", 0, 10.04, 1.94, 4.32, 1.21);
  // Loading stairs and piers
  function quay(x, z, w) {
    const g = group(stage, x, 0, z);
    if (x === -43) g.rotation.y = PI;
    wall(g, 0, -0.45, -2, w, 1.96, 5);
    for (let i = 0; i < 9; i++)
      box(
        g,
        x === -43 ? -3 : 0,
        1.44 - 0.18 * i,
        1 + i * 0.39,
        6,
        0.23,
        1.1,
        stone,
      );
    for (let i = -w / 2; i <= w / 2; i += 2)
      if (abs(i) > 3 && (i < (x === -43 ? -6 : 0) || i > 14)) {
        beam(g, [i, -0.3, 0.97], [i, 2.17, 0.97], 0.149, wood);
        for (let k = 0; k < 4; k++)
          beam(
            g,
            [i, 1.78 + k * 0.057, 0.97],
            [i, 1.82 + k * 0.057, 0.97],
            0.161,
            reed,
          );
      }
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 6; i++)
        ball(
          g,
          -w * 0.296 + i * 0.52,
          1.79 + j * 0.43,
          -3.55,
          0.354,
          0.265,
          0.29,
          0xd8be92,
        );
  }
  quay(-43, 21.55, 27);
  quay(174, -12.85, 34);
  const shed = group(stage, 174, 1.54, -24.1);
  box(shed, 0, -0.18, 1.6, 26, 0.32, 17, 0x927354);
  for (let i = -25; i <= 25; i++)
    box(
      shed,
      0,
      -0.038,
      i * 0.28,
      21,
      0.074,
      0.268,
      color(0x886349, r(0.74, 1.13)),
    );
  for (let k of [-1, 1])
    for (let i = -3; i <= 3; i++)
      box(shed, k * 10, 2, i * 2, 0.32, 4, 0.33, wood);
  for (let k = -10; k <= 10; k += 2.5) {
    for (let j of [-6, 6]) {
      if (k !== 0 || j !== 6) box(shed, k, 2, j, 0.27, 4.5, 0.3, wood);
      if (j === 6 && k !== 0 && k % 5 === 0) lantern(shed, k, 3.24, j + 0.22);
    }
    box(shed, k, 4, 0, 0.19, 0.22, 13.6, wood);
    for (let j of [-1, 1])
      beam(shed, [k, 3.98, j * 6], [k, 6.46, 0], 0.123, wood);
  }
  box(shed, 0, 4, 6, 22, 0.33, 0.36, wood);
  box(shed, 0, 1.2, -6.2, 20, 2.45, 0.27, 0xac8966);
  for (let j = -40; j < 41; j++)
    box(shed, j * 0.25, 3.18, -6.1, 0.09, 1.85, 0.12, black);
  roof(shed, 0, 4.24, 0, 23, 15, 2.67);
  sign(shed, "盐 灶", 0, 3.47, 6.31, 2.71, 0.93);
  derrick(159, 1.4, -19, 22);
  derrick(188, 1.4, -22, 25);
  const darkPatch = (parent, x, y, z, w, h) => {
    let patch = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        map: mist,
        color: 0x23130b,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      }),
    );
    patch.rotation.x = -PI / 2;
    patch.position.set(x, y, z);
    parent.add(patch);
    return patch;
  };

  const smoke = document.createElement("canvas");
  smoke.width = smoke.height = 96;
  const ctx = smoke.getContext("2d"),
    grad = ctx.createRadialGradient(48, 48, 0, 48, 48, 47);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.42, "#ffffff69");
  grad.addColorStop(1, "#ffffff00");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 96, 96);
  const mist = new T.CanvasTexture(smoke);
  const workshop = boilingHouse({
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
  });
  const { pans } = workshop;
  // Wood-hulled brine boats with barrel-vaulted bamboo covers
  function hull(p, canopy = true, visitor = false) {
    trim.boat(p, canopy, visitor);
    for (let i = -8; i <= 8; i++) {
      let u = i / 8,
        y = 0.3 * pow(u, 4),
        w = 1.73 * (1 - 0.71 * u * u);
      box(p, i * 0.42, y + 0.22, 0, 0.44, 0.55, w * 0.88, wood);
      box(p, i * 0.42, y + 0.52, 0, 0.409, 0.082, w * 0.98, reed);
      for (let k of [-1, 1])
        box(p, i * 0.42, y + 0.54, (k * w) / 2, 0.44, 0.19, 0.082, black);
      if (canopy && i >= -4 && i <= 3)
        for (let j = 0; j < 12; j++) {
          let a = (PI * (j + 0.5)) / 12;
          box(
            p,
            i * 0.42,
            0.58 + 1.02 * sin(a),
            0.83 * cos(a),
            0.422,
            0.26,
            0.088,
            i % 2 ? 0x92633b : 0xb88650,
          ).rotation.x = -a;
          if (i % 2 === 0)
            box(
              p,
              i * 0.42 - 0.18,
              0.58 + 1.096 * sin(a),
              0.9 * cos(a),
              0.057,
              0.292,
              0.058,
              wood,
            ).rotation.x = -a;
        }
    }
    if (canopy) {
      beam(p, [1.8, 0.52, 0], [1.8, 2.09, 0], 0.042, wood);
      lantern(p, 1.8, 1.76, 0.17, 0.68);
    }
  }
  for (let [x, z, a] of [
    [-27, 16, 0.23],
    [-21, -15, 0.67],
    [9, -17, 0.59],
    [43, -58, 0.1],
    [63.9, -33, -0.92],
    [68, -14, -1.28],
    [72, 4, -1.04],
    [79, 12, -0.76],
    [86, 16, -0.26],
    [114, 15, 0.35],
    [120, 13, 0.35],
    [125, -11, 0.51],
    [142, -15, 0.19],
    [160, 8, 0],
    [192, 8, 0],
  ]) {
    const g = group(stage, x, 0, z);
    g.rotation.y = a;
    hull(g);
  }
  plants.finish();
  batch(false);

  // Joint targets are computed in each worker's local frame. Both hands track the tool.
  const clothing = new Map();
  const wicker = new T.CylinderGeometry(0.263, 0.19, 0.325, 18, 1, true),
    band = new T.TorusGeometry(1, 0.037, 5, 18);
  function worker(x, y, z, angle, type, index, station = 0) {
    const g = group(actors, x, y, z);
    g.rotation.y = angle;
    const cloth = [0x364d59, 0xc49b68, 0x995535, 0x55594b][index % 4],
      legs = 0x313037,
      skin = 0xa65b38;
    if (type !== "oar") darkPatch(g, 0, 0.025, 0, 1.46, 0.88);
    const spine = group(g),
      head = group(spine, 0.056, 0.716, 0);
    function taper(parent, x, y, z, top, bot, h, c, wide = 1) {
      const key = [top, bot, h].join("/");
      if (!clothing.has(key))
        clothing.set(key, new T.CylinderGeometry(top, bot, h, 16));
      return part(parent, clothing.get(key), c, x, y, z, wide, 1, 1);
    }
    taper(spine, 0, 0.309, 0, 0.209, 0.164, 0.49, cloth, 0.707);
    ball(spine, 0, 0.527, 0, 0.139, 0.091, 0.215, cloth);
    taper(spine, 0, 0.066, 0, 0.164, 0.195, 0.19, cloth, 0.78);
    taper(spine, 0, 0.16, 0, 0.167, 0.169, 0.064, black, 0.79);
    box(spine, 0.092, 0.064, 0.098, 0.044, 0.19, 0.045, wood).rotation.z = 0.14;
    ball(spine, 0.045, 0.61, 0, 0.071, 0.117, 0.074, skin);
    ball(head, 0.008, 0.005, 0, 0.102, 0.132, 0.094, skin);
    ball(head, 0.033, -0.045, 0, 0.082, 0.085, 0.081, skin);
    ball(head, -0.015, 0.041, 0, 0.103, 0.118, 0.102, black);
    ball(head, 0.106, -0.014, 0, 0.026, 0.025, 0.019, skin);
    for (let k of [-1, 1]) {
      ball(head, 0.082, 0.009, k * 0.047, 0.019, 0.007, 0.012, black);
      ball(head, -0.016, -0.004, k * 0.094, 0.019, 0.034, 0.014, skin);
    }
    if (index % 3 !== 1) {
      taper(head, 0, 0.153, 0, 0.024, 0.301, 0.142, reed);
      taper(head, 0, 0.079, 0, 0.304, 0.3, 0.017, 0x93633b);
      for (let k = 0; k < 14; k++)
        beam(
          head,
          [0, 0.23, 0],
          [0.299 * cos(k * 0.45), 0.089, 0.299 * sin(k * 0.45)],
          0.004,
          0x824e28,
        );
      for (let k of [-1, 1])
        beam(head, [0, 0.076, 0.146 * k], [0.057, -0.119, 0], 0.004, wood);
    } else {
      for (let i = 0; i < 4; i++)
        ball(
          head,
          -0.014,
          0.067 + i * 0.023,
          0,
          0.132 - i * 0.007,
          0.052,
          0.115,
          0xdfc6a1,
        ).rotation.z = i * 0.21;
      ball(head, -0.108, 0.053, 0.067, 0.064, 0.047, 0.039, 0xd9bf94);
    }
    trim.costume(spine, head, index, index % 3 !== 1);
    function limb(a, b, ra, rb, c, d) {
      const top = taper(g, 0, 0, 0, ra * 0.91, ra, a, c);
      const lower = taper(g, 0, 0, 0, rb * 0.56, rb, b, d);
      const joint = ball(g, 0, 0, 0, ra * 0.87, ra * 0.93, ra * 0.87, c);
      function align(o, u, v, h) {
        const D = v.clone().sub(u);
        o.position.lerpVectors(u, v, 0.5);
        o.scale.y = (D.length() + 0.045) / h;
        o.quaternion.setFromUnitVectors(axis, D.normalize());
      }
      return (A, B, bend) => {
        const dir = B.clone().sub(A),
          dist = dir.length();
        dir.normalize();
        const along = clamp((a * a - b * b + dist * dist) / (2 * dist), 0, a);
        let knee = A.clone()
          .addScaledVector(dir, along)
          .addScaledVector(
            bend.addScaledVector(dir, -bend.dot(dir)).normalize(),
            sqrt(max(0, a * a - along * along)),
          );
        joint.position.copy(knee);
        align(top, A, knee, a);
        align(lower, knee, B, b);
      };
    }
    let sides = [-1, 1].map((k) => {
      let foot = group(g);
      ball(foot, 0.032, -0.04, 0, 0.142, 0.042, 0.056, legs);
      box(foot, 0.033, -0.072, 0, 0.237, 0.018, 0.097, reed);
      let hand = ball(g, 0, 0, 0, 0.055, 0.042, 0.037, skin);
      return {
        k,
        foot,
        hand,
        leg: limb(0.421, 0.43, 0.097, 0.08, legs, legs),
        arm: limb(0.306, 0.295, 0.069, 0.051, cloth, skin),
      };
    });
    const yoke = group(g),
      loads = [];
    if (type === "carry") {
      for (let i = -8; i < 8; i++)
        beam(
          yoke,
          [i * 0.112, -0.0014 * i * i, 0],
          [(i + 1) * 0.112, -0.0014 * (i + 1) ** 2, 0],
          0.022,
          reed,
        );
      for (let k of [-1, 1]) {
        const load = group(yoke, 0.823 * k, -0.078, 0);
        loads.push(load);
        for (let j of [-1, 1])
          for (let a of [-1, 1])
            beam(load, [0, 0, 0], [j * 0.18, -0.653, a * 0.15], 0.0078, wood);
        const basket = group(load, 0, -0.628, 0);
        load.userData.basket = basket;
        if (station !== 2)
          for (let u = 0; u < 24; u++) {
            const a = (u * tau) / 24;
            beam(
              basket,
              [0.264 * cos(a), 0, 0.264 * sin(a)],
              [0.194 * cos(a + 0.084), -0.316, 0.194 * sin(a + 0.084)],
              0.006,
              u % 4 === 0 ? 0xdaa361 : 0xbd8444,
              true,
            );
          }
        part(basket, wicker, 0x9c6131, 0, -0.1625, 0);
        part(basket, pipe, wood, 0, -0.31, 0, 0.194, 0.021, 0.194);
        for (let i = 0; i < 7; i++) {
          const rad = 0.267 - i * 0.011;
          part(
            basket,
            band,
            i % 3 === 0 ? wood : reed,
            0,
            -i * 0.05,
            0,
            rad,
            rad,
            rad,
          ).rotation.x = PI / 2;
        }
        load.userData.salt = ball(basket, 0, 0, 0, 0.24, 0.09, 0.235, 0xeee2c4);
      }
    }
    const blade =
      type === "stir" ? box(g, 0, 0, 0, 0.187, 0.22, 0.036, 0x976238) : null;
    const tool =
      type === "carry" ? null : beam(g, [0, 0, 0], [1, 1, 1], 0.024, reed);
    ticks.push((t) => {
      if (station === 2 && distance >= 95) return;
      const walk = type === "carry",
        state = walk
          ? station === 2
            ? crossing(t, index)
            : porter(t, index, station)
          : null,
        step = walk ? state.stride : t * 0.82 + index * 0.31,
        th = tau * step;
      if (walk) {
        g.position.x = state.x;
        g.position.z = state.z;
        g.rotation.y = state.yaw;
      }
      const rowing = type === "oar" ? (g.userData.speed ?? 0) : 1;
      const swing = sin(1.86 * t + index) * rowing,
        bend = walk
          ? 0.2 + 0.17 * state.stand + 0.027 * sin(2 * th)
          : 0.25 + 0.17 * swing;
      spine.position.set(
        0,
        walk
          ? 0.867 - 0.15 * state.stand - 0.026 * cos(2 * th - 0.76)
          : 0.819 - 0.028 * swing,
        walk ? 0.023 * sin(th) : 0,
      );
      spine.rotation.set(walk ? 0.03 * sin(th) : 0, 0.067 * cos(th), -bend);
      head.rotation.z =
        bend * 0.48 + 0.037 * cos(2 * th) - (walk ? 0.19 * state.stand : 0);
      head.rotation.y =
        0.125 * sin(0.79 * t + index * 2.61) -
        (walk ? 0.61 * state.stand : type === "stir" ? 0.25 : 0);
      const point = (o, p) =>
        V(...p)
          .applyQuaternion(o.quaternion)
          .add(o.position);
      yoke.position.copy(point(spine, [0.005, 0.607, 0.143]));
      yoke.rotation.z = 0.035 * sin(th + 0.4) + 0.015 * cos(2 * th);
      loads.forEach(
        (o, j) =>
          (o.rotation.z =
            0.083 * sin(th - 0.62 + j * 0.22) -
            yoke.rotation.z +
            0.033 * sin(th * 2)),
      );
      if (walk) {
        yoke.position.z += state.stand * 0.24;
        yoke.position.x -= 0.18 * state.stand;
        for (const load of loads) {
          const { salt, basket } = load.userData;
          basket.rotation.x = state.tip * 1.79;
          const u = max(0.0001, state.loaded);
          salt.scale.set(0.24 * sqrt(u), 0.09 * u, 0.235 * sqrt(u));
          salt.position.y = -0.29 * (1 - u);
        }
      }
      let A, B;
      if (tool) {
        A = V(0.05 + 0.13 * swing, 1.47 - 0.09 * swing, 0.19);
        B =
          type === "stir"
            ? V(1.38 + 0.47 * swing, 0.88, 0.32 * cos(t * 1.86 + index))
            : V(
                0.32 + 1.06 * swing,
                -0.17 - 0.56 * rowing,
                0.88 + 0.28 * rowing,
              );
        if (type === "stir") {
          const p = A.clone()
            .lerp(B, (1.54 + 1.013 - y - A.y) / (B.y - A.y))
            .applyQuaternion(g.quaternion)
            .add(g.position);
          workshop.contact(index, p.x, p.z);
          blade.position.lerpVectors(A, B, 0.83);
          blade.rotation.set(-0.09, 0.26 * sin(t * 1.86 + index), 0.47);
        }
        tool.position.lerpVectors(A, B, 0.5);
        tool.scale.y = A.distanceTo(B);
        tool.quaternion.setFromUnitVectors(axis, B.clone().sub(A).normalize());
      }
      for (let { k, foot, hand, arm, leg } of sides) {
        let ph = (step + (k < 0 ? 0.5 : 0)) % 1;
        let ankle = V(0.204 * k, 0.082, 0.117 * k);
        if (walk) {
          let flight = clamp((ph - 0.59) / 0.41, 0, 1);
          ankle.x = 0.314 - ph * 1.12 + 1.12 * smoothstep(flight, 0, 1);
          ankle.y +=
            0.142 * sin(PI * flight) +
            0.043 * smoothstep(ph, 0.48, 0.6) * (1 - flight);
          foot.rotation.z =
            0.15 * (1 - smoothstep(ph, 0, 0.09)) -
            0.49 * smoothstep(ph, 0.46, 0.68) +
            0.64 * smoothstep(ph, 0.68, 0.99);
          ankle.lerp(V(0.14 * k, 0.082, 0.117 * k), 1 - state.speed);
          foot.rotation.z *= state.speed;
        }
        foot.position.copy(ankle);
        leg(point(spine, [0, 0.002, 0.092 * k]), ankle, V(1, 0, 0.13 * k));
        let H = walk
          ? k === 1
            ? point(yoke, [0.461, -0.025, 0])
            : V(0.093 + 0.201 * cos(th), 0.904 + 0.048 * sin(th), -0.256)
          : A.clone().lerp(B, k === 1 ? 0.06 : type === "stir" ? 0.37 : 0.201);
        hand.position.copy(H);
        arm(point(spine, [0, 0.522, 0.184 * k]), H, V(-0.47, -1, k * 0.24));
      }
    });
    return g;
  }
  for (let dock = 0; dock < 2; dock++)
    for (let i = 0; i < 4; i++) worker(0, 1.536, 0, 0, "carry", i, dock);
  worker(167.39, 1.57, -22.72, 0.797, "stir", 0);
  worker(177.96, 1.57, -28.87, -0.748, "stir", 1);
  const bow = group(actors);
  hull(bow, false, true);
  traffic({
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
  });
  batch(true);
  const bridgePath = group(actors);
  bridgePath.position.copy(bridge.position);
  bridgePath.rotation.copy(bridge.rotation);
  for (let i = 0; i < 7; i++)
    bridgePath.add(worker(0, 6.32, 0, 0, "carry", i, 2));
  batch(true, true);

  const stations = [0, wharfAt, templeAt, 171, 186];
  const keys = new Set(),
    hold = new Set(),
    origin = V(174, 3.12, -15.4);
  // Distances are in scene units. The final twelve move from the steps to the pans.
  let distance = 0,
    time = 0,
    free = false,
    heading = 0,
    pitch = 0,
    auto = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const btn = (id) => document.getElementById(id);
  const stops = Array.from(document.querySelectorAll("[data-stop]"));
  const scroll = btn("progress"),
    play = btn("play"),
    land = btn("land"),
    pad = btn("pad");
  let index = -1;
  function setPlay(enabled) {
    auto = enabled;
    play.dataset.running = String(auto);
    play.setAttribute(
      "aria-label",
      distance >= 186
        ? play.dataset.replay
        : auto
          ? play.dataset.pause
          : play.dataset.start,
    );
    play.title = play.getAttribute("aria-label");
  }
  function seek(n, go = false) {
    distance = clamp(n, 0, 186);
    free = false;
    heading = pitch = 0;
    origin.set(174, 3.12, -15.4);
    setPlay(go);
    if (distance >= 186) {
      free = true;
      viewButtons.forEach((b) =>
        b.setAttribute("aria-current", String(b.dataset.view === "saltworks")),
      );
      origin.set(174, 3.12, -22.6);
    }
  }
  const views = {
    saltworks: [174, -22.6],
    brine: [171.1, -23.2, 168.4, -23.85, -0.22],
    winch: [176.24, -21.89, 176.55, -27.87, 0.034],
    scales: [175.46, -20.95, 179.22, -22.8, -0.15],
    wharf: [186.37, -13.33, 183.4, -11.86, -0.323],
  };
  const viewButtons = document.querySelectorAll("[data-view]");
  function visit(id) {
    if (id === "temple") {
      seek(templeAt);
      return;
    }
    if (id === "bridge") {
      seek(0);
      return;
    }
    if (id === "landing") {
      seek(171);
      return;
    }
    if (!Object.hasOwn(views, id)) return;
    seek(186);
    const [x, z, tx, tz, tilt] = views[id];
    origin.set(x, 3.12, z);
    if (tx !== undefined) {
      heading =
        Math.atan2(tz - z, tx - x) +
        PI / 2 +
        (camera.aspect < 0.83 ? 1.39 : 1.225);
      pitch = tilt + 0.139;
    }
    viewButtons.forEach((b) =>
      b.setAttribute("aria-current", String(b.dataset.view === id)),
    );
  }
  for (const b of viewButtons) b.onclick = () => visit(b.dataset.view);
  window.addEventListener("hashchange", () => visit(location.hash.slice(1)));
  function updateInterface() {
    const j =
      distance < wharfAt - 12
        ? 0
        : distance < templeAt - 31
          ? 1
          : distance < templeAt + 20
            ? 2
            : distance < 175
              ? 3
              : 4;
    const place = free && origin.z > -17 ? 3 : j;
    if (index !== place) {
      index = place;
      stops.forEach((s, i) =>
        s.setAttribute("aria-current", String(i === place)),
      );
      btn("place").textContent = stops[place].dataset.name;
      btn("caption").textContent = stops[place].dataset.info;
      btn("plate").hidden = place === 0;
      if (place !== 0) btn("plate").src = stops[place].dataset.photo;
      btn("archive").href = stops[place].dataset.link;
    }
    if (hearing) tune();
    if (!scroll.matches(":active")) scroll.value = distance;
    scroll.style.setProperty("--pos", distance / 1.86 + "%");
    const label = free ? land.dataset.back : land.dataset.enter;
    if (land.textContent !== label) land.textContent = label;
    land.hidden = distance < 156;
    pad.hidden = btn("benches").hidden = !free;
  }
  let lastShadow = -1;
  renderer.shadowMap.autoUpdate = false;
  function draw(dt) {
    time += dt;
    const key = (name) => keys.has(name) || hold.has(name);
    if (auto) {
      // Drift by the landing long enough to see a change of boats.
      distance +=
        dt *
        (distance < 163
          ? distance > templeAt - 20 && distance < templeAt + 14
            ? 2.65
            : 3.36
          : distance < 168
            ? 2
            : distance < 172
              ? 0.175
              : distance < 174
                ? 2
                : 2.2);
      if (distance >= 186) seek(186);
    }
    const advance =
      Number(key("w") || key("arrowup")) - Number(key("s") || key("arrowdown"));
    const side = Number(key("a")) - Number(key("d"));
    heading +=
      dt * (Number(key("arrowright")) - Number(key("arrowleft"))) * 1.56;
    if (!free && advance) {
      distance = clamp(distance + advance * dt * 8, 0, 186);
      if (distance >= 186) seek(186);
    }

    const u = min(1, distance / 174),
      route = sailing.getPointAt(u),
      fwd = sailing.getTangentAt(u);
    const x = route.x,
      bend = route.z,
      atDock = smoothstep(distance, 154, 174);
    const boatYaw = Math.atan2(fwd.z, fwd.x);
    bow.position.set(
      x - 0.44 * fwd.x,
      0.03 * sin(time * 1.7),
      bend - 0.44 * fwd.z,
    );
    bow.rotation.set(
      0.015 * sin(time * 1.37),
      -boatYaw,
      0.009 * sin(time * 1.74),
      "YXZ",
    );
    let yaw = boatYaw,
      dip = -0.046;
    function face(dx, dz, k) {
      const delta = Math.atan2(dz, dx) - yaw;
      yaw += Math.atan2(sin(delta), cos(delta)) * k;
    }
    const wharf =
      smoothstep(distance, wharfAt - 11, wharfAt - 2) *
      (1 - smoothstep(distance, wharfAt, wharfAt + 9));
    face(-50 - x, 22 - bend, wharf);
    const wide =
      smoothstep(distance, templeAt - 24, templeAt - 6) *
      (1 - smoothstep(distance, templeAt + 6, templeAt + 19));
    face(109 - x, -19 - bend, wide);
    face(183.4 - x, -12.35 - bend, atDock);
    dip +=
      0.13 * (1 - smoothstep(distance, 12, 19)) +
      0.038 * wharf +
      0.29 * wide -
      0.027 * atDock;
    const climb = smoothstep(distance, 174, 180);
    camera.position.set(
      x + (174 - x) * climb,
      1.78 +
        0.035 * sin(time * 1.8) +
        0.88 * wide +
        atDock * 0.8 +
        0.54 * climb,
      bend - 8.43 * climb - 7.2 * smoothstep(distance, 180, 186),
    );
    if (distance > 174) {
      face(0, -1, climb);
      yaw -=
        (camera.aspect < 0.83 ? 1.39 : 1.225) * smoothstep(distance, 181, 186);
      dip = -0.073 * (1 - climb) - 0.139 * smoothstep(distance, 181, 186);
    }
    if (free) {
      const theta = yaw + heading;
      let nx =
        origin.x + dt * 2.74 * (advance * cos(theta) + side * sin(theta));
      let nz =
        origin.z + dt * 2.74 * (advance * sin(theta) - side * cos(theta));
      if (origin.x > 182.8) nz = max(-16.74, nz);
      nx = clamp(nx, 165.2, nz > -16.8 ? 189.8 : 182.8);
      nz = clamp(nz, -29.24, -13.11);
      function avoid(cx, cz, rad) {
        let a = nx - cx,
          b = nz - cz,
          d = Math.hypot(a, b);
        if (d < rad && d > 0.00001) {
          nx = cx + (a * rad) / d;
          nz = cz + (b * rad) / d;
        }
      }
      for (const [cx, cz] of pans) avoid(cx, cz, 1.66);
      for (let i = -3; i <= 3; i++)
        if (i !== 0) avoid(174 + i * 2.5, -18.1, 0.44);
      for (const [cx, cz, rad] of workshop.obstacles)
        avoid(174 + cx, -24.1 + cz, rad);
      avoid(167.39, -22.72, 0.52);
      avoid(177.96, -28.87, 0.52);
      origin.set(nx, 3.12, nz);
      camera.position.copy(origin);
    }
    yaw += heading;
    dip = clamp(dip + pitch, -1.27, 1.24);
    camera.rotation.set(dip, -PI / 2 - yaw, 0, "YXZ");
    sky.position.copy(camera.position);
    const sunX = Math.round(x / 7) * 7;
    const sunZ = x > 150 ? -22 : Math.round(bend / 7) * 7;
    if (
      sun.target.position.x !== sunX ||
      sun.target.position.z !== sunZ ||
      time - lastShadow >= 1 / 16
    ) {
      renderer.shadowMap.needsUpdate = true;
      lastShadow = time;
    }
    sun.target.position.set(sunX, 1, sunZ);
    sun.position.copy(sun.target.position).addScaledVector(direction, 73);
    water.material.uniforms.time.value = time * 0.57;
    // Looking into the room, the raised quay and sill occlude the river.
    const indoors =
      free && origin.z < -20 && sin(yaw) < -0.28 && camera.aspect < 2.25;
    water.visible = !indoors && (!free || sin(yaw) > -0.84 || origin.z > -18);
    workshop.details.visible = distance > 142;
    workshop.brine.visible =
      distance > 171 && !(free && sin(yaw) > 0.3 && origin.z > -19);
    for (const fn of ticks) fn(time);
    actors.updateMatrixWorld(true);
    for (const [g, a, onBridge] of animated) {
      if (onBridge) {
        g.visible = distance < 95;
        if (!g.visible) continue;
      }
      // Compact the visible instance prefix. Re-upload colors only if
      // its membership changes, to keep each fitting matched to its tint.
      let count = 0,
        changed = false;
      for (let j = 0; j < a.length; j++) {
        const o = a[j],
          e = o.matrixWorld.elements;
        const dx = e[12] - camera.position.x,
          dz = e[14] - camera.position.z;
        if (
          dx * dx + dz * dz > (indoors ? 41 * 41 : 138 * 138) ||
          o.scale.x < 0.0002
        ) {
          o.active = false;
          continue;
        }
        if (o.slot !== count || !o.active) changed = true;
        o.slot = count;
        o.active = true;
        g.setMatrixAt(count, o.matrixWorld);
        if (changed) g.setColorAt(count, o.tint);
        count++;
      }
      if (changed) g.instanceColor.needsUpdate = true;
      g.count = count;
      g.instanceMatrix.needsUpdate = true;
    }
    for (const g of reaches) {
      const sphere = g.boundingSphere;
      g.visible =
        camera.position.distanceTo(sphere.center) - sphere.radius <
        (indoors ? 80 : 180);
    }
    renderer.render(scene, camera);
    updateInterface();
  }
  function resize() {
    renderer.setPixelRatio(
      min(
        devicePixelRatio,
        1.5,
        Math.sqrt(2150000 / (innerWidth * innerHeight)),
      ),
    );
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = innerWidth < innerHeight ? 73 : 57;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);
  stops.forEach((s, i) => (s.onclick = () => seek(stations[i])));
  scroll.oninput = () => seek(+scroll.value);
  play.onclick = () => {
    if (distance >= 186) seek(0, true);
    else {
      heading = pitch = 0;
      setPlay(!auto);
    }
  };
  land.onclick = () => seek(free ? 174 : 186);
  btn("center").onclick = () => {
    heading = pitch = 0;
    if (free) visit("saltworks");
  };
  // Audio starts only after the visitor requests it.
  const sound = btn("sound");
  const sounds = ["river", "fire"].map((id) => {
    const audio = new Audio("/films/" + id + ".m4a");
    audio.loop = true;
    audio.preload = "none";
    return audio;
  });
  let hearing = false;
  function tune() {
    const amount = free
      ? smoothstep(-origin.z, 15, 21)
      : smoothstep(distance, 161, 186);
    sounds[0].volume = 0.68 - 0.57 * amount;
    sounds[1].volume = 0.74 * amount;
  }
  function listen() {
    sound.setAttribute("aria-pressed", String(hearing));
    tune();
    for (let audio of sounds) {
      if (hearing && !document.hidden)
        audio.play().catch((err) => {
          if (err.name !== "AbortError") {
            hearing = false;
            listen();
          }
        });
      else audio.pause();
    }
  }
  sound.onclick = () => {
    hearing = !hearing;
    listen();
  };
  document.addEventListener("visibilitychange", listen);
  let pointer = null;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointer = [e.clientX, e.clientY];
  };
  canvas.onpointermove = (e) => {
    if (pointer) {
      heading -= (e.clientX - pointer[0]) * 0.005;
      pitch = clamp(pitch + (e.clientY - pointer[1]) * 0.004, -1.3, 1.3);
      pointer = [e.clientX, e.clientY];
    }
  };
  canvas.onlostpointercapture = () => (pointer = null);
  canvas.onwheel = (e) => {
    e.preventDefault();
    if (!free) seek(distance + e.deltaY * 0.038);
  };
  for (let el of pad.querySelectorAll("button")) {
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      hold.add(el.dataset.key);
    };
    el.onlostpointercapture = () => hold.delete(el.dataset.key);
  }
  window.addEventListener("keydown", (e) => {
    if (
      (e.target === scroll && e.key.startsWith("Arrow")) ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      btn("notes").open
    )
      return;
    let k = e.key.toLowerCase();
    if (k === " " && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      play.click();
    }
    if (
      [
        "w",
        "s",
        "a",
        "d",
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
      ].includes(k)
    ) {
      e.preventDefault();
      keys.add(k);
      if (["w", "s", "arrowup", "arrowdown"].includes(k)) setPlay(false);
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  window.addEventListener("blur", () => {
    keys.clear();
    hold.clear();
  });
  setPlay(auto);
  visit(location.hash.slice(1));
  let last = performance.now();
  function loop(now) {
    const dt = clamp((now - last) * 0.001, 0, 0.1);
    last = now;
    if (!document.hidden && !btn("notes").open) draw(dt);
    requestAnimationFrame(loop);
  }
  draw(0);
  requestAnimationFrame(loop);
}
