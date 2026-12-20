import { lazy, useEffect, useRef, useState } from "react";
import { products, money, type Product } from "./data";
import { Icon } from "./components/Icon";
import { RareHero } from "./components/RareHero";
import { Manifesto } from "./components/Manifesto";
import { Unbox, Engrave } from "./components/Showpieces";
import { LazyOnView } from "./components/LazyOnView";
const FourCs = lazy(() => import("./components/FourCs"));
const Studio = lazy(() => import("./components/Studio"));
const GemField = lazy(() => import("./components/GemField"));
import { Cursor, Intro, ScrollBar, useFx } from "./components/Fx";
export default function App() {
  const [category, setCategory] = useState("All creations");
  const [active, setActive] = useState<Product | null>(null);
  const [panel, setPanel] = useState<
    "bag" | "wishlist" | "search" | "menu" | null
  >(null);
  const [bag, setBag] = useState<
    { key: string; id: number; metal: string; size: string }[]
  >(() => {
    try {
      return JSON.parse(localStorage.getItem("aureve-bag") || "[]");
    } catch {
      return [];
    }
  });
  const [wish, setWish] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("aureve-wish") || "[]");
    } catch {
      return [];
    }
  });
  const [metal, setMetal] = useState("Yellow gold");
  const [size, setSize] = useState("12");
  const [angle, setAngle] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [exposure, setExposure] = useState(100);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const [story, setStory] = useState(false);
  useFx();
  const dialog = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const prism = useRef<HTMLDivElement>(null);
  useEffect(() => {
    localStorage.setItem("aureve-bag", JSON.stringify(bag));
  }, [bag]);
  useEffect(() => {
    localStorage.setItem("aureve-wish", JSON.stringify(wish));
  }, [wish]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);
  const opened = !!active || !!panel;
  useEffect(() => {
    if (opened) {
      lastFocus.current = document.activeElement as HTMLElement;
      dialog.current?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const close = () => {
    setPanel(null);
    setActive(null);
  };
  const openProduct = (p: Product) => {
    setActive(p);
    setPanel(null);
    setMetal("Yellow gold");
    setSize("12");
    setAngle(0);
  };
  const toggleWish = (id: number) =>
    setWish((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  const add = () => {
    if (!active) return;
    setBag((old) => [
      ...old,
      {
        key: crypto.randomUUID(),
        id: active.id,
        metal,
        size:
          active.kind.includes("Ring") || active.name.includes("Ring")
            ? size
            : "One size",
      },
    ]);
    setToast(`${active.name} added to your jewellery box`);
    setActive(null);
    setPanel("bag");
  };
  return (
    <>
      <Intro />
      <Cursor />
      <ScrollBar />
      <a className="skip" href="#collections">
        Skip to collections
      </a>
      <div className="announcement">
        A NEW EXPRESSION OF THE TIMELESS{" "}
        <span>
          Discover the Solstice collection <Icon name="arrow" />
        </span>
      </div>
      <header>
        <a className="wordmark" href="#" aria-label="Aurevé home">
          AUREVÉ<span>FINE JEWELLERY</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#collections">Collections</a>
          <a href="#prism">The Prism</a>
          <a href="#studio">Studio</a>
          <a href="#atelier">Our atelier</a>
        </nav>
        <div className="nav-actions">
          <button
            aria-label="Search jewellery"
            onClick={() => setPanel("search")}
          >
            <Icon name="search" />
          </button>
          <button
            aria-label={`Wishlist, ${wish.length} pieces`}
            onClick={() => setPanel("wishlist")}
          >
            <Icon name="heart" />
          </button>
          <button
            className="bag-button"
            aria-label={`Open jewellery box, ${bag.length} pieces`}
            onClick={() => setPanel("bag")}
          >
            <Icon name="bag" />
            <span>{bag.length}</span>
          </button>
          <button
            className="mobile-menu"
            aria-label="Open menu"
            onClick={() => setPanel("menu")}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>
      <main>
        <RareHero onDiscover={() => openProduct(products[0])} />
        <Manifesto />
        <section id="collections" className="collections section-pad">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">02 / THE OBJECTS OF DESIRE</p>
              <h2>
                Pick your <em>obsession.</em>
              </h2>
            </div>
            <p>
              Four expressions. One enduring point of view.
              <br />
              Find the piece that feels like you.
            </p>
          </div>
          <div className="tabs" aria-label="Filter collections">
            {["All creations", ...products.map((p) => p.collection)].map(
              (c) => (
                <button
                  key={c}
                  className={category === c ? "selected" : ""}
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                  {c === "All creations" && <sup>04</sup>}
                </button>
              ),
            )}
          </div>
          <div
            className={`product-grid ${category !== "All creations" ? "filtered" : ""}`}
          >
            {products
              .filter(
                (p) =>
                  category === "All creations" || p.collection === category,
              )
              .map((p, i) => (
                <article className="product" key={p.id}>
                  <div className={`product-photo product-${p.image}`}>
                    <button
                      className="image-button"
                      onClick={() => openProduct(p)}
                      aria-label={`Discover ${p.name}`}
                    >
                      <img
                        src={`/images/${p.image}.webp`}
                        alt={p.name}
                        loading="lazy"
                      />
                      <span className="discover">
                        Discover the piece <Icon name="arrow" />
                      </span>
                    </button>
                    <span className="product-number">0{p.id}</span>
                    <button
                      className={`save ${wish.includes(p.id) ? "saved" : ""}`}
                      aria-label={`${wish.includes(p.id) ? "Remove" : "Save"} ${p.name} ${wish.includes(p.id) ? "from" : "to"} wishlist`}
                      aria-pressed={wish.includes(p.id)}
                      onClick={() => toggleWish(p.id)}
                    >
                      <Icon name="heart" />
                    </button>
                  </div>
                  <div className="product-info">
                    <div>
                      <span className="tiny">{p.kind}</span>
                      <button onClick={() => openProduct(p)}>
                        <h3>{p.collection}</h3>
                      </button>
                    </div>
                    <span>
                      {money(p.price)}
                      <small>THE SIGNATURE PIECE</small>
                    </span>
                  </div>
                </article>
              ))}
          </div>
        </section>
        <section id="prism" className="prism section-pad">
          <div className="prism-top">
            <p className="eyebrow">03 / THE PRISM EXPERIENCE</p>
            <span className="tiny">THE INTERACTIVE STUDY</span>
          </div>
          <div className="prism-layout">
            <div className="prism-copy reveal">
              <h2>
                A different
                <br />
                point of <em>view.</em>
              </h2>
              <p>
                Meet the Solstice. Follow its curves.
                <br />
                Move closer. See what the light reveals.
              </p>
              <div className="view-controls">
                <span className="tiny">CHOOSE YOUR PERSPECTIVE</span>
                <div>
                  {["Studio", "Daylight"].map((a, i) => (
                    <button
                      className={angle === i ? "active" : ""}
                      aria-pressed={angle === i}
                      onClick={() => {
                        setAngle(i);
                        setZoom(false);
                      }}
                      key={a}
                    >
                      0{i + 1} / {a}
                    </button>
                  ))}
                </div>
              </div>
              <button
                className="text-link light"
                onClick={() => openProduct(products[0])}
              >
                Discover the Solstice <Icon name="arrow" />
              </button>
              <label className="exposure-control">
                <span>PLAY WITH THE LIGHT · {exposure}%</span>
                <input
                  aria-label="Photographic exposure"
                  type="range"
                  min="70"
                  max="130"
                  value={exposure}
                  onChange={(event) => setExposure(Number(event.target.value))}
                />
              </label>
            </div>
            <div className="prism-art">
              <div
                ref={prism}
                className={`prism-photo ${zoom ? "zoomed" : ""}`}
                style={{ filter: `brightness(${exposure / 100})` }}
                onPointerMove={(e) => {
                  if (!zoom || !prism.current) return;
                  const r = prism.current.getBoundingClientRect();
                  prism.current.style.setProperty(
                    "--origin",
                    `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`,
                  );
                }}
              >
                <img
                  key={angle}
                  src={`/images/${angle === 0 ? "prism" : "hero"}.webp`}
                  alt={`Solstice ring ${angle === 0 ? "three-quarter studio" : "sunlit editorial"} photographic study`}
                  loading="lazy"
                />
                <button
                  className="zoom-control"
                  aria-pressed={zoom}
                  onClick={() => setZoom(!zoom)}
                >
                  <Icon name={zoom ? "close" : "plus"} />
                  {zoom ? "Return to full view" : "Inspect the details"}
                </button>
              </div>
              <div className="prism-caption">
                <span>THE PRISM EXPERIENCE</span>
                <span>
                  Photographic studies ·{" "}
                  {zoom ? "2× magnification" : "Two perspectives"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <LazyOnView id="fourcs" minHeight="420vh">
          <FourCs />
        </LazyOnView>
        <LazyOnView id="studio" minHeight="900px">
          <Studio />
        </LazyOnView>
        <section id="atelier" className="atelier section-pad">
          <div className="atelier-image reveal">
            <img
              src="/images/atelier.webp"
              alt="An artisan studying a gold ring with fine tools at a workbench"
              loading="lazy"
            />
            <span>A STUDY IN PATIENCE.</span>
          </div>
          <div className="atelier-copy reveal">
            <p className="eyebrow">06 / BEAUTY IN THE MAKING</p>
            <h2>
              Made slowly.
              <br />
              Loved <em>always.</em>
            </h2>
            <p>
              Before a piece belongs to you, it belongs to the hands that
              imagine it. To the curve refined. The setting reconsidered. The
              smallest detail, made meaningful.
            </p>
            <p>Our vision of luxury is simple: fewer things, with more soul.</p>
            <button
              className="text-link"
              aria-expanded={story}
              onClick={() => setStory(!story)}
            >
              {story ? "Close the atelier notes" : "Explore the art of making"}
              <Icon name={story ? "close" : "arrow"} />
            </button>
            {story && (
              <div className="atelier-notes">
                <p>
                  <b>01 — Form.</b> A sketch explores the balance between volume
                  and empty space.
                </p>
                <p>
                  <b>02 — Light.</b> Each imagined facet and setting considers
                  how light travels.
                </p>
                <p>
                  <b>03 — Finish.</b> Soft curves meet a mirror polish. A final
                  study in contrast.
                </p>
                <small>
                  An editorial vision for our fictional jewellery house.
                </small>
              </div>
            )}
          </div>
        </section>
        <Unbox />
        <Engrave />
        <section className="closing">
          <LazyOnView className="gem-field-wrap" minHeight="0px">
            <GemField />
          </LazyOnView>
          <div className="closing-marquee" aria-hidden="true">
            <span>Gold. Guts. Grace. ✳ Gold. Guts. Grace. ✳ Gold. Guts. Grace. ✳ </span>
            <span>Gold. Guts. Grace. ✳ Gold. Guts. Grace. ✳ Gold. Guts. Grace. ✳ </span>
          </div>
          <p className="eyebrow">
            SOME STORIES BEGIN WITH A PIECE OF JEWELLERY.
          </p>
          <h2>
            You. But a little <em>bolder.</em>
          </h2>
          <a className="button dark" href="#collections">
            Find your forever piece <Icon name="arrow" />
          </a>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <a href="#" className="wordmark">
            AUREVÉ<span>JEWELLERY BEYOND TIME</span>
          </a>
          <p>
            Extraordinary objects.
            <br />
            An enduring connection.
          </p>
          <div>
            <a href="#collections">The collections</a>
            <a href="#prism">The Prism experience</a>
            <a href="#atelier">Inside the atelier</a>
          </div>
          <button
            className="text-link"
            onClick={() => {
              setPanel("wishlist");
            }}
          >
            Your saved pieces <Icon name="arrow" />
          </button>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} AUREVÉ · An independent design concept
          </span>
          <span>Fictional pieces & prices. No purchases or payments.</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
      </footer>
      <dialog
        aria-label={
          active
            ? active.name
            : panel === "bag"
              ? "Your jewellery box"
              : panel === "wishlist"
                ? "Your wishlist"
                : panel === "search"
                  ? "Search jewellery"
                  : "Main menu"
        }
        ref={dialog}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), summary, [tabindex="0"]',
            ),
          ).filter((element) => element.getClientRects().length > 0);
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        className={active ? "product-dialog" : "side-dialog"}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="dialog-content">
          <button
            className="dialog-close"
            onClick={close}
            aria-label="Close dialog"
          >
            <Icon name="close" />
          </button>
          {active ? (
            <>
              <div className="detail-gallery">
                <img
                  src={`/images/${active.id === 1 && angle === 1 ? "prism" : active.image}.webp`}
                  alt={active.name}
                />
                {active.id === 1 && (
                  <div className="gallery-tabs">
                    {["Daylight", "Studio"].map((a, i) => (
                      <button
                        aria-pressed={angle === i}
                        className={angle === i ? "active" : ""}
                        onClick={() => setAngle(i)}
                        key={a}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="detail-info">
                <p className="eyebrow">
                  AUREVÉ / {active.collection.toUpperCase()}
                </p>
                <h2>{active.name}</h2>
                <p className="price">{money(active.price)}</p>
                <p>{active.description}</p>
                <fieldset>
                  <legend>Imagined finish · {metal}</legend>
                  <div className="metals">
                    {["Yellow gold", "Rose gold", "Platinum"].map((m, i) => (
                      <button
                        key={m}
                        aria-label={m}
                        aria-pressed={metal === m}
                        className={metal === m ? "chosen" : ""}
                        onClick={() => setMetal(m)}
                      >
                        <span
                          style={{
                            background: ["#C6A477", "#bd8c78", "#bcbdbb"][i],
                          }}
                        />
                      </button>
                    ))}
                  </div>
                  <small>Photography shows yellow gold.</small>
                </fieldset>
                {active.name.includes("Ring") && (
                  <label className="size-label">
                    Ring size (Indian)
                    <select
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                    >
                      {["10", "12", "14", "16", "18"].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                )}
                <button className="button dark full" onClick={add}>
                  Place in jewellery box <Icon name="bag" />
                </button>
                <button
                  className="detail-wish"
                  onClick={() => toggleWish(active.id)}
                >
                  <Icon name="heart" />
                  {wish.includes(active.id)
                    ? "Saved to your wishlist"
                    : "Save for a moment later"}
                </button>
                <details>
                  <summary>Details of the design</summary>
                  <p>{active.spec}</p>
                  <p>
                    Fictional product specification. Generated imagery is an
                    artistic study; alternate views may vary.
                  </p>
                </details>
                <p className="concept-note">
                  A design concept. No real orders or payments.
                </p>
              </div>
            </>
          ) : panel === "menu" ? (
            <>
              <p className="eyebrow">EXPLORE AUREVÉ</p>
              <h2>
                A world of
                <br />
                <em>quiet wonder.</em>
              </h2>
              <div className="menu-links">
                {[
                  ["Collections", "collections"],
                  ["The Prism", "prism"],
                  ["The Studio", "studio"],
                  ["Our atelier", "atelier"],
                ].map(([name, id]) => (
                  <a href={`#${id}`} onClick={close} key={id}>
                    {name}
                    <Icon name="arrow" />
                  </a>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
              <h2>
                {panel === "bag"
                  ? "The jewellery box."
                  : panel === "wishlist"
                    ? "Kept close."
                    : "Find your piece."}
              </h2>
              {panel === "search" && (
                <label className="search-field">
                  <Icon name="search" />
                  <input
                    autoFocus
                    placeholder="Try rings, emerald or Solstice"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
              )}
              {panel === "bag" ? (
                <>
                  <p className="panel-intro">
                    A little space for extraordinary things.
                  </p>
                  {bag.length === 0 ? (
                    <div className="empty">
                      <Icon name="bag" />
                      <h3>A story waiting to begin.</h3>
                      <p>Your jewellery box is empty.</p>
                      <button
                        className="button dark"
                        onClick={() => {
                          close();
                          document
                            .getElementById("collections")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        Discover the collection <Icon name="arrow" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="box-items">
                        {bag.map((item) => {
                          const p = products.find((p) => p.id === item.id);
                          if (!p) return null;
                          return (
                            <article className="box-item" key={item.key}>
                              <img
                                src={`/images/${p.image}.webp`}
                                alt={p.name}
                              />
                              <div>
                                <h3>{p.name}</h3>
                                <p>
                                  {item.metal} ·{" "}
                                  {item.size === "One size"
                                    ? item.size
                                    : `Size ${item.size}`}
                                </p>
                                <span>{money(p.price)}</span>
                                <button
                                  onClick={() =>
                                    setBag(
                                      bag.filter((x) => x.key !== item.key),
                                    )
                                  }
                                >
                                  Remove
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                      <div className="total">
                        <span>Your collection total</span>
                        <span>
                          {money(
                            bag.reduce(
                              (n, i) =>
                                n +
                                (products.find((p) => p.id === i.id)?.price ||
                                  0),
                              0,
                            ),
                          )}
                        </span>
                      </div>
                      <p className="concept-note">
                        Your selection is saved on this device. This is a design
                        demonstration; checkout is not available.
                      </p>
                      <button className="button dark full" onClick={close}>
                        Continue discovering <Icon name="arrow" />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="search-results">
                  {products
                    .filter((p) =>
                      panel === "wishlist"
                        ? wish.includes(p.id)
                        : `${p.name} ${p.kind}`
                            .toLowerCase()
                            .includes(query.toLowerCase()),
                    )
                    .map((p) => (
                      <button
                        className="result-item"
                        key={p.id}
                        onClick={() => openProduct(p)}
                      >
                        <img src={`/images/${p.image}.webp`} alt="" />
                        <span>
                          <strong>{p.name}</strong>
                          <small>{money(p.price)}</small>
                        </span>
                        <Icon name="arrow" />
                      </button>
                    ))}
                  {panel === "wishlist" && wish.length === 0 && (
                    <div className="empty">
                      <Icon name="heart" />
                      <h3>For a moment later.</h3>
                      <p>
                        Save the pieces that speak to you using the heart beside
                        each creation.
                      </p>
                    </div>
                  )}
                  {panel === "search" &&
                    !products.some((p) =>
                      `${p.name} ${p.kind}`
                        .toLowerCase()
                        .includes(query.toLowerCase()),
                    ) && <p>No pieces found. Try “gold” or “diamond”.</p>}
                </div>
              )}
            </>
          )}
        </div>
      </dialog>
      <div className={`toast ${toast ? "show" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}
