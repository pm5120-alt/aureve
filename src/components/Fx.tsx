import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Curtain intro: monogram draws in, gold line sweeps, curtains part. Plays once per session. */
export function Intro() {
  const [state, setState] = useState<"play" | "leave" | "done">(() => {
    try {
      if (reduced() || sessionStorage.getItem("aureve-intro")) return "done";
    } catch {
      /* storage unavailable */
    }
    return "play";
  });
  useEffect(() => {
    if (state === "done") return;
    document.body.style.overflow = "hidden";
    const done = setTimeout(() => {
      setState("done");
      document.body.style.overflow = "";
      try {
        sessionStorage.setItem("aureve-intro", "1");
      } catch {
        /* ignore */
      }
    }, state === "play" ? 3500 : 1500);
    const leave = state === "play" ? setTimeout(() => setState("leave"), 2300) : 0;
    return () => {
      clearTimeout(done);
      clearTimeout(leave);
    };
  }, [state]);
  useEffect(() => {
    document.documentElement.dataset.intro = state === "done" ? "done" : "play";
  }, [state]);
  if (state === "done") return null;
  const skip = () => setState("leave");
  return (
    <div className={`intro ${state === "leave" ? "leave" : ""}`} aria-hidden="true">
      <div className="intro-panel left" />
      <div className="intro-panel right" />
      <div className="intro-core">
        <div className="intro-word">
          {"AUREVÉ".split("").map((c, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {c}
            </span>
          ))}
        </div>
        <div className="intro-line" />
        <p>Rare by nature.</p>
      </div>
      <button className="intro-skip" onClick={skip} tabIndex={-1}>
        Skip
      </button>
    </div>
  );
}

/* Gold ring cursor with a trailing lag; grows over interactive things. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!finePointer() || reduced()) return;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current)
        dot.current.style.transform = `translate(${x}px,${y}px)`;
      const t = e.target as HTMLElement | null;
      const r = ring.current;
      if (!r || !t) return;
      const photo = t.closest(".image-button, [data-cursor]");
      const hot = t.closest("a, button, input, select, label, summary");
      r.classList.toggle("view", !!photo);
      r.classList.toggle("hot", !!hot && !photo);
      if (label.current && photo)
        label.current.textContent =
          (photo as HTMLElement).dataset.cursor || "Discover";
    };
    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    const hide = () => ring.current?.classList.add("gone");
    const show = () => ring.current?.classList.remove("gone");
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerenter", show);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerenter", show);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true">
        <span ref={label} />
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}

/* Thin gold progress line + sets --sy for hero parallax. */
export function ScrollBar() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      document.documentElement.style.setProperty(
        "--sy",
        String(Math.min(scrollY, innerHeight * 1.2)),
      );
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="scroll-bar" ref={bar} aria-hidden="true" />;
}

/* Words that fill with colour as the reader scrolls through the line. */
export function ScrollWords({
  lines,
  emphasis,
}: {
  lines: string[];
  emphasis?: string;
}) {
  const root = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".sw"));
    if (reduced()) {
      words.forEach((w) => w.classList.add("lit"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const start = innerHeight * 0.88;
      const end = innerHeight * 0.38;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const n = words.length;
      words.forEach((w, i) => {
        const lit = p * (n + 1) > i + 0.4;
        w.classList.toggle("lit", lit);
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  const render = (text: string, em?: boolean) =>
    text.split(" ").map((w, i) => (
      <span key={`${text}-${i}`} className={`sw ${em ? "em" : ""}`}>
        {w}{" "}
      </span>
    ));
  return (
    <h2 ref={root} className="scroll-words">
      {lines.map((l, i) => (
        <span className="sw-line" key={i}>
          {render(l)}
        </span>
      ))}
      {emphasis && (
        <span className="sw-line">
          {render("You wear a")}
          {render(emphasis, true)}
        </span>
      )}
    </h2>
  );
}

/* Letters rise from a mask, one after another. */
export function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span className="letter" key={i} aria-hidden="true">
          <span style={{ ["--d" as string]: `${delay + i * 0.09}s` }}>{c}</span>
        </span>
      ))}
    </>
  );
}

/* Pointer-driven effects via delegation: product tilt + glare, magnetic buttons, prism torch. */
export function useFx() {
  useEffect(() => {
    if (!finePointer() || reduced()) return;
    let magnet: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const card = t.closest<HTMLElement>(".product-photo");
      if (card) {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--gx", `${px * 100}%`);
        card.style.setProperty("--gy", `${py * 100}%`);
        card.style.setProperty("--px", String(px - 0.5));
        card.style.setProperty("--py", String(py - 0.5));
      }
      const torch = t.closest<HTMLElement>(".prism-art");
      if (torch) {
        const r = torch.getBoundingClientRect();
        torch.style.setProperty("--tx", `${e.clientX - r.left}px`);
        torch.style.setProperty("--ty", `${e.clientY - r.top}px`);
      }
      const m = t.closest<HTMLElement>(".orbit-cta, .button, .jewel-hotspot");
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        m.style.setProperty("--mgx", `${dx * 0.28}px`);
        m.style.setProperty("--mgy", `${dy * 0.28}px`);
      } else if (magnet) {
        magnet.style.setProperty("--mgx", "0px");
        magnet.style.setProperty("--mgy", "0px");
        magnet = null;
      }
    };
    const leave = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const card = t?.closest<HTMLElement>(".product-photo");
      if (card && !card.contains(e.relatedTarget as Node | null)) {
        card.style.setProperty("--px", "0");
        card.style.setProperty("--py", "0");
      }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
    };
  }, []);
}

/* Tiny diamond sparkles that fall away from the pointer over the hero. */
export function SparkleTrail({ children }: { children?: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c || !finePointer() || reduced()) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const host = c.parentElement as HTMLElement;
    let w = 0,
      h = 0,
      raf = 0,
      last = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    type P = { x: number; y: number; vx: number; vy: number; life: number; s: number; hue: number };
    const ps: P[] = [];
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const now = performance.now();
      if (now - last < 38) return;
      last = now;
      ps.push({
        x: e.clientX - r.left + (Math.random() - 0.5) * 14,
        y: e.clientY - r.top + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.2 + Math.random() * 0.6,
        life: 1,
        s: 3 + Math.random() * 5,
        hue: Math.random() < 0.7 ? 44 : 62,
      });
      if (ps.length > 70) ps.shift();
    };
    const star = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x, y, x + s, y);
      ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y);
      ctx.quadraticCurveTo(x, y, x, y - s);
      ctx.fill();
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life -= 0.018;
        if (p.life <= 0) {
          ps.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        ctx.fillStyle = `hsla(${p.hue},85%,${78 + (1 - p.life) * 10}%,${p.life})`;
        star(p.x, p.y, p.s * (0.4 + p.life * 0.8));
      }
      raf = requestAnimationFrame(tick);
    };
    host.addEventListener("pointermove", move, { passive: true });
    addEventListener("resize", size);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      removeEventListener("resize", size);
    };
  }, []);
  return (
    <>
      <canvas ref={canvas} className="sparkle-canvas" aria-hidden="true" />
      {children}
    </>
  );
}
