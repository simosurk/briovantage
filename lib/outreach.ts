import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";

export const BRAND_STATUSES = [
  "new",
  "to_contact",
  "contacted",
  "replied",
  "qualified",
  "won",
  "lost",
] as const;

export const CREATOR_STATUSES = [
  "new",
  "to_contact",
  "contacted",
  "replied",
  "approved",
  "rejected",
] as const;

export type BrandStatus = (typeof BRAND_STATUSES)[number];
export type CreatorStatus = (typeof CREATOR_STATUSES)[number];

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  to_contact: "To contact",
  contacted: "Contacted",
  replied: "Replied",
  qualified: "Qualified",
  won: "Won",
  lost: "Lost",
  approved: "Approved",
  rejected: "Rejected",
};

export function statusLabel(status: string) {
  return STATUS_LABELS[status] ?? status;
}

export function isBrandStatus(value: string): value is BrandStatus {
  return (BRAND_STATUSES as readonly string[]).includes(value);
}

export function isCreatorStatus(value: string): value is CreatorStatus {
  return (CREATOR_STATUSES as readonly string[]).includes(value);
}

export type BrandRow = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  goals: string;
  source: string;
  status: BrandStatus;
  notes: string;
  lastContactedAt: string | null;
};

export type CreatorRow = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  platform: string;
  audienceSize: string;
  topics: string;
  profileUrl: string;
  source: string;
  status: CreatorStatus;
  notes: string;
  lastContactedAt: string | null;
};

export type OutreachCounts = {
  total: number;
  fresh: number;
  toContact: number;
};

export type BrandDraft = {
  name: string;
  email: string;
  company: string;
  budget: string;
  goals: string;
  source: string;
};

export type CreatorDraft = {
  name: string;
  email: string;
  platform: string;
  audienceSize: string;
  topics: string;
  profileUrl: string;
  source: string;
};

function iso(value: unknown) {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" && value) {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
    return value;
  }
  return "";
}

function isoOrNull(value: unknown) {
  if (value == null || value === "") return null;
  return iso(value);
}

function countValue(value: unknown) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function likePattern(query: string) {
  return `%${query.replace(/[\\%_]/g, (character) => `\\${character}`)}%`;
}

function mapBrand(row: Record<string, unknown>): BrandRow {
  return {
    id: String(row.id),
    createdAt: iso(row.created_at),
    name: String(row.name),
    email: String(row.email),
    company: String(row.company),
    budget: String(row.budget),
    goals: String(row.goals),
    source: String(row.source),
    status: String(row.status) as BrandStatus,
    notes: String(row.notes ?? ""),
    lastContactedAt: isoOrNull(row.last_contacted_at),
  };
}

function mapCreator(row: Record<string, unknown>): CreatorRow {
  return {
    id: String(row.id),
    createdAt: iso(row.created_at),
    name: String(row.name),
    email: String(row.email),
    platform: String(row.platform),
    audienceSize: String(row.audience_size),
    topics: String(row.topics),
    profileUrl: String(row.profile_url ?? ""),
    source: String(row.source),
    status: String(row.status) as CreatorStatus,
    notes: String(row.notes ?? ""),
    lastContactedAt: isoOrNull(row.last_contacted_at),
  };
}

async function counts(table: "brands" | "creators"): Promise<OutreachCounts> {
  const rows = await sql<Record<string, unknown>>(
    `select count(*)::int as total,
            count(*) filter (where status = 'new')::int as fresh,
            count(*) filter (where status = 'to_contact')::int as to_contact
     from ${table}`,
  );
  const row = rows[0] ?? {};
  return {
    total: countValue(row.total),
    fresh: countValue(row.fresh),
    toContact: countValue(row.to_contact),
  };
}

export function brandCounts() {
  return counts("brands");
}

export function creatorCounts() {
  return counts("creators");
}

export async function listBrands(status: string, query: string) {
  const rows = await sql<Record<string, unknown>>(
    `select id, created_at, name, email, company, budget, goals, source, status, notes, last_contacted_at
     from brands
     where ($1 = '' or status = $1)
       and (
         $2 = ''
         or name ilike $3 escape '\\'
         or email ilike $3 escape '\\'
         or company ilike $3 escape '\\'
       )
     order by created_at desc`,
    [status, query, query ? likePattern(query) : ""],
  );
  return rows.map(mapBrand);
}

export async function listCreators(status: string, query: string) {
  const rows = await sql<Record<string, unknown>>(
    `select id, created_at, name, email, platform, audience_size, topics, profile_url, source, status, notes, last_contacted_at
     from creators
     where ($1 = '' or status = $1)
       and (
         $2 = ''
         or name ilike $3 escape '\\'
         or email ilike $3 escape '\\'
         or platform ilike $3 escape '\\'
       )
     order by created_at desc`,
    [status, query, query ? likePattern(query) : ""],
  );
  return rows.map(mapCreator);
}

export async function insertBrand(draft: BrandDraft) {
  const id = randomUUID();
  await sql(
    `insert into brands (id, name, email, company, budget, goals, source, status, notes)
     values ($1, $2, $3, $4, $5, $6, $7, 'new', '')`,
    [id, draft.name, draft.email, draft.company, draft.budget, draft.goals, draft.source],
  );
  return id;
}

export async function insertCreator(draft: CreatorDraft) {
  const id = randomUUID();
  await sql(
    `insert into creators (id, name, email, platform, audience_size, topics, profile_url, source, status, notes)
     values ($1, $2, $3, $4, $5, $6, $7, $8, 'new', '')`,
    [
      id,
      draft.name,
      draft.email,
      draft.platform,
      draft.audienceSize,
      draft.topics,
      draft.profileUrl,
      draft.source,
    ],
  );
  return id;
}

function contactedAt(value: string) {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString();
}

export async function updateBrand(id: string, status: string, notes: string, lastContacted: string) {
  if (!isBrandStatus(status)) return false;
  const contacted = contactedAt(lastContacted);
  if (contacted === undefined) return false;
  const rows = await sql(
    `update brands
     set status = $2, notes = $3, last_contacted_at = $4
     where id = $1
     returning id`,
    [id, status, notes, contacted],
  );
  return rows.length > 0;
}

export async function updateCreator(id: string, status: string, notes: string, lastContacted: string) {
  if (!isCreatorStatus(status)) return false;
  const contacted = contactedAt(lastContacted);
  if (contacted === undefined) return false;
  const rows = await sql(
    `update creators
     set status = $2, notes = $3, last_contacted_at = $4
     where id = $1
     returning id`,
    [id, status, notes, contacted],
  );
  return rows.length > 0;
}
