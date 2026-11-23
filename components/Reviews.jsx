import Link from "next/link";
import SectionLink from "@/components/SectionLink";
import ReviewBook from "@/components/ReviewBook";
import ReviewCarousel from "@/components/ReviewCarousel";
import { reviews, projects } from "@/lib/content";

export default function Reviews({ projectSlug }) {
  const items = reviews.items
    .filter((review) => review.quote?.trim() && review.name?.trim() && (projectSlug ? review.projectSlug === projectSlug : review.showOnHome !== false))
    .map((review) => {
      const project = projects.find((item) => item.slug === review.projectSlug);
      return { ...review, project: project ? { slug: project.slug, title: project.title, image: project.image } : null };
    });
  const headingId = projectSlug ? "project-reviews-heading" : "reviews-heading";
  if (!projectSlug) {
    return (
      <section id="reviews" className="section studio-reviews" aria-labelledby={headingId}>
        <div className="wrap">
          <ReviewCarousel items={items} heading={reviews.heading} description={reviews.sub} headingId={headingId} />
        </div>
        <SectionLink href="/enquire" label="Tell me about your project" />
      </section>
    );
  }

  return <section id="project-reviews" className="case-extras review-book-section" aria-labelledby={headingId}>
    <div>
      <div className="extras-heading"><div>
        <p className="extras-eyebrow">From the people behind the projects</p>
        <h2 id={headingId}>A word from the client.</h2>
        <p className="extras-description">Their experience, in their own words.</p>
      </div></div>
      {items.length ? <ReviewBook items={items} /> : <p className="extras-empty">Client stories are on their way. In the meantime, <Link href="/work">explore the work</Link>.</p>}
    </div>
  </section>;
}
