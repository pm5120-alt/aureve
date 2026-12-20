import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Letters, SparkleTrail } from "./Fx";

export function RareHero({ onDiscover }: { onDiscover: () => void }) {
  const [night, setNight] = useState(false);
  const [finish, setFinish] = useState("gold");
  const [word, setWord] = useState(0);
  const words = ["nature.", "design.", "choice.", "heart."];
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wait = document.documentElement.dataset.intro === "play" ? 6500 : 4200;
    let iv = 0;
    const t = setTimeout(() => {
      setWord((w) => (w + 1) % words.length);
      iv = window.setInterval(() => setWord((w) => (w + 1) % words.length), 3000);
    }, wait);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, []);
  const stage = useRef<HTMLElement>(null);
  return (
    <section
      ref={stage}
      className={`rare-hero ${night ? "after-dark" : ""}`}
      aria-labelledby="hero-title"
      onPointerMove={(event) => {
        if (
          event.pointerType === "touch" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--mx",
          `${(event.clientX - box.left) / box.width - 0.5}`,
        );
        event.currentTarget.style.setProperty(
          "--my",
          `${(event.clientY - box.top) / box.height - 0.5}`,
        );
      }}
      onPointerLeave={() => {
        stage.current?.style.setProperty("--mx", "0");
        stage.current?.style.setProperty("--my", "0");
      }}
    >
      <div className="rare-topline">
        <span>FINE JEWELLERY. UNTAMED SPIRIT.</span>
        <span>THE SOLSTICE EDITION — 001</span>
      </div>
      <SparkleTrail />
      <div className="hero-glow" aria-hidden="true" />
      <div className="rare-orbit" aria-hidden="true" />
      <h1 id="hero-title" aria-label="Rare by nature.">
        <span className="rare-word">
          <Letters text="Rare" />
        </span>
        <span className="nature-word">
          by{" "}
          <em key={word} className={word ? "swap" : ""}>
            {words[word]}
          </em>
        </span>
      </h1>
      <div className="jewel-stage" data-finish={finish}>
        <img
          className="hero-image floating-jewel"
          src="/images/solstice-cutout.webp"
          alt="Sculptural gold ring with a luminous oval diamond, suspended against an oxblood backdrop"
          fetchPriority="high"
        />
        <div className="jewel-rig" aria-hidden="true">
          <span className="shine" />
          <i className="glint g1" />
          <i className="glint g2" />
          <i className="glint g3" />
          <i className="glint g4" />
          <i className="glint g5" />
          <i className="glint g6" />
        </div>
      </div>
      <div className="finish-dots" role="group" aria-label="Try a finish">
        {[
          ["gold", "Yellow gold", "#e3bd6a"],
          ["rose", "Rose gold", "#d99a86"],
          ["platinum", "Platinum", "#cfd1d3"],
        ].map(([k, label, c]) => (
          <button
            key={k}
            aria-label={label}
            aria-pressed={finish === k}
            onClick={() => setFinish(k)}
            style={{ ["--c" as string]: c }}
          >
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="rare-note">
        <span className="note-line" />
        <span>
          A LITTLE GOLD.
          <br />A LOT OF FEELING.
        </span>
      </div>
      <div className="rare-story">
        <span className="small-cross">✳</span>
        <p>
          For the beautifully bold.
          <br />
          The quietly rebellious.
          <br />
          The unmistakably <em>you.</em>
        </p>
      </div>
      <a
        href="#collections"
        className="orbit-cta"
        aria-label="Explore the collection"
      >
        <span>
          FIND YOUR
          <br />
          <em>obsession.</em>
        </span>
        <Icon name="arrow" />
        <svg className="cta-spin" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path
              id="ctaPath"
              d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"
            />
          </defs>
          <text>
            <textPath href="#ctaPath">
              ✳ GOLD ✳ GUTS ✳ GRACE ✳ GOLD ✳ GUTS ✳ GRACE
            </textPath>
          </text>
        </svg>
      </a>
      <button
        className="jewel-hotspot"
        onClick={onDiscover}
        aria-label="View the Solstice Ring"
      >
        <span className="hotspot-circle">
          <Icon name="plus" />
        </span>
        <span>
          THE SOLSTICE RING<small>Meet your main character.</small>
        </span>
      </button>
      <div className="rare-bottom">
        <a href="#intro">
          ENTER THE WORLD OF AUREVÉ <span>↓</span>
        </a>
        <div className="light-switch">
          <span>SET THE MOOD</span>
          <button aria-pressed={!night} onClick={() => setNight(false)}>
            Golden hour
          </button>
          <button aria-pressed={night} onClick={() => setNight(true)}>
            After dark
          </button>
        </div>
        <span className="edition">01 / AN OBJECT OF DESIRE</span>
      </div>
    </section>
  );
}
