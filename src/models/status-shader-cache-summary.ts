import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the shader cache. Possible statuses include the following: INITIALIZED:
 * Amazon GameLift Streams received the request and is preparing the shader cache. PROCESSING:
 * Amazon GameLift Streams is replicating the shader cache to the streaming locations in the
 * associated stream groups. READY: The shader cache is replicated and available for use in stream
 * sessions. DELETING: Amazon GameLift Streams is deleting the shader cache. ERROR: An error
 * occurred during shader cache processing. Create a new shader cache to try again.
 */
export const StatusShaderCacheSummary = {
  Initialized: "INITIALIZED",
  Processing: "PROCESSING",
  Ready: "READY",
  Deleting: "DELETING",
  Error: "ERROR",
} as const;
export type StatusShaderCacheSummary =
  | (typeof StatusShaderCacheSummary)[keyof typeof StatusShaderCacheSummary]
  | (string & {});

export const statusShaderCacheSummarySchema: EnumSchema<StatusShaderCacheSummary> =
  s.enumOf<StatusShaderCacheSummary>(StatusShaderCacheSummary);
