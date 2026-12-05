import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { SectionPhoto } from "@/components/section-photo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Creators",
  description:
    "Apply to the Brio VANTAGE network for paid work with technology companies. Open to anyone who explains products on YouTube, LinkedIn, X, TikTok, or in a newsletter.",
  path: "/creators",
});

const places = ["YouTube", "LinkedIn", "X", "TikTok", "Newsletter"] as const;

const work = [
  {
    name: "Matching",
    text: "We review work you have already published. If there is a fit, we write when a brand brief matches your subject. If the brief is a poor fit, we say that before an introduction.",
  },
  {
    name: "A typical collaboration",
    text: "One product, one agreed piece, paid. You keep your voice. There is no fee to apply. Commercial terms are agreed per campaign, with you.",
  },
  {
    name: "Briefing",
    text: "We send a brief that states the product, the audience, the claim, and the limits. We do not ask you to pretend you use a product you do not understand, and we do not rewrite you into a press release.",
  },
] as const;

const qualities = [
  {
    name: "Clarity",
    text: "You can say what a product does, and what it will not do, in your own words.",
  },
  {
    name: "Audience fit",
    text: "The people who already follow you are the people who might use the product.",
  },
  {
    name: "Reliability",
    text: "You answer, you meet the brief, and you publish what was agreed.",
  },
] as const;

export default function CreatorsPage() {
  return (
    <main id="content" tabIndex={-1}>
      <header className="page-hero">
        <SectionPhoto
          src="/photos/creators-filming.webp"
          alt="A man films a small product on a desk, with a camera on a tripod in front of him."
          width={1280}
          height={720}
          label="Creator"
          priority
        />
        <div className="shell page-hero-copy">
          <p className="kicker">For creators</p>
          <h1>Paid work with technology companies.</h1>
          <p className="lede">
            Anyone who already explains a technical product in public can apply. Collaborations are
            paid. There is no fee to apply, and terms are agreed with you for each campaign.
          </p>
          <div className="cta-row">
            <Link href="#apply" className="btn btn-signal">
              Apply to the network
            </Link>
          </div>
        </div>
      </header>

      <section className="band rule-top" aria-labelledby="who-title">
        <div className="shell">
          <p className="kicker">Who should apply</p>
          <h2 id="who-title">You already teach a technical subject in public.</h2>
          <p className="lede">
            The network is for that work. We read what you have already published.
          </p>
          <ul className="audience-list">
            {places.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band rule-top" aria-labelledby="work-title">
        <div className="shell">
          <p className="kicker">The work</p>
          <h2 id="work-title">Matching, a collaboration, and the brief.</h2>
          <ol className="notes">
            {work.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band rule-top" aria-labelledby="fit-title">
        <div className="shell">
          <p className="kicker">What we look for</p>
          <h2 id="fit-title">Clarity, audience fit, and reliability.</h2>
          <p className="lede">
            A larger audience is not the qualification. We do not promise followers, views, or a
            result we have not measured.
          </p>
          <ol className="notes">
            {qualities.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band rule-top" id="apply" aria-labelledby="apply-title">
        <div className="shell contact-head">
          <p className="kicker">Apply</p>
          <h2 id="apply-title">Apply with the work you already do.</h2>
          <p className="lede">
            Tell us your platform and the subjects you can teach. We review the fit before we
            introduce you to a brand.
          </p>
          <LeadForm audience="creator" />
        </div>
      </section>
    </main>
  );
}
