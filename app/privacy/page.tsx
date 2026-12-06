import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy",
  description:
    "What the Brio VANTAGE inquiry form stores on this server, and what the public pages do not collect.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">Privacy</p>
        <h1>What the form does with your note.</h1>
        <p className="lede">
          The forms on this site are how Brio VANTAGE collects information. This page says what is
          stored, and what the public pages do not do.
        </p>
      </header>

      <h2>What the form stores</h2>
      <p>If you send a note, the server stores:</p>
      <ul className="includes">
        <li>Your name and email</li>
        <li>For a brand: the company name, the budget range, and what you wrote about the work</li>
        <li>For a creator: the platform, audience size, topics, and a profile link if you added one</li>
        <li>Which page the note came from</li>
        <li>The time the note was stored</li>
      </ul>
      <p>
        Brand notes and creator applications are stored separately in the studio database, so
        someone at Brio VANTAGE can read them and reply at the email you entered. The form does
        not send the note by email. It does not add you to a mailing list. It does not pass the
        note to an advertising network. A later note from the same email is stored as its own row.
      </p>
      <p>
        The form includes a hidden field that people do not see. If that field is filled in, the
        note is not stored.
      </p>

      <h2>What the public pages do not collect</h2>
      <p>
        The marketing pages do not ask for a phone number, a postal address, or a payment. This
        site does not publish a postal address, a phone number, or a company registration number.
      </p>
      <p>
        The marketing pages do not set a marketing or analytics cookie. The private studio desk
        sets an httpOnly session cookie only after an email and password are accepted. Reading
        the public pages does not set that cookie.
      </p>

      <h2>How long a note stays</h2>
      <p>
        This site does not publish a retention period. A note stays in the database until someone
        at the studio deletes it.
      </p>

      <h2>What to leave out</h2>
      <p>
        Do not include passwords, customer lists, or other secrets. The note is stored so the
        studio can reply. It is not a place for sensitive data.
      </p>

      <h2>How to reach the studio</h2>
      <p>
        Use the{" "}
        <Link href="/#contact" className="text-link">
          inquiry form
        </Link>
        . This site does not publish a monitored email address.
      </p>
    </main>
  );
}
