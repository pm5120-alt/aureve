import { ScrollWords } from "./Fx";
export function Manifesto() {
  return (
    <section id="intro" className="manifesto">
      <div className="feeling-ribbon" aria-hidden="true">
        <span>GOLD. GUTS. GRACE.</span>
        <i>✳</i>
        <span>GOLD. GUTS. GRACE.</span>
        <i>✳</i>
        <span>GOLD. GUTS. GRACE.</span>
      </div>
      <div className="manifesto-layout">
        <div className="manifesto-copy reveal">
          <p className="eyebrow">01 — MORE THAN SOMETHING BEAUTIFUL</p>
          <ScrollWords lines={["You don’t wear", "jewellery."]} emphasis="feeling." />
          <p>
            That first spark. That impossible-to-explain pull.
            <br />
            Some things don’t need a reason.
            <br />
            Just a place close to your skin.
          </p>
          <a className="text-link" href="#collections">
            Find what moves you <span>↗</span>
          </a>
        </div>
        <div className="campaign-wrap reveal">
          <span className="campaign-side">THE ART OF BEING YOURSELF</span>
          <div className="campaign-arch">
            <img
              src="/images/campaign.webp"
              alt="Close editorial portrait of an adult wearing sculptural gold jewellery in warm light"
              loading="lazy"
            />
          </div>
          <span className="campaign-stamp">
            More than
            <br />
            <em>precious.</em>
            <span>PERSONAL.</span>
          </span>
          <span className="campaign-caption">
            AUREVÉ / PORTRAITS OF A FEELING
          </span>
        </div>
      </div>
    </section>
  );
}
