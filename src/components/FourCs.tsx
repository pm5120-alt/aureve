import { useEffect, useRef, useState } from "react";
import { Color, Group, Mesh } from "three";
import {
  dust,
  gemGeometry,
  mountScene,
  reducedMotion,
  stoneMaterial,
} from "../three/kit";

const steps = [
  {
    t: "Cut",
    h: "Every facet is a decision.",
    p: "Fifty-seven tiny mirrors, angled so light enters, bounces and leaves through the top. Get the angles wrong and a diamond goes dull.",
  },
  {
    t: "Colour",
    h: "Nothing is colourless.",
    p: "The rarest stones hold almost no tint. Others lean champagne, rose or blue, and some people prefer exactly that.",
  },
  {
    t: "Clarity",
    h: "Look closer.",
    p: "Tiny inclusions are the stone’s fingerprint. The fewer there are, the more cleanly light passes through.",
  },
  {
    t: "Carat",
    h: "Weight, not worth.",
    p: "A carat measures weight. A well-cut half carat can outshine a lazy two.",
  },
];
const tints = [0xffffff, 0xffd9a8, 0xffa6c1, 0x9fc0ff, 0xffffff].map((c) => new Color(c));
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

export default function FourCs() {
  const sec = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const ct = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const prog = useRef(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const read = () => {
      const el = sec.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = clamp(-r.top / total);
      prog.current = p;
      setStep(Math.min(3, Math.floor(p * 4)));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    return mountScene(el, ({ scene, camera }) => {
      const mat = stoneMaterial("diamond");
      const pivot = new Group();
      const gem = new Mesh(gemGeometry("round"), mat);
      gem.position.y = 0.19;
      pivot.add(gem);
      scene.add(pivot);
      const motes = dust(140, [14, 9, 8], 0xffe6b0, 0.045);
      scene.add(motes);
      let sp = 0;
      const calm = reducedMotion();
      return {
        update(t) {
          sp += (prog.current - sp) * (calm ? 1 : 0.075);
          const s4 = sp * 4;
          const local = clamp(s4 - Math.floor(Math.min(s4, 3.999)));
          const idx = Math.min(3, Math.floor(s4));
          // rotation story
          pivot.rotation.y = sp * Math.PI * 3.2 + (calm ? 0 : t * 0.12);
          // tilt: look into the table during Clarity
          const tilt = mix(0.28, 1.05, ease(clamp((sp - 0.38) / 0.18))) - ease(clamp((sp - 0.72) / 0.14)) * 0.75;
          pivot.rotation.x = tilt;
          // colour drift during the second quarter, then back to white
          let col = tints[0];
          if (idx === 1) {
            const f = local * 3;
            const i = Math.min(2, Math.floor(f));
            mat.color.copy(tints[i]).lerp(tints[i + 1], ease(f - i));
            mat.emissive.copy(mat.color).multiplyScalar(0.09);
            col = mat.color;
          } else if (idx === 0 || idx >= 2) {
            const back = idx === 2 ? 1 - ease(clamp(local * 3)) : 0;
            mat.color.copy(tints[0]).lerp(tints[3], back);
            mat.emissive.copy(mat.color).multiplyScalar(0.09);
            col = mat.color;
          }
          void col;
          // scale in Carat
          const carat = ease(clamp((sp - 0.76) / 0.22));
          const scale = mix(1.18, 1.75, carat);
          pivot.scale.setScalar(scale);
          const wide = camera.aspect > 1.1;
          pivot.position.set(wide ? camera.aspect * 0.92 : 0, wide ? 0 : 1.1, 0);
          camera.position.set(0, 0.3, mix(7.4, 5.7, ease(clamp((sp - 0.45) / 0.2))) + carat * 2.1);
          camera.lookAt(0, 0, 0);
          motes.rotation.y = t * 0.02 + sp * 1.5;
          motes.position.y = -sp * 1.6;
          if (ct.current) ct.current.textContent = mix(0.5, 3, carat).toFixed(2);
          if (bar.current) bar.current.style.transform = `scaleY(${sp})`;
        },
        dispose() {
          mat.dispose();
        },
      };
    });
  }, []);

  return (
    <section id="fourcs" className="fourcs" ref={sec}>
      <div className="fourcs-sticky">
        <div className="fourcs-glow" aria-hidden="true" />
        <div className="fourcs-canvas" ref={host} aria-hidden="true">
          <img className="three-fallback" src="/images/prism.webp" alt="" />
        </div>
        <div className="fourcs-copy">
          <p className="eyebrow">04 / HOW A DIAMOND IS READ</p>
          <ol className="fourcs-steps">
            {steps.map((s, i) => (
              <li key={s.t} className={i === step ? "on" : i < step ? "past" : ""} aria-hidden={i !== step}>
                <span className="cname">{s.t}</span>
                <h2>{s.h}</h2>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="fourcs-rail" aria-hidden="true">
          <div className="rail-line">
            <div ref={bar} />
          </div>
          {steps.map((s, i) => (
            <span key={s.t} className={i <= step ? "on" : ""}>
              {s.t}
            </span>
          ))}
        </div>
        <div className="ct-readout" aria-hidden="true">
          <span ref={ct}>0.50</span>
          <small>carat</small>
        </div>
      </div>
    </section>
  );
}
