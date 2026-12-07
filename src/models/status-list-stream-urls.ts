import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListStreamUrls = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Revoked: "REVOKED",
  LimitReached: "LIMIT_REACHED",
} as const;
export type StatusListStreamUrls =
  | (typeof StatusListStreamUrls)[keyof typeof StatusListStreamUrls]
  | (string & {});

export const statusListStreamUrlsSchema: EnumSchema<StatusListStreamUrls> =
  s.enumOf<StatusListStreamUrls>(StatusListStreamUrls);
