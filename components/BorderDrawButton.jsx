import Link from "next/link";
import { forwardRef } from "react";
import styles from "./BorderDrawLink.module.css";

const BorderDrawButton = forwardRef(function BorderDrawButton(
  { href, children, className, type = "button", variant = "outline", effectOnly = false, ...props },
  ref,
) {
  const appearance = variant === "primary" ? styles.primary : styles.effect;
  const classes = [appearance, !effectOnly && styles.link, className].filter(Boolean).join(" ");
  if (href) return <Link href={href} className={classes} ref={ref} {...props}>{children}</Link>;
  return <button type={type} className={classes} ref={ref} {...props}>{children}</button>;
});

export default BorderDrawButton;
