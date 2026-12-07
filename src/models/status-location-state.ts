import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life-cycle status of a fleet location. */
export const StatusLocationState = {
  New: "NEW",
  Downloading: "DOWNLOADING",
  Validating: "VALIDATING",
  Building: "BUILDING",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Error: "ERROR",
  Terminated: "TERMINATED",
  NotFound: "NOT_FOUND",
  Expired: "EXPIRED",
} as const;
export type StatusLocationState =
  | (typeof StatusLocationState)[keyof typeof StatusLocationState]
  | (string & {});

export const statusLocationStateSchema: EnumSchema<StatusLocationState> =
  s.enumOf<StatusLocationState>(StatusLocationState);
