import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import { logout } from "@/app/actions";
import { AdminBoard } from "@/components/admin-board";
import { LoginForm } from "@/components/login-form";
import { ADMIN_COOKIE, adminCredentials, sessionIsValid } from "@/lib/auth";
import { firstParam } from "@/lib/inquiry";
import {
  brandCounts,
  creatorCounts,
  isBrandStatus,
  isCreatorStatus,
  listBrands,
  listCreators,
  type BrandRow,
  type CreatorRow,
  type OutreachCounts,
} from "@/lib/outreach";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Outreach",
  robots: { index: false, follow: false },
};

export default function AdminPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main id="content" tabIndex={-1} className="shell page">
      <header className="page-intro">
        <p className="kicker">Studio</p>
        <h1>Outreach</h1>
        <p className="lede">
          Brand leads and creator applications are stored in separate tables. Nothing here is
          emailed.
        </p>
      </header>
      <Suspense fallback={<p className="form-loading">Loading the desk…</p>}>
        <AdminGate searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}

async function AdminGate({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const credentials = adminCredentials();
  const jar = await cookies();
  const allowed =
    Boolean(credentials) &&
    sessionIsValid(jar.get(ADMIN_COOKIE)?.value, credentials?.email ?? "", credentials?.password ?? "");

  if (!allowed || !credentials) {
    return <LoginForm configured={Boolean(credentials)} />;
  }

  const search = await searchParams;
  const brandStatus = statusParam(firstParam(search.bstatus), isBrandStatus);
  const creatorStatus = statusParam(firstParam(search.cstatus), isCreatorStatus);
  const brandQuery = queryParam(firstParam(search.bq));
  const creatorQuery = queryParam(firstParam(search.cq));

  let brands: BrandRow[];
  let creators: CreatorRow[];
  let brandTotals: OutreachCounts;
  let creatorTotals: OutreachCounts;
  try {
    [brands, creators, brandTotals, creatorTotals] = await Promise.all([
      listBrands(brandStatus, brandQuery),
      listCreators(creatorStatus, creatorQuery),
      brandCounts(),
      creatorCounts(),
    ]);
  } catch {
    return (
      <>
        <p className="field-error" role="alert">
          The database could not be read. Check DATABASE_URL, or the local database in data/pglite.
        </p>
        <form action={logout} className="admin-actions">
          <button type="submit" className="btn btn-ghost">
            Log out
          </button>
        </form>
      </>
    );
  }

  return (
    <AdminBoard
      brandCounts={brandTotals}
      creatorCounts={creatorTotals}
      brands={brands}
      creators={creators}
      brandStatus={brandStatus}
      brandQuery={brandQuery}
      creatorStatus={creatorStatus}
      creatorQuery={creatorQuery}
    />
  );
}

function statusParam(value: string | undefined, allowed: (value: string) => boolean) {
  const status = (value ?? "").trim();
  return allowed(status) ? status : "";
}

function queryParam(value: string | undefined) {
  return (value ?? "").trim().slice(0, 200);
}
