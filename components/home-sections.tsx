import Link from "next/link";
import { MatchDiagram } from "@/components/match-diagram";

const services = [
  {
    name: "Influencer sourcing",
    line: "A short list of creators who can explain the product.",
    for: "Brands that need fit, not a dump of accounts with high follower counts.",
    get: "A shortlist with the reason each creator matches the product and the buyer.",
  },
  {
    name: "Campaign management",
    line: "One owner from the brief to the day it publishes.",
    for: "Teams that want the work run, rather than a set of introductions.",
    get: "Briefs, reviews, scheduling, and a record of what was approved.",
  },
  {
    name: "Content strategy",
    line: "The argument the campaign has to make, before anyone is hired.",
    for: "Launches and product lines that are easy to describe vaguely.",
    get: "The claim, the proof, and the formats that fit each platform.",
  },
  {
    name: "Outreach",
    line: "A clear offer, sent as a professional, with a record of who was contacted.",
    for: "Brands that should not be cold-messaging creators from a personal inbox.",
    get: "A written approach, the terms you are offering, and a log of who was contacted.",
  },
  {
    name: "Reporting",
    line: "What ran, who it was for, and what happened next.",
    for: "Leaders who have to decide whether to do this again.",
    get: "A report of the work, the audience, and the actions you can actually measure.",
  },
];

const steps = [
  { name: "Discovery", text: "We learn the product, the buyer, and the claims you can defend." },
  { name: "Strategy", text: "We set the argument, the channels, and what a useful creator looks like." },
  { name: "Matching", text: "We introduce creators who can teach the product to the right audience." },
  { name: "Launch", text: "We brief, review, and publish with an approval path you can follow." },
  { name: "Reporting", text: "We record what shipped, who saw it, and what they did next." },
];

export function HomeSections() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="kicker rise">Influencer marketing for technology companies</p>
            <h1 id="hero-title" className="display">
              <span className="rise rise-2">Tech brands.</span>
              <em className="rise rise-3">
                Creators who can actually <mark>explain</mark> them.
              </em>
            </h1>
            <p className="lede">
              Brio VANTAGE matches technology companies with influencers who turn complex products
              into campaigns people trust.
            </p>
            <div className="cta-row">
              <Link href="/?audience=brand#contact" className="btn btn-signal">
                Book a call
              </Link>
              <Link href="/?audience=creator#contact" className="btn btn-ghost">
                Join the network
              </Link>
            </div>
            <p className="audience-line">
              SaaS <span aria-hidden="true">·</span> Hardware <span aria-hidden="true">·</span> AI{" "}
              <span aria-hidden="true">·</span> Fintech <span aria-hidden="true">·</span> Developer
              tools <span aria-hidden="true">·</span> Consumer tech
            </p>
          </div>
          <MatchDiagram />
        </div>
      </section>

      <section className="band rule-top" id="services" aria-labelledby="services-title">
        <div className="shell">
          <p className="kicker">Services</p>
          <h2 id="services-title">Five pieces of work. Each one says who it is for.</h2>
          <ol className="services">
            {services.map((service, index) => (
              <li key={service.name}>
                <p className="index">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3>{service.name}</h3>
                  <p className="plain">{service.line}</p>
                </div>
                <p>
                  <span className="mini">For</span>
                  {service.for}
                </p>
                <p>
                  <span className="mini">You get</span>
                  {service.get}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band on-ink" id="niche" aria-labelledby="niche-title">
        <div className="shell niche">
          <p className="kicker">Technology only</p>
          <h2 id="niche-title">Complex products need creators who can teach.</h2>
          <div className="statements">
            <p>
              <strong>Products are complex.</strong> A post that cannot say what the product does
              will say how it feels. Technical buyers do not buy the feeling.
            </p>
            <p>
              <strong>Audiences are skeptical.</strong> They have used tools that failed the claim
              in the caption. They read the comments. They ask to see the workflow.
            </p>
            <p>
              <strong>The wrong creator damages trust.</strong> A face next to the product is a
              claim that this person understands it. If they do not, the correction becomes the
              story.
            </p>
            <p>
              <strong>The right creator makes the product understandable.</strong> They already
              speak the language. They show the limit. The audience can decide.
            </p>
          </div>
          <p className="niche-close">
            We are not a lifestyle agency. We do not take beauty, travel, fashion, or general
            lifestyle work.
          </p>
        </div>
      </section>

      <section className="band rule-top" id="process" aria-labelledby="process-title">
        <div className="shell">
          <p className="kicker">How it works</p>
          <h2 id="process-title">A sequence, from the product to the report.</h2>
          <ol className="process">
            {steps.map((step, index) => (
              <li key={step.name}>
                <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="split" aria-label="Brands and creators">
        <div className="split-pane on-ink" id="for-brands">
          <div className="split-inner">
            <p className="kicker">For brands</p>
            <h2>A proposal after a call.</h2>
            <p>
              Tell us the product and who has to understand it. We reply with a time to talk, then
              a written proposal. The budget is scoped after discovery, not from a rate card.
            </p>
            <Link href="/?audience=brand#contact" className="btn btn-signal">
              Book a call
            </Link>
          </div>
        </div>
        <div className="split-pane" id="for-creators">
          <div className="split-inner">
            <p className="kicker">For creators</p>
            <h2>Apply with the work you already do.</h2>
            <p>
              You explain technology in public — on YouTube, LinkedIn, X, TikTok, or in a
              newsletter. Tell us your platforms and the subjects you can teach. We review the fit
              before we introduce you to a brand.
            </p>
            <Link href="/?audience=creator#contact" className="btn btn-ink">
              Join the network
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
