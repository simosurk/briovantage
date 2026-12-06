export type SaveState = {
  status: "idle" | "saved" | "error";
  message: string;
};

export const idleSaveState: SaveState = { status: "idle", message: "" };
