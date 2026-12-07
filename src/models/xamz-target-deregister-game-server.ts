import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeregisterGameServer = {
  GameLiftDeregisterGameServer: "GameLift.DeregisterGameServer",
} as const;
export type XAmzTargetDeregisterGameServer =
  | (typeof XAmzTargetDeregisterGameServer)[keyof typeof XAmzTargetDeregisterGameServer]
  | (string & {});

export const xAmzTargetDeregisterGameServerSchema: EnumSchema<XAmzTargetDeregisterGameServer> =
  s.enumOf<XAmzTargetDeregisterGameServer>(XAmzTargetDeregisterGameServer);
