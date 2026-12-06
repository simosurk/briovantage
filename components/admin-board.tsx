import { Fragment } from "react";
import { logout } from "@/app/actions";
import { OutreachEditor } from "@/components/outreach-editor";
import { formatDay, formatStamp } from "@/lib/format";
import {
  BRAND_STATUSES,
  CREATOR_STATUSES,
  statusLabel,
  type BrandRow,
  type CreatorRow,
  type OutreachCounts,
} from "@/lib/outreach";

function dateInput(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function Counts({ counts }: { counts: OutreachCounts }) {
  return (
    <ul className="desk-counts">
      <li>
        <span>Total</span>
        <strong>{counts.total}</strong>
      </li>
      <li>
        <span>New</span>
        <strong>{counts.fresh}</strong>
      </li>
      <li>
        <span>To contact</span>
        <strong>{counts.toContact}</strong>
      </li>
    </ul>
  );
}

export function AdminBoard({
  brandCounts,
  creatorCounts,
  brands,
  creators,
  brandStatus,
  brandQuery,
  creatorStatus,
  creatorQuery,
}: {
  brandCounts: OutreachCounts;
  creatorCounts: OutreachCounts;
  brands: BrandRow[];
  creators: CreatorRow[];
  brandStatus: string;
  brandQuery: string;
  creatorStatus: string;
  creatorQuery: string;
}) {
  const brandOptions = BRAND_STATUSES.map((value) => ({ value, label: statusLabel(value) }));
  const creatorOptions = CREATOR_STATUSES.map((value) => ({ value, label: statusLabel(value) }));

  return (
    <div className="desk">
      <form action={logout} className="admin-actions">
        <button type="submit" className="btn btn-ghost">
          Log out
        </button>
      </form>

      <section aria-labelledby="brands-desk">
        <h2 id="brands-desk">Brands</h2>
        <Counts counts={brandCounts} />
        <FilterForm
          statusName="bstatus"
          queryName="bq"
          status={brandStatus}
          query={brandQuery}
          otherStatusName="cstatus"
          otherStatus={creatorStatus}
          otherQueryName="cq"
          otherQuery={creatorQuery}
          options={brandOptions}
          searchLabel="Name, email, or company"
        />
        {brands.length === 0 ? (
          <p>No brand leads match this view.</p>
        ) : (
          <div className="desk-scroll">
            <table className="desk-table">
              <thead>
                <tr>
                  <th>Received</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Last contacted</th>
                  <th>Company</th>
                  <th>Budget</th>
                  <th>Goals</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {brands.map((row) => (
                  <Fragment key={row.id}>
                    <tr>
                      <td>{formatStamp(row.createdAt)}</td>
                      <td>{row.name}</td>
                      <td>{row.email}</td>
                      <td>{statusLabel(row.status)}</td>
                      <td className="desk-clip">{row.notes || "—"}</td>
                      <td>{row.lastContactedAt ? formatDay(row.lastContactedAt) : "—"}</td>
                      <td>{row.company}</td>
                      <td>{row.budget}</td>
                      <td className="desk-clip">{row.goals}</td>
                      <td>{row.source}</td>
                    </tr>
                    <tr>
                      <td colSpan={10}>
                        <details className="desk-details">
                          <summary>Edit {row.name}</summary>
                          <OutreachEditor
                            table="brands"
                            id={row.id}
                            status={row.status}
                            notes={row.notes}
                            lastContacted={dateInput(row.lastContactedAt)}
                            statuses={brandOptions}
                          />
                        </details>
                      </td>
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section aria-labelledby="creators-desk">
        <h2 id="creators-desk">Creators</h2>
        <Counts counts={creatorCounts} />
        <FilterForm
          statusName="cstatus"
          queryName="cq"
          status={creatorStatus}
          query={creatorQuery}
          otherStatusName="bstatus"
          otherStatus={brandStatus}
          otherQueryName="bq"
          otherQuery={brandQuery}
          options={creatorOptions}
          searchLabel="Name, email, or platform"
        />
        {creators.length === 0 ? (
          <p>No creator applications match this view.</p>
        ) : (
          <div className="desk-scroll">
            <table className="desk-table">
              <thead>
                <tr>
                  <th>Received</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Last contacted</th>
                  <th>Platform</th>
                  <th>Audience</th>
                  <th>Topics</th>
                  <th>Profile</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {creators.map((row) => (
                  <Fragment key={row.id}>
                    <tr>
                      <td>{formatStamp(row.createdAt)}</td>
                      <td>{row.name}</td>
                      <td>{row.email}</td>
                      <td>{statusLabel(row.status)}</td>
                      <td className="desk-clip">{row.notes || "—"}</td>
                      <td>{row.lastContactedAt ? formatDay(row.lastContactedAt) : "—"}</td>
                      <td>{row.platform}</td>
                      <td>{row.audienceSize}</td>
                      <td className="desk-clip">{row.topics}</td>
                      <td>
                        {row.profileUrl ? (
                          <a href={row.profileUrl} className="text-link">
                            {row.profileUrl}
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{row.source}</td>
                    </tr>
                    <tr>
                      <td colSpan={11}>
                        <details className="desk-details">
                          <summary>Edit {row.name}</summary>
                          <OutreachEditor
                            table="creators"
                            id={row.id}
                            status={row.status}
                            notes={row.notes}
                            lastContacted={dateInput(row.lastContactedAt)}
                            statuses={creatorOptions}
                          />
                        </details>
                      </td>
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function FilterForm({
  statusName,
  queryName,
  status,
  query,
  otherStatusName,
  otherStatus,
  otherQueryName,
  otherQuery,
  options,
  searchLabel,
}: {
  statusName: string;
  queryName: string;
  status: string;
  query: string;
  otherStatusName: string;
  otherStatus: string;
  otherQueryName: string;
  otherQuery: string;
  options: { value: string; label: string }[];
  searchLabel: string;
}) {
  return (
    <form className="desk-filters" action="/admin" method="get">
      <input type="hidden" name={otherStatusName} value={otherStatus} />
      <input type="hidden" name={otherQueryName} value={otherQuery} />
      <label className="field">
        <span>Status</span>
        <select name={statusName} defaultValue={status}>
          <option value="">All</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Search</span>
        <input name={queryName} type="search" defaultValue={query} placeholder={searchLabel} />
      </label>
      <button type="submit" className="btn btn-ink">
        Apply
      </button>
    </form>
  );
}
