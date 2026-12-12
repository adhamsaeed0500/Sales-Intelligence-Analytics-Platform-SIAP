import { randomBytes } from "node:crypto";

export function emailverificationToken(): string {
  return randomBytes(32).toString("hex");
}

export function emailverificationTokenExpires(ttlMs: number): Date {
  return new Date(Date.now() + ttlMs);
}
