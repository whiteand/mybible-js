import type { Database } from "better-sqlite3";

export function tableExists(db: Database, tableName: string): boolean {
  const row = db
    .prepare<[string], { name: string }>(
      `SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?`,
    )
    .get(tableName);
  return row !== undefined;
}

export function columnNames(db: Database, tableName: string): Set<string> {
  const rows = db.prepare<[], { name: string }>(`PRAGMA table_info(${tableName})`).all();
  return new Set(rows.map((row: Readonly<{ name: string }>) => row.name));
}

export function requireTable(db: Database, tableName: string): void {
  if (!tableExists(db, tableName)) {
    throw new Error(`Missing required table: ${tableName}`);
  }
}

export function textValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") {
    return String(value);
  }
  return "";
}

export function optionalNumber(value: unknown): number | undefined {
  if (value === null || value === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

export function isPresentFlag(value: unknown): boolean {
  if (value === false || value === 0 || value === "0" || value === "false") {
    return false;
  }
  return true;
}
