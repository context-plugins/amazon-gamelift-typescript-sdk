import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGameServers = {
  GameLiftListGameServers: "GameLift.ListGameServers",
} as const;
export type XAmzTargetListGameServers =
  | (typeof XAmzTargetListGameServers)[keyof typeof XAmzTargetListGameServers]
  | (string & {});

export const xAmzTargetListGameServersSchema: EnumSchema<XAmzTargetListGameServers> =
  s.enumOf<XAmzTargetListGameServers>(XAmzTargetListGameServers);
