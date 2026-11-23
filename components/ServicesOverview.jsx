"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { packages, servicesOverview } from "@/lib/content";
import styles from "./ServicesOverview.module.css";

export default function ServicesOverview({ packagePrices }) {
  const gridRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const grid = gridRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      grid.dataset.revealed = "true";
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="packages" className={`section ${styles.section}`} aria-labelledby="services-overview-heading">
      <div className="wrap">
        <div className={styles.header}>
          <p className="extras-eyebrow">A home for what you do</p>
          <h2 id="services-overview-heading">{servicesOverview.heading}</h2>
          <p className={styles.intro}>{servicesOverview.intro}</p>
        </div>

        <div className={styles.grid} ref={gridRef}>
          {servicesOverview.items.map((item, index) => {
            const timeline = packages.find((pkg) => pkg.id === item.packageId)?.timeline;
            return (
              <div className={styles.reveal} data-featured={Boolean(item.featured)} key={item.packageId}>
                <article className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.number} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.featured && <span className={styles.tag}>Most chosen</span>}
                  </div>
                  <p className={styles.label}>{item.label}</p>
                  <h3>{item.title}</h3>
                  <p className={styles.price}>Starting at {packagePrices[item.packageId]}</p>
                  <p className={styles.description}>{item.description}</p>
                  <p className={styles.fit}><strong>Best for:</strong> {item.fit}</p>
                  <ul className={styles.highlights}>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}><span className={styles.check} aria-hidden="true" />{highlight}</li>
                    ))}
                  </ul>
                  {timeline && <p className={styles.timeline}>About {timeline.replace("-", " to ")}</p>}
                  <Link className={styles.textLink} href={item.href} aria-label={`See what's included in ${item.title}`}>
                    {"See what's included"} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </div>
            );
          })}
        </div>

        <div className={styles.band}>
          <div>
            <h3>Not sure what you need yet?</h3>
            <p>Tell me where you are now, and we can find a starting point together.</p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primaryLink} href="/enquire">Start your project</Link>
            <Link className={styles.textLink} href="/packages">
              Explore services &amp; pricing <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
