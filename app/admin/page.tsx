import { cookies } from "next/headers";
import { Suspense } from "react";
import { logout } from "@/app/actions";
import { LoginForm } from "@/components/login-form";
import { ADMIN_COOKIE, DEV_ADMIN_PASSWORD, sessionIsValid } from "@/lib/auth";
import { formatStamp } from "@/lib/format";
import { isHttpUrl, type Lead } from "@/lib/inquiry";
import { listLeads } from "@/lib/leads";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inquiries",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">Studio</p>
        <h1>Inquiries</h1>
        <p className="lede">
          Notes stored by the form on this server. Nothing here is emailed automatically.
        </p>
      </header>
      <Suspense fallback={<p className="form-loading">Loading inquiries…</p>}>
        <AdminPanel />
      </Suspense>
    </main>
  );
}

async function AdminPanel() {
  const secret = process.env.ADMIN_PASSWORD;
  const jar = await cookies();
  const allowed = Boolean(secret) && sessionIsValid(jar.get(ADMIN_COOKIE)?.value, secret ?? "");

  if (!allowed) {
    return <LoginForm configured={Boolean(secret)} />;
  }

  let leads: Lead[] = [];
  let readError = "";
  try {
    leads = await listLeads();
  } catch {
    readError = "The inquiries file could not be read. Check data/leads.json on the server.";
  }

  return (
    <div>
      {secret === DEV_ADMIN_PASSWORD ? (
        <p className="banner" role="status">
          This server is using the documented development password. Set a different
          ADMIN_PASSWORD before anyone else can open this page.
        </p>
      ) : null}
      {readError ? (
        <p className="field-error" role="alert">
          {readError}
        </p>
      ) : null}
      {leads.length === 0 && !readError ? (
        <p>No inquiries yet. Submissions from the site form will appear here.</p>
      ) : (
        <div>
          {leads.map((lead) => (
            <article key={lead.id} className="lead">
              <h2>
                {lead.name} · {lead.kind === "brand" ? "Brand" : "Creator"}
              </h2>
              <dl>
                <dt>Received</dt>
                <dd>{formatStamp(lead.createdAt)}</dd>
                <dt>Email</dt>
                <dd>{lead.email}</dd>
                {lead.company ? (
                  <>
                    <dt>Company</dt>
                    <dd>{lead.company}</dd>
                  </>
                ) : null}
                {lead.budget ? (
                  <>
                    <dt>Budget range</dt>
                    <dd>{lead.budget}</dd>
                  </>
                ) : null}
                {lead.platform ? (
                  <>
                    <dt>Platforms</dt>
                    <dd>{lead.platform}</dd>
                  </>
                ) : null}
                {lead.audienceSize ? (
                  <>
                    <dt>Audience size</dt>
                    <dd>{lead.audienceSize}</dd>
                  </>
                ) : null}
                {lead.niche ? (
                  <>
                    <dt>Niche</dt>
                    <dd>{lead.niche}</dd>
                  </>
                ) : null}
                {lead.topics ? (
                  <>
                    <dt>Topics</dt>
                    <dd>{lead.topics}</dd>
                  </>
                ) : null}
                {lead.profileLink ? (
                  <>
                    <dt>Profile</dt>
                    <dd>
                      {isHttpUrl(lead.profileLink) ? (
                        <a href={lead.profileLink} className="text-link">
                          {lead.profileLink}
                        </a>
                      ) : (
                        lead.profileLink
                      )}
                    </dd>
                  </>
                ) : null}
                {lead.goals ? (
                  <>
                    <dt>Goals</dt>
                    <dd>{lead.goals}</dd>
                  </>
                ) : null}
              </dl>
            </article>
          ))}
        </div>
      )}
      <form action={logout} className="admin-actions">
        <button type="submit" className="btn btn-ghost">
          Log out
        </button>
      </form>
    </div>
  );
}
