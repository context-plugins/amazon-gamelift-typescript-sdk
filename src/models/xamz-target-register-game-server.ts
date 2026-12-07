import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterGameServer = {
  GameLiftRegisterGameServer: "GameLift.RegisterGameServer",
} as const;
export type XAmzTargetRegisterGameServer =
  | (typeof XAmzTargetRegisterGameServer)[keyof typeof XAmzTargetRegisterGameServer]
  | (string & {});

export const xAmzTargetRegisterGameServerSchema: EnumSchema<XAmzTargetRegisterGameServer> =
  s.enumOf<XAmzTargetRegisterGameServer>(XAmzTargetRegisterGameServer);
