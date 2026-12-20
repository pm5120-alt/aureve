import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
  type Texture,
} from "three";

export type Cut = "round" | "emerald" | "oval";
export type Stone = "diamond" | "champagne" | "emerald" | "ruby" | "sapphire";
export type Metal = "gold" | "rose" | "platinum";

export const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Procedural faceted gem ---------- */
type Level = [y: number, r: number, phase: number];
const PROFILES: Record<
  Cut,
  { n: number; sx: number; sz: number; square: number; levels: Level[]; scale: number }
> = {
  round: {
    n: 16,
    sx: 1,
    sz: 1,
    square: 2,
    scale: 0.5,
    levels: [
      [0.52, 0.56, 0],
      [0.4, 0.82, 0.5],
      [0.2, 1, 0],
      [0.15, 1, 0],
      [-0.42, 0.52, 0.5],
      [-0.9, 0.02, 0],
    ],
  },
  oval: {
    n: 20,
    sx: 0.76,
    sz: 1.08,
    square: 2,
    scale: 0.52,
    levels: [
      [0.52, 0.56, 0],
      [0.4, 0.82, 0.5],
      [0.2, 1, 0],
      [0.15, 1, 0],
      [-0.42, 0.52, 0.5],
      [-0.9, 0.02, 0],
    ],
  },
  emerald: {
    n: 16,
    sx: 0.8,
    sz: 1.1,
    square: 4.4,
    scale: 0.5,
    levels: [
      [0.5, 0.6, 0],
      [0.38, 0.78, 0],
      [0.26, 0.92, 0],
      [0.14, 1, 0],
      [0.08, 1, 0],
      [-0.2, 0.84, 0],
      [-0.5, 0.62, 0],
      [-0.8, 0.38, 0],
      [-1, 0.16, 0],
    ],
  },
};
export const gemScale = (cut: Cut) => PROFILES[cut].scale;
export const gemExtent = (cut: Cut) => ({
  sx: PROFILES[cut].sx,
  sz: PROFILES[cut].sz,
});
const gemCache = new Map<Cut, BufferGeometry>();
export function gemGeometry(cut: Cut): BufferGeometry {
  const hit = gemCache.get(cut);
  if (hit) return hit;
  const p = PROFILES[cut];
  const n = p.n;
  const e = 2 / p.square;
  const rings = p.levels.map(([y, r, ph]) => {
    const pts: Vector3[] = [];
    for (let i = 0; i < n; i++) {
      const a = ((i + ph) / n) * Math.PI * 2;
      const c = Math.cos(a),
        s = Math.sin(a);
      pts.push(
        new Vector3(
          Math.sign(c) * Math.pow(Math.abs(c), e) * r * p.sx,
          y,
          Math.sign(s) * Math.pow(Math.abs(s), e) * r * p.sz,
        ),
      );
    }
    return pts;
  });
  const tris: Vector3[][] = [];
  const top = new Vector3(0, p.levels[0][0], 0);
  const last = p.levels.length - 1;
  const bot = new Vector3(0, p.levels[last][0] - 0.02, 0);
  for (let i = 0; i < n; i++) tris.push([top, rings[0][i], rings[0][(i + 1) % n]]);
  for (let l = 0; l < last; l++) {
    const A = rings[l],
      B = rings[l + 1];
    const pa = p.levels[l][2],
      pb = p.levels[l + 1][2];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (pa === pb) {
        tris.push([A[i], B[i], A[j]]);
        tris.push([A[j], B[i], B[j]]);
      } else if (pa < pb) {
        tris.push([A[i], B[i], A[j]]);
        tris.push([B[i], B[j], A[j]]);
      } else {
        tris.push([B[i], B[j], A[i]]);
        tris.push([A[i], B[j], A[j]]);
      }
    }
  }
  for (let i = 0; i < n; i++)
    tris.push([bot, rings[last][(i + 1) % n], rings[last][i]]);
  const pos: number[] = [];
  const ab = new Vector3(),
    ac = new Vector3(),
    nrm = new Vector3(),
    cen = new Vector3();
  for (const [a, b0, c0] of tris) {
    let b = b0,
      c = c0;
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    nrm.crossVectors(ab, ac);
    cen.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    if (nrm.dot(cen) < 0) [b, c] = [c, b];
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  gemCache.set(cut, g);
  return g;
}

export const STONE_COLOR: Record<Stone, number> = {
  diamond: 0xffffff,
  champagne: 0xffd9a8,
  emerald: 0x2fe39a,
  ruby: 0xff3b63,
  sapphire: 0x4a76ff,
};
export function stoneMaterial(stone: Stone) {
  return new MeshPhysicalMaterial({
    color: STONE_COLOR[stone],
    metalness: 1,
    roughness: 0.02,
    flatShading: true,
    envMapIntensity: 2.3,
    emissive: new Color(STONE_COLOR[stone]).multiplyScalar(0.09),
    clearcoat: 1,
    clearcoatRoughness: 0,
    side: DoubleSide,
  });
}
export const METAL_COLOR: Record<Metal, { c: number; r: number }> = {
  gold: { c: 0xe9b659, r: 0.16 },
  rose: { c: 0xe3a38d, r: 0.16 },
  platinum: { c: 0xdfe0e3, r: 0.1 },
};
export function metalMaterial(metal: Metal) {
  return new MeshPhysicalMaterial({
    color: METAL_COLOR[metal].c,
    metalness: 1,
    roughness: METAL_COLOR[metal].r,
    envMapIntensity: 1.25,
    clearcoat: 0.4,
    clearcoatRoughness: 0.1,
  });
}

/* ---------- Studio lighting baked into an environment map ---------- */
function envScene() {
  const s = new Scene();
  const room = new Mesh(
    new SphereGeometry(30, 32, 16),
    new MeshBasicMaterial({ color: 0x1d1a27, side: DoubleSide }),
  );
  s.add(room);
  const panel = (w: number, h: number, pos: [number, number, number], rgb: [number, number, number], k: number) => {
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: new Color(rgb[0] * k, rgb[1] * k, rgb[2] * k), side: DoubleSide }),
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel(14, 14, [0, 14, 2], [1, 1, 1], 9);
  panel(3, 16, [-14, 2, 2], [1, 0.9, 0.78], 8);
  panel(3, 16, [14, 2, -1], [0.72, 0.86, 1], 8);
  panel(2.2, 14, [-5, 3, -14], [1, 0.5, 0.82], 6);
  panel(2.2, 14, [6, 3, 14], [0.45, 0.95, 1], 5);
  panel(10, 4, [0, -12, 6], [1, 0.82, 0.55], 3);
  panel(6, 6, [9, 9, 9], [1, 1, 1], 7);
  // a ring of thin coloured strips: this is what makes the facets flash
  const pal: [number, number, number][] = [
    [1, 0.35, 0.6],
    [0.4, 0.8, 1],
    [1, 0.85, 0.4],
    [0.6, 1, 0.75],
    [0.8, 0.6, 1],
    [1, 1, 1],
  ];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.3;
    const el = Math.sin(i * 2.399) * 0.9;
    const r = 15;
    panel(0.7 + (i % 3) * 0.5, 4 + (i % 4) * 1.5, [Math.cos(a) * r * Math.cos(el), Math.sin(el) * r, Math.sin(a) * r * Math.cos(el)], pal[i % pal.length], 5 + (i % 3) * 2);
  }
  return s;
}

/* ---------- Scene host: renderer, resize, visibility pause, cleanup ---------- */
export type Ctx = {
  renderer: WebGLRenderer;
  scene: Scene;
  camera: PerspectiveCamera;
  el: HTMLElement;
  env: Texture;
};
export type Setup = (ctx: Ctx) => {
  update: (t: number, dt: number) => void;
  dispose?: () => void;
};
export function mountScene(el: HTMLElement, setup: Setup): () => void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    el.dataset.webgl = "off";
    return () => {};
  }
  const forced = Number(new URLSearchParams(location.search).get("pr"));
  renderer.setPixelRatio(forced > 0 ? forced : Math.min(devicePixelRatio || 1, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%";
  el.appendChild(canvas);
  el.dataset.webgl = "on";
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  const pm = new PMREMGenerator(renderer);
  const es = envScene();
  const envTex = pm.fromScene(es, 0.02).texture;
  scene.environment = envTex;
  pm.dispose();
  const inst = setup({ renderer, scene, camera, el, env: envTex });
  const size = () => {
    const w = el.clientWidth || 1,
      h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(el);
  let visible = true;
  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
    },
    { rootMargin: "80px" },
  );
  io.observe(el);
  let raf = 0,
    last = performance.now();
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible) return;
    inst.update(now / 1000, dt);
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    inst.dispose?.();
    envTex.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

/* ---------- Helpers ---------- */
export function shadowBlob(size = 3.6, opacity = 0.5) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, `rgba(20,6,12,${opacity})`);
  r.addColorStop(1, "rgba(20,6,12,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const m = new Mesh(
    new PlaneGeometry(size, size),
    new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  return m;
}
export function dust(count: number, spread: [number, number, number], color = 0xffe2a0, size = 0.035) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread[0];
    pos[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
    pos[i * 3 + 2] = (Math.random() - 0.5) * spread[2];
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const x = c.getContext("2d")!;
  const rg = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  rg.addColorStop(0, "rgba(255,255,255,1)");
  rg.addColorStop(0.3, "rgba(255,255,255,.5)");
  rg.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = rg;
  x.fillRect(0, 0, 32, 32);
  return new Points(
    g,
    new PointsMaterial({
      color,
      size,
      map: new CanvasTexture(c),
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      sizeAttenuation: true,
    }),
  );
}

/* ---------- The solitaire ring ---------- */
export function buildRing(cut: Cut, stone: Stone, metal: Metal) {
  const root = new Group();
  const bandMat = metalMaterial(metal);
  const gemMat = stoneMaterial(stone);
  const band = new Mesh(new TorusGeometry(1, 0.1, 40, 220), bandMat);
  band.scale.z = 1.4;
  root.add(band);
  const head = new Group();
  root.add(head);
  const gem = new Mesh(gemGeometry(cut), gemMat);
  head.add(gem);
  const basket = new Mesh(new CylinderGeometry(0.3, 0.12, 0.36, 40), bandMat);
  head.add(basket);
  const prongs: Mesh[] = [];
  const prongGeo = new CapsuleGeometry(0.034, 0.5, 6, 14);
  for (let k = 0; k < 6; k++) {
    const m = new Mesh(prongGeo, bandMat);
    prongs.push(m);
    head.add(m);
  }
  const state = { cut, gem, basket, prongs };
  const up = new Vector3(0, 1, 0);
  const foot = new Vector3(),
    tip = new Vector3(),
    dir = new Vector3();
  function layout(c: Cut) {
    const s = gemScale(c);
    const { sx, sz } = gemExtent(c);
    const baseY = 1.1;
    const bx = s * 1.15 * Math.min(sx, 1),
      bz = s * 1.15 * Math.min(sz, 1);
    basket.position.y = baseY + 0.02;
    basket.scale.set(bx * 1.0, 1, bz * 1.0);
    gem.geometry = gemGeometry(c);
    gem.scale.setScalar(s);
    gem.position.y = baseY + 0.08 + 0.9 * s;
    prongs.forEach((m, k) => {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(a),
        sa = Math.sin(a);
      foot.set(ca * 0.3 * bx, baseY + 0.18, sa * 0.3 * bz);
      tip.set(ca * s * sx * 1.05, gem.position.y + 0.13 * s, sa * s * sz * 1.05);
      dir.subVectors(tip, foot);
      const len = dir.length();
      m.position.copy(foot).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(up, dir.normalize());
      m.scale.set(1, len / 0.57, 1);
    });
    state.cut = c;
  }
  layout(cut);
  return {
    root,
    gem,
    set(o: { cut?: Cut; stone?: Stone; metal?: Metal }) {
      if (o.cut && o.cut !== state.cut) layout(o.cut);
      if (o.stone) {
        gemMat.color.setHex(STONE_COLOR[o.stone]);
        gemMat.emissive.setHex(STONE_COLOR[o.stone]).multiplyScalar(0.09);
      }
      if (o.metal) {
        bandMat.color.setHex(METAL_COLOR[o.metal].c);
        bandMat.roughness = METAL_COLOR[o.metal].r;
      }
    },
    dispose() {
      bandMat.dispose();
      gemMat.dispose();
      band.geometry.dispose();
      basket.geometry.dispose();
      prongGeo.dispose();
    },
  };
}
