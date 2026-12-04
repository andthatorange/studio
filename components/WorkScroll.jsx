"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./WorkScroll.module.css";

const clamp = (value) => Math.max(0, Math.min(1, value));
const ease = (value) => {
  const t = clamp(value);
  return t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
};
const range = (value, start, end) => clamp((value - start) / (end - start));

export default function WorkScroll({ projects }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cameraRef = useRef(null);
  const overlayRef = useRef(null);
  const count = projects.length;
  const featuredCount = Math.min(count, 3);
  const duration = featuredCount - 1 + 0.98;

  useEffect(() => {
    if (!count) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    const camera = cameraRef.current;
    const cards = [...camera.children];
    const overlays = [...overlayRef.current.children];
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const perspective = 1200;
    let frame = 0;
    let geometry;
    let progress;
    let previousTime;

    function measure() {
      geometry = {
        width: stage.clientWidth,
        height: stage.clientHeight,
        frameWidth: overlayRef.current.clientWidth,
        frameHeight: overlayRef.current.clientHeight,
        distance: section.offsetHeight - stage.offsetHeight,
        cards: cards.map((card) => ({
          x: card.offsetLeft + card.offsetWidth / 2,
          y: card.offsetTop + card.offsetHeight / 2,
          width: card.offsetWidth,
          height: card.offsetHeight,
        })),
      };
      schedule();
    }

    function render(time) {
      frame = 0;
      if (reduced.matches || geometry.distance <= 0) {
        progress = undefined;
        previousTime = undefined;
        return;
      }

      const { width, height, frameWidth, frameHeight, distance } = geometry;
      const scrollProgress = clamp(-section.getBoundingClientRect().top / distance) * duration;
      if (progress === undefined || Math.abs(scrollProgress - progress) < 0.001) {
        progress = scrollProgress;
      } else {
        const elapsed = previousTime === undefined ? 16 : time - previousTime;
        progress += (scrollProgress - progress) * (1 - Math.exp(-elapsed / 145));
      }
      previousTime = progress === scrollProgress ? undefined : time;
      if (previousTime !== undefined) schedule();

      const index = Math.min(featuredCount - 1, Math.floor(progress));
      const phase = progress - index;
      const push = ease(range(phase, 0.05, 0.44));
      const pull = ease(range(phase, 0.75, 1));
      const zoom = index === featuredCount - 1 ? push : push * (1 - pull);
      const reveal = index === featuredCount - 1 ? 1 : 1 - ease(range(phase, 0.75, 0.92));
      const target = geometry.cards[index];

      const cover = Math.max(frameWidth / target.width, frameHeight / target.height) * 1.005;
      const scale = 1 + (cover - 1) * zoom;
      const depth = mobile.matches ? 0 : 120 * zoom;
      // Compensate for perspective so the selected tile lands exactly at center.
      const projection = 1 - depth / perspective;
      const x = (target.x + (width / 2 - target.x) * zoom - target.x * scale) * projection;
      const y = (target.y + (height / 2 - target.y) * zoom - target.y * scale) * projection;
      camera.style.transform = `translate3d(${x}px, ${y}px, ${depth}px) scale(${scale * projection})`;

      const others = 1 - ease(range(zoom, 0.15, 0.78));
      stage.style.setProperty("--heading-opacity", others);
      cards.forEach((card, cardIndex) => {
        card.style.opacity = cardIndex === index ? 1 : others;
        card.style.pointerEvents = cardIndex === index || others > 0.5 ? "" : "none";
      });
      overlays.forEach((overlay, overlayIndex) => {
        const active = overlayIndex === index ? reveal : 0;
        const gradient = ease(range(phase, 0.44, 0.53)) * active;
        const title = ease(range(phase, 0.49, 0.59)) * active;
        const description = ease(range(phase, 0.54, 0.65)) * active;
        const outcome = ease(range(phase, 0.59, 0.68)) * active;
        overlay.style.setProperty("--gradient-opacity", gradient);
        overlay.style.setProperty("--title-opacity", title);
        overlay.style.setProperty("--description-opacity", description);
        overlay.style.setProperty("--title-offset", `${(1 - title) * 16}px`);
        overlay.style.setProperty("--description-offset", `${(1 - description) * 16}px`);
        overlay.style.setProperty("--outcome-opacity", outcome);
        overlay.style.setProperty("--outcome-offset", `${(1 - outcome) * 16}px`);
      });
    }

    function schedule() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(render);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    cards.forEach((card) => observer.observe(card));
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    mobile.addEventListener("change", measure);
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      mobile.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
    };
  }, [count, duration, featuredCount]);

  if (!count) return null;

  return (
    <section id="work" className={styles.section}>
      <div className={styles.track} ref={sectionRef}
        style={{ "--project-steps": duration }}>
        <div className={styles.stage} ref={stageRef}>
          <h2 className={styles.heading}>Projects</h2>
          <div className={styles.viewport}>
            <div className={styles.camera} ref={cameraRef}>
              {projects.map((project) => (
                <Link key={project.slug} href={`/work/${project.slug}`} className={styles.card}
                  aria-label={project.title} aria-describedby={`project-description-${project.slug}`}>
                  {project.image && (
                    <img src={project.image} alt="" className={styles.image} />
                  )}
                  <div className={styles.caption}>
                    <h3>{project.title}</h3>
                    <div id={`project-description-${project.slug}`}>
                      <p>{project.tagline}</p>
                      {project.outcome && <p>{project.outcome}</p>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className={styles.overlays} ref={overlayRef}>
              {projects.slice(0, featuredCount).map((project) => (
                <div key={project.slug} className={styles.overlay}>
                  <div className={styles.gradient} />
                  <div className={styles.details}>
                    <p className={styles.title} aria-hidden="true">{project.title}</p>
                    <p className={styles.description} aria-hidden="true">{project.tagline}</p>
                    {project.outcome && (
                      <p className={styles.outcome} aria-hidden="true">{project.outcome}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Link href="/work" className={styles.more}>
        <span className={styles.previews} aria-hidden="true">
          {projects.slice(featuredCount).map((project) => project.image && (
            <img key={project.slug} src={project.image} alt="" loading="lazy" />
          ))}
        </span>
        <span>View more projects <span aria-hidden="true">↗</span></span>
      </Link>
    </section>
  );
}
