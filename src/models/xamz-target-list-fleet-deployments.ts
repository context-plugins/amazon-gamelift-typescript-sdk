import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFleetDeployments = {
  GameLiftListFleetDeployments: "GameLift.ListFleetDeployments",
} as const;
export type XAmzTargetListFleetDeployments =
  | (typeof XAmzTargetListFleetDeployments)[keyof typeof XAmzTargetListFleetDeployments]
  | (string & {});

export const xAmzTargetListFleetDeploymentsSchema: EnumSchema<XAmzTargetListFleetDeployments> =
  s.enumOf<XAmzTargetListFleetDeployments>(XAmzTargetListFleetDeployments);
