import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListScripts = {
  GameLiftListScripts: "GameLift.ListScripts",
} as const;
export type XAmzTargetListScripts =
  | (typeof XAmzTargetListScripts)[keyof typeof XAmzTargetListScripts]
  | (string & {});

export const xAmzTargetListScriptsSchema: EnumSchema<XAmzTargetListScripts> =
  s.enumOf<XAmzTargetListScripts>(XAmzTargetListScripts);
