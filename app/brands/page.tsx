import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { ProcessList, ReceivesList, ServicesList } from "@/components/offer-lists";
import { SectionPhoto } from "@/components/section-photo";
import { TechnologyCase } from "@/components/technology-case";
import { brandCategories } from "@/lib/offer";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Brands",
  description:
    "Book a call with Brio VANTAGE about creators who can explain a technical product. For SaaS, hardware, AI, fintech, developer tools, and consumer tech.",
  path: "/brands",
});

export default function BrandsPage() {
  return (
    <main id="content" tabIndex={-1}>
      <header className="page-hero">
        <SectionPhoto
          src="/photos/brands-session.webp"
          alt="Two men sit at a table in a working session, one presenting and one listening."
          width={1280}
          height={720}
          label="Brand team"
          priority
        />
        <div className="shell page-hero-copy">
          <p className="kicker">For brands</p>
          <h1>Creators who can explain a technical product.</h1>
          <p className="lede">
            Brio VANTAGE matches technology companies with influencers who turn complex products
            into campaigns people trust.
          </p>
          <div className="cta-row">
            <Link href="#book" className="btn btn-signal">
              Book a call
            </Link>
          </div>
        </div>
      </header>

      <section className="band rule-top" aria-labelledby="who-title">
        <div className="shell">
          <p className="kicker">Who it’s for</p>
          <h2 id="who-title">Technology companies with something to explain.</h2>
          <p className="lede">
            If the product is not technology, we say so and we do not take the work.
          </p>
          <ul className="audience-list">
            {brandCategories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band rule-top" id="services" aria-labelledby="services-title">
        <div className="shell">
          <p className="kicker">Services</p>
          <h2 id="services-title">Five pieces of work. Each one says who it is for.</h2>
          <ServicesList />
        </div>
      </section>

      <section className="band on-ink" aria-labelledby="specialist-title">
        <div className="shell niche">
          <p className="kicker">Why a specialist</p>
          <h2 id="specialist-title">Technology needs a creator who can teach.</h2>
          <TechnologyCase />
        </div>
      </section>

      <section className="band rule-top" id="process" aria-labelledby="process-title">
        <div className="shell">
          <p className="kicker">How it works</p>
          <h2 id="process-title">Discovery, then strategy, matching, launch, and reporting.</h2>
          <ProcessList />
        </div>
      </section>

      <section className="band rule-top" aria-labelledby="receives-title">
        <div className="shell">
          <p className="kicker">What you receive</p>
          <h2 id="receives-title">The work you can read.</h2>
          <p className="lede">
            We do not publish follower totals, client lists, or results we have not measured. This
            is the work itself.
          </p>
          <ReceivesList />
        </div>
      </section>

      <section className="band rule-top" id="book" aria-labelledby="book-title">
        <div className="shell contact-head">
          <p className="kicker">Book a call</p>
          <h2 id="book-title">Tell us the product.</h2>
          <p className="lede">
            Tell us the product and who has to understand it. We reply with a time to talk, then a
            written proposal. Campaign plans are on the{" "}
            <Link href="/pricing" className="text-link">
              pricing page
            </Link>.
          </p>
          <LeadForm audience="brand" />
        </div>
      </section>
    </main>
  );
}
