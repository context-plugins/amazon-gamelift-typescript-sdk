import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartFleetActions = {
  GameLiftStartFleetActions: "GameLift.StartFleetActions",
} as const;
export type XAmzTargetStartFleetActions =
  | (typeof XAmzTargetStartFleetActions)[keyof typeof XAmzTargetStartFleetActions]
  | (string & {});

export const xAmzTargetStartFleetActionsSchema: EnumSchema<XAmzTargetStartFleetActions> =
  s.enumOf<XAmzTargetStartFleetActions>(XAmzTargetStartFleetActions);
