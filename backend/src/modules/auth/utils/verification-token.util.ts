import { randomBytes } from "node:crypto";

export async function emailverificationToken(): Promise<string> {
  return randomBytes(32).toString("hex");
}

export function emailverificationTokenExpires(ttlMs: number): Date {
  return new Date(Date.now() + ttlMs);
}
