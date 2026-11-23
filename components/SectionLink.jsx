import BorderDrawButton from "@/components/BorderDrawButton";

export default function SectionLink({ href, label }) {
  return <div className="section-route-link wrap"><BorderDrawButton href={href}>{label}</BorderDrawButton></div>;
}
