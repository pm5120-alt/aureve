import { useEffect, useRef } from "react";
import { Group, Mesh } from "three";
import {
  gemGeometry,
  gemScale,
  mountScene,
  reducedMotion,
  stoneMaterial,
  type Cut,
  type Stone,
} from "../three/kit";

export default function GemField() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    return mountScene(el, ({ scene, camera }) => {
      camera.position.set(0, 0, 11);
      const cuts: Cut[] = ["round", "oval", "emerald"];
      const stones: Stone[] = ["diamond", "champagne", "emerald", "ruby", "sapphire", "diamond"];
      const mats = stones.map((s) => stoneMaterial(s));
      const group = new Group();
      scene.add(group);
      const items: { m: Mesh; v: number; w: number; base: number; ph: number }[] = [];
      const placed = [
        [-6.2, 2.2, -1], [-4, -2.4, 1], [-2.2, 2.8, -2], [2.4, 2.6, -1.5],
        [4.4, -2.2, 0.5], [6.6, 1.6, -1], [-7.4, -1, -2], [0.4, -3, -1.5],
        [7.8, -0.9, -3], [-0.8, 3.2, -3.2], [3.4, 0.2, -4], [-3.4, 0.2, -4],
      ];
      placed.forEach(([x, y, z], i) => {
        const cut = cuts[i % 3];
        const m = new Mesh(gemGeometry(cut), mats[i % mats.length]);
        const s = (0.55 + ((i * 37) % 10) / 14) * (gemScale(cut) / 0.5);
        m.scale.setScalar(s * 0.85);
        m.position.set(x * 1.4, y * 1.1, z - (Math.abs(x) < 3 ? 2.5 : 0));
        m.rotation.set(i, i * 1.3, i * 0.7);
        group.add(m);
        items.push({ m, v: 0.25 + (i % 5) * 0.09, w: 0.5 + (i % 3) * 0.3, base: y, ph: i * 1.7 });
      });
      const mouse = { x: 0, y: 0 };
      const move = (e: PointerEvent) => {
        mouse.x = (e.clientX / innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / innerHeight - 0.5) * 2;
      };
      addEventListener("pointermove", move, { passive: true });
      const calm = reducedMotion();
      return {
        update(t, dt) {
          items.forEach((it) => {
            if (!calm) {
              it.m.rotation.y += dt * it.v;
              it.m.rotation.x += dt * it.v * 0.4;
              it.m.position.y = it.base + Math.sin(t * it.w + it.ph) * 0.25;
            }
          });
          group.rotation.y += (mouse.x * 0.25 - group.rotation.y) * 0.04;
          group.rotation.x += (mouse.y * 0.12 - group.rotation.x) * 0.04;
        },
        dispose() {
          removeEventListener("pointermove", move);
          mats.forEach((m) => m.dispose());
        },
      };
    });
  }, []);
  return <div className="gem-field" ref={host} aria-hidden="true" />;
}
