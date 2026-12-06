import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Pricing",
  description:
    "Starter, Professional, and Enterprise campaign plans. All plans include strategy, matching, and reporting.",
  path: "/pricing",
});

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$2,500",
    period: "/campaign",
    featured: false,
    features: [
      "Up to 3 micro-influencers (10k–50k followers)",
      "Campaign strategy and planning",
      "Influencer sourcing and vetting",
      "Contract negotiation",
      "Basic performance reporting",
      "Email support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "$7,500",
    period: "/campaign",
    featured: true,
    features: [
      "Up to 8 influencers (mix of micro and mid-tier)",
      "Comprehensive campaign strategy",
      "Advanced influencer matching",
      "Content review and approval",
      "Detailed analytics dashboard",
      "Monthly performance reports",
      "Dedicated account manager",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom pricing",
    period: null,
    featured: false,
    features: [
      "Unlimited influencer partnerships",
      "Multi-platform campaigns",
      "Custom content strategy",
      "White-glove service",
      "Real-time analytics",
      "Quarterly business reviews",
      "Dedicated team",
      "24/7 priority support",
      "Custom contract terms",
    ],
  },
] as const;

function CheckIcon() {
  return (
    <svg className="price-check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3.2 8.3 6.4 11.5 12.8 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page pricing-page">
      <header className="pricing-intro">
        <h1>Simple, transparent pricing</h1>
        <p className="lede">
          Choose the plan that fits your campaign goals and budget. All plans include strategy,
          matching, and reporting.
        </p>
      </header>

      <ul className="price-grid">
        {plans.map((plan) => (
          <li
            key={plan.id}
            className={plan.featured ? "price-card price-card-featured" : "price-card"}
          >
            <div className="price-badge-slot">
              {plan.featured ? <p className="price-badge">Recommended</p> : null}
            </div>
            <h2>{plan.name}</h2>
            <p className="price-amount">
              {plan.price}
              {plan.period ? <span className="price-period">{plan.period}</span> : null}
            </p>
            <ul className="price-features">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <CheckIcon />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/brands"
              className={plan.featured ? "btn btn-signal" : "btn btn-ink"}
            >
              Get Started
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
