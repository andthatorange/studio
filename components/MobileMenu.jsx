"use client";

import Link from "next/link";
import BorderDrawButton from "@/components/BorderDrawButton";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav } from "@/lib/content";
import styles from "./MobileMenu.module.css";

export default function MobileMenu() {
  const dialog = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <div className="ml-auto md:hidden">
      <BorderDrawButton effectOnly type="button" className={styles.toggle} aria-label="Open menu" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </BorderDrawButton>
      <dialog ref={dialog} className={styles.dialog} aria-label="Mobile menu" data-mobile-menu>
        <Link href="/" className={styles.brand} onClick={() => dialog.current.close()}>
          Websites by Khaula
        </Link>
        <BorderDrawButton effectOnly type="button" className={styles.close} onClick={() => dialog.current.close()}>
          Close
        </BorderDrawButton>
        <div className={styles.content}>
          <nav className={styles.links} aria-label="Mobile navigation">
            {nav.map(({ href, label }) => {
              const active = pathname === href || pathname?.startsWith(`${href}/`);
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => dialog.current.close()}>
                  {label}
                </Link>
              );
            })}
          </nav>
          <BorderDrawButton href="/enquire" variant="primary" onClick={() => dialog.current.close()}>Let’s talk</BorderDrawButton>
        </div>
      </dialog>
    </div>
  );
}
