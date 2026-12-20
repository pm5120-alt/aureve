import { useEffect, useRef, useState } from "react";
import { Group } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  buildRing,
  dust,
  mountScene,
  reducedMotion,
  shadowBlob,
  type Cut,
  type Metal,
  type Stone,
} from "../three/kit";
import { money } from "../data";

type Api = {
  set: (o: { cut?: Cut; stone?: Stone; metal?: Metal; spin?: boolean }) => void;
  snap: () => string;
};

const cuts: { id: Cut; label: string }[] = [
  { id: "round", label: "Round brilliant" },
  { id: "oval", label: "Oval" },
  { id: "emerald", label: "Emerald" },
];
const stones: { id: Stone; label: string; c: string }[] = [
  { id: "diamond", label: "Diamond", c: "#f4f8ff" },
  { id: "champagne", label: "Champagne", c: "#f1c58f" },
  { id: "emerald", label: "Emerald", c: "#25c985" },
  { id: "ruby", label: "Ruby", c: "#e8244f" },
  { id: "sapphire", label: "Sapphire", c: "#3d68ff" },
];
const metals: { id: Metal; label: string; c: string }[] = [
  { id: "gold", label: "Yellow gold", c: "#e9b659" },
  { id: "rose", label: "Rose gold", c: "#e3a38d" },
  { id: "platinum", label: "Platinum", c: "#cfd1d4" },
];
const price = { round: 148000, oval: 156000, emerald: 171000 };
const stoneAdd = { diamond: 0, champagne: 12000, emerald: 34000, ruby: 41000, sapphire: 29000 };
const metalAdd = { gold: 0, rose: 4000, platinum: 22000 };

export default function Studio() {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const [cut, setCut] = useState<Cut>("round");
  const [stone, setStone] = useState<Stone>("diamond");
  const [metal, setMetal] = useState<Metal>("gold");
  const [spin, setSpin] = useState(true);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    return mountScene(el, ({ renderer, scene, camera }) => {
      const ring = buildRing("round", "diamond", "gold");
      ring.root.rotation.y = 0.6;
      const stage = new Group();
      stage.add(ring.root);
      scene.add(stage);
      const blob = shadowBlob(2.8, 0.34);
      blob.position.y = -1.12;
      scene.add(blob);
      const motes = dust(90, [6, 5, 4], 0xffdf9a, 0.05);
      motes.position.y = 0.6;
      scene.add(motes);
      camera.position.set(0.4, 1.0, 7.4);
      const target = { x: 0, y: 0.5, z: 0 };
      camera.lookAt(target.x, target.y, target.z);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(target.x, target.y, target.z);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.minPolarAngle = 0.5;
      controls.maxPolarAngle = Math.PI * 0.62;
      renderer.domElement.style.touchAction = "pan-y";
      let spinOn = !reducedMotion();
      let idle = 0;
      controls.addEventListener("start", () => (idle = -1));
      controls.addEventListener("end", () => (idle = 0));
      let pop = 0;
      api.current = {
        set(o) {
          ring.set(o);
          if (o.cut || o.stone || o.metal) pop = 1;
          if (o.spin !== undefined) spinOn = o.spin && !reducedMotion();
        },
        snap() {
          renderer.render(scene, camera);
          return renderer.domElement.toDataURL("image/png");
        },
      };
      return {
        update(t, dt) {
          if (idle >= 0) idle += dt;
          if (spinOn && idle > 0.8) stage.rotation.y += dt * 0.45;
          pop = Math.max(0, pop - dt * 2.2);
          const k = 1 + Math.sin(pop * Math.PI) * 0.07;
          ring.root.scale.setScalar(k);
          ring.root.position.y = Math.sin(t * 1.2) * 0.04;
          motes.rotation.y = t * 0.03;
          controls.update();
        },
        dispose() {
          controls.dispose();
          ring.dispose();
          api.current = null;
        },
      };
    });
  }, []);

  useEffect(() => {
    api.current?.set({ cut, stone, metal, spin });
  }, [cut, stone, metal, spin]);

  const total = price[cut] + stoneAdd[stone] + metalAdd[metal];
  const name = `${stones.find((s) => s.id === stone)!.label} ${cuts.find((c) => c.id === cut)!.label.toLowerCase()}`;
  const save = () => {
    const url = api.current?.snap();
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-aureve-design.png";
    a.click();
  };
  return (
    <section id="studio" className="studio">
      <div className="studio-bgword" aria-hidden="true">
        STUDIO
      </div>
      <div className="studio-head">
        <p className="eyebrow">05 / THE STUDIO</p>
        <h2>
          Build the one
          <br />
          only you <em>would.</em>
        </h2>
      </div>
      <div className="studio-grid">
        <div
          className="studio-stage"
          ref={host}
          data-cursor="Drag"
          role="img"
          aria-label={`Interactive 3D ring: ${name} in ${metals.find((m) => m.id === metal)!.label.toLowerCase()}. Drag to turn it.`}
        >
          <img
            className="three-fallback"
            src="/images/solstice-cutout.webp"
            alt=""
          />
          <span className="drag-hint" aria-hidden="true">
            Drag to turn it
          </span>
        </div>
        <div className="studio-panel">
          <div className="studio-name">
            <small>YOUR DESIGN</small>
            <h3>The {name} ring</h3>
            <p>{money(total)}</p>
          </div>
          <fieldset>
            <legend>Cut</legend>
            <div className="chips">
              {cuts.map((c) => (
                <button key={c.id} aria-pressed={cut === c.id} onClick={() => setCut(c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Stone</legend>
            <div className="chips">
              {stones.map((s) => (
                <button key={s.id} aria-pressed={stone === s.id} onClick={() => setStone(s.id)}>
                  <i style={{ background: `radial-gradient(circle at 30% 30%, #fff, ${s.c} 60%)` }} />
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Metal</legend>
            <div className="chips">
              {metals.map((m) => (
                <button key={m.id} aria-pressed={metal === m.id} onClick={() => setMetal(m.id)}>
                  <i style={{ background: `radial-gradient(circle at 30% 30%, #fff8, ${m.c} 60%)` }} />
                  {m.label}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="studio-actions">
            <button className="button dark" onClick={save}>
              Save a picture of it
            </button>
            <button className="text-link" aria-pressed={spin} onClick={() => setSpin(!spin)}>
              {spin ? "Pause the spin" : "Let it spin"}
            </button>
          </div>
          <p className="concept-note">Concept pricing. Nothing here can be bought.</p>
        </div>
      </div>
    </section>
  );
}
