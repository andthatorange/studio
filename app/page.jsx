import Hero from "@/components/Hero";
import WorkScroll from "@/components/WorkScroll";
import BeforeAfter from "@/components/BeforeAfter";
import ServicesOverview from "@/components/ServicesOverview";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import InstagramPosts from "@/components/InstagramPosts";
import Enquire from "@/components/Enquire";
import DoodlePencil from "@/components/DoodlePencil";
import { packages, projects } from "@/lib/content";
import { formatPackagePrice, getPackageCurrency } from "@/lib/packagePricing";

export default function Home() {
  const currency = getPackageCurrency();
  const packagePrices = Object.fromEntries(
    packages.filter((item) => item.prices[currency] != null)
      .map((item) => [item.id, formatPackagePrice(item.prices[currency], currency)]),
  );
  return (
    <div className="home-sections">
      <DoodlePencil followSections />
      <Hero />
      <WorkScroll projects={projects} />
      <BeforeAfter />
      <ServicesOverview packagePrices={packagePrices} />
      <About showPencil={false} />
      <Reviews />
      <Process />
      <FAQ />
      <InstagramPosts />
      <Enquire />
    </div>
  );
}
