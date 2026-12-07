import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetComputeAuthToken = {
  GameLiftGetComputeAuthToken: "GameLift.GetComputeAuthToken",
} as const;
export type XAmzTargetGetComputeAuthToken =
  | (typeof XAmzTargetGetComputeAuthToken)[keyof typeof XAmzTargetGetComputeAuthToken]
  | (string & {});

export const xAmzTargetGetComputeAuthTokenSchema: EnumSchema<XAmzTargetGetComputeAuthToken> =
  s.enumOf<XAmzTargetGetComputeAuthToken>(XAmzTargetGetComputeAuthToken);
