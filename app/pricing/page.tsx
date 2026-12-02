import Link from "next/link";
import { BUDGET_RANGES } from "@/lib/options";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pricing",
  description:
    "Campaign sprints, retainers, and the creator network. Budgets are scoped after discovery. The ranges shown are orientation, not a rate card.",
  path: "/pricing",
});

const offers = [
  {
    id: "sprint",
    eyebrow: "Project",
    name: "Campaign sprint",
    line: "One launch, one product story, or one test of a channel.",
    for: "Brands that need a bounded piece of work before they commit to a longer program.",
    included: [
      "Discovery on the product, the buyer, and the claims you can defend",
      "A written strategy: the argument, the channels, and the creator profile",
      "A shortlist and outreach",
      "Briefing, review, and publishing for the agreed pieces",
      "A close-out report of what shipped and what happened next",
    ],
    href: "/?audience=brand#contact",
    cta: "Book a call",
  },
  {
    id: "retainer",
    eyebrow: "Ongoing",
    name: "Retainer",
    line: "Support for a product line that has to be explained more than once.",
    for: "Teams with a roadmap, not a single announcement.",
    included: [
      "A shared backlog of campaigns tied to the roadmap",
      "Recurring creator matching",
      "Campaign management across the agreed period",
      "Reporting on a cadence set after discovery",
      "A written scope, revisited when the product line changes",
    ],
    href: "/?audience=brand#contact",
    cta: "Book a call",
  },
  {
    id: "network",
    eyebrow: "Creators",
    name: "Creator network",
    line: "How joining works. There is no price for applying.",
    for: "Tech-literate creators who want relevant briefs, not a follower marketplace.",
    included: [
      "You apply with your platforms, audience size, and the topics you can teach",
      "We review work you have already published",
      "If there is a fit, we write when a brand brief matches your subject",
      "There is no fee to apply, and no public rate for joining",
      "Commercial terms are agreed per campaign, with you",
    ],
    href: "/?audience=creator#contact",
    cta: "Join the network",
  },
];

export default function PricingPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">Pricing</p>
        <h1>Scoped after discovery. Not a rate card.</h1>
        <p className="lede">
          A sprint and a retainer are priced once we understand the product and the claim. The
          creator network is not a purchase. The ranges further down are the same ones on the
          inquiry form. They are orientation only.
        </p>
      </header>

      <ol className="offers">
        {offers.map((offer) => (
          <li key={offer.id} id={offer.id}>
            <div className="offer-meta">
              <p className="kicker">{offer.eyebrow}</p>
              <h2>{offer.name}</h2>
              <p className="plain">{offer.line}</p>
              <p>
                <span className="mini">For</span>
                {offer.for}
              </p>
              <Link href={offer.href} className={offer.id === "network" ? "btn btn-ink" : "btn btn-signal"}>
                {offer.cta}
              </Link>
            </div>
            <div>
              <p className="mini">Included</p>
              <ul className="includes">
                {offer.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h2>Budget ranges, for orientation</h2>
      <p>
        These are the ranges a brand can choose on the form. They tell us how you are thinking
        about the work. They are not prices, and choosing one does not reserve it.
      </p>
      <ul className="ranges">
        {BUDGET_RANGES.map((range) => (
          <li key={range}>{range}</li>
        ))}
      </ul>
    </main>
  );
}
