import { useEffect, useRef, useState } from "react";

/* ---------- The jewellery box: lid lifts away, the ring rises in a burst of light ---------- */
export function Unbox() {
  const [open, setOpen] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const auto = useRef(false);
  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !auto.current) {
          auto.current = true;
          setTimeout(() => setOpen(true), 500);
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="unbox" className="unbox">
      <div className="unbox-copy">
        <p className="eyebrow">07 / THE UNBOXING</p>
        <h2>
          Every piece arrives
          <br />
          like a <em>secret.</em>
        </h2>
        <p>
          Velvet the colour of a held breath. A lid that lifts away. Then
          the part you remember for years.
        </p>
        <button
          className="text-link light"
          aria-pressed={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close the box" : "Open the box"}
        </button>
      </div>
      <div className={`box-scene ${open ? "open" : ""}`} ref={scene}>
        <div className="box-rays" aria-hidden="true" />
        <div className="box-ring">
          <img
            src="/images/solstice-cutout.webp"
            alt="The Solstice ring rising from its velvet box"
            loading="lazy"
          />
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <i key={n} className={`glint b${n}`} aria-hidden="true" />
          ))}
        </div>
        <div className="box-base" aria-hidden="true">
          <span className="clasp" />
        </div>
        <div className="box-lid" aria-hidden="true">
          <b>A</b>
        </div>
        <div className="box-shadow" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ---------- Engraving studio: type, and the letters are cut into the band ---------- */
const metals = {
  "Yellow gold": {
    stops: ["#fbeab9", "#d9ae5e", "#9a6d28", "#efcf86"],
    ink: "#6e4714",
    hi: "#fff3cc",
  },
  "Rose gold": {
    stops: ["#f9dccf", "#d99d89", "#a35f4d", "#eebfae"],
    ink: "#6f3326",
    hi: "#ffe9e0",
  },
  Platinum: {
    stops: ["#f7f7f5", "#c5c7c9", "#7b7f84", "#e6e7e8"],
    ink: "#3f4348",
    hi: "#ffffff",
  },
} as const;
type Metal = keyof typeof metals;

export function Engrave() {
  const [text, setText] = useState("rare by nature");
  const [metal, setMetal] = useState<Metal>("Yellow gold");
  const m = metals[metal];
  const chars = text.slice(0, 20).split("");
  return (
    <section id="engrave" className="engrave">
      <div className="engrave-stage">
        <svg viewBox="0 0 600 290" role="img" aria-label={`A ${metal} band engraved with: ${text || "nothing yet"}`}>
          <defs>
            <linearGradient id="band" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="270">
              {m.stops.map((c, i) => (
                <stop key={i} offset={`${(i / 3) * 100}%`} stopColor={c} style={{ transition: "stop-color .7s" }} />
              ))}
            </linearGradient>
            <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#bfd6e6" />
            </linearGradient>
            <path id="arc" d="M 68 150 A 232 96 0 0 0 532 150" />
            <filter id="soft" x="-10%" y="-20%" width="120%" height="190%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#2a0d17" floodOpacity=".28" />
            </filter>
          </defs>
          <g filter="url(#soft)">
            <ellipse cx="300" cy="150" rx="232" ry="96" fill="none" stroke="url(#band)" strokeWidth="38" />
          </g>
          <ellipse cx="300" cy="150" rx="232" ry="96" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" transform="translate(0 -17)" />
          <ellipse cx="300" cy="150" rx="213" ry="87" fill="none" stroke="#000" strokeOpacity=".16" strokeWidth="2" />
          <text style={{ whiteSpace: "pre" }} fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="26" letterSpacing="3" textAnchor="middle" dy="8">
            <textPath href="#arc" startOffset="50%" fill={m.hi} opacity=".75" transform="translate(0 1)">
              {text.slice(0, 20)}
            </textPath>
          </text>
          <text style={{ whiteSpace: "pre" }} fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="26" letterSpacing="3" textAnchor="middle" dy="7">
            <textPath href="#arc" startOffset="50%" fill={m.ink} style={{ transition: "fill .7s" }}>
              {chars.map((c, i) => (
                <tspan key={`${i}-${c}`} className="engr">
                  {c}
                </tspan>
              ))}
            </textPath>
          </text>
          <g>
            <polygon points="250,24 275,4 325,4 350,24" fill="url(#gem)" />
            <polygon points="250,24 300,24 300,62" fill="#dfeaf2" />
            <polygon points="300,24 350,24 300,62" fill="#c4d6e3" />
            <polygon points="275,4 300,24 250,24" fill="#fff" opacity=".9" />
            <polygon points="325,4 300,24 350,24" fill="#e4eef5" />
            <polygon points="275,4 325,4 300,24" fill="#fff" />
            <g className="gem-glint">
              <path d="M300 -6 L304 18 L328 22 L304 26 L300 50 L296 26 L272 22 L296 18 Z" fill="#fff" />
            </g>
          </g>
        </svg>
      </div>
      <div className="engrave-copy">
        <p className="eyebrow">08 / MAKE IT YOURS</p>
        <h2>
          Say it once.
          <br />
          Wear it <em>forever.</em>
        </h2>
        <label className="engrave-field">
          <span>Words for the inside of the band</span>
          <input
            value={text}
            maxLength={20}
            onChange={(e) => setText(e.target.value)}
            placeholder="A name, a date, a promise"
          />
          <small>{text.length}/20</small>
        </label>
        <div className="finish-row" role="group" aria-label="Choose a metal">
          {(Object.keys(metals) as Metal[]).map((k) => (
            <button
              key={k}
              aria-pressed={metal === k}
              onClick={() => setMetal(k)}
            >
              <i style={{ background: `linear-gradient(135deg, ${metals[k].stops[0]}, ${metals[k].stops[2]})` }} />
              {k}
            </button>
          ))}
        </div>
        <p className="concept-note">A design concept. Engraving is for show.</p>
      </div>
    </section>
  );
}
