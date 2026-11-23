import Link from "next/link";
import { packages, packagesIntro, servicesOverview } from "@/lib/content";
import { formatPackagePrice, getPackageCurrency } from "@/lib/packagePricing";
import styles from "./ServicesOverview.module.css";

export default function Packages() {
  const currency = getPackageCurrency();

  return (
    <section id="packages" className={`section ${styles.section}`} aria-labelledby="package-details-heading">
      <div className="wrap">
        <div className={styles.header}>
          <p className="extras-eyebrow">A home for what you do</p>
          <h1 id="package-details-heading">Packages</h1>
          <p className={styles.intro}>{packagesIntro}</p>
        </div>
        <div className={styles.grid}>
          {servicesOverview.items.map((item) => {
            const p = packages.find((pkg) => pkg.id === item.packageId);
            const price = p.prices[currency];

            return (
              <div key={p.id} className={styles.reveal} data-featured={Boolean(item.featured)}>
                <article id={p.id} className={`${styles.card} ${styles.detailsCard}`}>
                  {item.featured && <span className={`${styles.tag} mb-3 self-start`}>Most chosen</span>}
                  <p className={styles.label}>{item.label}</p>
                  <h2>{item.title}</h2>
                  <p className={styles.price}>{price != null ? `Starting at ${formatPackagePrice(price, currency)}` : "Request a quote"}</p>
                  <p>{item.description}</p>
                  <dl className="mt-5 space-y-2">
                    <div><dt className="inline font-semibold">Best for: </dt><dd className="inline">{item.fit}</dd></div>
                    <div><dt className="inline font-semibold">Timeline: </dt><dd className="inline">{p.timeline}</dd></div>
                    <div><dt className="inline font-semibold">Size: </dt><dd className="inline">{p.pages}</dd></div>
                  </dl>
                  <h3 className="mt-5">Included</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5">{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                  {p.notIncluded?.length > 0 && (<>
                    <h3 className="mt-5">Not included</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5">{p.notIncluded.map((i) => <li key={i}>{i}</li>)}</ul>
                  </>)}
                  {p.addOns?.length > 0 && (<>
                    <h3 className="mt-5">Add-ons</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {p.addOns.map(({ text, prices, unit }) => (
                        <li key={text}>
                          {text}
                          {prices && (prices[currency] != null
                            ? `: ${formatPackagePrice(prices[currency], currency)}${unit ? ` ${unit}` : ""}`
                            : " (quoted separately)")}
                        </li>
                      ))}
                    </ul>
                  </>)}
                  <div className={styles.detailsAction}>
                    <Link className={styles.primaryLink} href={`/enquire?package=${encodeURIComponent(p.id)}`}>
                      Enquire about {item.title}
                    </Link>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
