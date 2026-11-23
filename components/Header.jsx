import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import BorderDrawButton from "@/components/BorderDrawButton";

const links = [
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Packages", href: "/packages" },
];

export default function Header() {
  return (
    <header>
      <div className="relative flex w-full items-center gap-3 px-5 py-3 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="site-brand font-display text-xl">
          WK
        </Link>
        <nav className="hidden gap-6 md:flex" aria-label="Main">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden md:block">
          <BorderDrawButton href="/enquire">Let’s talk</BorderDrawButton>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
