import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPlayerConnectionDetails = {
  GameLiftGetPlayerConnectionDetails: "GameLift.GetPlayerConnectionDetails",
} as const;
export type XAmzTargetGetPlayerConnectionDetails =
  | (typeof XAmzTargetGetPlayerConnectionDetails)[keyof typeof XAmzTargetGetPlayerConnectionDetails]
  | (string & {});

export const xAmzTargetGetPlayerConnectionDetailsSchema: EnumSchema<XAmzTargetGetPlayerConnectionDetails> =
  s.enumOf<XAmzTargetGetPlayerConnectionDetails>(XAmzTargetGetPlayerConnectionDetails);
