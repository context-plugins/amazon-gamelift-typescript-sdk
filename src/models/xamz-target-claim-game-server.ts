import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetClaimGameServer = {
  GameLiftClaimGameServer: "GameLift.ClaimGameServer",
} as const;
export type XAmzTargetClaimGameServer =
  | (typeof XAmzTargetClaimGameServer)[keyof typeof XAmzTargetClaimGameServer]
  | (string & {});

export const xAmzTargetClaimGameServerSchema: EnumSchema<XAmzTargetClaimGameServer> =
  s.enumOf<XAmzTargetClaimGameServer>(XAmzTargetClaimGameServer);
