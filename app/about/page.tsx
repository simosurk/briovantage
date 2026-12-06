import Link from "next/link";
import { SectionPhoto } from "@/components/section-photo";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "About",
  description:
    "Why Brio VANTAGE works only with technology companies, and how the studio works with brands and creators.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">The studio</p>
        <h1>Technology, explained by people who can teach it.</h1>
        <p className="lede">
          Brio VANTAGE matches technology companies with creators who can make a product
          understandable. That is the work. We do not staff a general influencer program and call
          the technical ones a vertical.
        </p>
      </header>

      <h2>Why technology only</h2>
      <p>
        Most influencer programs are built for taste, lifestyle, and reach. Technology buyers ask
        different questions. They want to know how it works, what it replaces, and what it will
        not do. A creator who cannot answer those questions is the wrong hire, even with a large
        audience.
      </p>
      <p>
        We keep the category narrow so the brief stays honest. If the product is not technology,
        we say so and we do not take the work. Beauty, travel, fashion, and general lifestyle
        campaigns belong with a different studio.
      </p>

      <h2>How we work with brands</h2>
      <p>
        We start with the product, not a follower count. Discovery covers the buyer, the claim,
        and the proof. Then we write a short strategy, match creators who can teach the subject,
        run the work, and report what actually happened.
      </p>
      <p>
        We would rather decline a brief than staff it with someone who cannot explain the thing.
        Campaign plans are listed on the{" "}
        <Link href="/pricing" className="text-link">
          pricing page
        </Link>. We still start with discovery, and we do not treat a view count as the result.
      </p>

      <h2>How we work with creators</h2>
      <p>
        We look for people who already teach a technical subject in public, on YouTube, LinkedIn,
        X, TikTok, or in a newsletter. You keep your voice. We send a brief that states the
        product, the audience, the claim, and the limits.
      </p>
      <p>
        We do not ask you to pretend you use a product you do not understand, and we do not
        rewrite you into a press release. If the brief is a poor fit, we say that before an
        introduction, not after the brand has seen your name.
      </p>
      <SectionPhoto
        src="/photos/about-workspace.webp"
        alt="A man stands in a quiet room beside a wood table and a tall window."
        width={864}
        height={1152}
        frame="closing"
      />
    </main>
  );
}
