import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGameServer = {
  GameLiftUpdateGameServer: "GameLift.UpdateGameServer",
} as const;
export type XAmzTargetUpdateGameServer =
  | (typeof XAmzTargetUpdateGameServer)[keyof typeof XAmzTargetUpdateGameServer]
  | (string & {});

export const xAmzTargetUpdateGameServerSchema: EnumSchema<XAmzTargetUpdateGameServer> =
  s.enumOf<XAmzTargetUpdateGameServer>(XAmzTargetUpdateGameServer);
