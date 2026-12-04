"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ReviewCarousel.module.css";

export default function ReviewCarousel({ items, heading, description, headingId }) {
  const stackRef = useRef(null);
  const touchStart = useRef(null);
  const lastTurn = useRef(-Infinity);
  const [turn, setTurn] = useState({ index: 0, previous: null, direction: 1 });
  const last = items.length - 1;
  const active = Math.min(turn.index, last);

  const move = useCallback((direction) => {
    setTurn((current) => {
      const index = Math.max(0, Math.min(last, current.index + direction));
      return index === current.index ? current : { index, previous: current.index, direction };
    });
  }, [last]);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || last < 1) return;
    let distance = 0;
    let lastEvent = 0;

    function onWheel(event) {
      if (event.ctrlKey || event.shiftKey || !event.cancelable) return;
      const { top, bottom } = stack.getBoundingClientRect();
      const viewportMiddle = window.innerHeight / 2;
      if (top > viewportMiddle || bottom < viewportMiddle) {
        distance = 0;
        return;
      }

      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (horizontal && !stack.contains(event.target)) return;
      const delta = horizontal ? event.deltaX : event.deltaY;
      const target = active + Math.sign(delta);
      if (!delta || target < 0 || target > last) return;

      event.preventDefault();
      const now = performance.now();
      if (now - lastEvent > 180 || Math.sign(distance) !== Math.sign(delta)) distance = 0;
      lastEvent = now;
      if (now - lastTurn.current < 900) return;
      distance += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stack.clientHeight : 1);
      if (Math.abs(distance) >= 160) {
        distance = 0;
        lastTurn.current = now;
        move(Math.sign(delta));
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [active, last, move]);

  return (
    <>
      <div className={styles.header}>
        <div>
          <p className="extras-eyebrow">From the people behind the projects</p>
          <h2 id={headingId}>{heading}</h2>
          <p className={styles.description}>{description}</p>
        </div>
        {last > 0 && (
          <div className={styles.controls} role="group" aria-label="Browse testimonials">
            <button type="button" aria-label="Previous testimonial" aria-controls="client-testimonials" aria-disabled={active === 0} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next testimonial" aria-controls="client-testimonials" aria-disabled={active === last} onClick={() => move(1)}>→</button>
            <span className="sr-only" aria-live="polite">Review {active + 1} of {items.length}</span>
          </div>
        )}
      </div>
      {items.length ? (
        <ul
          className={styles.stack}
          data-stacked={last > 0}
          data-deep={last > 1}
          data-direction={turn.direction < 0 ? "back" : "forward"}
          ref={stackRef}
          id="client-testimonials"
          aria-labelledby={headingId}
          onTouchStart={(event) => {
            const touch = event.touches.length === 1 ? event.touches[0] : null;
            touchStart.current = touch && { x: touch.clientX, y: touch.clientY };
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }}
        >
          {items.map((review, position) => (
            <li
              className={styles.card}
              key={review.id}
              data-state={position === active ? (turn.previous === null ? "front" : "incoming") : position === turn.previous ? "outgoing" : "hidden"}
              aria-hidden={position !== active}
            >
              <figure>
                <span className={styles.quoteMark} aria-hidden="true">“</span>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <div>
                    <p className={styles.name}>{review.name}</p>
                    {review.role && <p className={styles.role}>{review.role}</p>}
                  </div>
                  {review.project?.image && (
                    <Link href={`/work/${review.project.slug}`} className={styles.preview} aria-label={`View ${review.project.title} case study`} tabIndex={position === active ? undefined : -1}>
                      <img src={review.project.image} alt="" width="100" height="64" loading="lazy" />
                    </Link>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <p className="extras-empty">Client stories are on their way. In the meantime, <Link href="/work">explore the work</Link>.</p>
      )}
    </>
  );
}
