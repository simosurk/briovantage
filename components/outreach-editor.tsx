"use client";

import { useActionState, useState } from "react";
import { saveBrand, saveCreator } from "@/app/actions";
import { idleSaveState, type SaveState } from "@/lib/save-state";
import type { BrandStatus, CreatorStatus } from "@/lib/outreach";

const idle: SaveState = idleSaveState;

export function OutreachEditor({
  table,
  id,
  status,
  notes,
  lastContacted,
  statuses,
}: {
  table: "brands" | "creators";
  id: string;
  status: string;
  notes: string;
  lastContacted: string;
  statuses: { value: BrandStatus | CreatorStatus; label: string }[];
}) {
  const action = table === "brands" ? saveBrand : saveCreator;
  const [state, formAction, pending] = useActionState(action, idle);
  const [currentStatus, setCurrentStatus] = useState(status);
  const [currentNotes, setCurrentNotes] = useState(notes);
  const [currentDate, setCurrentDate] = useState(lastContacted);

  function payload() {
    const data = new FormData();
    data.set("id", id);
    data.set("status", currentStatus);
    data.set("notes", currentNotes);
    data.set("lastContacted", currentDate);
    return data;
  }

  return (
    <form action={formAction} className="desk-edit">
      <input type="hidden" name="id" value={id} />
      <label className="field">
        <span className="label-row">
          <span>Status</span>
        </span>
        <select
          name="status"
          value={currentStatus}
          onChange={(event) => {
            const next = event.target.value;
            setCurrentStatus(next);
            const data = payload();
            data.set("status", next);
            formAction(data);
          }}
        >
          {statuses.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="label-row">
          <span>Notes</span>
        </span>
        <textarea
          name="notes"
          rows={4}
          value={currentNotes}
          onChange={(event) => setCurrentNotes(event.target.value)}
          onBlur={() => formAction(payload())}
        />
      </label>
      <label className="field">
        <span className="label-row">
          <span>Last contacted</span>
        </span>
        <input
          name="lastContacted"
          type="date"
          value={currentDate}
          onChange={(event) => {
            const next = event.target.value;
            setCurrentDate(next);
            const data = payload();
            data.set("lastContacted", next);
            formAction(data);
          }}
        />
      </label>
      <button type="submit" className="btn btn-signal" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>
      {state.status === "saved" ? <p className="hint">Saved.</p> : null}
      {state.status === "error" ? (
        <p className="field-error" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
