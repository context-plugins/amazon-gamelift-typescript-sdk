import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the ExportStreamSessionFiles operation. */
export const StatusAmazonGameLiftStreamsessionsApi = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Pending: "PENDING",
} as const;
export type StatusAmazonGameLiftStreamsessionsApi =
  | (typeof StatusAmazonGameLiftStreamsessionsApi)[keyof typeof StatusAmazonGameLiftStreamsessionsApi]
  | (string & {});

export const statusAmazonGameLiftStreamsessionsApiSchema: EnumSchema<StatusAmazonGameLiftStreamsessionsApi> =
  s.enumOf<StatusAmazonGameLiftStreamsessionsApi>(StatusAmazonGameLiftStreamsessionsApi);
