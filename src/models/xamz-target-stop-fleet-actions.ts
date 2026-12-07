import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopFleetActions = {
  GameLiftStopFleetActions: "GameLift.StopFleetActions",
} as const;
export type XAmzTargetStopFleetActions =
  | (typeof XAmzTargetStopFleetActions)[keyof typeof XAmzTargetStopFleetActions]
  | (string & {});

export const xAmzTargetStopFleetActionsSchema: EnumSchema<XAmzTargetStopFleetActions> =
  s.enumOf<XAmzTargetStopFleetActions>(XAmzTargetStopFleetActions);
