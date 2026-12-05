import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Lead } from "@/lib/inquiry";

const directory = path.join(process.cwd(), "data");
const filePath = path.join(directory, "leads.json");

let queue: Promise<void> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error;
}

function toLead(value: unknown): Lead | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (
    typeof record.id !== "string" ||
    typeof record.createdAt !== "string" ||
    (record.kind !== "brand" && record.kind !== "creator") ||
    typeof record.name !== "string" ||
    typeof record.email !== "string" ||
    typeof record.company !== "string" ||
    typeof record.budget !== "string" ||
    typeof record.platform !== "string" ||
    typeof record.audienceSize !== "string" ||
    typeof record.goals !== "string" ||
    (record.niche !== undefined && typeof record.niche !== "string") ||
    (record.topics !== undefined && typeof record.topics !== "string") ||
    (record.profileLink !== undefined && typeof record.profileLink !== "string")
  ) {
    return null;
  }

  return {
    id: record.id,
    createdAt: record.createdAt,
    kind: record.kind,
    name: record.name,
    email: record.email,
    company: record.company,
    budget: record.budget,
    platform: record.platform,
    audienceSize: record.audienceSize,
    niche: typeof record.niche === "string" ? record.niche : "",
    goals: record.goals,
    topics: typeof record.topics === "string" ? record.topics : "",
    profileLink: typeof record.profileLink === "string" ? record.profileLink : "",
  };
}

async function readAll(): Promise<Lead[]> {
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error("The inquiries file is not a list.");
    }
    return parsed.flatMap((item) => {
      const lead = toLead(item);
      return lead ? [lead] : [];
    });
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") return [];
    throw error;
  }
}

export async function listLeads(): Promise<Lead[]> {
  const leads = await readAll();
  return leads.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function addLead(value: Omit<Lead, "id" | "createdAt">): Promise<Lead> {
  return enqueue(async () => {
    const existing = await readAll();
    const now = Date.now();
    const recent = existing.some(
      (lead) =>
        lead.email.toLowerCase() === value.email.toLowerCase() &&
        now - Date.parse(lead.createdAt) < 60_000,
    );
    if (recent) {
      throw new Error("DUPLICATE");
    }

    const lead: Lead = {
      ...value,
      id: randomUUID(),
      createdAt: new Date(now).toISOString(),
    };

    await mkdir(directory, { recursive: true });
    const next = [...existing, lead];
    const temporary = `${filePath}.${process.pid}.tmp`;
    await writeFile(temporary, JSON.stringify(next, null, 2), {
      encoding: "utf8",
      mode: 0o600,
    });
    await rename(temporary, filePath);
    return lead;
  });
}
