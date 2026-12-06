import Link from "next/link";
import { MatchDiagram } from "@/components/match-diagram";
import { ProcessList, ServicesList } from "@/components/offer-lists";
import { SectionPhoto } from "@/components/section-photo";
import { TechnologyCase } from "@/components/technology-case";

export function HomeSections() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <SectionPhoto
          src="/photos/home-hero.webp"
          alt="A man at a pale wood desk reviews a campaign on a laptop in a quiet room."
          width={1280}
          height={720}
          label="Campaign"
          priority
        />
        <div className="shell hero-copy">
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
            <Link href="/brands" className="btn btn-signal">
              Book a call
            </Link>
            <Link href="/creators" className="btn btn-ghost">
              Join the network
            </Link>
          </div>
          <p className="audience-line">
            SaaS <span aria-hidden="true">·</span> Hardware <span aria-hidden="true">·</span> AI{" "}
            <span aria-hidden="true">·</span> Fintech <span aria-hidden="true">·</span> Developer
            tools <span aria-hidden="true">·</span> Consumer tech
          </p>
        </div>
      </section>

      <section className="band rule-top" id="services" aria-labelledby="services-title">
        <div className="shell">
          <p className="kicker">Services</p>
          <h2 id="services-title">Five pieces of work. Each one says who it is for.</h2>
          <ServicesList />
        </div>
      </section>

      <section className="band on-ink" id="niche" aria-labelledby="niche-title">
        <div className="shell niche-grid">
          <div className="niche">
            <p className="kicker">Technology only</p>
            <h2 id="niche-title">Complex products need creators who can teach.</h2>
            <TechnologyCase />
          </div>
          <MatchDiagram />
        </div>
      </section>

      <section className="band rule-top" id="process" aria-labelledby="process-title">
        <div className="shell">
          <p className="kicker">How it works</p>
          <h2 id="process-title">A sequence, from the product to the report.</h2>
        </div>
        <SectionPhoto
          src="/photos/process-desk.webp"
          alt="Hands rest beside an open notebook and a laptop on a quiet wood desk."
          width={1280}
          height={720}
        />
        <div className="shell">
          <ProcessList />
        </div>
      </section>

      <section className="split" aria-label="Brands and creators">
        <div className="split-pane on-ink" id="for-brands">
          <div className="split-inner">
            <p className="kicker">For brands</p>
            <h2>A proposal after a call.</h2>
            <p>
              Tell us the product and who has to understand it. We reply with a time to talk, then
              a written proposal. Campaign plans are on the{" "}
              <Link href="/pricing" className="text-link">
                pricing page
              </Link>.
            </p>
            <Link href="/brands" className="btn btn-signal">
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
            <Link href="/creators" className="btn btn-ink">
              Join the network
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
