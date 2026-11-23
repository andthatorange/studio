import BorderDrawButton from "@/components/BorderDrawButton";
import { hero, site } from "@/lib/content";

export default function Hero() {
  return (
    <section className="section hero">
      <div className="wrap hero-content hero-stages">
        <div className="hero-stage hero-opener" aria-hidden="true">
          <p className="headline hero-title">{hero.headline}</p>
          <p className="hero-attribution">{hero.subheadline}</p>
        </div>
        <div className="hero-stage hero-main">
          <p className="hero-availability">{site.bookingStatus}</p>
          <h1 className="headline hero-title">
            {hero.sub.split(/(websites|brands|feel like them)/gi).map((segment, index) =>
              index % 2 === 1 ? (
                <span className="hero-karaoke" key={index} style={{ "--karaoke-index": (index - 1) / 2 }}>
                  {segment}
                </span>
              ) : segment
            )}
          </h1>
          <div className="hero-actions">
            <BorderDrawButton href="/enquire" variant="primary">{hero.cta}</BorderDrawButton>
          </div>
        </div>
      </div>
    </section>
  );
}
